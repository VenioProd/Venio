import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import request from 'supertest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { asReqUser, resetCrmSettings, seedTeam, type Team, type TeamMember } from './crm-routes-helpers.js'

/**
 * Admin CRM : liste des logiciels (réglages + /lead-options), dernier commentaire joint à la liste,
 * validation des champs écoles sur la fiche.
 */

const authState = vi.hoisted(() => ({ user: null as Request['user'] | null }))

vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!authState.user) return res.status(401).json({ error: 'Unauthorized' })
    req.user = authState.user
    next()
  },
}))

let app: Express
let team: Team
let Lead: typeof import('../models/Lead.js').default
let Interaction: typeof import('../models/Interaction.js').default

const as = (member: TeamMember | null) => {
  authState.user = member ? asReqUser(member) : null
}

beforeAll(async () => {
  await setupMongo()
  Lead = (await import('../models/Lead.js')).default
  Interaction = (await import('../models/Interaction.js')).default
  const { default: crmRoutes } = await import('../routes/admin/crm.js')
  app = express()
  app.use(express.json())
  app.use('/api/admin/crm', crmRoutes)
})
afterAll(async () => {
  authState.user = null
  await teardownMongo()
})
beforeEach(async () => {
  await clearDb()
  team = await seedTeam()
  await resetCrmSettings()
  as(team.admin)
})

describe('logiciels proposés', () => {
  it('expose la liste par défaut puis la liste réglée, nettoyée', async () => {
    const initial = await request(app).get('/api/admin/crm/lead-options').expect(200)
    expect(initial.body.softwareOptions).toContain('Net-Yparéo')
    expect(initial.body.softwareOptions).toContain('Autre')

    const saved = await request(app)
      .patch('/api/admin/crm/settings')
      .send({ softwareOptions: [' Moodle ', 'Moodle', 'Maison'] })
      .expect(200)
    expect(saved.body.settings.softwareOptions).toEqual(['Moodle', 'Maison'])
    const after = await request(app).get('/api/admin/crm/lead-options').expect(200)
    expect(after.body.softwareOptions).toEqual(['Moodle', 'Maison'])
  })

  it('refuse une liste mal formée', async () => {
    const res = await request(app).patch('/api/admin/crm/settings').send({ softwareOptions: 'Moodle' })
    expect(res.status).toBe(400)
    expect(res.body.field).toBe('softwareOptions')
    const tooLong = await request(app)
      .patch('/api/admin/crm/settings')
      .send({ softwareOptions: ['x'.repeat(61)] })
    expect(tooLong.status).toBe(400)
  })
})

describe('liste des leads', () => {
  it('joint le dernier commentaire de chaque lead, sans toucher aux notes', async () => {
    const [a, b] = await Lead.create([
      { company: 'A', notes: 'notes A', city: 'Lyon' },
      { company: 'B', city: 'Paris' },
    ])
    await Interaction.create([
      { subjectType: 'LEAD', subjectId: a._id, kind: 'NOTE', body: 'ancien', occurredAt: new Date('2026-11-01') },
      { subjectType: 'LEAD', subjectId: a._id, kind: 'NOTE', body: 'récent', occurredAt: new Date('2026-11-20') },
      { subjectType: 'LEAD', subjectId: a._id, kind: 'CALL', body: 'appel', occurredAt: new Date('2026-11-25') },
    ])
    const res = await request(app).get('/api/admin/crm/leads').expect(200)
    const byName = Object.fromEntries(res.body.leads.map((lead: { company: string }) => [lead.company, lead]))
    expect(byName.A.lastComment).toMatchObject({ body: 'récent' })
    expect(byName.A.notes).toBe('notes A')
    expect(byName.B.lastComment).toBeNull()
    expect(String(b._id)).toBe(byName.B._id)

    const lyon = await request(app).get('/api/admin/crm/leads?city=lyon').expect(200)
    expect(lyon.body.leads.map((lead: { company: string }) => lead.company)).toEqual(['A'])
  })
})

describe('fiche', () => {
  it('enregistre les champs écoles et refuse un logiciel hors liste', async () => {
    const lead = await Lead.create({ company: 'École' })
    const ok = await request(app)
      .patch(`/api/admin/crm/leads/${lead._id}`)
      .send({
        city: 'Lille',
        schoolGroup: 'Omnes',
        studentCount: '320',
        currentSoftware: ['Pronote'],
        trialEndsAt: '2027-02-01',
      })
    expect(ok.status).toBe(200)
    const stored = await Lead.findById(lead._id).lean()
    expect(stored).toMatchObject({
      city: 'Lille',
      schoolGroup: 'Omnes',
      studentCount: 320,
      currentSoftware: ['Pronote'],
    })
    expect(stored!.trialEndsAt).toBeInstanceOf(Date)

    const bad = await request(app)
      .patch(`/api/admin/crm/leads/${lead._id}`)
      .send({ currentSoftware: ['Excel'] })
    expect(bad.status).toBe(400)
  })
})
