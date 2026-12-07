import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import mongoose, { type Model } from 'mongoose'
import { setupMongo, teardownMongo } from '../__tests__/helpers/mongoTestEnv.js'
import Project from './Project.js'
import Document from './Document.js'
import ProjectUpdate from './ProjectUpdate.js'
import Task from './Task.js'

// Index des requêtes chaudes (audit perf B5) : chaque index est justifié par la
// requête qu'il sert, vérifiée ici par explain() (IXSCAN, sans tri en mémoire),
// et aucun index déclaré n'est le préfixe d'un autre.

const id = () => new mongoose.Types.ObjectId()
const client = id()
const member = id()
const project = id()

type Explain = { queryPlanner: { winningPlan: unknown } }
function planOf(explain: unknown): string {
  return JSON.stringify((explain as Explain).queryPlanner.winningPlan)
}
function expectIndexed(plan: string, indexName: string) {
  expect(plan).toContain('IXSCAN')
  expect(plan).toContain(`"indexName":"${indexName}"`)
  expect(plan).not.toContain('COLLSCAN')
  // Le tri est porté par l'index : pas d'étape SORT bloquante.
  expect(plan).not.toContain('"stage":"SORT"')
}

beforeAll(async () => {
  await setupMongo()
  await Promise.all([Project.init(), Document.init(), ProjectUpdate.init(), Task.init()])
  const createdBy = id()
  await Project.insertMany(
    Array.from({ length: 30 }, (_, i) => ({
      name: `P${i}`,
      client: i % 3 === 0 ? client : id(),
      assignedTo: i % 5 === 0 ? member : null,
      status: i % 2 ? 'EN_COURS' : 'TERMINE',
      isArchived: i % 7 === 0,
    })),
  )
  await Document.insertMany(
    Array.from({ length: 30 }, (_, i) => ({
      project: i % 2 ? project : id(),
      type: 'FICHIER_PROJET',
      originalName: `f${i}`,
      storagePath: `p${i}`,
      mimeType: 'text/plain',
      uploadedBy: createdBy,
      uploadedAt: new Date(Date.now() - i * 1000),
    })),
  )
  await ProjectUpdate.insertMany(
    Array.from({ length: 30 }, (_, i) => ({ project: i % 2 ? project : id(), title: `u${i}`, createdBy })),
  )
  await Task.insertMany(
    Array.from({ length: 30 }, (_, i) => ({
      project: id(),
      title: `t${i}`,
      createdBy,
      assignee: i % 2 ? member : id(),
      status: i % 3 ? 'A_FAIRE' : 'TERMINE',
      dueDate: new Date(Date.now() + (i - 15) * 86_400_000),
    })),
  )
})

afterAll(teardownMongo)

describe('index des requêtes chaudes', () => {
  it('Project { client, status } : projets d’un client (coffre, portail, santé client)', async () => {
    expectIndexed(planOf(await Project.find({ client }).select('_id').explain()), 'client_1_status_1')
    expectIndexed(planOf(await Project.find({ client, status: 'EN_COURS' }).explain()), 'client_1_status_1')
    expectIndexed(planOf(await Project.find({ client: { $in: [client, id()] } }).explain()), 'client_1_status_1')
  })

  it('Project { assignedTo } : périmètre d’un membre (accessibleProjectIds)', async () => {
    expectIndexed(planOf(await Project.find({ assignedTo: member }).select('_id').explain()), 'assignedTo_1')
  })

  it('Project { isArchived, updatedAt } : liste admin des projets actifs, triée par activité', async () => {
    const plan = planOf(
      await Project.find({ $or: [{ isArchived: false }, { isArchived: { $exists: false } }] })
        .sort({ updatedAt: -1 })
        .explain(),
    )
    expect(plan).toContain('isArchived_1_updatedAt_-1')
    expect(plan).not.toContain('COLLSCAN')
  })

  it('Document { project, uploadedAt } : documents d’un projet, du plus récent', async () => {
    expectIndexed(
      planOf(await Document.find({ project }).sort({ uploadedAt: -1 }).explain()),
      'project_1_uploadedAt_-1',
    )
  })

  it('ProjectUpdate { project, createdAt } : fil d’un projet, du plus récent', async () => {
    expectIndexed(
      planOf(await ProjectUpdate.find({ project }).sort({ createdAt: -1 }).explain()),
      'project_1_createdAt_-1',
    )
  })

  it('Task { assignee, dueDate } : tâches en retard / de la semaine d’une personne (espace de travail)', async () => {
    const now = new Date()
    expectIndexed(
      planOf(
        await Task.find({ assignee: member, status: { $ne: 'TERMINE' }, dueDate: { $lt: now, $ne: null } })
          .sort({ dueDate: 1 })
          .limit(10)
          .explain(),
      ),
      'assignee_1_dueDate_1',
    )
    expectIndexed(
      planOf(await Task.find({ assignee: member, status: { $ne: 'TERMINE' } }).explain()),
      'assignee_1_dueDate_1',
    )
  })

  it.each([
    ['Project', Project],
    ['Document', Document],
    ['ProjectUpdate', ProjectUpdate],
    ['Task', Task],
  ] as Array<[string, Model<any>]>)('%s : aucun index redondant (doublon ou préfixe d’un autre)', (_name, model) => {
    const plain = model.schema
      .indexes()
      .filter(([, options]) => !options?.unique && !options?.partialFilterExpression && !options?.sparse)
      .map(([keys]) => Object.entries(keys))
    for (const [i, a] of plain.entries()) {
      for (const [j, b] of plain.entries()) {
        if (i === j || a.length > b.length) continue
        const isPrefix = a.every(([key, dir], k) => b[k]?.[0] === key && b[k]?.[1] === dir)
        expect(isPrefix, `${JSON.stringify(a)} est un préfixe de ${JSON.stringify(b)}`).toBe(false)
      }
    }
  })
})
