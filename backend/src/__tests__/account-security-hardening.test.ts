import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import bcrypt from 'bcryptjs'
import express from 'express'
import request from 'supertest'
import authRoutes from '../routes/auth.js'
import twoFactorRoutes from '../routes/admin/twoFactor.js'
import auth from '../middleware/auth.js'
import requireMfa from '../middleware/mfa.js'
import User from '../models/User.js'
import AuditLog from '../models/AuditLog.js'
import PushSubscription from '../models/PushSubscription.js'
import PasswordResetToken from '../models/PasswordResetToken.js'
import { createSession } from '../lib/session.js'
import { generateTotp, generateTotpSecret } from '../lib/auth/totp.js'
import { sealTotpSecret } from '../lib/auth/twoFactor.js'
import { issuePasswordResetToken } from '../lib/auth/passwordReset.js'
import { SECOND_FACTOR_MAX_FAILURES_PER_USER } from '../lib/security/secondFactorLimiter.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const sendEmailChangedNotice = vi.hoisted(() => vi.fn(async () => ({ sent: true })))
vi.mock('../lib/email.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/email.js')>()),
  sendEmailChangedNotice,
}))

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/admin/2fa', twoFactorRoutes)
app.post('/api/admin/sensitive', auth, requireMfa, (_req, res) => res.json({ ok: true }))

const PASSWORD = 'Gentiane-Orbite-58'
let seq = 0

async function createUser(opts: { role?: import('../types/enums.js').UserRole; twoFactor?: boolean } = {}) {
  seq += 1
  const secret = generateTotpSecret()
  const user = await User.create({
    email: `user${seq}@example.test`,
    name: 'Utilisateur Test',
    role: opts.role ?? 'ADMIN',
    passwordHash: await bcrypt.hash(PASSWORD, 4),
    ...(opts.twoFactor ? { twoFactorEnabled: true, twoFactorSecret: sealTotpSecret(secret) } : {}),
  })
  return { user, secret }
}

async function cookieFor(userId: string, options: Parameters<typeof createSession>[1] = {}) {
  const { token } = await createSession(userId, options)
  return `venio_session=${token}`
}

const STALE = () => new Date(Date.now() - 60 * 60 * 1000)

beforeAll(async () => {
  process.env.NODE_ENV = 'test'
  delete process.env.MFA_ENABLED
  await setupMongo()
})
afterAll(teardownMongo)
beforeEach(async () => {
  delete process.env.MFA_ENABLED
  await clearDb()
  sendEmailChangedNotice.mockClear()
})

describe('élévation MFA sans MFA_ENABLED (S-05)', () => {
  it('ne bloque pas un compte sans 2FA', async () => {
    const { user } = await createUser()
    await request(app)
      .post('/api/admin/sensitive')
      .set('Cookie', await cookieFor(String(user._id)))
      .expect(200)
  })

  it('exige un code récent d’un compte qui a activé sa 2FA, puis l’accepte après élévation', async () => {
    const { user, secret } = await createUser({ twoFactor: true })
    const cookie = await cookieFor(String(user._id), { mfaVerifiedAt: STALE() })
    const blocked = await request(app).post('/api/admin/sensitive').set('Cookie', cookie).expect(403)
    expect(blocked.body.error).toBe('MFA_STEP_UP_REQUIRED')

    const stepUp = await request(app)
      .post('/api/admin/2fa/step-up')
      .set('Cookie', cookie)
      .send({ code: generateTotp(secret) })
      .expect(200)
    const elevated = String(stepUp.headers['set-cookie']).split(';')[0]!
    await request(app).post('/api/admin/sensitive').set('Cookie', elevated).expect(200)
  })
})

describe('limite d’essais TOTP en session (S-06)', () => {
  it('bloque l’élévation après trop de codes invalides, même avec un code valide ensuite', async () => {
    const { user, secret } = await createUser({ twoFactor: true })
    const cookie = await cookieFor(String(user._id))
    for (let i = 0; i < SECOND_FACTOR_MAX_FAILURES_PER_USER; i += 1) {
      await request(app).post('/api/admin/2fa/step-up').set('Cookie', cookie).send({ code: '000000' }).expect(401)
    }
    const limited = await request(app)
      .post('/api/admin/2fa/step-up')
      .set('Cookie', cookie)
      .send({ code: generateTotp(secret) })
      .expect(429)
    expect(limited.body.code).toBe('SECOND_FACTOR_RATE_LIMITED')

    // Le compteur est par compte : la désactivation est bloquée elle aussi.
    await request(app).post('/api/admin/2fa/disable').set('Cookie', cookie).send({ code: '000000' }).expect(429)
    // Un autre compte n'est pas touché.
    const other = await createUser({ twoFactor: true })
    await request(app)
      .post('/api/admin/2fa/step-up')
      .set('Cookie', await cookieFor(String(other.user._id)))
      .send({ code: generateTotp(other.secret) })
      .expect(200)
  })
})

