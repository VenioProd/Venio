import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest'
import request from 'supertest'
import type { Express } from 'express'
import bcrypt from 'bcryptjs'
import { setupMongo, teardownMongo, clearDb } from './helpers/mongoTestEnv.js'
import { createTestApp, createAgentTokenInDb, authHeaders, uniqueIdempotencyKey } from './helpers/agentTestApp.js'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import Interaction from '../models/Interaction.js'
import CrmSettings, { DEFAULT_SOFTWARE_OPTIONS } from '../models/CrmSettings.js'
import { normalizeEnrichedLeadFields, applySchoolFilters } from '../lib/crmLeadFields.js'
import { assertCallOutcome, assertSchoolFields, isLeadChangeError, normalizeLeadPatch } from '../lib/crmLeadService.js'

/**
 * Champs de prospection écoles (ville, groupe, effectif, logiciels, fin d'essai), dernier résultat
 * d'appel écrit par l'API agent et commentaires de lead.
 */

const codeOf = (fn: () => void): string | null => {
  try {
    fn()
    return null
  } catch (err) {
    return isLeadChangeError(err) ? err.code : 'OTHER'
  }
}

describe('normalisation des champs écoles', () => {
  it('tronque, nettoie et convertit', () => {
    const out = normalizeEnrichedLeadFields({
      city: '  Lyon  ',
      schoolGroup: 'x'.repeat(200),
      studentCount: '450',
      trialEndsAt: '2027-01-15',
      currentSoftware: ['Moodle', ' Moodle ', 'Pronote', ''],
    })
    expect(out.city).toBe('Lyon')
    expect(out.schoolGroup).toHaveLength(120)
    expect(out.studentCount).toBe(450)
    expect(out.trialEndsAt).toBeInstanceOf(Date)
    expect(out.currentSoftware).toEqual(['Moodle', 'Pronote'])
  })

  it('efface avec null ou vide', () => {
    const out = normalizeEnrichedLeadFields({ studentCount: ' ', trialEndsAt: null, currentSoftware: null, city: null })
    expect(out.studentCount).toBeNull()
    expect(out.trialEndsAt).toBeNull()
    expect(out.currentSoftware).toEqual([])
    expect(out.city).toBe('')
  })

  it('rend une valeur invalide repérable par la validation', () => {
    const out = normalizeEnrichedLeadFields({ studentCount: 'beaucoup', trialEndsAt: 'pas une date' })
    expect(codeOf(() => assertSchoolFields(out, { softwareOptions: [] }))).toBe('INVALID_STUDENT_COUNT')
    expect(codeOf(() => assertSchoolFields({ trialEndsAt: out.trialEndsAt }, { softwareOptions: [] }))).toBe(
      'INVALID_TRIAL_END',
    )
  })

  it('normalise lastCallOutcome seulement si demandé, avec lastCallAt par défaut', () => {
    expect(normalizeLeadPatch({ lastCallOutcome: 'VOICEMAIL' }).lastCallOutcome).toBeUndefined()
    const patch = normalizeLeadPatch({ lastCallOutcome: 'VOICEMAIL' }, { callOutcome: true })
    expect(patch.lastCallOutcome).toBe('VOICEMAIL')
    expect(patch.lastCallAt).toBeInstanceOf(Date)
    const cleared = normalizeLeadPatch({ lastCallOutcome: null }, { callOutcome: true })
    expect(cleared).toMatchObject({ lastCallOutcome: null, lastCallAt: null })
  })
})

