import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express, { type Request, type Response } from 'express'
import mongoose from 'mongoose'
import request from 'supertest'
import auth from '../middleware/auth.js'
import requireMfa from '../middleware/mfa.js'
import { requireAdmin, requirePermission, userHasPermission } from '../middleware/role.js'
import User from '../models/User.js'
import { PERMISSIONS } from '../lib/permissions.js'
import { createSession, revokeSession } from '../lib/session.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

/**
 * Lectures Mongo d'une requête authentifiée (audit perf B3) : la session et le
 * compte sont lus une fois par le middleware `auth`, puis réutilisés par
 * requireAdmin / requirePermission / userHasPermission / requireMfa. La
 * sémantique de sécurité ne change pas : rien n'est gardé d'une requête à
 * l'autre (révocation, rôle, permissions, 2FA s'appliquent immédiatement).
 */

const app = express()
app.use(express.json())
app.get('/crm', auth, requireAdmin, requirePermission(PERMISSIONS.VIEW_CRM), async (req: Request, res: Response) => {
  // Comme search.ts / quotePortfolio.ts : deux permissions résolues dans le handler.
  const [billing, clients] = await Promise.all([
    userHasPermission(req, PERMISSIONS.VIEW_BILLING),
    userHasPermission(req, PERMISSIONS.MANAGE_CLIENTS),
  ])
  res.json({ role: req.user!.role, billing, clients })
})
app.post('/sensitive', auth, requireAdmin, requireMfa, (_req, res) => res.json({ ok: true }))

// Requête authentifiée autrement que par `auth` (req.user posé à la main, comme les tests de routes).
const manual = express()
manual.use((req, _res, next) => {
  req.user = { id: String(req.headers['x-user-id']), role: 'RH', email: 'rh@example.test', name: 'RH' }
  next()
})
manual.get('/crm', requirePermission(PERMISSIONS.VIEW_CRM), async (req, res) => {
  res.json({ again: await userHasPermission(req, PERMISSIONS.VIEW_CRM) })
})

type Op = { collection: string; method: string }
let ops: Op[] = []
const reads = () => ops.filter((op) => /^find|^count|^aggregate|^distinct/.test(op.method))
const writes = () => ops.filter((op) => /update|insert|replace|delete/i.test(op.method))

let seq = 0
async function createUser(fields: Record<string, unknown> = {}) {
  seq += 1
  return User.create({
    email: `reads${seq}@example.test`,
    name: 'Lecture Test',
    role: 'ADMIN',
    passwordHash: 'x',
    ...fields,
  })
}

async function cookieFor(userId: unknown, options: Parameters<typeof createSession>[1] = {}) {
  const { token } = await createSession(String(userId), options)
  return { cookie: `venio_session=${token}`, token }
}

beforeAll(async () => {
  process.env.NODE_ENV = 'test'
  await setupMongo()
})
afterAll(async () => {
  mongoose.set('debug', false)
  delete process.env.MFA_ENABLED
  await teardownMongo()
})
beforeEach(async () => {
  process.env.MFA_ENABLED = 'true'
  await clearDb()
  ops = []
  mongoose.set('debug', (collection: string, method: string) => {
    ops.push({ collection, method })
  })
})
afterEach(() => {
  mongoose.set('debug', false)
})

describe('lectures Mongo par requête authentifiée', () => {
  it('lit la session et le compte une seule fois, quel que soit le nombre de contrôles', async () => {
    const user = await createUser({ role: 'ADMIN', twoFactorEnabled: true })
    const { cookie } = await cookieFor(user._id, { mfaVerifiedAt: new Date() })
    ops = []

    const res = await request(app).get('/crm').set('Cookie', cookie).expect(200)

    expect(res.body.role).toBe('ADMIN')
    // Avant : session + compte + 2 × enrôlement MFA (ADMIN, MFA armée) + permission + 2 × userHasPermission = 7 lectures.
    expect(reads()).toEqual([
      { collection: 'authsessions', method: 'findOne' },
      { collection: 'users', method: 'findOne' },
    ])
    expect(writes()).toEqual([])
  })

  it('l’élévation MFA réutilise aussi le compte lu avec la session', async () => {
    const user = await createUser({ twoFactorEnabled: true })
    const { cookie } = await cookieFor(user._id, { mfaVerifiedAt: new Date(Date.now() - 60 * 60 * 1000) })
    ops = []

    const res = await request(app).post('/sensitive').set('Cookie', cookie).expect(403)

    expect(res.body.error).toBe('MFA_STEP_UP_REQUIRED')
    expect(reads()).toHaveLength(2)
  })

  it('sans instantané (req.user posé à la main), lit le compte une fois pour toute la requête', async () => {
    const user = await createUser({ role: 'RH', grantedPermissions: [PERMISSIONS.VIEW_CRM] })
    ops = []

    const res = await request(manual).get('/crm').set('x-user-id', String(user._id)).expect(200)

    expect(res.body.again).toBe(true)
    expect(reads()).toEqual([{ collection: 'users', method: 'findOne' }])
  })
})

