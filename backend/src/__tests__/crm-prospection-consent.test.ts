import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Request, type Response, type NextFunction } from 'express'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import Lead from '../models/Lead.js'
import User from '../models/User.js'
import CrmRule from '../models/CrmRule.js'
import CrmRuleRun from '../models/CrmRuleRun.js'
import CrmSettings from '../models/CrmSettings.js'
import CrmSequence from '../models/CrmSequence.js'
import Enrollment from '../models/CrmSequenceEnrollment.js'
import UserIdempotencyKey from '../models/UserIdempotencyKey.js'
import LeadActivity from '../models/LeadActivity.js'
import * as rules from '../lib/crmRules.js'
import * as privacy from '../lib/crmPrivacy.js'
import { screenBulkRecipients } from '../lib/crmBulkEmailGuard.js'
import { enrollLeads } from '../lib/crmSequences.js'

/**
 * R-04 et R-09 (audit RGPD du 7 décembre 2026) : la prospection par e-mail refuse un particulier sans
 * consentement et un contact qui a retiré le sien ; tout envoi groupé porte un lien de désinscription.
 */

const state = vi.hoisted(() => ({ user: null as Request['user'] | null, calls: [] as any[] }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, _res: Response, next: NextFunction) => {
    req.user = state.user!
    next()
  },
}))
vi.mock('../lib/email/send.js', async (original) => ({
  ...(await original<Record<string, unknown>>()),
  sendBulkEmail: vi.fn(async (input: any) => {
    state.calls.push(input)
    const results = input.recipients.map((r: any) => ({ ...r, name: r.name ?? '', success: true }))
    return { results, sent: results.length, failed: 0, total: results.length }
  }),
}))
vi.mock('../lib/notifyHelpers.js', () => ({ notifySuperAdmins: vi.fn(async () => {}) }))
vi.mock('../lib/notifications.js', () => ({ createNotification: vi.fn(async () => {}) }))

let app: express.Express
let owner: InstanceType<typeof User>

const lead = (extra: Record<string, unknown> = {}) =>
  Lead.create({ company: 'Acme', contactName: 'Ada', contactEmail: 'ada@acme.test', assignedTo: owner._id, ...extra })
const consumer = (extra: Record<string, unknown> = {}) =>
  lead({ company: 'Particulier', contactEmail: 'paul@mail.test', source: 'FORMULAIRE_SITE', ...extra })

beforeAll(async () => {
  await setupMongo()
  await Promise.all([CrmRuleRun.init(), UserIdempotencyKey.init(), Enrollment.init()])
  app = express()
  app.use(express.json(), express.urlencoded({ extended: false }))
  app.use('/interactions', (await import('../routes/admin/interactions.js')).default)
  app.use('/composer', (await import('../routes/admin/emailComposer.js')).default)
  app.use('/unsubscribe', (await import('../routes/public/unsubscribe.js')).default)
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  state.calls = []
  await CrmSettings.create({
    roundRobinEnabled: false,
    emailOnAssignment: false,
    scoringEnabled: false,
    autoQualifyEnabled: false,
  })
  owner = await User.create({
    name: 'Owner',
    email: 'owner@example.test',
    role: 'SUPER_ADMIN',
    passwordHash: 'x',
    twoFactorEnabled: true,
  })
  state.user = { id: String(owner._id), role: 'SUPER_ADMIN', email: owner.email, name: owner.name }
})

describe('consentBlock et isConsumerContact', () => {
  it('distingue professionnel, particulier, retrait et base « consentement »', () => {
    expect(privacy.consentBlock({ company: 'Acme' })).toBeNull()
    expect(privacy.isConsumerContact({ company: ' particulier ' })).toBe(true)
    expect(privacy.consentBlock({ company: 'Particulier' })).toBe('CONSENT_REQUIRED')
    // Marqué professionnel : la société « Particulier » n'en fait plus un particulier.
    expect(privacy.consentBlock({ company: 'Particulier', businessContact: true })).toBeNull()
    expect(privacy.consentBlock({ company: 'Particulier', consent: { status: 'GRANTED' } })).toBeNull()
    expect(privacy.consentBlock({ company: 'Acme', consent: { status: 'WITHDRAWN' } })).toBe('CONSENT_WITHDRAWN')
    expect(privacy.consentBlock({ company: 'Particulier', consent: { status: 'WITHDRAWN' } })).toBe('CONSENT_WITHDRAWN')
    expect(privacy.consentBlock({ company: 'Acme', consent: { status: 'UNKNOWN', basis: 'CONSENT' } })).toBe(
      'CONSENT_REQUIRED',
    )
    // Lecture partielle (sans société) : pas réputé particulier.
    expect(privacy.consentBlock({})).toBeNull()
  })
})

