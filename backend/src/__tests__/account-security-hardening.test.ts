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

async function createUser(opts: { role?: string; twoFactor?: boolean } = {}) {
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
