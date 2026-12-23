import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { randomUUID } from 'node:crypto'
import request from 'supertest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import { clearDb, setupMongoReplSet, teardownMongo } from './helpers/mongoTestEnv.js'
import { createAgentTokenInDb, createTestApp } from './helpers/agentTestApp.js'

const authState = vi.hoisted(() => ({ user: null as Request['user'] | null }))
const mail = vi.hoisted(() => ({ send: vi.fn() }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!authState.user) return res.status(401).json({ error: 'Unauthorized' })
    req.user = authState.user
    next()
  },
}))
vi.mock('../lib/email/transport.js', async (original) => ({
  ...(await original<typeof import('../lib/email/transport.js')>()),
  getTransporter: () => ({ sendMail: mail.send }),
}))

let admin: Express
let agent: Express
let token: string
let nicheId: string
const ids: Record<string, string> = {}
const actAs = (key: string, role: NonNullable<Request['user']>['role'], extra = {}) => {
  authState.user = { id: ids[key]!, role, email: `${key}@test.local`, name: key, ...extra } as Request['user']
}
/** Mercredi 10 h à Paris. */
const OPEN = new Date('2026-12-23T09:00:00Z')
const HTML = '<!DOCTYPE html><html><body class="a"><h1>Maquette</h1></body></html>'

const post = (path: string, body: object = {}) =>
  request(agent)
    .post(`/api/v1/agent/prospecting${path}`)
    .set('Authorization', `Bearer ${token}`)
    .set('Idempotency-Key', randomUUID())
    .send(body)
const next = async () =>
  (await request(agent).get('/api/v1/agent/prospecting/jobs/next').set('Authorization', `Bearer ${token}`).expect(200))
    .body.jobId as string | null

async function claim() {
  const id = await next()
  const res = await post(`/jobs/${id}/claim`, { worker: 'mini' }).expect(200)
  const { leaseId } = res.body.job
  return {
    ...res.body,
    result: (body: object) => post(`/jobs/${id}/results`, { leaseId, ...body }),
    finish: () => post(`/jobs/${id}/finish`, { leaseId }).expect(200),
  }
}

async function makeProspect(extra: Record<string, unknown> = {}) {
  const { default: Prospect } = await import('../models/Prospect.js')
  const company = String(extra.company ?? 'Atelier Rivage')
  return Prospect.create({
    niche: nicheId,
    company,
    dedupKey: `${company}|nantes`,
    city: 'Nantes',
    email: 'contact@rivage.test',
    sources: ['https://annuaire.test/rivage'],
    siteVerdict: 'POOR',
    preferredChannel: 'EMAIL',
    stage: 'DRAFTED',
    messages: [{ channel: 'EMAIL', subject: 'Votre site', body: 'Bonjour' }],
    ...extra,
  })
}
const approve = (rows: { _id: unknown; messages: { _id: unknown }[] }[]) =>
  request(admin)
    .post('/api/admin/prospecting/messages/approve')
    .send({ messages: rows.map((p) => ({ prospect: String(p._id), message: String(p.messages[0]!._id) })) })
const reload = async (id: unknown) => (await (await import('../models/Prospect.js')).default.findById(id).lean())!

beforeAll(async () => {
  await setupMongoReplSet()
  agent = await createTestApp()
  admin = express()
  admin.use(express.json())
  admin.use('/api/admin/prospecting', (await import('../routes/admin/prospecting.js')).default)
  admin.use('/api/public/maquettes', (await import('../routes/public/prospectMockups.js')).default)
  const mongoose = (await import('mongoose')).default
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()))
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  mail.send.mockReset().mockResolvedValue({})
  const { default: User } = await import('../models/User.js')
  const users = await User.create([
    { email: 's@test.local', name: 'Super', role: 'SUPER_ADMIN', passwordHash: 'x', twoFactorEnabled: true },
    { email: 'c@test.local', name: 'Com', role: 'COMMERCIAL', passwordHash: 'x', twoFactorEnabled: true },
    { email: 'v@test.local', name: 'Stag', role: 'STAGIAIRE', passwordHash: 'x', twoFactorEnabled: true },
  ])
  ids.super = String(users[0]!._id)
  ids.com = String(users[1]!._id)
  ids.stag = String(users[2]!._id)
  actAs('super', 'SUPER_ADMIN')
  token = (await createAgentTokenInDb(['read:prospecting', 'write:prospecting'])).plainSecret
  const niche = await request(admin).post('/api/admin/prospecting/niches').send({ name: 'Fleuristes', area: 'Nantes' })
  nicheId = niche.body._id
})

