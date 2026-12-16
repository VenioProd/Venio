import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import Project from '../models/Project.js'
import AuditLog from '../models/AuditLog.js'

/**
 * Lectures et écritures dont la garde back était plus lâche que l'écran
 * (audit centre de contrôle du 7 décembre 2026 : DASH-05, RBAC-03, RBAC-04).
 */
const state = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!state.user) return res.sendStatus(401)
    req.user = state.user
    next()
  },
}))

let app: Express
const users: Record<string, InstanceType<typeof User>> = {}
const ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'RH', 'COMMERCIAL', 'COMPTABLE', 'VIEWER', 'STAGIAIRE'] as const

function actAs(role: string) {
  const user = users[role]!
  state.user = { id: String(user._id), role: user.role, name: user.name, email: user.email } as Request['user']
}

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/dashboard', (await import('../routes/admin/dashboard.js')).default)
  app.use('/projects', (await import('../routes/admin/projects/portfolio.js')).default)
  app.use('/composer', (await import('../routes/admin/emailComposer.js')).default)
  app.use('/arrow', (await import('../routes/admin/arrowPilotage.js')).default)
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  state.user = null
  for (const role of ROLES) {
    users[role] = await User.create({
      role,
      name: role,
      email: `${role.toLowerCase()}@guards.test`,
      passwordHash: 'x',
      twoFactorEnabled: true,
    })
  }
})

describe('dashboard : leads chauds et pipeline réservés à view_crm', () => {
  beforeEach(async () => {
    await Lead.create({
      company: 'Acme',
      contactName: 'Ada',
      leadTemperature: 'CHAUD',
      status: 'DEMO',
      budget: 12000,
      assignedTo: users.STAGIAIRE!._id,
    })
  })

  it.each(['RH', 'COMPTABLE', 'VIEWER'])('%s ne reçoit ni lead chaud ni pipeline', async (role) => {
    actAs(role)
    const res = await request(app).get('/dashboard').expect(200)
    expect(res.body.hotLeads).toEqual([])
    expect(res.body.pipelineValue).toBeNull()
  })

  it.each(['COMMERCIAL', 'STAGIAIRE', 'ADMIN'])('%s les reçoit', async (role) => {
    actAs(role)
    const res = await request(app).get('/dashboard').expect(200)
    expect(res.body.hotLeads.map((l: { company: string }) => l.company)).toEqual(['Acme'])
    expect(res.body.pipelineValue).toBe(12000)
  })

  it('limite les deux lectures CRM du tableau de bord aux leads affectés de l’entité autorisée', async () => {
    const intern = users.STAGIAIRE!
    actAs('STAGIAIRE')
    state.user!.crmEntities = ['ARROW']
    const common = { assignedTo: intern._id, status: 'DEMO', leadTemperature: 'CHAUD' } as const
    await Lead.create([
      { ...common, company: 'Lead autorisé', entity: 'ARROW', budget: 1200 },
      { ...common, company: 'Lead archivé', entity: 'ARROW', budget: 2000, archivedAt: new Date() },
      { ...common, company: 'Autre entité', entity: 'VENIO', budget: 3000 },
      { ...common, company: 'Autre commercial', entity: 'ARROW', assignedTo: users.ADMIN!._id, budget: 6000 },
    ])
    const pulse = await request(app).get('/dashboard/pulse').expect(200)
    const full = await request(app).get('/dashboard').expect(200)
    expect(pulse.body.pipelineValue).toBe(1200)
    expect(full.body.pipelineValue).toBe(1200)
    expect(full.body.hotLeads.map((lead: { company: string }) => lead.company)).toEqual(['Lead autorisé'])
  })

  it('suit les dérogations : view_crm retiré à un commercial', async () => {
    await User.updateOne({ _id: users.COMMERCIAL!._id }, { deniedPermissions: ['view_crm'] })
    actAs('COMMERCIAL')
    const res = await request(app).get('/dashboard').expect(200)
    expect(res.body.pipelineValue).toBeNull()
    expect(res.body.hotLeads).toEqual([])
  })
})

it('retire les montants et leurs signaux du portefeuille sans view_billing', async () => {
  const hr = users.RH!
  const project = await Project.create({
    name: 'Projet affecté',
    client: users.ADMIN!._id,
    assignedTo: hr._id,
    budget: { amount: 1000, currency: 'EUR' },
    billing: { amountInvoiced: 2000, billingStatus: 'PARTIEL' },
  })
  actAs('RH')
  const restricted = await request(app).get('/projects/overview').expect(200)
  const item = restricted.body.items.find((row: { _id: string }) => row._id === String(project._id))
  expect(item).toMatchObject({ budget: null, budgetPct: null })
  expect(item.risks).not.toContainEqual(expect.objectContaining({ code: 'BUDGET_OVER' }))
  expect(restricted.body.pulse.budget).toBeNull()

  actAs('SUPER_ADMIN')
  const allowed = await request(app).get('/projects/overview').expect(200)
  expect(allowed.body.items[0].budget).toMatchObject({ amount: 1000, invoiced: 2000 })
})

describe('envoi groupé : la liste des destinataires suit la garde de l’envoi', () => {
  it.each(['MANAGER', 'COMMERCIAL', 'COMPTABLE', 'VIEWER', 'STAGIAIRE'])('%s : 403', async (role) => {
    actAs(role)
    const res = await request(app).get('/composer/recipients').expect(403)
    expect(res.body.admins).toBeUndefined()
    expect(res.body.clients).toBeUndefined()
  })

  it.each(['SUPER_ADMIN', 'ADMIN', 'RH'])('%s : 200', async (role) => {
    actAs(role)
    const res = await request(app).get('/composer/recipients').expect(200)
    expect(res.body.admins.length).toBe(ROLES.length)
  })
})

describe('pilotage Arrow : modification réservée à edit_projects et tracée', () => {
  const patch = () =>
    request(app)
      .patch('/arrow')
      .send({ section: 'goals', values: ['Objectif unique'] })

  it.each(['VIEWER', 'RH', 'COMPTABLE', 'STAGIAIRE', 'COMMERCIAL'])('%s lit mais ne modifie pas', async (role) => {
    actAs(role)
    await request(app).get('/arrow').expect(200)
    await patch().expect(403)
    actAs('SUPER_ADMIN')
    const current = await request(app).get('/arrow').expect(200)
    expect(current.body.goals).not.toEqual(['Objectif unique'])
  })

  it('un manager modifie, et la modification est journalisée', async () => {
    actAs('MANAGER')
    const res = await patch().expect(200)
    expect(res.body.goals).toEqual(['Objectif unique'])
    const entry = await AuditLog.findOne({ action: 'ARROW_PILOTAGE_UPDATE' }).lean()
    expect(entry).toMatchObject({ userId: users.MANAGER!._id })
    expect(entry!.metadata).toMatchObject({ after: { goals: ['Objectif unique'] } })
  })
})
