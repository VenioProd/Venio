import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest'
import crypto from 'node:crypto'
import express, { type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { setupMongoReplSet, teardownMongo, clearDb } from './helpers/mongoTestEnv.js'
import commercialRoutes from '../routes/commercial/index.js'
import Lead from '../models/Lead.js'
import Interaction from '../models/Interaction.js'
import LeadActivity from '../models/LeadActivity.js'
import CrmSettings from '../models/CrmSettings.js'
import UserIdempotencyKey from '../models/UserIdempotencyKey.js'
import SyncTombstone from '../models/SyncTombstone.js'
import CallUndoReceipt from '../models/CallUndoReceipt.js'
import User from '../models/User.js'
import { createSession } from '../lib/session.js'
import { migrations } from '../lib/migrations.js'
import { keepReplacedAt, redirectToContact } from '../lib/leadContacts.js'
import { normalizeWebsite } from '../lib/crmLeadFields.js'

const app = express()
app.use(express.json())
app.use('/api/commercial', commercialRoutes)
app.use((err: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  res.status(err.status || 500).json({ error: err.message })
})
let rep: string
let cookie: string
const post = (path: string, body: object) =>
  request(app).post(`/api/commercial${path}`).set('Cookie', cookie).send(body)
const quick = (outcome: string, extra: object = {}) => ({
  clientRequestId: crypto.randomUUID(),
  note: 'Standard',
  outcome,
  scriptTag: 'DEFAULT',
  nextActionAt: null,
  ...extra,
})

beforeAll(async () => {
  await setupMongoReplSet()
  await Promise.all([
    Lead.init(),
    Interaction.init(),
    LeadActivity.init(),
    CrmSettings.init(),
    UserIdempotencyKey.init(),
    SyncTombstone.init(),
    CallUndoReceipt.init(),
  ])
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  const user = await User.create({
    name: 'Alex',
    email: 'alex@call.test',
    passwordHash: 'unused',
    role: 'COMMERCIAL_EXTERNE',
  })
  rep = String(user._id)
  cookie = `venio_session=${(await createSession(rep)).token}`
})

const galerie = () =>
  Lead.create({
    company: 'Galerie Nord',
    businessContact: true,
    externalRep: rep,
    contactName: 'Accueil',
    contactRole: 'Standard',
    contactEmail: 'accueil@nord.test',
    contactPhone: '+33612345678',
  })

it('propose « Barrage du standard » et « Mauvais interlocuteur » par défaut', async () => {
  const { callOutcomes } = await CrmSettings.getSettings()
  expect(callOutcomes.map((o) => o.value)).toEqual(expect.arrayContaining(['GATEKEEPER', 'WRONG_CONTACT']))
  expect(callOutcomes.find((o) => o.value === 'WRONG_CONTACT')).toMatchObject({
    effect: 'WRONG_CONTACT',
    reached: false,
  })
})

it('« Mauvais interlocuteur » exige le nom de la bonne personne', async () => {
  const item = await galerie()
  expect((await post(`/leads/${item._id}/quick-call`, quick('WRONG_CONTACT'))).status).toBe(400)
  expect(
    (await post(`/leads/${item._id}/quick-call`, quick('WRONG_CONTACT', { redirectContact: { role: 'x' } }))).status,
  ).toBe(400)
})

it('met la bonne personne en contact principal, garde l’ancien et laisse la fiche dans la file', async () => {
  const item = await galerie()
  const done = await post(
    `/leads/${item._id}/quick-call`,
    quick('WRONG_CONTACT', {
      redirectContact: { name: 'Claire Martin', role: 'Directrice', email: 'claire@nord.test' },
    }),
  )
  expect(done.status).toBe(201)
  const after = await Lead.findById(item._id).lean()
  expect(after).toMatchObject({
    contactName: 'Claire Martin',
    contactRole: 'Directrice',
    contactEmail: 'claire@nord.test',
    // Sans numéro donné, on rappelle le standard en demandant la personne.
    contactPhone: '+33612345678',
    lastCallOutcome: 'WRONG_CONTACT',
    nextActionAt: null,
    phoneInvalid: false,
  })
  expect(after!.contacts.map(({ name, role, email }) => ({ name, role, email }))).toEqual([
    { name: 'Accueil', role: 'Standard', email: 'accueil@nord.test' },
  ])
  const queue = await request(app).get('/api/commercial/calls/queue').set('Cookie', cookie)
  expect(queue.body.leads.map((l: { _id: string }) => l._id)).toContain(String(item._id))

  // Annulation dans les deux minutes : la fiche revient telle qu'elle était.
  const undo = await post(`/leads/${item._id}/quick-call/${done.body.interactionId}/undo`, {})
  expect(undo.status).toBe(200)
  const restored = await Lead.findById(item._id).lean()
  expect(restored).toMatchObject({ contactName: 'Accueil', contactRole: 'Standard', contactEmail: 'accueil@nord.test' })
  expect(restored!.contacts).toHaveLength(0)
})

it('un numéro direct remplace celui du standard', async () => {
  const item = await galerie()
  await post(
    `/leads/${item._id}/quick-call`,
    quick('WRONG_CONTACT', { redirectContact: { name: 'Paul', phone: '+33698765432' } }),
  )
  const after = await Lead.findById(item._id).lean()
  expect(after).toMatchObject({ contactName: 'Paul', contactPhone: '+33698765432', contactEmail: '' })
})

it('redirectToContact retire de la liste la personne promue et ne duplique pas l’ancien', () => {
  const next = redirectToContact(
    {
      contactName: 'Accueil',
      contactEmail: '',
      contactPhone: '+331',
      contacts: [{ name: 'Claire', role: 'Directrice', email: 'c@x.test', phone: '' }],
    },
    { name: 'claire', role: 'Directrice', email: 'c@x.test', phone: '' },
  )
  expect(next.contacts).toEqual([{ name: 'Accueil', role: '', email: '', phone: '+331', replacedAt: expect.any(Date) }])
  expect(next.contactPhone).toBe('+331')
})

it('migration 017 : VIGNO devient VENIO, rejouable', async () => {
  await Lead.collection.insertMany([
    { company: 'Ancien', project: 'VIGNO' },
    { company: 'Art', project: 'ARTOSERA' },
  ])
  expect(await migrations['017']!(true)).toMatchObject({ dryRun: true, 'leads.project': 1 })
  expect(await migrations['017']!(false)).toMatchObject({ 'leads.project': 1 })
  expect(await migrations['017']!(false)).toMatchObject({ 'leads.project': 0 })
  expect((await Lead.findOne({ company: 'Ancien' }).lean())!.project).toBe('VENIO')
  expect((await Lead.findOne({ company: 'Art' }).lean())!.project).toBe('ARTOSERA')
})

it('l’anonymisation efface aussi la fonction et les autres interlocuteurs', async () => {
  const { anonymizeLead } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  await Lead.updateOne(
    { _id: item._id },
    { contacts: [{ name: 'Claire', role: 'Directrice', email: 'c@x.test', phone: '+33611111111' }] },
  )
  await anonymizeLead((await Lead.findById(item._id))!, { actor: null, source: 'admin', reason: 'REQUEST' })
  const after = await Lead.findById(item._id).lean()
  expect(after).toMatchObject({ contactRole: '', contactEmail: '', contactPhone: '' })
  expect(after!.contacts).toHaveLength(0)
})

it('promouvoir un interlocuteur connu par son seul nom garde sa fonction, son e-mail et sa ligne', () => {
  const next = redirectToContact(
    {
      contactName: 'Accueil',
      contactPhone: '+331',
      contacts: [{ name: 'Paul Leroy', role: 'Assistant', email: 'paul@x.test', phone: '+336' }],
    },
    { name: 'paul leroy', role: '', email: '', phone: '' },
  )
  expect(next).toMatchObject({ contactRole: 'Assistant', contactEmail: 'paul@x.test', contactPhone: '+336' })
  expect(next.contacts).toEqual([{ name: 'Accueil', role: '', email: '', phone: '+331', replacedAt: expect.any(Date) }])
})

it('un document de réglages sans résultats d’appel (cas de la prod) reçoit les neuf résultats par défaut', async () => {
  await CrmSettings.collection.insertOne({ weeklyReportEnabled: false })
  const { callOutcomes } = await CrmSettings.getSettings()
  expect(callOutcomes).toHaveLength(9)
  expect(callOutcomes.map((o) => o.value)).toEqual(expect.arrayContaining(['GATEKEEPER', 'WRONG_CONTACT']))
})

const wrongContact = (name = 'Claire Martin') => quick('WRONG_CONTACT', { redirectContact: { name } })

it('refuse l’annulation sur une fiche anonymisée et efface l’instantané', async () => {
  const { anonymizeLead } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  const done = await post(`/leads/${item._id}/quick-call`, wrongContact())
  await anonymizeLead((await Lead.findById(item._id))!, { actor: null, source: 'admin', reason: 'REQUEST' })
  const stored = await Interaction.findById(done.body.interactionId).select('+callUndo').lean()
  expect(stored?.callUndo).toBeUndefined()
  expect((await post(`/leads/${item._id}/quick-call/${done.body.interactionId}/undo`, {})).status).toBe(409)
  expect((await Lead.findById(item._id).lean())!.contacts).toHaveLength(0)
})

it('refuse l’annulation si les interlocuteurs ont changé depuis l’appel', async () => {
  const item = await galerie()
  const done = await post(`/leads/${item._id}/quick-call`, wrongContact())
  await Lead.updateOne({ _id: item._id }, { contactPhone: '+33611112222' })
  const undo = await post(`/leads/${item._id}/quick-call/${done.body.interactionId}/undo`, {})
  expect(undo.status).toBe(409)
  expect((await Lead.findById(item._id).lean())!.contactPhone).toBe('+33611112222')
})

it('refuse un e-mail invalide pour la bonne personne', async () => {
  const item = await galerie()
  const bad = await post(
    `/leads/${item._id}/quick-call`,
    quick('WRONG_CONTACT', { redirectContact: { name: 'X', email: 'pas-un-mail' } }),
  )
  expect(bad.status).toBe(400)
})

it('un seul homonyme est promu, les autres restent', () => {
  const next = redirectToContact(
    {
      contactName: 'Accueil',
      contacts: [
        { name: 'Camille Martin', role: 'Gérante', email: 'a@x.test', phone: '' },
        { name: 'Camille Martin', role: 'Stagiaire', email: 'b@x.test', phone: '' },
      ],
    },
    { name: 'Camille Martin', role: '', email: '', phone: '' },
  )
  expect(next.contactEmail).toBe('a@x.test')
  expect(next.contacts.map((c) => c.email)).toEqual(['', 'b@x.test'])
})

it('fusion : le contact principal passe en bloc et aucun interlocuteur ne se perd', async () => {
  const { mergeLeads } = await import('../lib/crmLeadMerge.js')
  const target = await Lead.create({
    company: 'Cible',
    contactName: 'Alice',
    contacts: Array.from({ length: 20 }, (_, i) => ({ name: `T${i}` })),
  })
  const source = await Lead.create({
    company: 'Source',
    contactName: 'Bob',
    contactRole: 'Directeur',
    contactEmail: 'bob@x.test',
  })
  await mergeLeads(target, source, null)
  const merged = await Lead.findById(target._id).lean()
  expect(merged).toMatchObject({ contactName: 'Alice', contactEmail: '', contactRole: '' })
  expect(merged!.contacts).toHaveLength(21)
  expect(merged!.contacts.at(-1)).toMatchObject({ name: 'Bob', role: 'Directeur', email: 'bob@x.test' })
})

it('migration 017 : règles et vues enregistrées passent aussi sur VENIO', async () => {
  const db = Lead.db
  await db.collection('crmrules').insertOne({
    name: 'r',
    conditions: { op: 'AND', items: [{ field: 'project', operator: 'in', value: ['VIGNO', 'ARROW'] }] },
    actions: [],
  })
  await db.collection('crmviews').insertOne({ name: 'v', filters: { project: 'VIGNO' } })
  expect(await migrations['017']!(false)).toMatchObject({ crmrules: 1, 'crmviews.filters.project': 1 })
  expect((await db.collection('crmrules').findOne({ name: 'r' }))!.conditions.items[0].value).toEqual([
    'VENIO',
    'ARROW',
  ])
  expect((await db.collection('crmviews').findOne({ name: 'v' }))!.filters.project).toBe('VENIO')
  expect(await migrations['017']!(false)).toMatchObject({ crmrules: 0, 'crmviews.filters.project': 0 })
})

it('un renvoi tardif d’une saisie annulée ne la refait pas', async () => {
  const item = await galerie()
  const input = wrongContact('Marc')
  const done = await post(`/leads/${item._id}/quick-call`, input)
  expect((await post(`/leads/${item._id}/quick-call/${done.body.interactionId}/undo`, {})).status).toBe(200)
  const late = await post(`/leads/${item._id}/quick-call`, input)
  expect(late.status).toBe(409)
  expect(await Interaction.countDocuments({ subjectId: item._id })).toBe(0)
  expect((await Lead.findById(item._id).lean())!.contactName).toBe('Accueil')
  // Une nouvelle saisie (nouvelle clé) passe normalement.
  expect((await post(`/leads/${item._id}/quick-call`, wrongContact('Marc'))).status).toBe(201)
})

it('export RGPD : le contact principal sans les autres interlocuteurs ; un interlocuteur, ses seules données', async () => {
  const { buildContactDataExport, buildPersonalDataExport } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  await Lead.updateOne({ _id: item._id }, { contacts: [{ name: 'Bob', role: 'Assistant', email: 'bob@x.test' }] })
  const primary = await buildPersonalDataExport(item._id)
  expect(primary!.lead).not.toHaveProperty('contacts')
  expect(JSON.stringify(primary)).not.toContain('bob@x.test')
  const bobId = String((await Lead.findById(item._id).lean())!.contacts[0]!._id)
  const bob = await buildContactDataExport(item._id, bobId)
  expect(bob).toMatchObject({
    subject: 'CONTACT',
    organization: { company: 'Galerie Nord' },
    contact: { name: 'Bob', email: 'bob@x.test' },
  })
  expect(JSON.stringify(bob)).not.toContain('accueil@nord.test')
  expect(await buildContactDataExport(item._id, String(item._id))).toBeNull()
})

it('anonymisation : les copies de la fiche dans le journal d’audit disparaissent, l’entrée reste', async () => {
  const { anonymizeLead } = await import('../lib/crmPrivacy.js')
  const { default: AuditLog } = await import('../models/AuditLog.js')
  const item = await galerie()
  await AuditLog.create({
    userId: null,
    email: '',
    action: 'AGENT_API_MUTATION',
    metadata: {
      entityType: 'Lead',
      entityId: String(item._id),
      before: { contactEmail: 'accueil@nord.test' },
      after: { contacts: [{ email: 'x@y.test' }] },
    },
  })
  await anonymizeLead((await Lead.findById(item._id))!, { actor: null, source: 'admin', reason: 'REQUEST' })
  const entry = await AuditLog.findOne({ 'metadata.entityId': String(item._id) }).lean()
  expect(entry).toBeTruthy()
  expect(entry!.metadata).not.toHaveProperty('before')
  expect(entry!.metadata).not.toHaveProperty('after')
  expect(entry!.action).toBe('AGENT_API_MUTATION')
})

it('export : les destinataires autres que la personne concernée sont retirés', async () => {
  const { buildPersonalDataExport } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  await Lead.updateOne({ _id: item._id }, { contacts: [{ name: 'Bob', email: 'bob@x.test' }] })
  await Interaction.create({
    subjectType: 'LEAD',
    subjectId: item._id,
    kind: 'EMAIL',
    direction: 'OUT',
    occurredAt: new Date(),
    body: 'Bonjour',
    recipients: [
      { email: 'accueil@nord.test', name: 'Accueil', status: 'SENT' },
      { email: 'bob@x.test', name: 'Bob', status: 'SENT' },
    ],
  })
  const data = await buildPersonalDataExport(item._id)
  expect(JSON.stringify(data)).not.toContain('bob@x.test')
  expect(data!.withheld.recipients).toBe(1)
})

it('migration 018 : purge l’audit des fiches déjà anonymisées, résumé compris', async () => {
  const { default: AuditLog } = await import('../models/AuditLog.js')
  const item = await galerie()
  await Lead.updateOne({ _id: item._id }, { anonymizedAt: new Date() })
  await AuditLog.create({
    userId: null,
    email: '',
    action: 'AGENT_API_MUTATION',
    metadata: {
      entityType: 'Lead',
      entityId: String(item._id),
      summary: 'Modification du lead "Jean Dupont"',
      before: { a: 1 },
    },
  })
  expect(await migrations['018']!(true)).toMatchObject({ leads: 1, entries: 1 })
  expect(await migrations['018']!(false)).toMatchObject({ entries: 1 })
  const entry = await AuditLog.findOne({ 'metadata.entityId': String(item._id) }).lean()
  expect(entry!.metadata).not.toHaveProperty('before')
  expect(JSON.stringify(entry)).not.toContain('Jean Dupont')
})

it('export : un e-mail adressé au seul interlocuteur secondaire passe dans son export, pas dans celui du principal', async () => {
  const { buildContactDataExport, buildPersonalDataExport } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  await Lead.updateOne({ _id: item._id }, { contacts: [{ name: 'Bob', email: 'bob@x.test' }] })
  await Interaction.create({
    subjectType: 'LEAD',
    subjectId: item._id,
    kind: 'EMAIL',
    direction: 'OUT',
    occurredAt: new Date(),
    subject: 'Pour Bob seulement',
    body: 'Message à Bob',
    recipients: [{ email: 'bob@x.test', name: 'Bob', status: 'SENT' }],
  })
  const primary = await buildPersonalDataExport(item._id)
  expect(JSON.stringify(primary)).not.toContain('Message à Bob')
  expect(primary!.withheld.interactions).toBe(1)
  const bobId = String((await Lead.findById(item._id).lean())!.contacts[0]!._id).toUpperCase()
  const bob = await buildContactDataExport(item._id, bobId)
  expect(bob!.emails.map((row) => row.body)).toEqual(['Message à Bob'])
})

it('une séquence ne s’exécute pas sur une fiche réservée à un externe', async () => {
  const { isLeadExcludedFromAutomation } = await import('../automation/jobs/crmLeadScope.js')
  const reserved = {
    externalRep: rep,
    callList: 'Salon',
    closingHandoff: null,
    archivedAt: null,
    automationPausedAt: null,
  }
  expect(isLeadExcludedFromAutomation(reserved)).toBe(true)
  expect(isLeadExcludedFromAutomation({ ...reserved, closingHandoff: { at: new Date() } })).toBe(false)
})

it('anonymisation : l’audit d’une fiche fusionnée dans celle-ci est purgé aussi', async () => {
  const { anonymizeLead } = await import('../lib/crmPrivacy.js')
  const { default: AuditLog } = await import('../models/AuditLog.js')
  const item = await galerie()
  const sourceId = String(new (await import('mongoose')).default.Types.ObjectId())
  await LeadActivity.create({ leadId: item._id, type: 'MERGED', label: 'fusion', payload: { sourceId } })
  await AuditLog.create({
    userId: null,
    email: '',
    action: 'AGENT_API_MUTATION',
    metadata: {
      entityType: 'Lead',
      entityId: sourceId,
      entityRef: 'Jean Dupont',
      before: { contactName: 'Jean Dupont' },
    },
  })
  await anonymizeLead((await Lead.findById(item._id))!, { actor: null, source: 'admin', reason: 'REQUEST' })
  const entry = await AuditLog.findOne({ 'metadata.entityId': sourceId }).lean()
  expect(JSON.stringify(entry)).not.toContain('Jean Dupont')
})

it('export : adresse partagée ou changée, l’e-mail reste au contact principal', async () => {
  const { buildContactDataExport, buildPersonalDataExport } = await import('../lib/crmPrivacy.js')
  const item = await galerie()
  await Lead.updateOne({ _id: item._id }, { contacts: [{ name: 'Bob', email: 'accueil@nord.test' }] })
  await Interaction.create({
    subjectType: 'LEAD',
    subjectId: item._id,
    kind: 'EMAIL',
    direction: 'OUT',
    occurredAt: new Date(),
    body: 'Pour l’accueil',
    recipients: [{ email: 'accueil@nord.test', status: 'SENT' }],
  })
  const bobId = String((await Lead.findById(item._id).lean())!.contacts[0]!._id)
  expect((await buildContactDataExport(item._id, bobId))!.emails).toHaveLength(0)
  expect(JSON.stringify(await buildPersonalDataExport(item._id))).toContain('Pour l’accueil')
  // Adresse du contact principal changée depuis : l'ancien envoi reste dans son export.
  await Lead.updateOne({ _id: item._id }, { contactEmail: 'nouvelle@nord.test', contacts: [] })
  expect(JSON.stringify(await buildPersonalDataExport(item._id))).toContain('Pour l’accueil')
})

it('la personne remplacée garde la date du remplacement, et une retouche manuelle la conserve', () => {
  const lead = { contactName: 'Standard', contactPhone: '+331', contacts: [] }
  const first = redirectToContact(lead, { name: 'Claire', role: '', email: '', phone: '' })
  expect(first.contacts[0]).toMatchObject({ name: 'Standard', replacedAt: expect.any(Date) })
  // Le formulaire renvoie les contacts sans `replacedAt` : la chaîne se retrouve par la personne.
  const edited = keepReplacedAt(
    [
      { name: 'standard', role: 'Accueil', email: '', phone: '+331' },
      { name: 'Ajouté à la main', role: '', email: '', phone: '' },
    ],
    first.contacts,
  )
  expect(edited[0]!.replacedAt).toEqual(first.contacts[0]!.replacedAt)
  expect(edited[1]!.replacedAt).toBeUndefined()
})

it('site web : http(s) seulement, préfixe ajouté', () => {
  expect(normalizeWebsite('galerie.fr')).toBe('https://galerie.fr/')
  expect(normalizeWebsite('http://galerie.fr/expo')).toBe('http://galerie.fr/expo')
  expect(normalizeWebsite('javascript:alert(1)')).toBe('')
  expect(normalizeWebsite('')).toBe('')
})

it('deux homonymes : la personne promue est celle dont l’e-mail correspond, sans mélange de coordonnées', () => {
  const next = redirectToContact(
    {
      contactName: 'Accueil',
      contactPhone: '0100000000',
      contacts: [
        { name: 'Camille', role: '', email: 'camille.a@x.fr', phone: '0611111111' },
        { name: 'Camille', role: '', email: 'camille.b@x.fr', phone: '0622222222' },
      ],
    },
    { name: 'Camille', role: '', email: 'camille.b@x.fr', phone: '' },
  )
  expect(next).toMatchObject({ contactEmail: 'camille.b@x.fr', contactPhone: '0622222222' })
  expect(next.contacts.map((c) => c.email)).toContain('camille.a@x.fr')
})

it('keepReplacedAt reconnaît la personne malgré un numéro retouché, une date par personne', () => {
  const at = new Date('2026-11-20T10:00:00Z')
  const kept = keepReplacedAt(
    [
      { name: 'Jean Martin', role: '', email: '', phone: '0123456789' },
      { name: 'Jean Martin', role: '', email: '', phone: '' },
    ],
    [{ name: 'jean martin', role: '', email: '', phone: '01 23 45 67 89', replacedAt: at }],
  )
  expect(kept.map((c) => c.replacedAt ?? null)).toEqual([at, null])
})