describe('désactivation de la 2FA admin', () => {
  it('exige le mot de passe en plus d’un code valide', async () => {
    const { user, secret } = await createUser({ twoFactor: true })
    const cookie = await cookieFor(String(user._id))

    const missing = await request(app)
      .post('/api/admin/2fa/disable')
      .set('Cookie', cookie)
      .send({ code: generateTotp(secret) })
      .expect(400)
    expect(missing.body.code).toBe('INVALID_PASSWORD')
    const wrong = await request(app)
      .post('/api/admin/2fa/disable')
      .set('Cookie', cookie)
      .send({ password: 'pas-le-bon-mot-de-passe', code: generateTotp(secret) })
      .expect(400)
    expect(wrong.body.code).toBe('INVALID_PASSWORD')
    expect((await User.findById(user._id))!.twoFactorEnabled).toBe(true)

    // Les deux refus n'ont pas consommé le pas TOTP : le même code reste valable.
    await request(app)
      .post('/api/admin/2fa/disable')
      .set('Cookie', cookie)
      .send({ password: PASSWORD, code: generateTotp(secret) })
      .expect(200, { enabled: false })
    expect((await User.findById(user._id))!.twoFactorEnabled).toBe(false)
  })

  it('refuse un mot de passe correct sans code valide', async () => {
    const { user } = await createUser({ twoFactor: true })
    await request(app)
      .post('/api/admin/2fa/disable')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ password: PASSWORD, code: '000000' })
      .expect(400)
    expect((await User.findById(user._id))!.twoFactorEnabled).toBe(true)
  })
})

describe('changement d’email (S-07)', () => {
  it('refuse sans le mot de passe actuel, ou avec un mauvais', async () => {
    const { user } = await createUser()
    const cookie = await cookieFor(String(user._id))
    const missing = await request(app)
      .patch('/api/auth/profile')
      .set('Cookie', cookie)
      .send({ email: 'nouvelle@example.test' })
      .expect(400)
    expect(missing.body.code).toBe('INVALID_PASSWORD')
    await request(app)
      .patch('/api/auth/profile')
      .set('Cookie', cookie)
      .send({ email: 'nouvelle@example.test', currentPassword: 'mauvais' })
      .expect(400)
    expect((await User.findById(user._id))!.email).toBe(user.email)
    expect(sendEmailChangedNotice).not.toHaveBeenCalled()
  })

  it('laisse modifier le reste du profil sans mot de passe quand l’email ne change pas', async () => {
    const { user } = await createUser()
    await request(app)
      .patch('/api/auth/profile')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ name: 'Nouveau nom', email: user.email.toUpperCase() })
      .expect(200)
    expect((await User.findById(user._id))!.name).toBe('Nouveau nom')
    expect(sendEmailChangedNotice).not.toHaveBeenCalled()
  })

  it('refuse pendant une impersonation, même avec le mot de passe', async () => {
    const { user } = await createUser({ role: 'CLIENT' })
    const admin = await createUser({ role: 'SUPER_ADMIN' })
    const res = await request(app)
      .patch('/api/auth/profile')
      .set('Cookie', await cookieFor(String(user._id), { impersonatorId: String(admin.user._id) }))
      .send({ email: 'pirate@example.test', currentPassword: PASSWORD })
      .expect(403)
    expect(res.body.code).toBe('EMAIL_CHANGE_FORBIDDEN')
    expect((await User.findById(user._id))!.email).toBe(user.email)
  })

  it('avec le mot de passe, met le changement en attente sans toucher à l’adresse ni aux liens existants', async () => {
    // Le changement effectif (après clic sur le lien) : email-change-confirmation.test.ts.
    const { user } = await createUser()
    const previous = user.email
    await issuePasswordResetToken(user._id)
    const res = await request(app)
      .patch('/api/auth/profile')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ email: 'Nouvelle@Example.test', currentPassword: PASSWORD })
      .expect(200)
    expect(res.body.user.email).toBe(previous)
    expect(res.body.user.passwordHash).toBeUndefined()
    expect(res.body.emailChange).toMatchObject({ pending: true, newEmail: 'nouvelle@example.test' })
    expect(sendEmailChangedNotice).not.toHaveBeenCalled()
    const audit = await AuditLog.findOne({ action: 'EMAIL_CHANGE_REQUESTED', userId: user._id }).lean()
    expect(audit?.metadata).toMatchObject({ before: { email: previous }, after: { email: 'nouvelle@example.test' } })
    expect(await PasswordResetToken.countDocuments({ userId: user._id, usedAt: null })).toBe(1)
  })
})

describe('abonnements push et fin de session (C-10)', () => {
  async function subscribe(userId: import('mongoose').Types.ObjectId | string, endpoint: string) {
    return PushSubscription.create({ user: userId, endpoint, keys: { p256dh: 'p', auth: 'a' } })
  }

  it('supprime l’abonnement de ce navigateur à la déconnexion, et lui seul', async () => {
    const { user } = await createUser()
    const other = await createUser()
    await subscribe(user._id, 'https://push.example/this-browser')
    await subscribe(user._id, 'https://push.example/phone')
    await subscribe(other.user._id, 'https://push.example/someone-else')

    await request(app)
      .post('/api/auth/logout')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ pushEndpoint: 'https://push.example/this-browser' })
      .expect(204)
    // Un endpoint d'un autre compte n'est jamais supprimé par ce biais.
    await request(app)
      .post('/api/auth/logout')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ pushEndpoint: 'https://push.example/someone-else' })
      .expect(204)

    const left = (await PushSubscription.find().lean()).map((sub) => sub.endpoint).sort()
    expect(left).toEqual(['https://push.example/phone', 'https://push.example/someone-else'])
  })

  it('supprime tous les abonnements du compte quand le mot de passe change', async () => {
    const { user } = await createUser()
    const other = await createUser()
    await subscribe(user._id, 'https://push.example/a')
    await subscribe(user._id, 'https://push.example/b')
    await subscribe(other.user._id, 'https://push.example/c')
    await request(app)
      .post('/api/auth/change-password')
      .set('Cookie', await cookieFor(String(user._id)))
      .send({ currentPassword: PASSWORD, newPassword: 'Lichen-Comete-Basalte-31' })
      .expect(200)
    expect(await PushSubscription.countDocuments({ user: user._id })).toBe(0)
    expect(await PushSubscription.countDocuments({ user: other.user._id })).toBe(1)
  })
})