describe('validation des champs écoles', () => {
  const settings = { softwareOptions: ['Moodle', 'Pronote'] }
  it('effectif entier positif ou nul', () => {
    expect(codeOf(() => assertSchoolFields({ studentCount: 0 }, settings))).toBeNull()
    expect(codeOf(() => assertSchoolFields({ studentCount: -1 }, settings))).toBe('INVALID_STUDENT_COUNT')
    expect(codeOf(() => assertSchoolFields({ studentCount: 12.5 }, settings))).toBe('INVALID_STUDENT_COUNT')
  })
  it('logiciels pris dans la liste, sauf ceux déjà portés par le lead', () => {
    expect(codeOf(() => assertSchoolFields({ currentSoftware: ['Moodle'] }, settings))).toBeNull()
    expect(codeOf(() => assertSchoolFields({ currentSoftware: ['Inconnu'] }, settings))).toBe('INVALID_SOFTWARE')
    expect(
      codeOf(() =>
        assertSchoolFields({ currentSoftware: ['Ancien', 'Moodle'] }, settings, { currentSoftware: ['Ancien'] }),
      ),
    ).toBeNull()
  })
  it('résultat d’appel dans la liste configurée', () => {
    const outcomes = { callOutcomes: [{ value: 'VOICEMAIL' }] } as never
    expect(codeOf(() => assertCallOutcome({ lastCallOutcome: 'VOICEMAIL' }, outcomes))).toBeNull()
    expect(codeOf(() => assertCallOutcome({ lastCallOutcome: null }, outcomes))).toBeNull()
    expect(codeOf(() => assertCallOutcome({ lastCallOutcome: 'NOPE' }, outcomes))).toBe('INVALID_CALL_OUTCOME')
    expect(codeOf(() => assertCallOutcome({ lastCallAt: new Date('x') }, outcomes))).toBe('INVALID_CALL_DATE')
  })
  it('filtres ville, groupe et logiciel', () => {
    const filter: Record<string, unknown> = {}
    applySchoolFilters(filter, { city: 'lyon', schoolGroup: 'IONIS', software: 'Net-Yparéo', other: 'x' })
    expect((filter.city as RegExp).test('Lyon')).toBe(true)
    expect((filter.city as RegExp).test('Lyon 2')).toBe(false)
    expect((filter.schoolGroup as RegExp).test('ionis')).toBe(true)
    expect((filter.currentSoftware as RegExp).test('net-yparéo')).toBe(true)
  })
})

