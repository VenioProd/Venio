import { vi, afterEach, afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import betaRoutes from '../routes/admin/beta/index.js'
import User from '../models/User.js'
import DevProject from '../models/DevProject.js'
import BetaTester from '../models/BetaTester.js'
import { hashBetaTesterToken } from '../lib/beta/tokens.js'

let app: Express
let adminCookie: string
let viewerCookie: string
let commercialCookie: string
let projectId: string

async function cookieFor(userId: string): Promise<string> {
  const { token } = await createSession(userId)
  return `venio_session=${token}`
}

function createCampaign(cookie = adminCookie, body: Record<string, unknown> = {}) {
  return request(app)
    .post('/api/admin/beta/campaigns')
    .set('Cookie', cookie)
    .send({ devProject: projectId, name: 'Recette du site', ...body })
}

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/admin/beta', betaRoutes)
})
afterAll(teardownMongo)

beforeEach(async () => {
  await clearDb()
  const passwordHash = await bcrypt.hash('test', 4)
  const [admin, viewer, commercial] = await User.create([
    { name: 'Admin', email: 'admin@example.test', passwordHash, role: 'ADMIN' },
    { name: 'Viewer', email: 'viewer@example.test', passwordHash, role: 'VIEWER' },
    { name: 'Commercial', email: 'com@example.test', passwordHash, role: 'COMMERCIAL' },
  ])
  ;[adminCookie, viewerCookie, commercialCookie] = await Promise.all([
    cookieFor(String(admin._id)),
    cookieFor(String(viewer._id)),
    cookieFor(String(commercial._id)),
  ])
  const project = await DevProject.create({ key: 'VNO', name: 'Venio', createdBy: admin._id })
  projectId = String(project._id)
})

describe('acces a l espace beta', () => {
  it('refuse un visiteur sans session', async () => {
    await request(app).get('/api/admin/beta/campaigns').expect(401)
  })

  it('refuse un role sans permission beta', async () => {
    await request(app).get('/api/admin/beta/campaigns').set('Cookie', commercialCookie).expect(403)
  })

  it('laisse un lecteur consulter les campagnes', async () => {
    await request(app).get('/api/admin/beta/campaigns').set('Cookie', viewerCookie).expect(200)
  })

  it('interdit au lecteur d ouvrir une campagne', async () => {
    await createCampaign(viewerCookie).expect(403)
  })
})