describe('prospection : lots d’agents', () => {
  it('enchaîne recherche, tri du site et enrichissement, et écarte les bons sites', async () => {
    const { default: Lead } = await import('../models/Lead.js')
    await Lead.create({ company: 'Connue', contactEmail: 'hello@connue.test', createdBy: ids.super })
    await request(admin)
      .post('/api/admin/prospecting/jobs')
      .send({ type: 'FIND', niche: nicheId, limit: 5, chain: true })
      .expect(201)

    const find = await claim()
    expect(find.job).toMatchObject({ type: 'FIND', engine: 'CLAUDE', model: 'haiku', effort: 'high', limit: 5 })
    const found = await find.result({
      data: {
        companies: [
          { company: 'Sans Site', city: 'Nantes', website: 'https://www.facebook.com/sanssite' },
          { company: 'Vieux Site', city: 'Nantes', website: 'vieux.test' },
          { company: 'Beau Site', city: 'Nantes', website: 'https://beau.test' },
          { company: 'VIEUX SITE', city: 'nantes' },
          { company: 'Connue', email: 'hello@connue.test' },
          { company: 'Hors limite', city: 'Nantes' },
        ],
      },
    })
    expect(found.body).toMatchObject({ created: 3, duplicates: 1, inCrm: 1 })
    await find.finish()

    const qualify = await claim()
    expect(qualify.job.type).toBe('QUALIFY')
    const by = (name: string) => qualify.prospects.find((p: { company: string }) => p.company === name)
    expect(by('Sans Site')).toMatchObject({ website: '', facebook: 'https://www.facebook.com/sanssite' })
    await qualify.result({ prospect: by('Sans Site')._id, data: { siteVerdict: 'NONE' } }).expect(200)
    await qualify.result({
      prospect: by('Vieux Site')._id,
      data: { siteVerdict: 'POOR', siteScore: 20, siteIssues: ['Illisible sur mobile'] },
    })
    await qualify.result({ prospect: by('Beau Site')._id, data: { siteVerdict: 'VERY_GOOD', siteScore: 95 } })
    await qualify.finish()
    expect(await reload(by('Beau Site')._id)).toMatchObject({ stage: 'DISCARDED' })

    const enrich = await claim()
    expect(enrich.job.type).toBe('ENRICH')
    expect(enrich.prospects.map((p: { company: string }) => p.company).sort()).toEqual(['Sans Site', 'Vieux Site'])
    await enrich.result({
      prospect: by('Vieux Site')._id,
      data: { email: 'Bonjour@Vieux.test', preferredChannel: 'WHATSAPP', instagram: 'javascript:alert(1)' },
    })
    // WhatsApp conseillé sans numéro : le canal retombe sur celui dont on a la coordonnée.
    expect(await reload(by('Vieux Site')._id)).toMatchObject({
      stage: 'ENRICHED',
      email: 'bonjour@vieux.test',
      preferredChannel: 'EMAIL',
      instagram: '',
    })
    await enrich.finish()
    expect(await next()).toBeNull()
  })

  it('un poste évincé ou un lot annulé ne peut plus écrire', async () => {
    const prospect = await makeProspect({ stage: 'ENRICHED', messages: [] })
    const created = await request(admin)
      .post('/api/admin/prospecting/jobs')
      .send({ type: 'SITE', prospects: [String(prospect._id)] })
    const site = await claim()
    expect((await post(`/jobs/${created.body.id}/claim`, {})).status).toBe(409)
    await site
      .result({ prospect: String((await makeProspect({ company: 'Autre' }))._id), data: { html: HTML } })
      .expect(400)
    await request(admin).post(`/api/admin/prospecting/jobs/${created.body.id}/cancel`).expect(200)
    const late = await site.result({ prospect: String(prospect._id), data: { html: HTML } })
    expect(late.body.code).toBe('LEASE_LOST')
    expect((await reload(prospect._id)).mockupToken).toBeNull()
  })

  it('un lot abandonné est repris sans refaire ce qui est fini', async () => {
    const { default: ProspectJob } = await import('../models/ProspectJob.js')
    const a = await makeProspect({ company: 'A', stage: 'ENRICHED' })
    const b = await makeProspect({ company: 'B', stage: 'ENRICHED' })
    await request(admin)
      .post('/api/admin/prospecting/jobs')
      .send({ type: 'SITE', prospects: [String(a._id), String(b._id)] })
    const first = await claim()
    await first.result({ prospect: String(a._id), data: { html: HTML } }).expect(200)
    expect(await next()).toBeNull()
    await ProspectJob.updateMany({}, { heartbeatAt: new Date(Date.now() - 3_600_000) })
    const second = await claim()
    expect(second.prospects.map((p: { company: string }) => p.company)).toEqual(['B'])
    expect((await first.result({ prospect: String(b._id), data: { html: HTML } })).status).toBe(409)
  })

  it('un jeton sans le scope de prospection est refusé, et l’agent ne lit pas les leads', async () => {
    const other = (await createAgentTokenInDb(['read:crm', 'write:crm'])).plainSecret
    await request(agent).get('/api/v1/agent/prospecting/jobs/next').set('Authorization', `Bearer ${other}`).expect(403)
    await request(agent).get('/api/v1/agent/leads').set('Authorization', `Bearer ${token}`).expect(403)
  })
})

