import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import authRoutes from '../routes/auth.js'
import User from '../models/User.js'
import AuditLog from '../models/AuditLog.js'
import AuthSession from '../models/AuthSession.js'
import { createSession, setSessionCookie } from '../lib/session.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)
// Ouvre une session comme le fait le login, pour vérifier ce qui est enregistré.
app.post('/test/open-session/:userId', async (req, res) => {
  await setSessionCookie(res, req.params.userId)
  res.status(204).send()
})

let seq = 0
async function makeUser(role: import('../types/enums.js').UserRole = 'CLIENT') {
  seq += 1
  return User.create({ email: `sessions${seq}@example.test`, name: 'Sessions', role, passwordHash: 'x' })
}
const cookieOf = (token: string) => `venio_session=${token}`

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('Sessions et appareils (web)', () => {
  it('enregistre navigateur et adresse à l’ouverture de session', async () => {
    const user = await makeUser()
    await request(app)
      .post(`/test/open-session/${user._id}`)
      .set('User-Agent', 'Mozilla/5.0 (Macintosh) Firefox/130.0')
      .set('X-Forwarded-For', '203.0.113.7, 10.0.0.1')
      .expect(204)
    const stored = await AuthSession.findOne({ userId: user._id }).lean()
    expect(stored?.userAgent).toContain('Firefox')
    expect(stored?.ip).toBe('203.0.113.7')
  })

  it('liste les sessions du seul titulaire et marque la session courante', async () => {
    const user = await makeUser()
    const other = await makeUser()
    const current = await createSession(String(user._id), { userAgent: 'Chrome', ip: '1.1.1.1' })
    await createSession(String(user._id), { userAgent: 'Safari' })
    await createSession(String(other._id))
    const res = await request(app).get('/api/auth/sessions').set('Cookie', cookieOf(current.token)).expect(200)
    expect(res.body.sessions).toHaveLength(2)
    const mine = res.body.sessions.find((s: { current: boolean }) => s.current)
    expect(mine).toMatchObject({ userAgent: 'Chrome', ip: '1.1.1.1', assisted: false })
    expect(JSON.stringify(res.body)).not.toContain('tokenHash')
  })

  it('ferme une autre session, refuse la session courante et celle d’un autre compte', async () => {
    const user = await makeUser()
    const other = await makeUser()
    const current = await createSession(String(user._id))
    const second = await createSession(String(user._id))
    const foreign = await createSession(String(other._id))
    const list = await request(app).get('/api/auth/sessions').set('Cookie', cookieOf(current.token)).expect(200)
    const currentId = list.body.sessions.find((s: { current: boolean }) => s.current).id
    const secondId = list.body.sessions.find((s: { current: boolean }) => !s.current).id
    const foreignId = String((await AuthSession.findOne({ userId: other._id }).lean())?._id)

    await request(app).delete(`/api/auth/sessions/${currentId}`).set('Cookie', cookieOf(current.token)).expect(400)
    await request(app).delete(`/api/auth/sessions/${foreignId}`).set('Cookie', cookieOf(current.token)).expect(404)
    await request(app).delete(`/api/auth/sessions/${secondId}`).set('Cookie', cookieOf(current.token)).expect(204)

    // La session fermée ne donne plus accès ; celle de l'autre compte reste ouverte.
    await request(app).get('/api/auth/sessions').set('Cookie', cookieOf(second.token)).expect(401)
    await request(app).get('/api/auth/sessions').set('Cookie', cookieOf(foreign.token)).expect(200)
    const log = await AuditLog.findOne({ action: 'SESSION_REVOKED' }).lean()
    expect(String(log?.userId)).toBe(String(user._id))
  })

  it('ferme toutes les autres sessions en gardant la session courante', async () => {
    const user = await makeUser('ADMIN')
    const current = await createSession(String(user._id))
    await createSession(String(user._id))
    await createSession(String(user._id))
    const res = await request(app)
      .post('/api/auth/sessions/revoke-others')
      .set('Cookie', cookieOf(current.token))
      .expect(200)
    expect(res.body.revoked).toBe(2)
    const list = await request(app).get('/api/auth/sessions').set('Cookie', cookieOf(current.token)).expect(200)
    expect(list.body.sessions).toHaveLength(1)
    expect(list.body.sessions[0].current).toBe(true)
  })
})