describe('campagnes', () => {
  it('pagine sans doublon et applique le statut avant la pagination', async () => {
    const { default: BetaCampaign } = await import('../models/BetaCampaign.js')
    const { body } = await createCampaign().expect(201)
    await BetaCampaign.insertMany(
      Array.from({ length: 25 }, (_, i) => ({
        devProject: projectId,
        name: 'Campagne ' + i,
        createdBy: body.campaign.createdBy,
      })),
    )
    const list = (q: string) =>
      request(app)
        .get('/api/admin/beta/campaigns?' + q)
        .set('Cookie', viewerCookie)
    const first = await list('page=1&status=DRAFT').expect(200)
    const last = await list('page=2&status=DRAFT').expect(200)
    expect(first.body.hasNext).toBe(true)
    expect(last.body.hasNext).toBe(false)
    expect(last.body.campaigns).toHaveLength(1)
    expect(new Set([...first.body.campaigns, ...last.body.campaigns].map((c) => c._id)).size).toBe(26)
    expect((await list('page=1&status=CLOSED')).body.campaigns).toHaveLength(0)
    await list('page=-1').expect(400)
  })

  it('recherche sur toutes les pages et renvoie seulement les projets des campagnes', async () => {
    const { default: BetaCampaign } = await import('../models/BetaCampaign.js')
    const { body } = await createCampaign(adminCookie, { name: '[CRM] Échéance 10' }).expect(201)
    const createdBy = body.campaign.createdBy
    const [other] = await DevProject.create([
      { key: 'ALT', name: 'École', createdBy },
      { key: 'HID', name: 'Sans campagne', createdBy },
    ])
    await BetaCampaign.insertMany([
      { name: '[CRM] Échéance 2', devProject: projectId, status: 'CLOSED', createdBy },
      ...Array.from({ length: 25 }, (_, i) => ({ name: 'Autre ' + i, devProject: other._id, createdBy })),
    ])
    const list = (query: Record<string, string>) =>
      request(app)
        .get('/api/admin/beta/campaigns')
        .query({ page: 1, ...query })
        .set('Cookie', viewerCookie)
        .expect(200)
    const result = await list({ q: '[crm] echeance', sort: 'name' })
    expect(result.body.projects.map((p: { key: string }) => p.key)).toEqual(['ALT', 'VNO'])
    expect(result.body.campaigns.map((c: { name: string }) => c.name)).toEqual([
      '[CRM] Échéance 2',
      '[CRM] Échéance 10',
    ])
    expect(result.body.totals).toEqual({ all: 2, DRAFT: 1, CLOSED: 1, RUNNING: 0 })
    expect((await list({ q: '.*' })).body.totals.all).toBe(0)
    expect((await list({ q: 'ecole' })).body.totals.all).toBe(25)
    expect((await list({ q: 'ALT', devProject: projectId })).body.totals.all).toBe(0)
    const scoped = await list({ devProject: projectId, status: 'CLOSED' })
    expect(scoped.body.totals).toEqual(result.body.totals)
    expect(scoped.body.campaigns).toHaveLength(1)
    expect((await list({ sort: 'oldest' })).body.campaigns[0]._id).toBe(body.campaign._id)
  })

  it('compte chaque démarche validée une seule fois et filtre les retours ouverts avant pagination', async () => {
    const { default: BetaScenario } = await import('../models/BetaScenario.js')
    const { default: BetaRun } = await import('../models/BetaRun.js')
    const { default: BetaCampaign } = await import('../models/BetaCampaign.js')
    const { body } = await createCampaign().expect(201)
    const campaign = body.campaign._id
    const user = body.campaign.createdBy
    const tester = (await BetaTester.create({ campaign, name: 'A', email: 'a@example.test', tokenHash: 'fake' }))._id
    const scenarios = await BetaScenario.insertMany(
      ['OK', 'OK', 'OK', 'OK', 'OK', 'OK', 'OK', 'TO_RETEST'].map((summaryStatus, i) => ({
        campaign,
        number: i + 1,
        identifier: 'BETA-' + (i + 1),
        title: 'Démarche ' + i,
        summaryStatus,
        archivedAt: i === 5 ? new Date() : null,
      })),
    )
    const vote = (index: number, verdict: string, status = 'OPEN', second = false) => ({
      campaign,
      scenario: scenarios[index]._id,
      verdict,
      status,
      ...(second ? { tester } : { user }),
    })
    await BetaRun.insertMany([
      vote(0, 'WORKS'),
      vote(0, 'WORKS', 'OPEN', true),
      vote(1, 'BLOCKED'),
      vote(2, 'WORKS', 'REJECTED'),
      vote(3, 'BROKEN', 'FIXED'),
      vote(4, 'WORKS'),
      vote(4, 'TO_OPTIMIZE', 'ACKNOWLEDGED', true),
      vote(5, 'WORKS'),
      vote(6, 'WORKS'),
      vote(6, 'BROKEN', 'REJECTED', true),
      vote(7, 'WORKS'),
    ])
    await BetaCampaign.insertMany(
      Array.from({ length: 25 }, (_, i) => ({
        devProject: projectId,
        name: 'Brouillon ' + i,
        createdBy: user,
      })),
    )
    const res = await request(app)
      .get('/api/admin/beta/campaigns?page=1&open=1')
      .set('Cookie', viewerCookie)
      .expect(200)
    expect(res.body.totals.all).toBe(1)
    expect(res.body.campaigns[0].counts).toEqual({ scenarios: 7, validated: 2, openFindings: 2, testers: 1 })
    expect(res.body.hasNext).toBe(false)
    const legacy = await request(app).get('/api/admin/beta/campaigns').set('Cookie', viewerCookie).expect(200)
    expect(legacy.body.campaigns).toHaveLength(26)
    expect(legacy.body).not.toHaveProperty('projects')
    expect(legacy.body.campaigns[0].counts).not.toHaveProperty('validated')
  })

  it('ouvre une campagne rattachee a un projet dev', async () => {
    const res = await createCampaign().expect(201)
    expect(res.body.campaign.name).toBe('Recette du site')
    expect(res.body.campaign.status).toBe('DRAFT')
  })

  it('refuse une campagne sans projet dev existant', async () => {
    await createCampaign(adminCookie, { devProject: '507f1f77bcf86cd799439011' }).expect(400)
  })

  it('refuse un identifiant de projet qui n en est pas un', async () => {
    await createCampaign(adminCookie, { devProject: 'pas-un-id' }).expect(400)
  })

  it('refuse une campagne sans nom', async () => {
    await createCampaign(adminCookie, { name: '   ' }).expect(400)
  })
})