describe('prospection : maquette publique', () => {
  it('sert la page sans script ni origine, avec le bandeau, et compte les visites du prospect', async () => {
    const { saveMockup } = await import('../lib/prospecting/prospects.js')
    const prospect = await makeProspect({ company: 'Fleurs <b>& Co' })
    await saveMockup(prospect._id, HTML)
    const { mockupToken } = await reload(prospect._id)
    const res = await request(admin).get(`/api/public/maquettes/${mockupToken}`).expect(200)
    expect(res.headers['content-security-policy']).toContain('sandbox')
    expect(res.headers['content-security-policy']).toContain("default-src 'none'")
    expect(res.headers['content-security-policy']).not.toContain('allow-scripts')
    expect(res.headers['x-robots-tag']).toContain('noindex')
    expect(res.text).toContain('Fleurs &lt;b&gt;&amp; Co. Ce n’est pas le site officiel')
    await request(admin).get(`/api/public/maquettes/${mockupToken}?apercu=1`).expect(200)
    expect((await reload(prospect._id)).mockupViews).toBe(1)
    await request(admin)
      .get(`/api/public/maquettes/${'x'.repeat(32)}`)
      .expect(404)
  })

  it('refuse une page tronquée', async () => {
    const { saveMockup } = await import('../lib/prospecting/prospects.js')
    const prospect = await makeProspect()
    await expect(saveMockup(prospect._id, '<html><body>coup')).rejects.toThrow('incomplète')
  })
})

