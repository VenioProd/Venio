import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import request from 'supertest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import mongoose from 'mongoose'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

// Recherche bornée, listes historiques plafonnées, pages à curseur et compteurs de la file de travail.

const authState = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!authState.user) return res.status(401).json({ error: 'Unauthorized' })
    req.user = authState.user
    next()
  },
}))

let app: Express
let Lead: typeof import('../models/Lead.js').default
let CRM_LIST_MAX_LEADS: number

beforeAll(async () => {
  await setupMongo()
  const routes = await import('../routes/admin/crm.js')
  CRM_LIST_MAX_LEADS = routes.CRM_LIST_MAX_LEADS
  Lead = (await import('../models/Lead.js')).default
  app = express()
  app.use(express.json())
  app.use('/api/admin/crm', routes.default)
})
afterAll(async () => {
  authState.user = null
  await teardownMongo()
})
beforeEach(async () => {
  await clearDb()
  const { default: User } = await import('../models/User.js')
  const admin = await User.create({
    email: 'super@test.local',
    name: 'Super',
    role: 'SUPER_ADMIN',
    passwordHash: 'x',
    twoFactorEnabled: true,
  })
  authState.user = { id: String(admin._id), role: 'SUPER_ADMIN', email: 'super@test.local', name: 'Super' }
})

async function bulkLeads(count: number, fields: (i: number) => Record<string, unknown> = () => ({})) {
  const now = Date.now()
  await Lead.collection.insertMany(
    Array.from({ length: count }, (_, i) => ({
      company: `Lead ${i}`,
      status: 'LEAD',
      archivedAt: null,
      createdAt: new Date(now - i * 1000),
      updatedAt: new Date(now - i * 1000),
      ...fields(i),
    })),
  )
}

describe('recherche GET /crm/leads?search=', () => {
  it('cherche dans les mêmes champs qu’avant, sans casse', async () => {
    await Lead.create([
      { company: 'École Supérieure Atlas' },
      { company: 'Beta', contactName: 'Marie ATLAS' },
      { company: 'Gamma', contacts: [{ name: 'X', email: 'x@atlas.fr' }] },
      { company: 'Delta', city: 'Atlasville' },
      { company: 'Epsilon', schoolGroup: 'Groupe Atlas' },
      { company: 'Zeta' },
    ])
    const res = await request(app).get('/api/admin/crm/leads').query({ search: 'atlas' }).expect(200)
    expect(res.body.leads.map((lead: { company: string }) => lead.company).sort()).toEqual([
      'Beta',
      'Delta',
      'Epsilon',
      'Gamma',
      'École Supérieure Atlas',
    ])
  })

  it('n’interprète pas la syntaxe des expressions régulières', async () => {
    await Lead.create([{ company: 'A+B (Conseil)' }, { company: 'AAB Conseil' }])
    const literal = await request(app).get('/api/admin/crm/leads').query({ search: 'A+B (' }).expect(200)
    expect(literal.body.leads.map((lead: { company: string }) => lead.company)).toEqual(['A+B (Conseil)'])
    // Motif catastrophique : traité comme du texte, réponse immédiate et vide.
    await request(app)
      .get('/api/admin/crm/leads')
      .query({ search: '(a+)+$' })
      .expect(200)
      .then((res) => expect(res.body.leads).toEqual([]))
  })

  it('renvoie les 50 fiches correspondantes les plus récentes par défaut, ?limit= jusqu’à 200', async () => {
    await bulkLeads(260)
    const byDefault = await request(app).get('/api/admin/crm/leads').query({ search: 'lead' }).expect(200)
    expect(byDefault.body.leads).toHaveLength(50)
    expect(byDefault.body.leads[0].company).toBe('Lead 0')
    expect(byDefault.body.truncated).toBe(true)

    const more = await request(app).get('/api/admin/crm/leads').query({ search: 'lead', limit: 500 }).expect(200)
    expect(more.body.leads).toHaveLength(200)

    const few = await request(app).get('/api/admin/crm/leads').query({ search: 'lead 25', limit: 5 }).expect(200)
    expect(few.body.leads.map((lead: { company: string }) => lead.company)).toEqual([
      'Lead 25',
      'Lead 250',
      'Lead 251',
      'Lead 252',
      'Lead 253',
    ])
  })

  it('respecte toujours le périmètre et les autres filtres', async () => {
    await Lead.create([
      { company: 'Atlas ouvert', status: 'LEAD' },
      { company: 'Atlas gagné', status: 'WON' },
      { company: 'Atlas archivé', archivedAt: new Date() },
    ])
    const res = await request(app).get('/api/admin/crm/leads').query({ search: 'atlas', status: 'LEAD' }).expect(200)
    expect(res.body.leads.map((lead: { company: string }) => lead.company)).toEqual(['Atlas ouvert'])
  })
})