describe('demarches a tester', () => {
  it('numerote les demarches dans l ordre de creation', async () => {
    const { body } = await createCampaign()
    const id = body.campaign._id
    const first = await request(app)
      .post(`/api/admin/beta/campaigns/${id}/scenarios`)
      .set('Cookie', adminCookie)
      .send({ title: 'Demander un devis' })
      .expect(201)
    const second = await request(app)
      .post(`/api/admin/beta/campaigns/${id}/scenarios`)
      .set('Cookie', adminCookie)
      .send({ title: 'Creer un compte' })
      .expect(201)
    expect(first.body.scenario.identifier).toBe('BETA-1')
    expect(second.body.scenario.identifier).toBe('BETA-2')
  })

  it('conserve les etapes guidees dans l ordre', async () => {
    const { body } = await createCampaign()
    const res = await request(app)
      .post(`/api/admin/beta/campaigns/${body.campaign._id}/scenarios`)
      .set('Cookie', adminCookie)
      .send({
        title: 'Demander un devis',
        steps: [
          { instruction: 'Ouvrir /devis', expected: 'Le formulaire s affiche' },
          { instruction: 'Valider', expected: 'Un accuse arrive' },
        ],
      })
      .expect(201)
    expect(res.body.scenario.steps).toHaveLength(2)
    expect(res.body.scenario.steps[0].order).toBe(1)
    expect(res.body.scenario.steps[1].order).toBe(2)
  })
})

describe('invitation des testeurs', () => {
  function invite(campaignId: string, email = 'lea@example.test') {
    return request(app)
      .post(`/api/admin/beta/campaigns/${campaignId}/testers`)
      .set('Cookie', adminCookie)
      .send({ name: 'Lea', email })
  }

  it('rend le lien une seule fois, a la creation', async () => {
    const { body } = await createCampaign()
    const res = await invite(body.campaign._id).expect(201)
    expect(res.body.token).toMatch(/^[A-Za-z0-9_-]{43}$/)

    const stored = await BetaTester.findById(res.body.tester._id)
    expect(stored!.tokenHash).toBe(hashBetaTesterToken(res.body.token))

    const listed = await request(app)
      .get(`/api/admin/beta/campaigns/${body.campaign._id}`)
      .set('Cookie', adminCookie)
      .expect(200)
    expect(JSON.stringify(listed.body)).not.toContain(res.body.token)
    expect(JSON.stringify(listed.body)).not.toContain(stored!.tokenHash)
  })

  it('refuse d inviter deux fois la meme adresse', async () => {
    const { body } = await createCampaign()
    await invite(body.campaign._id).expect(201)
    await invite(body.campaign._id).expect(409)
  })

  it('refuse une adresse invalide', async () => {
    const { body } = await createCampaign()
    await invite(body.campaign._id, 'pas-une-adresse').expect(400)
  })

  it('revoque un lien sans supprimer les retours du testeur', async () => {
    const { body } = await createCampaign()
    const invited = await invite(body.campaign._id).expect(201)
    await request(app)
      .post(`/api/admin/beta/testers/${invited.body.tester._id}/revoke`)
      .set('Cookie', adminCookie)
      .expect(200)
    const stored = await BetaTester.findById(invited.body.tester._id)
    expect(stored!.revokedAt).toBeInstanceOf(Date)
  })

  it('regenere un lien en invalidant le precedent', async () => {
    const { body } = await createCampaign()
    const invited = await invite(body.campaign._id).expect(201)
    const rotated = await request(app)
      .post(`/api/admin/beta/testers/${invited.body.tester._id}/rotate`)
      .set('Cookie', adminCookie)
      .expect(200)
    expect(rotated.body.token).not.toBe(invited.body.token)
    const stored = await BetaTester.findById(invited.body.tester._id)
    expect(stored!.tokenHash).toBe(hashBetaTesterToken(rotated.body.token))
    expect(stored!.tokenHash).not.toBe(hashBetaTesterToken(invited.body.token))
  })

  // Audit parcours B1 : l'échéance des liens était figée à l'invitation.
  it('prolonge les liens testeurs quand la campagne est prolongee', async () => {
    const firstEnd = new Date(Date.now() + 2 * 86400_000)
    const { body } = await createCampaign(adminCookie, { endsAt: firstEnd.toISOString() })
    const invited = await invite(body.campaign._id).expect(201)
    expect(new Date(invited.body.tester.expiresAt).getTime()).toBe(firstEnd.getTime())

    const newEnd = new Date(Date.now() + 20 * 86400_000)
    await request(app)
      .patch(`/api/admin/beta/campaigns/${body.campaign._id}`)
      .set('Cookie', adminCookie)
      .send({ endsAt: newEnd.toISOString() })
      .expect(200)
    expect((await BetaTester.findById(invited.body.tester._id))!.expiresAt!.getTime()).toBe(newEnd.getTime())

    // Sans date de fin, un mois glissant à partir de maintenant.
    await request(app)
      .patch(`/api/admin/beta/campaigns/${body.campaign._id}`)
      .set('Cookie', adminCookie)
      .send({ endsAt: null })
      .expect(200)
    const open = (await BetaTester.findById(invited.body.tester._id))!.expiresAt!.getTime()
    expect(open).toBeGreaterThan(Date.now() + 29 * 86400_000)
  })

  it('un lien renouvele suit l echeance actuelle de la campagne', async () => {
    const { body } = await createCampaign()
    const invited = await invite(body.campaign._id).expect(201)
    // Lien expiré (campagne sans date de fin, invitation ancienne).
    await BetaTester.updateOne({ _id: invited.body.tester._id }, { $set: { expiresAt: new Date(Date.now() - 1000) } })
    const rotated = await request(app)
      .post(`/api/admin/beta/testers/${invited.body.tester._id}/rotate`)
      .set('Cookie', adminCookie)
      .expect(200)
    expect(new Date(rotated.body.tester.expiresAt).getTime()).toBeGreaterThan(Date.now() + 29 * 86400_000)
  })

  it('interdit au lecteur d inviter', async () => {
    const { body } = await createCampaign()
    await request(app)
      .post(`/api/admin/beta/campaigns/${body.campaign._id}/testers`)
      .set('Cookie', viewerCookie)
      .send({ name: 'Lea', email: 'lea@example.test' })
      .expect(403)
  })

  it('refuse la réouverture expirée puis réactive le lien avec une échéance future', async () => {
    const { resolveBetaTester } = await import('../lib/beta/testerAuth.js')
    const {
      body: { campaign },
    } = await createCampaign(adminCookie, { endsAt: '2020-01-01' })
    const invited = await invite(campaign._id).expect(201)
    const open = (endsAt?: string) =>
      request(app)
        .patch('/api/admin/beta/campaigns/' + campaign._id)
        .set('Cookie', adminCookie)
        .send({ status: 'RUNNING', endsAt })
    await open().expect(400)
    await open('incorrect').expect(400)
    expect(await resolveBetaTester(invited.body.token)).toBeNull()
    await open(new Date(Date.now() + 86400000).toISOString()).expect(200)
    expect(await resolveBetaTester(invited.body.token)).toBeTruthy()
  })
})

