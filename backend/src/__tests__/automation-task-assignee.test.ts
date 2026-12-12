// Les rappels de tâches lisent le champ `assignee` du modèle Task (et non
// `assignedTo`, qui n'existe que sur Project et Lead) : sans ce champ, aucun
// rappel ne partait et l'alerte « non assignées » signalait toutes les tâches.
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

vi.mock('../lib/notifications.js', () => ({ createNotification: vi.fn().mockResolvedValue(null) }))
vi.mock('../lib/email.js', () => ({ sendTaskReminderEmail: vi.fn().mockResolvedValue(undefined) }))

import User from '../models/User.js'
import Project from '../models/Project.js'
import Task from '../models/Task.js'
import '../models/Lead.js'
import '../models/BillingDocument.js'
import { createNotification } from '../lib/notifications.js'
import { sendTaskReminderEmail } from '../lib/email.js'
import { getAutomation } from '../automation/registry.js'
import { buildContext } from '../automation/engine.js'
import { register as registerDeadline } from '../automation/jobs/taskDeadlineReminders.js'
import { register as registerOverdue } from '../automation/jobs/taskOverdueEscalation.js'
import { register as registerUnassigned } from '../automation/jobs/taskUnassignedAlert.js'
import { register as registerDigest } from '../automation/jobs/zeroOversightDigest.js'

beforeAll(async () => {
  await setupMongo()
  registerDeadline()
  registerOverdue()
  registerUnassigned()
  registerDigest()
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  vi.clearAllMocks()
})

let seq = 0
async function user(role: import('../types/enums.js').UserRole, name: string) {
  seq += 1
  return User.create({ email: `u${seq}@venio.test`, passwordHash: 'x', role, name })
}

async function fixture() {
  const admin = await user('SUPER_ADMIN', 'Admin')
  const dev = await user('ADMIN', 'Dev')
  const client = await user('CLIENT', 'Client')
  const project = await Project.create({ name: 'Site', client: client._id, assignedTo: admin._id })
  return { admin, dev, client, project }
}

const run = (key: string) => {
  const def = getAutomation(key)
  if (!def) throw new Error(`automation ${key} absente`)
  return def.execute({ ...buildContext(), settings: null as never })
}

describe('jobs de tâches : champ assignee', () => {
  it('task.deadline_reminders prévient la personne assignée', async () => {
    const { admin, dev, project } = await fixture()
    await Task.create({
      project: project._id,
      title: 'Maquette',
      assignee: dev._id,
      dueDate: new Date(Date.now() + 24 * 3600_000),
      createdBy: admin._id,
    })
    const result = await run('task.deadline_reminders')
    expect(result.recipientsNotified).toEqual([dev._id.toString()])
    expect(sendTaskReminderEmail).toHaveBeenCalledWith(
      expect.objectContaining({ to: dev.email, taskTitle: 'Maquette' }),
    )
  })

  it('task.overdue_escalation prévient la personne assignée puis le responsable du projet', async () => {
    const { admin, dev, project } = await fixture()
    await Task.create({
      project: project._id,
      title: 'Recette',
      assignee: dev._id,
      dueDate: new Date(Date.now() - 5 * 24 * 3600_000),
      createdBy: admin._id,
    })
    const result = await run('task.overdue_escalation')
    expect(result.recipientsNotified).toEqual([dev._id.toString(), admin._id.toString()])
    expect(vi.mocked(createNotification).mock.calls[1][0]).toMatchObject({
      message: expect.stringContaining('assignee a Dev'),
    })
  })

  it('task.unassigned_alert ne signale que les tâches sans assigné ou sans échéance', async () => {
    const { admin, dev, project } = await fixture()
    const base = { project: project._id, createdBy: admin._id }
    await Task.create({ ...base, title: 'complète', assignee: dev._id, dueDate: new Date() })
    await Task.create({ ...base, title: 'sans assigné', dueDate: new Date() })
    await Task.create({ ...base, title: 'sans échéance', assignee: dev._id })
    const result = await run('task.unassigned_alert')
    expect(result.details).toMatchObject({ tasksFound: 2 })
    const message = vi.mocked(createNotification).mock.calls[0][0].message as string
    expect(message).toContain('"sans assigné" — pas d\'assigné')
    expect(message).toContain('"sans échéance" — pas de deadline')
    expect(message).not.toContain('complète')
  })

  it('digest.zero_oversight_morning_routine liste les tâches en retard de la personne assignée', async () => {
    const { admin, dev, project } = await fixture()
    await Task.create({
      project: project._id,
      title: 'Retard',
      assignee: dev._id,
      dueDate: new Date(Date.now() - 3 * 24 * 3600_000),
      createdBy: admin._id,
    })
    await run('digest.zero_oversight_morning_routine')
    const toDev = vi
      .mocked(createNotification)
      .mock.calls.map((c) => c[0])
      .find((n) => String(n.recipient) === dev._id.toString())
    expect(toDev?.message).toContain('Retard')
  })
})