describe('prospection : envoi', () => {
  it('rien ne part sans approbation, puis un seul envoi avec désinscription et origine des données', async () => {
    const { runSendTick } = await import('../lib/prospecting/sending.js')
    const prospect = await makeProspect()
    await runSendTick(OPEN)
    expect(mail.send).not.toHaveBeenCalled()

    expect((await approve([prospect])).body).toEqual({ approved: 1, refused: [] })
    expect(await runSendTick(new Date('2026-12-26T09:00:00Z'))).toMatchObject({ reason: 'OUTSIDE_WINDOW' })
    expect(await runSendTick(OPEN)).toMatchObject({ sent: 1 })
    await runSendTick(OPEN)
    expect(mail.send).toHaveBeenCalledTimes(1)
    const sent = mail.send.mock.calls[0]![0]
    expect(sent).toMatchObject({ to: 'contact@rivage.test', subject: 'Votre site' })
    expect(sent.headers['List-Unsubscribe']).toContain('/api/public/unsubscribe')
    expect(sent.text).toContain('annuaire.test')
    const after = await reload(prospect._id)
    expect(after).toMatchObject({ stage: 'CONTACTED', contactCount: 1 })
    expect(after.nextFollowUpAt).toBeInstanceOf(Date)
  })

  it('respecte l’opposition posée après l’approbation et la désinscription retire la fiche', async () => {
    const { runSendTick } = await import('../lib/prospecting/sending.js')
    const { addSuppression, applyUnsubscribe } = await import('../lib/crmPrivacy.js')
    const prospect = await makeProspect()
    await approve([prospect])
    await addSuppression('contact@rivage.test', { reason: 'MANUAL' })
    expect(await runSendTick(OPEN)).toMatchObject({ sent: 0, blocked: 1 })
    expect(mail.send).not.toHaveBeenCalled()
    await applyUnsubscribe('', 'contact@rivage.test')
    expect(await reload(prospect._id)).toMatchObject({ stage: 'DISCARDED', doNotContact: true })
  })

  it('applique le plafond quotidien et la pause', async () => {
    const { runSendTick } = await import('../lib/prospecting/sending.js')
    const rows = await Promise.all([1, 2, 3].map((n) => makeProspect({ company: `P${n}`, email: `p${n}@rivage.test` })))
    await request(admin).patch('/api/admin/prospecting/settings').send({ dailyEmailLimit: 2 }).expect(200)
    await approve(rows)
    vi.useFakeTimers({ now: OPEN, toFake: ['Date'] })
    try {
      expect(await runSendTick(OPEN)).toMatchObject({ sent: 2 })
      expect(await runSendTick(OPEN)).toMatchObject({ sent: 0, reason: 'DAILY_LIMIT' })
    } finally {
      vi.useRealTimers()
    }
    await request(admin).patch('/api/admin/prospecting/settings').send({ sendingPaused: true }).expect(200)
    expect(await runSendTick(OPEN)).toMatchObject({ reason: 'PAUSED' })
  })

  it('un envoi interrompu n’est jamais rejoué', async () => {
    const { runSendTick } = await import('../lib/prospecting/sending.js')
    const prospect = await makeProspect({
      messages: [
        {
          channel: 'EMAIL',
          subject: 'x',
          body: 'y',
          status: 'SENDING',
          sendingAt: new Date(OPEN.getTime() - 3_600_000),
        },
      ],
    })
    await runSendTick(OPEN)
    expect(mail.send).not.toHaveBeenCalled()
    expect((await reload(prospect._id)).messages[0]!.status).toBe('FAILED')
  })

  it('refuse l’automatisation de WhatsApp, prépare le lien et note l’envoi manuel', async () => {
    const prospect = await makeProspect({
      whatsapp: '06 12 34 56 78',
      preferredChannel: 'WHATSAPP',
      messages: [{ channel: 'WHATSAPP', body: 'Bonjour à vous' }],
    })
    expect((await approve([prospect])).body.refused[0].reason).toBe('NOT_AUTOMATED')
    const base = `/api/admin/prospecting/prospects/${prospect._id}/messages/${prospect.messages[0]!._id}`
    const manual = await request(admin).get(`${base}/manual`).expect(200)
    expect(manual.body.link).toBe('https://wa.me/33612345678?text=Bonjour%20%C3%A0%20vous')
    await request(admin).post(`${base}/sent`).expect(200)
    await request(admin).post(`${base}/sent`).expect(409)
    expect(await reload(prospect._id)).toMatchObject({ stage: 'CONTACTED', contactCount: 1 })
  })

  it('refuse un message sans source ou qui annonce une maquette absente', async () => {
    const noSource = await makeProspect({ company: 'S', sources: [] })
    const noMockup = await makeProspect({
      company: 'M',
      messages: [{ channel: 'EMAIL', subject: 'x', body: 'Voir {maquette}' }],
    })
    const res = await approve([noSource, noMockup])
    expect(res.body.refused.map((r: { reason: string }) => r.reason)).toEqual(['NO_SOURCE', 'NO_MOCKUP'])
  })
})

describe('prospection : droits et conversion', () => {
  it('un commercial prépare mais n’envoie pas ; un stagiaire ou une autre entité n’entre pas', async () => {
    const prospect = await makeProspect()
    actAs('com', 'COMMERCIAL')
    await request(admin).get('/api/admin/prospecting/overview').expect(200)
    expect((await approve([prospect])).status).toBe(403)
    actAs('com', 'COMMERCIAL', { crmEntities: ['ARROW'] })
    await request(admin).get('/api/admin/prospecting/overview').expect(403)
    actAs('stag', 'STAGIAIRE')
    await request(admin).get('/api/admin/prospecting/prospects').expect(403)
  })

  it('convertit une seule fois en lead, avec les coordonnées', async () => {
    const { default: Lead } = await import('../models/Lead.js')
    const prospect = await makeProspect({ website: 'https://rivage.test', contactName: 'Léa' })
    const url = `/api/admin/prospecting/prospects/${prospect._id}/convert`
    const [a, b] = await Promise.all([request(admin).post(url), request(admin).post(url)])
    expect([a.status, b.status].sort()).toEqual([201, 409])
    const leads = await Lead.find().lean()
    expect(leads).toHaveLength(1)
    expect(leads[0]).toMatchObject({ company: 'Atelier Rivage', contactName: 'Léa', source: 'Prospection' })
  })

  it('exporte un CSV et masque le jeton brut dans les listes', async () => {
    await makeProspect({ company: '=SOMME(1)' })
    const csv = await request(admin).get('/api/admin/prospecting/prospects/export').expect(200)
    expect(csv.text).toContain("'=SOMME(1)")
    const list = await request(admin).get('/api/admin/prospecting/prospects').expect(200)
    expect(list.body.items[0]).not.toHaveProperty('mockupToken')
  })
})
