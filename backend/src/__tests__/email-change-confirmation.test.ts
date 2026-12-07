// Changement d'adresse e-mail confirmé par lien (audit options-réglages C-09) :
// l'adresse ne change qu'au clic sur le lien envoyé à la NOUVELLE adresse ;
// jeton à usage unique, expirant, stocké haché ; l'ancienne adresse est prévenue.
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import bcrypt from 'bcryptjs'
import crypto from 'node:crypto'
import express from 'express'
import request from 'supertest'
import authRoutes from '../routes/auth.js'
import User from '../models/User.js'
import AuditLog from '../models/AuditLog.js'
import EmailChangeToken from '../models/EmailChangeToken.js'
import PasswordResetToken from '../models/PasswordResetToken.js'
import { createSession } from '../lib/session.js'
import { issuePasswordResetToken } from '../lib/auth/passwordReset.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

interface SentMail {
  to: string
  subject: string
  text: string
  html: string
}
const sendMail = vi.hoisted(() => vi.fn(async (_mail: unknown) => ({ messageId: 'test' })))
vi.mock('../lib/email/transport.js', async () => {
  const actual = await vi.importActual<typeof import('../lib/email/transport.js')>('../lib/email/transport.js')
  return { ...actual, getTransporter: () => ({ sendMail }) }
})

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)

const PASSWORD = 'Gentiane-Orbite-58'
const NEW_EMAIL = 'nouvelle@example.test'
let seq = 0

async function createUser(extra: Record<string, unknown> = {}) {
  seq += 1
  return User.create({
    email: `ancienne${seq}@example.test`,
    name: 'Camille',
    role: 'ADMIN',
    passwordHash: await bcrypt.hash(PASSWORD, 4),
    ...extra,
  })
}
async function cookieFor(userId: unknown) {
  const { token } = await createSession(String(userId))
  return `venio_session=${token}`
}
const mails = () => sendMail.mock.calls.map(([mail]) => mail as SentMail)
const mailTo = (to: string) => mails().find((mail) => mail.to === to)

/** Demande le changement et rend le jeton lu dans l'e-mail envoyé à la nouvelle adresse. */
async function requestChange(user: { _id: unknown }, email = NEW_EMAIL) {
  const res = await request(app)
    .patch('/api/auth/profile')
    .set('Cookie', await cookieFor(user._id))
    .send({ email, currentPassword: PASSWORD })
    .expect(200)
  const link = mailTo(email)?.text.match(/\/confirmer-email#([a-f0-9]{64})/)
  expect(link).toBeTruthy()
  return { res, token: link![1]! }
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  sendMail.mockClear()
})

