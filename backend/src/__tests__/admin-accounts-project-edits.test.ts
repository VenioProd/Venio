import express, { type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { afterAll, beforeAll, expect, it, vi } from 'vitest'
import { parse } from 'csv-parse/sync'
import User from '../models/User.js'
import Project from '../models/Project.js'
import clientRoutes from '../routes/admin/clients/index.js'
import projectRoutes from '../routes/admin/projects/core.js'
import { setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const auth = vi.hoisted(() => ({ user: undefined as Request['user'] }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, _res: Response, next: NextFunction) => {
    req.user = auth.user
    next()
  },
}))

const app = express()
app.use(express.json())
app.use('/clients', clientRoutes)
app.use('/projects', projectRoutes)

beforeAll(setupMongo)
afterAll(teardownMongo)

it('exporte tous les comptes filtrés dans le même périmètre que la liste', async () => {
  const [owner, other] = await User.create(
    ['owner', 'other'].map((name) => ({
      name,
      email: name + '@test.local',
      role: 'ADMIN' as const,
      passwordHash: 'x',
      twoFactorEnabled: true,
    })),
  )
  auth.user = { id: String(owner!._id), role: 'ADMIN', email: owner!.email, name: owner!.name }
  const names = Array.from({ length: 14 }, (_, i) => 'Acme+ ' + String(i).padStart(2, '0'))
  await User.insertMany(
    [...names, 'Acme+ autre responsable', 'Acme+ en pause', 'Acme+ critique', 'Acme sans signe'].map((name, i) => ({
      name,
      email: 'account-' + i + '@test.local',
      role: 'CLIENT',
      passwordHash: 'x',
      ownerAdminId: i === 14 ? other!._id : owner!._id,
      status: i === 15 ? 'EN_PAUSE' : 'ACTIF',
      healthStatus: i === 16 ? 'CRITIQUE' : 'BON',
    })),
  )
  const query = { q: 'Acme+', status: 'ACTIF', health: 'BON', sort: 'name_asc', limit: 12, page: 1 }
  const listed = await request(app).get('/clients').query(query).expect(200)
  const exported = await request(app).get('/clients/export.csv').query(query).expect(200)
  const rows: string[][] = parse(exported.text, { bom: true, delimiter: ';', from_line: 2 })
  expect(rows.map(([name]) => name)).toEqual(names)
  expect(listed.body.meta.total).toBe(rows.length)
  expect(listed.body.data.clients.map((client: { name: string }) => client.name)).toEqual(names.slice(0, 12))

  const forbiddenOwner = await request(app)
    .get('/clients/export.csv')
    .query({ owner: String(other!._id) })
    .expect(200)
  expect(parse(forbiddenOwner.text, { bom: true, delimiter: ';', from_line: 2 })).toEqual([])
})

it('relit les droits sur les comptes sélectionnés à la demande du CSV', async () => {
  const makeAdmin = (name: string) =>
    User.create({ name, email: name + '@test.local', role: 'ADMIN', passwordHash: 'x' })
  const [owner, newOwner] = await Promise.all([makeAdmin('first-owner'), makeAdmin('new-owner')])
  auth.user = { id: String(owner._id), role: 'ADMIN', email: owner.email, name: owner.name }
  const [kept, moved] = await User.create(
    ['Conservé', 'Réaffecté'].map((name, i) => ({
      name,
      email: `selection-${i}@test.local`,
      role: 'CLIENT' as const,
      passwordHash: 'x',
      ownerAdminId: owner._id,
    })),
  )
  await User.updateOne({ _id: moved._id }, { ownerAdminId: newOwner._id })
  const { text } = await request(app)
    .post('/clients/export.csv')
    .send({ ids: [kept._id, moved._id] })
    .expect(200)
  const rows: string[][] = parse(text, { bom: true, delimiter: ';', from_line: 2 })
  expect(rows.map(([name]) => name)).toEqual(['Conservé'])
})

it('rejette deux mises à jour concurrentes portant la même version du projet', async () => {
  const actor = await User.create({
    name: 'Super admin',
    email: 'super@test.local',
    role: 'SUPER_ADMIN',
    passwordHash: 'x',
    twoFactorEnabled: true,
  })
  auth.user = { id: String(actor._id), role: 'SUPER_ADMIN', email: actor.email, name: actor.name }
  const project = await Project.create({ name: 'Projet initial', client: actor._id })
  const results = await Promise.all(
    ['Description A', 'Description B'].map((description) =>
      request(app)
        .patch('/projects/' + project._id)
        .send({ description, updatedAt: project.updatedAt }),
    ),
  )
  expect(results.map((result) => result.status).sort()).toEqual([200, 409])
  const winner = results.find((result) => result.status === 200)!.body.project
  expect(winner.updatedAt).not.toEqual(project.updatedAt.toISOString())
  expect((await Project.findById(project._id))?.description).toBe(winner.description)
})