describe('plafond des listes complètes', () => {
  it('sous le plafond : réponses inchangées, sans indicateur', async () => {
    await bulkLeads(3)
    const pipeline = await request(app).get('/api/admin/crm/pipeline').expect(200)
    expect(pipeline.body).not.toHaveProperty('truncated')
    expect(pipeline.body.columns.find((c: { status: string }) => c.status === 'LEAD').leads).toHaveLength(3)
    const list = await request(app).get('/api/admin/crm/leads').expect(200)
    expect(list.body).toEqual({ leads: expect.any(Array) })
    const worklist = await request(app).get('/api/admin/crm/worklist').expect(200)
    expect(worklist.body).not.toHaveProperty('truncated')
  })

  it('au-delà : les listes signalent les fiches restantes et la file inclut une relance au-delà du plafond', async () => {
    const overdue = new Date(Date.now() - 3 * 86_400_000)
    await bulkLeads(CRM_LIST_MAX_LEADS + 2, (i) => ({
      project: i === 0 ? 'ARTOSERA' : 'ARROW',
      extraInfo: { note: 'x'.repeat(50) },
      utm: { source: `s${i}` },
      ...(i === CRM_LIST_MAX_LEADS + 1 && { nextActionAt: overdue }),
    }))
    await bulkLeads(CRM_LIST_MAX_LEADS + 1, (i) => ({ company: `Archive ${i}`, archivedAt: new Date() }))

    const pipeline = await request(app).get('/api/admin/crm/pipeline').expect(200)
    const leads = pipeline.body.columns.flatMap((c: { leads: unknown[] }) => c.leads)
    expect(leads).toHaveLength(CRM_LIST_MAX_LEADS)
    expect(leads[0].company).toBe('Lead 0')
    expect(leads[0]).not.toHaveProperty('extraInfo')
    expect(leads[0]).not.toHaveProperty('utm')
    expect(pipeline.body).toMatchObject({ truncated: true, max: CRM_LIST_MAX_LEADS })

    const archives = await request(app).get('/api/admin/crm/leads').query({ archived: 'true' }).expect(200)
    expect(archives.body.leads).toHaveLength(CRM_LIST_MAX_LEADS)
    expect(archives.body.truncated).toBe(true)

    const pageQuery = { paged: 'true', limit: 2, sort: 'createdAt' }
    const pipelineQuery = { ...pageQuery, bucket: 'pipeline', status: 'LEAD', project: 'ARROW' }
    const leadPage = await request(app).get('/api/admin/crm/leads').query(pipelineQuery).expect(200)
    const companies = (rows: { company: string }[]) => rows.map((row) => row.company)
    expect(companies(leadPage.body.leads)).toEqual(['Lead 1', 'Lead 2'])
    expect(leadPage.body.nextCursor).toBeTruthy()
    const nextPage = await request(app)
      .get('/api/admin/crm/leads')
      .query({ ...pipelineQuery, cursor: leadPage.body.nextCursor })
      .expect(200)
    expect(companies(nextPage.body.leads)).toEqual(['Lead 3', 'Lead 4'])

    const archivePage = await request(app)
      .get('/api/admin/crm/leads')
      .query({ ...pageQuery, archived: 'true' })
      .expect(200)
    expect(companies(archivePage.body.leads)).toEqual(['Archive 0', 'Archive 1'])
    expect(archivePage.body.nextCursor).toBeTruthy()

    const worklist = await request(app).get('/api/admin/crm/worklist').expect(200)
    expect(companies(worklist.body.groups.overdue)).toEqual([`Lead ${CRM_LIST_MAX_LEADS + 1}`])
    const counters = await request(app).get('/api/admin/crm/worklist').query({ countsOnly: 'true' }).expect(200)
    expect(counters.body.groups).toEqual({ overdue: [], today: [], upcoming: [], drifting: [] })
    expect(counters.body.counts).toEqual(worklist.body.counts)
    expect(counters.body.counts.overdue).toBe(1)
  }, 60_000)
})

afterAll(() => mongoose.set('debug', false))