describe('comptes de test en ligne', () => {
  const data = {
    profile: 'Médecin',
    url: 'https://demo.example.org/login',
    login: 'testeur',
    password: ' exemple fictif ',
  }
  beforeEach(() => {
    vi.stubEnv('ENCRYPTION_KEY', 'a'.repeat(64))
  })
  afterEach(() => {
    vi.unstubAllEnvs()
  })
  async function path() {
    const { body } = await createCampaign().expect(201)
    return '/api/admin/beta/campaigns/' + body.campaign._id + '/accounts'
  }
  it('isole les profils par campagne et réserve les changements aux gestionnaires', async () => {
    const base = await path()
    const other = await path()
    await request(app).post(base).set('Cookie', viewerCookie).send(data).expect(403)
    const { body } = await request(app).post(base).set('Cookie', adminCookie).send(data).expect(201)
    const id = body._id
    expect(body).toEqual({ _id: expect.any(String) })
    await request(app)
      .get(base)
      .set('Cookie', viewerCookie)
      .expect(200, { accounts: [{ ...data, _id: id }] })
    await request(app).get(other).set('Cookie', adminCookie).expect(200, { accounts: [] })
    await request(app)
      .put(other + '/' + id)
      .set('Cookie', adminCookie)
      .send(data)
      .expect(404)
    await request(app)
      .delete(other + '/' + id)
      .set('Cookie', adminCookie)
      .expect(404)
    const changed = { ...data, password: 'autre exemple' }
    await request(app)
      .put(base + '/' + id)
      .set('Cookie', adminCookie)
      .send(changed)
      .expect(200)
    await request(app)
      .get(base)
      .set('Cookie', adminCookie)
      .expect(200, { accounts: [{ ...changed, _id: id }] })
    await request(app)
      .delete(base + '/' + id)
      .set('Cookie', adminCookie)
      .expect(200)
    await request(app).get(base).set('Cookie', adminCookie).expect(200, { accounts: [] })
  })
  it('refuse les adresses locales et les profils incomplets', async () => {
    const base = await path()
    for (const change of [
      { url: 'https://localhost:3000' },
      { url: 'https://127.0.0.1' },
      { url: 'http://app.local' },
      { password: '' },
      { profile: ' ' },
    ])
      await request(app)
        .post(base)
        .set('Cookie', adminCookie)
        .send({ ...data, ...change })
        .expect(400)
  })
})