describe('sémantique de sécurité inchangée', () => {
  it('une session révoquée est refusée dès la requête suivante', async () => {
    const user = await createUser()
    const { cookie, token } = await cookieFor(user._id)
    await request(app).get('/crm').set('Cookie', cookie).expect(200)

    await revokeSession(token)

    await request(app).get('/crm').set('Cookie', cookie).expect(401)
  })

  it('un changement de mot de passe (sessionVersion) invalide la session immédiatement', async () => {
    const user = await createUser()
    const { cookie } = await cookieFor(user._id)
    await request(app).get('/crm').set('Cookie', cookie).expect(200)

    await User.updateOne({ _id: user._id }, { $inc: { sessionVersion: 1 } })

    await request(app).get('/crm').set('Cookie', cookie).expect(401)
  })

  it('un compte désactivé est refusé dès la requête suivante', async () => {
    const user = await createUser()
    const { cookie } = await cookieFor(user._id)
    await request(app).get('/crm').set('Cookie', cookie).expect(200)

    await User.updateOne({ _id: user._id }, { $set: { isActive: false } })

    await request(app).get('/crm').set('Cookie', cookie).expect(401)
  })

  it('le rôle est relu à chaque requête', async () => {
    const user = await createUser({ role: 'MANAGER' })
    const { cookie } = await cookieFor(user._id)
    await request(app).get('/crm').set('Cookie', cookie).expect(200)

    await User.updateOne({ _id: user._id }, { $set: { role: 'CLIENT' } })
    await request(app).get('/crm').set('Cookie', cookie).expect(403)

    await User.updateOne({ _id: user._id }, { $set: { role: 'RH' } })
    await request(app).get('/crm').set('Cookie', cookie).expect(403)
  })

  it('un retrait ou un ajout de permission s’applique dès la requête suivante', async () => {
    const user = await createUser({ role: 'RH' })
    const { cookie } = await cookieFor(user._id)
    await request(app).get('/crm').set('Cookie', cookie).expect(403)

    await User.updateOne({ _id: user._id }, { $set: { grantedPermissions: [PERMISSIONS.VIEW_CRM] } })
    const granted = await request(app).get('/crm').set('Cookie', cookie).expect(200)
    expect(granted.body.billing).toBe(false)

    await User.updateOne({ _id: user._id }, { $set: { deniedPermissions: [PERMISSIONS.VIEW_CRM] } })
    await request(app).get('/crm').set('Cookie', cookie).expect(403)
  })

  it('l’activation de la 2FA entre deux requêtes déclenche l’élévation à la suivante', async () => {
    delete process.env.MFA_ENABLED
    const user = await createUser({ twoFactorEnabled: false })
    const { cookie } = await cookieFor(user._id)
    await request(app).post('/sensitive').set('Cookie', cookie).expect(200)

    await User.updateOne({ _id: user._id }, { $set: { twoFactorEnabled: true } })

    const res = await request(app).post('/sensitive').set('Cookie', cookie).expect(403)
    expect(res.body.error).toBe('MFA_STEP_UP_REQUIRED')
  })

  it('ouvre le délai de grâce MFA une seule fois, puis exige l’enrôlement à son terme', async () => {
    const user = await createUser({ twoFactorEnabled: false })
    const { cookie } = await cookieFor(user._id)

    await request(app).get('/crm').set('Cookie', cookie).expect(200)
    const opened = await User.findById(user._id).select('mfaGraceUntil').lean()
    expect(opened?.mfaGraceUntil).toBeInstanceOf(Date)
    expect(opened!.mfaGraceUntil!.getTime()).toBeGreaterThan(Date.now())

    // Une seconde requête ne repousse pas la fin du délai.
    await request(app).get('/crm').set('Cookie', cookie).expect(200)
    const kept = await User.findById(user._id).select('mfaGraceUntil').lean()
    expect(kept!.mfaGraceUntil!.getTime()).toBe(opened!.mfaGraceUntil!.getTime())

    await User.updateOne({ _id: user._id }, { $set: { mfaGraceUntil: new Date(Date.now() - 1000) } })
    const res = await request(app).get('/crm').set('Cookie', cookie).expect(403)
    expect(res.body.error).toBe('MFA_SETUP_REQUIRED')
  })
})