describe('checkProspectContact', () => {
  it('refuse le particulier sans consentement en prospection, l’accepte en correspondance', async () => {
    const l = await consumer()
    expect(await privacy.checkProspectContact(l)).toEqual({
      allowed: false,
      reason: 'CONSENT_REQUIRED',
      via: 'CONSENT',
    })
    expect((await privacy.checkProspectContact(l, undefined, { purpose: 'CORRESPONDENCE' })).allowed).toBe(true)
  })

  it('refuse un consentement retiré, même en correspondance, et même porté par une autre fiche', async () => {
    const l = await lead({ consent: { status: 'WITHDRAWN', basis: 'LEGITIMATE_INTEREST' } })
    const blocked = { allowed: false, reason: 'CONSENT_WITHDRAWN', via: 'CONSENT' }
    expect(await privacy.checkProspectContact(l)).toEqual(blocked)
    expect(await privacy.checkProspectContact(l, undefined, { purpose: 'CORRESPONDENCE' })).toEqual(blocked)
    // Doublon de la même adresse, sans retrait : le retrait de l'autre fiche l'emporte.
    const twin = await lead({ company: 'Acme bis' })
    expect(await privacy.checkProspectContact(twin)).toEqual(blocked)
  })

  it('l’opposition et la liste de suppression restent vérifiées en premier', async () => {
    const l = await lead({ doNotContact: true })
    expect((await privacy.checkProspectContact(l)).reason).toBe('DO_NOT_CONTACT')
    await privacy.addSuppression('x@acme.test', { reason: 'MANUAL' })
    expect(await privacy.checkProspectContact(null, 'X@acme.test')).toMatchObject({ via: 'SUPPRESSION_LIST' })
    expect((await privacy.checkProspectContact(await lead({ contactEmail: 'ok@acme.test' }))).allowed).toBe(true)
  })
})

describe('séquences', () => {
  it('refusent l’inscription d’un particulier sans consentement et d’un retrait', async () => {
    const sequence = await CrmSequence.create({
      name: 'Prospection',
      status: 'ACTIVE',
      steps: [{ type: 'EMAIL', delayDays: 0, sendHourParis: 9, subject: 'Bonjour', body: 'Texte' }],
    })
    const b2c = await consumer()
    const withdrawn = await lead({ contactEmail: 'w@acme.test', consent: { status: 'WITHDRAWN' } })
    const granted = await consumer({ contactEmail: 'g@mail.test', consent: { status: 'GRANTED', basis: 'CONSENT' } })
    const pro = await lead()
    const res = await enrollLeads(
      sequence,
      [b2c, withdrawn, granted, pro].map((l) => String(l._id)),
      {
        actorId: String(owner._id),
      },
    )
    expect(res.refused).toEqual([
      { leadId: String(b2c._id), reason: 'CONSENT_REQUIRED' },
      { leadId: String(withdrawn._id), reason: 'CONSENT_WITHDRAWN' },
    ])
    expect(res.enrolled.map((e) => e.leadId).sort()).toEqual([String(granted._id), String(pro._id)].sort())
  })
})

