import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import crmSettingsAuditRoutes from '../routes/admin/crmSettingsAudit.js'
import crmRoutes from '../routes/admin/crm.js'
import User from '../models/User.js'
import AuditLog from '../models/AuditLog.js'
import CrmSettings from '../models/CrmSettings.js'
import { createSession } from '../lib/session.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/admin/crm/settings', crmSettingsAuditRoutes)
app.use('/api/admin/crm', crmRoutes)

let seq = 0
async function login(role: import('../types/enums.js').UserRole = 'SUPER_ADMIN') {
  seq += 1
  const user = await User.create({ email: `crmset${seq}@example.test`, name: 'CRM', role, passwordHash: 'x' })
  const { token } = await createSession(String(user._id))
  return { user, cookie: `venio_session=${token}` }
}

/** Le journal est écrit à la fin de la réponse : on l'attend un court instant. */
async function auditEntry(action: import('../types/enums.js').AuditAction) {
  for (let i = 0; i < 40; i++) {
    const log = await AuditLog.findOne({ action }).lean()
    if (log) return log
    await new Promise((resolve) => setTimeout(resolve, 25))
  }
  return null
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  await CrmSettings.getSettings()
})

describe('PATCH /api/admin/crm/settings — garde-fou des réglages', () => {
  it('valide les motifs de perte et les interrupteurs du planificateur', async () => {
    const { cookie } = await login()
    const send = (body: Record<string, unknown>) =>
      request(app).patch('/api/admin/crm/settings').set('Cookie', cookie).send(body)
    expect((await send({ lostReasons: [] })).status).toBe(400)
    expect((await send({ lostReasons: ['x'.repeat(61)] })).status).toBe(400)
    const badSwitch = await send({ invoiceRemindersEnabled: 'non' })
    expect(badSwitch.status).toBe(400)
    expect(badSwitch.body.field).toBe('invoiceRemindersEnabled')
    expect((await send({ invoiceReminderDays: 0 })).status).toBe(400)
    expect(await AuditLog.countDocuments({ action: 'CRM_SETTINGS_UPDATED' })).toBe(0)
  })

  it('enregistre les motifs nettoyés et journalise les champs modifiés', async () => {
    const { user, cookie } = await login()
    const res = await request(app)
      .patch('/api/admin/crm/settings')
      .set('Cookie', cookie)
      .send({ lostReasons: [' Prix ', 'prix', 'Budget gelé'], invoiceRemindersEnabled: false })
    expect(res.status).toBe(200)
    expect(res.body.settings.lostReasons).toEqual(['Prix', 'Budget gelé'])
    expect(res.body.settings.invoiceRemindersEnabled).toBe(false)
    const log = await auditEntry('CRM_SETTINGS_UPDATED')
    expect(String(log?.userId)).toBe(String(user._id))
    const fields = (log?.metadata?.diff as Array<{ field: string }>).map((change) => change.field)
    expect(fields).toEqual(expect.arrayContaining(['invoiceRemindersEnabled', 'lostReasons']))
  })

  it('refuse un compte client avant toute validation', async () => {
    const { cookie } = await login('CLIENT')
    const res = await request(app).patch('/api/admin/crm/settings').set('Cookie', cookie).send({ lostReasons: [] })
    expect(res.status).toBe(403)
  })
})