describe('API agent — champs écoles, résultat d’appel, commentaires', () => {
  let app: Express
  beforeAll(async () => {
    await setupMongo()
    app = await createTestApp()
  })
  afterAll(async () => {
    await teardownMongo()
  })
  beforeEach(async () => {
    await clearDb()
    await User.create({
      email: 'admin@venio.test',
      passwordHash: await bcrypt.hash('test', 10),
      name: 'Admin',
      role: 'SUPER_ADMIN',
    })
  })

  const post = (secret: string, url: string, body: Record<string, unknown>) =>
    request(app)
      .post(url)
      .set(authHeaders(secret, { idempotencyKey: uniqueIdempotencyKey() }))
      .send(body)
  const patch = (secret: string, url: string, body: Record<string, unknown>) =>
    request(app)
      .patch(url)
      .set(authHeaders(secret, { idempotencyKey: uniqueIdempotencyKey() }))
      .send(body)

  it('crée et met à jour un lead avec les champs écoles et le résultat d’appel', async () => {
    const { plainSecret } = await createAgentTokenInDb(['read:crm', 'write:crm'])
    const created = await post(plainSecret, '/api/v1/agent/leads', {
      company: 'École Test',
      city: 'Lyon',
      schoolGroup: 'IONIS',
      studentCount: 450,
      currentSoftware: ['Net-Yparéo', 'Moodle'],
      trialEndsAt: '2027-01-15T00:00:00.000Z',
      lastCallOutcome: 'VOICEMAIL',
      notes: 'à garder',
    })
    expect(created.status).toBe(201)
    expect(created.body).toMatchObject({
      city: 'Lyon',
      schoolGroup: 'IONIS',
      studentCount: 450,
      currentSoftware: ['Net-Yparéo', 'Moodle'],
      lastCallOutcome: 'VOICEMAIL',
    })
    expect(created.body.trialEndsAt).toBe('2027-01-15T00:00:00.000Z')
    expect(created.body.lastCallAt).toBeTruthy()
    const id = created.body._id

    const updated = await patch(plainSecret, `/api/v1/agent/leads/${id}`, {
      lastCallOutcome: 'CALLBACK',
      lastCallAt: '2026-12-01T09:30:00.000Z',
      studentCount: null,
      currentSoftware: ['Pronote'],
    })
    expect(updated.status).toBe(200)
    expect(updated.body).toMatchObject({
      lastCallOutcome: 'CALLBACK',
      lastCallAt: '2026-12-01T09:30:00.000Z',
      studentCount: null,
      currentSoftware: ['Pronote'],
      city: 'Lyon',
    })
    // Aucun appel fictif n'est consigné et le statut ne bouge pas.
    expect(updated.body.status).toBe(created.body.status)

    const filtered = await request(app)
      .get('/api/v1/agent/leads?software=pronote&city=lyon')
      .set('Authorization', `Bearer ${plainSecret}`)
    expect(filtered.body.total).toBe(1)
    const none = await request(app)
      .get('/api/v1/agent/leads?software=Moodle')
      .set('Authorization', `Bearer ${plainSecret}`)
    expect(none.body.total).toBe(0)
    expect((await Lead.findById(id).lean())?.notes).toBe('à garder')
  })

  it('refuse un résultat d’appel ou un logiciel hors liste (400)', async () => {
    const { plainSecret } = await createAgentTokenInDb(['write:crm'])
    const badOutcome = await post(plainSecret, '/api/v1/agent/leads', {
      company: 'X',
      lastCallOutcome: 'PAS_DANS_LA_LISTE',
    })
    expect(badOutcome.status).toBe(400)
    expect(badOutcome.body.code).toBe('INVALID_CALL_OUTCOME')
    expect(badOutcome.body.details.allowed).toContain('VOICEMAIL')

    const badSoftware = await post(plainSecret, '/api/v1/agent/leads', { company: 'X', currentSoftware: ['Excel'] })
    expect(badSoftware.status).toBe(400)
    expect(badSoftware.body.code).toBe('INVALID_SOFTWARE')

    const badCount = await post(plainSecret, '/api/v1/agent/leads', { company: 'X', studentCount: -3 })
    expect(badCount.status).toBe(400)
    expect(badCount.body.code).toBe('INVALID_STUDENT_COUNT')
    expect(await Lead.countDocuments()).toBe(0)
  })

  it('suit la liste de logiciels des réglages et garde un logiciel retiré', async () => {
    const { plainSecret } = await createAgentTokenInDb(['write:crm'])
    expect(DEFAULT_SOFTWARE_OPTIONS).toContain('Net-Yparéo')
    await CrmSettings.create({ softwareOptions: ['Maison', 'Moodle'] })
    const created = await post(plainSecret, '/api/v1/agent/leads', { company: 'Y', currentSoftware: ['Maison'] })
    expect(created.status).toBe(201)
    await CrmSettings.updateOne({}, { $set: { softwareOptions: ['Moodle'] } })
    const kept = await patch(plainSecret, `/api/v1/agent/leads/${created.body._id}`, {
      currentSoftware: ['Maison', 'Moodle'],
    })
    expect(kept.status).toBe(200)
    expect(kept.body.currentSoftware).toEqual(['Maison', 'Moodle'])
  })

  it('ajoute et liste des commentaires sans toucher aux notes', async () => {
    const { plainSecret } = await createAgentTokenInDb(['read:crm', 'write:crm'])
    const lead = await Lead.create({ company: 'Z', notes: 'notes historiques' })
    const empty = await post(plainSecret, `/api/v1/agent/leads/${lead._id}/comments`, { content: '   ' })
    expect(empty.status).toBe(400)

    const added = await post(plainSecret, `/api/v1/agent/leads/${lead._id}/comments`, {
      content: 'Rappeler en janvier',
    })
    expect(added.status).toBe(201)
    expect(added.body.content).toBe('Rappeler en janvier')
    expect(await Interaction.countDocuments({ subjectType: 'LEAD', kind: 'NOTE' })).toBe(1)

    const list = await request(app)
      .get(`/api/v1/agent/leads/${lead._id}/comments`)
      .set('Authorization', `Bearer ${plainSecret}`)
    expect(list.status).toBe(200)
    expect(list.body.items).toHaveLength(1)
    expect((await Lead.findById(lead._id).lean())?.notes).toBe('notes historiques')

    await Lead.updateOne({ _id: lead._id }, { $set: { anonymizedAt: new Date() } })
    const refused = await post(plainSecret, `/api/v1/agent/leads/${lead._id}/comments`, { content: 'non' })
    expect(refused.status).toBe(409)
  })

  it('exige write:crm pour commenter', async () => {
    const { plainSecret } = await createAgentTokenInDb(['read:crm'])
    const lead = await Lead.create({ company: 'W' })
    const res = await post(plainSecret, `/api/v1/agent/leads/${lead._id}/comments`, { content: 'x' })
    expect(res.status).toBe(403)
  })
})