describe('règles', () => {
  const rule = (extra: Record<string, unknown> = {}) =>
    CrmRule.create({
      name: 'Envoi',
      status: 'ACTIVE',
      requireApproval: false,
      trigger: { type: 'STATUS_CHANGED', params: { to: ['PROPOSAL'] } },
      actions: [{ type: 'SEND_EMAIL', params: { subject: 'Bonjour', body: 'Bonjour {contact}' } }],
      limits: { perLead: 'NONE', days: 1, maxPerRun: 1 },
      ...extra,
    })
  const ctx = () => ({ depth: 0, chain: [], actorId: null })

  it('un e-mail de règle n’atteint pas un particulier sans consentement ni un retrait', async () => {
    const r = await rule()
    const event = { type: 'STATUS_CHANGED' as const, key: 'k1', from: 'DEMO', to: 'PROPOSAL' }
    const run = await rules.runRule(r, await consumer(), event, ctx())
    expect(run?.steps[0]).toMatchObject({ status: 'SKIP', payload: { reason: 'CONSENT_REQUIRED', via: 'CONSENT' } })
    const l = await lead({ consent: { status: 'WITHDRAWN' } })
    expect((await rules.deliverEmail(l, { to: l.contactEmail!, subject: 's', body: 'b' }, null)).payload).toMatchObject(
      {
        reason: 'CONSENT_WITHDRAWN',
      },
    )
    expect(state.calls).toHaveLength(0)
  })

  it('l’accusé de réception d’une demande du formulaire reste envoyé au particulier', async () => {
    const r = await rule({ trigger: { type: 'LEAD_CREATED', params: {} } })
    const run = await rules.runRule(r, await consumer(), { type: 'LEAD_CREATED' as const, key: 'k2' } as any, ctx())
    expect(run?.steps[0].status).toBe('OK')
    expect(state.calls).toHaveLength(1)
    expect(state.calls[0].unsubscribeUrl).toContain('token=')
  })
})

describe('envoi depuis la fiche et envoi groupé', () => {
  it('la fiche répond au particulier mais refuse un consentement retiré', async () => {
    const b2c = await consumer()
    const ok = await request(app).post(`/interactions/LEAD/${b2c._id}/email`).send({ subject: 'Re', body: 'Réponse' })
    expect(ok.status).toBe(201)
    const w = await lead({ consent: { status: 'WITHDRAWN' } })
    const ko = await request(app).post(`/interactions/LEAD/${w._id}/email`).send({ subject: 'Re', body: 'Texte' })
    expect(ko.status).toBe(409)
    expect(ko.body.error).toMatch(/retiré son consentement/)
    expect(
      await LeadActivity.exists({ leadId: w._id, type: 'EMAIL_BLOCKED', 'payload.reason': 'CONSENT_WITHDRAWN' }),
    ).toBeTruthy()
    expect(state.calls).toHaveLength(1)
  })

  it('l’envoi groupé retire particuliers sans consentement et retraits, et met un lien partout', async () => {
    await consumer()
    await lead({ contactEmail: 'w@acme.test', consent: { status: 'WITHDRAWN' } })
    await lead()
    const screening = await screenBulkRecipients(['paul@mail.test', 'w@acme.test', 'ada@acme.test', 'free@out.test'])
    expect(screening.allowed).toEqual(['ada@acme.test', 'free@out.test'])
    expect(screening.blocked).toEqual([
      { email: 'paul@mail.test', reason: 'CONSENT_REQUIRED', via: 'CONSENT' },
      { email: 'w@acme.test', reason: 'CONSENT_WITHDRAWN', via: 'CONSENT' },
    ])
    const res = await request(app)
      .post('/composer/send')
      .send({ subject: 'Objet', body: 'Texte', recipients: ['paul@mail.test', 'ada@acme.test', 'free@out.test'] })
    expect(res.status).toBe(200)
    expect(res.body.sent).toBe(2)
    expect(state.calls.every((c) => String(c.unsubscribeUrl).includes('/api/public/unsubscribe?token='))).toBe(true)
  })

  it('le lien par adresse seule (hors CRM) inscrit l’adresse dans la liste de suppression', async () => {
    const url = privacy.buildUnsubscribeUrl(null, 'Free@Out.test')
    const token = decodeURIComponent(url.split('token=')[1])
    expect(privacy.verifyUnsubscribeToken(token)).toEqual({ ok: true, leadId: '', email: 'free@out.test' })
    const res = await request(app)
      .post('/unsubscribe')
      .query({ token })
      .type('form')
      .send({ 'List-Unsubscribe': 'One-Click' })
    expect(res.status).toBe(200)
    expect(await privacy.isEmailSuppressed('free@out.test')).toBe(true)
    const again = await screenBulkRecipients(['free@out.test'])
    expect(again.blocked[0]).toMatchObject({ via: 'SUPPRESSION_LIST' })
  })
})
