import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import request from 'supertest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const authState = vi.hoisted(() => ({ user: null as Request['user'] | null }))

vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!authState.user) return res.status(401).json({ error: 'Unauthorized' })
    req.user = authState.user
    next()
  },
}))

let app: Express

beforeAll(async () => {
  await setupMongo()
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
  const { default: User } = await import('../models/User.js')
  const superAdmin = await User.create({
    email: 'super@test.local',
    name: 'Super',
    role: 'SUPER_ADMIN',
    passwordHash: 'x',
    twoFactorEnabled: true,
  })
  authState.user = { id: String(superAdmin._id), role: 'SUPER_ADMIN', email: 'super@test.local', name: 'Super' }
})

describe('champ project des leads CRM', () => {
  it('crée, modifie, filtre et renvoie le projet', async () => {
    const created = await request(app)
      .post('/api/admin/crm/leads')
      .send({ company: 'Domaine A', project: 'AUTRE' })
      .expect(201)
    expect(created.body.lead.project).toBe('AUTRE')

    await request(app).post('/api/admin/crm/leads').send({ company: 'Sans projet' }).expect(201)

    const filtered = await request(app).get('/api/admin/crm/leads?project=AUTRE').expect(200)
    expect(filtered.body.leads.map((l: { company: string }) => l.company)).toEqual(['Domaine A'])

    const all = await request(app).get('/api/admin/crm/leads').expect(200)
    expect(all.body.leads).toHaveLength(2)
    expect(all.body.leads.find((l: { company: string }) => l.company === 'Sans projet').project).toBe('')

    const patched = await request(app)
      .patch(`/api/admin/crm/leads/${created.body.lead._id}`)
      .send({ project: 'ARROW' })
      .expect(200)
    expect(patched.body.lead.project).toBe('ARROW')
  })

  it('refuse un projet hors liste', async () => {
    await request(app).post('/api/admin/crm/leads').send({ company: 'X', project: 'INCONNU' }).expect(400)
    const ok = await request(app).post('/api/admin/crm/leads').send({ company: 'Y' }).expect(201)
    await request(app).patch(`/api/admin/crm/leads/${ok.body.lead._id}`).send({ project: 'INCONNU' }).expect(400)
  })
})

describe('projet actif du CRM sur la file, le pipeline et le pilotage', () => {
  it('?project= restreint chaque vue ; une valeur inconnue est ignorée', async () => {
    const { default: Lead } = await import('../models/Lead.js')
    const past = new Date(Date.now() - 86_400_000)
    await Lead.create([
      { company: 'Galerie A', project: 'ARTOSERA', budget: 1000, nextActionAt: past },
      { company: 'Galerie B', project: 'ARTOSERA', budget: 2000 },
      { company: 'Lycée C', project: 'ARROW', budget: 5000, nextActionAt: past },
      { company: 'Sans projet', budget: 300 },
    ])
    const pipeline = async (query: string) =>
      (await request(app).get(`/api/admin/crm/pipeline${query}`).expect(200)).body.columns
        .flatMap((column: { leads: { company: string }[] }) => column.leads.map((lead) => lead.company))
        .sort()
    expect(await pipeline('?project=ARTOSERA')).toEqual(['Galerie A', 'Galerie B'])
    expect(await pipeline('?project=NONE')).toEqual(['Sans projet'])
    expect(await pipeline('?project=VIGNO')).toHaveLength(4)

    const worklist = (await request(app).get('/api/admin/crm/worklist?project=ARTOSERA').expect(200)).body
    expect(worklist.counts.overdue).toBe(1)
    const everyWorklist = (await request(app).get('/api/admin/crm/worklist').expect(200)).body
    expect(everyWorklist.counts.overdue).toBe(2)

    const budget = async (query: string) =>
      (await request(app).get(`/api/admin/crm/pilotage${query}`).expect(200)).body.revenue.declaredBudget
    expect(await budget('?project=ARTOSERA')).toBe(3000)
    expect(await budget('?project=ARROW')).toBe(5000)
    expect(await budget('')).toBe(8300)
    await request(app).get('/api/admin/crm/forecast?project=ARTOSERA').expect(200)
  })
})
