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
import User from '../models/User.js'
import { createSession } from '../lib/session.js'
import { migrations } from '../lib/migrations.js'
import { redirectToContact } from '../lib/leadContacts.js'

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
  expect(next.contacts).toEqual([{ name: 'Accueil', role: '', email: '', phone: '+331' }])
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
  expect(next.contacts).toEqual([{ name: 'Accueil', role: '', email: '', phone: '+331' }])
})

it('un document de réglages sans résultats d’appel (cas de la prod) reçoit les neuf résultats par défaut', async () => {
  await CrmSettings.collection.insertOne({ weeklyReportEnabled: false })
  const { callOutcomes } = await CrmSettings.getSettings()
  expect(callOutcomes).toHaveLength(9)
  expect(callOutcomes.map((o) => o.value)).toEqual(expect.arrayContaining(['GATEKEEPER', 'WRONG_CONTACT']))
})
