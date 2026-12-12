import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import notificationPreferencesRoutes from '../routes/notificationPreferences.js'
import User from '../models/User.js'
import { createSession } from '../lib/session.js'
import { invalidatePreferencesCache, shouldNotify } from '../lib/notificationPreferences.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/notification-preferences', notificationPreferencesRoutes)

let seq = 0
async function login(role: import('../types/enums.js').UserRole) {
  seq += 1
  const user = await User.create({ email: `prefs${seq}@example.test`, name: 'Compte', role, passwordHash: 'x' })
  const { token } = await createSession(String(user._id))
  return { user, cookie: `venio_session=${token}` }
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('GET /api/notification-preferences', () => {
  it('propose à un client ses types seulement, avec libellés et canaux', async () => {
    const { cookie } = await login('CLIENT')
    const res = await request(app).get('/api/notification-preferences').set('Cookie', cookie).expect(200)
    expect(res.body.types).toContain('PROJECT_UPDATE')
    expect(res.body.types).toContain('QUOTE_PROPOSAL_SENT')
    expect(res.body.types.some((t: string) => t.startsWith('CRM_') || t.startsWith('WEBHOOK_'))).toBe(false)
    expect(Object.keys(res.body.preferences).sort()).toEqual([...res.body.types].sort())
    const quote = res.body.catalog.find((e: { type: string }) => e.type === 'QUOTE_PROPOSAL_SENT')
    expect(quote).toMatchObject({ label: 'Devis à signer', channels: ['inApp', 'push'] })
  })

  it('propose les webhooks à un administrateur', async () => {
    const { cookie } = await login('SUPER_ADMIN')
    const res = await request(app).get('/api/notification-preferences').set('Cookie', cookie).expect(200)
    expect(res.body.types).toContain('WEBHOOK_ENDPOINT_DISABLED')
    expect(res.body.types).toContain('CRM_LEAD_CREATED')
  })
})

describe('PATCH /api/notification-preferences', () => {
  it('ignore les types hors rôle et les canaux non réglables', async () => {
    const { user, cookie } = await login('CLIENT')
    await request(app)
      .patch('/api/notification-preferences')
      .set('Cookie', cookie)
      .send({
        preferences: {
          PROJECT_UPDATE: { email: false },
          CRM_LEAD_CREATED: { inApp: false },
          QUOTE_PROPOSAL_SENT: { email: false, push: false },
        },
      })
      .expect(200)
    invalidatePreferencesCache(String(user._id))
    expect(await shouldNotify(String(user._id), 'PROJECT_UPDATE', 'email')).toBe(false)
    expect(await shouldNotify(String(user._id), 'QUOTE_PROPOSAL_SENT', 'push')).toBe(false)
    // Canal non réglable : toujours délivré.
    expect(await shouldNotify(String(user._id), 'QUOTE_PROPOSAL_SENT', 'email')).toBe(true)
    // Type hors du rôle client : la demande est ignorée.
    expect(await shouldNotify(String(user._id), 'CRM_LEAD_CREATED', 'inApp')).toBe(true)
  })
})