describe('changement d’adresse e-mail par lien de confirmation', () => {
  it('envoie le lien à la nouvelle adresse, prévient l’ancienne, et ne change rien avant le clic', async () => {
    const user = await createUser()
    const { res, token } = await requestChange(user)

    expect(res.body.user.email).toBe(user.email)
    expect(res.body.emailChange).toMatchObject({ pending: true, newEmail: NEW_EMAIL, sent: true })
    expect((await User.findById(user._id))!.email).toBe(user.email)
    expect(mailTo(user.email)?.subject).toContain('Demande de changement')
    expect(mailTo(user.email)?.text).toContain(NEW_EMAIL)
    // Jeton stocké haché, jamais en clair.
    const stored = await EmailChangeToken.findOne({ userId: user._id }).lean()
    expect(stored?.tokenHash).toBe(crypto.createHash('sha256').update(token).digest('hex'))
    expect(JSON.stringify(stored)).not.toContain(token)

    const pending = await request(app)
      .get('/api/auth/email-change')
      .set('Cookie', await cookieFor(user._id))
      .expect(200)
    expect(pending.body.pending.newEmail).toBe(NEW_EMAIL)
  })

  it('le clic change l’adresse, une seule fois, journalise et invalide les liens de réinitialisation', async () => {
    const user = await createUser()
    const previous = user.email
    const { token } = await requestChange(user)
    await issuePasswordResetToken(user._id)
    sendMail.mockClear()

    const ok = await request(app).post('/api/auth/confirm-email-change').send({ token }).expect(200)
    expect(ok.body).toEqual({ email: NEW_EMAIL, loginPath: '/admin/login' })
    expect((await User.findById(user._id))!.email).toBe(NEW_EMAIL)
    expect(mailTo(previous)?.subject).toContain('modifiée')
    expect(await PasswordResetToken.countDocuments({ userId: user._id, usedAt: null })).toBe(0)
    const audit = await AuditLog.findOne({ action: 'EMAIL_CHANGED', userId: user._id }).lean()
    expect(audit?.metadata).toMatchObject({ before: { email: previous }, after: { email: NEW_EMAIL } })

    const again = await request(app).post('/api/auth/confirm-email-change').send({ token }).expect(400)
    expect(again.body.code).toBe('EMAIL_CHANGE_TOKEN_INVALID')
  })

  it('refuse un lien expiré, inconnu ou mal formé', async () => {
    const user = await createUser()
    const { token } = await requestChange(user)
    await EmailChangeToken.updateOne({ userId: user._id }, { $set: { expiresAt: new Date(Date.now() - 1000) } })
    for (const candidate of [token, 'a'.repeat(64), 'pas-un-jeton', { $ne: null }]) {
      const res = await request(app).post('/api/auth/confirm-email-change').send({ token: candidate }).expect(400)
      expect(res.body.code).toBe('EMAIL_CHANGE_TOKEN_INVALID')
    }
    expect((await User.findById(user._id))!.email).toBe(user.email)
  })

  it('seul le dernier lien demandé fonctionne', async () => {
    const user = await createUser()
    const first = await requestChange(user, 'premiere@example.test')
    const second = await requestChange(user, 'seconde@example.test')
    await request(app).post('/api/auth/confirm-email-change').send({ token: first.token }).expect(400)
    await request(app).post('/api/auth/confirm-email-change').send({ token: second.token }).expect(200)
    expect((await User.findById(user._id))!.email).toBe('seconde@example.test')
  })

  it('refuse si l’adresse a été prise entre la demande et le clic', async () => {
    const user = await createUser()
    const { token } = await requestChange(user)
    await User.create({ email: NEW_EMAIL, name: 'Autre', role: 'CLIENT', passwordHash: 'x' })
    const res = await request(app).post('/api/auth/confirm-email-change').send({ token }).expect(409)
    expect(res.body.code).toBe('EMAIL_TAKEN')
    expect((await User.findById(user._id))!.email).toBe(user.email)
  })

  it('l’annulation, ou un changement de mot de passe, rendent le lien caduc', async () => {
    const user = await createUser()
    const { token } = await requestChange(user)
    await request(app)
      .delete('/api/auth/email-change')
      .set('Cookie', await cookieFor(user._id))
      .expect(204)
    await request(app).post('/api/auth/confirm-email-change').send({ token }).expect(400)

    const other = await requestChange(user)
    await request(app)
      .post('/api/auth/change-password')
      .set('Cookie', await cookieFor(user._id))
      .send({ currentPassword: PASSWORD, newPassword: 'Nouveau-Mot-de-passe-solide-2026!' })
      .expect(200)
    await request(app).post('/api/auth/confirm-email-change').send({ token: other.token }).expect(400)
    expect((await User.findById(user._id))!.email).toBe(user.email)
  })

  it('écrit le lien de confirmation dans la langue du compte', async () => {
    const user = await createUser({ locale: 'en' })
    await requestChange(user)
    expect(mailTo(NEW_EMAIL)?.subject).toContain('Confirm your new email address')
    expect(mailTo(user.email)?.subject).toContain('Request to change your email address')
  })
})
