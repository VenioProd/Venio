import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import authRoutes from '../routes/auth.js'
import adminClientRoutes from '../routes/admin/clients/index.js'
import User from '../models/User.js'
import { normalizeAccountEmail } from '../lib/accountEmail.js'

/**
 * Audit parcours du 7 décembre 2026, C3 : la création retirait les points et le
 * `+suffixe` d'une adresse Gmail, la connexion non. Même normalisation partout
 * désormais : minuscules et `trim`, rien d'autre.
 */
let app: Express
let adminCookie: string

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/auth', authRoutes)
  app.use('/api/admin/clients', adminClientRoutes)
})

afterAll(teardownMongo)

beforeEach(async () => {
  await clearDb()
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@example.test',
    passwordHash: await bcrypt.hash('x', 4),
    role: 'SUPER_ADMIN',
  })
  const { token } = await createSession(String(admin._id))
  adminCookie = `venio_session=${token}`
})

describe('normalisation unique des emails de compte', () => {
  it.each([
    ['  Jean.Dupont+Venio@GMail.com ', 'jean.dupont+venio@gmail.com'],
    ['ana@exemple.fr', 'ana@exemple.fr'],
    [42, ''],
  ])('normalizeAccountEmail(%j) = %j', (input, expected) => {
    expect(normalizeAccountEmail(input)).toBe(expected)
  })

  it('un client Gmail à points et +suffixe créé par l’admin peut se connecter avec son adresse', async () => {
    const password = 'Une phrase de passe solide 2026'
    await request(app)
      .post('/api/admin/clients')
      .set('Cookie', adminCookie)
      .send({ companyName: 'ACME', name: 'Jean Dupont', email: ' Jean.Dupont+Venio@Gmail.com ', password })
      .expect(201)

    const stored = await User.findOne({ role: 'CLIENT' }).lean()
    expect(stored?.email).toBe('jean.dupont+venio@gmail.com')

    await request(app).post('/api/auth/login').send({ email: 'Jean.Dupont+Venio@gmail.com', password }).expect(200)
  })

  it('la modification d’email garde aussi points et sous-adresse', async () => {
    const client = await User.create({
      name: 'Marie',
      email: 'marie@exemple.fr',
      passwordHash: await bcrypt.hash('x', 4),
      role: 'CLIENT',
    })
    await request(app)
      .patch(`/api/admin/clients/${client._id}`)
      .set('Cookie', adminCookie)
      .send({ email: 'Ma.Rie+Pro@gmail.com' })
      .expect(200)
    expect((await User.findById(client._id).lean())?.email).toBe('ma.rie+pro@gmail.com')
  })
})
