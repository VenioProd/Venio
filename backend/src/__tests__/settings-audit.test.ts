import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import notificationPreferencesRoutes from '../routes/notificationPreferences.js'
import automationRoutes from '../routes/admin/automations.js'
import internSettingsRoutes from '../routes/admin/interns/settings.js'
import User from '../models/User.js'
import AuditLog from '../models/AuditLog.js'
import { createSession } from '../lib/session.js'
import { settingsDiff } from '../lib/audit/settingsAudit.js'
import { registerAutomation } from '../automation/registry.js'
import type { AutomationDefinition } from '../automation/types.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/notification-preferences', notificationPreferencesRoutes)
app.use('/api/admin/automations', automationRoutes)
app.use('/api/admin/interns', internSettingsRoutes)

let seq = 0
async function login(role: import('../types/enums.js').UserRole = 'SUPER_ADMIN') {
  seq += 1
  const user = await User.create({ email: `audit${seq}@example.test`, name: 'Audit', role, passwordHash: 'x' })
  const { token } = await createSession(String(user._id))
  return { user, cookie: `venio_session=${token}` }
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('settingsDiff', () => {
  it('liste les champs modifiés, chemins pointés compris', () => {
    expect(
      settingsDiff(
        { a: 1, nested: { b: true, c: 'x' }, updatedAt: 1 },
        { a: 1, nested: { b: false, c: 'x' }, updatedAt: 2 },
      ),
    ).toEqual([{ field: 'nested.b', before: true, after: false }])
  })

  it('masque les secrets et ne garde que le début et la fin d’un IBAN', () => {
    const diff = settingsDiff(
      { webhookSecret: 'old', ibanList: [{ _id: '1', iban: 'FR7630006000011234567890189' }] },
      { webhookSecret: 'new', ibanList: [{ _id: '2', iban: 'FR7612345000011234567890100' }] },
    )
    expect(diff.find((c) => c.field === 'webhookSecret')).toEqual({
      field: 'webhookSecret',
      before: '[masqué]',
      after: '[masqué]',
    })
    const iban = diff.find((c) => c.field === 'ibanList')
    expect(JSON.stringify(iban)).not.toContain('30006000011234567890')
    expect(iban?.after).toEqual([{ iban: 'FR76…0100' }])
  })

  it('ignore une réécriture de liste identique (nouveaux _id de sous-documents)', () => {
    expect(settingsDiff({ list: [{ _id: 'a', x: 1 }] }, { list: [{ _id: 'b', x: 1 }] })).toEqual([])
  })
})

describe('journal des réglages', () => {
  it('préférences de notification : une entrée avec le diff', async () => {
    const { user, cookie } = await login('ADMIN')
    await request(app)
      .patch('/api/notification-preferences')
      .set('Cookie', cookie)
      .send({ preferences: { TASK_ASSIGNED: { email: false } } })
      .expect(200)
    const log = await AuditLog.findOne({ action: 'NOTIFICATION_PREFERENCES_UPDATED' }).lean()
    expect(String(log?.userId)).toBe(String(user._id))
    expect(log?.metadata?.diff).toEqual([{ field: 'TASK_ASSIGNED.email', before: true, after: false }])
  })

  it('n’écrit rien quand rien ne change', async () => {
    const { cookie } = await login('ADMIN')
    await request(app)
      .patch('/api/notification-preferences')
      .set('Cookie', cookie)
      .send({ preferences: { TASK_ASSIGNED: { email: true } } })
      .expect(200)
    expect(await AuditLog.countDocuments({ action: 'NOTIFICATION_PREFERENCES_UPDATED' })).toBe(0)
  })

  it('automatisations : valide les champs et journalise l’activation', async () => {
    const { cookie } = await login('SUPER_ADMIN')
    const automation: AutomationDefinition = {
      key: 'test.settings_audit',
      title: 'Test',
      domain: 'test',
      triggerType: 'cron',
      schedule: '08:00',
      channels: ['in_app'],
      recipientStrategy: ['admins'],
      retryable: false,
      maxRetries: 0,
      defaultEnabled: true,
      permissionsScope: ['SUPER_ADMIN'],
      buildIdempotencyKey: (ctx) => `test.settings_audit:${ctx.dateKey}`,
      evaluate: async () => true,
      execute: async () => ({ actionsExecuted: [], recipientsNotified: [] }),
    }
    registerAutomation(automation)
    await request(app)
      .patch(`/api/admin/automations/${automation.key}/settings`)
      .set('Cookie', cookie)
      .send({ channels: ['pigeon'] })
      .expect(400)
    await request(app)
      .patch(`/api/admin/automations/${automation.key}/settings`)
      .set('Cookie', cookie)
      .send({ throttleWindowMinutes: -5 })
      .expect(400)
    await request(app)
      .patch(`/api/admin/automations/${automation.key}/settings`)
      .set('Cookie', cookie)
      .send({ enabled: !automation.defaultEnabled })
      .expect(200)
    const log = await AuditLog.findOne({ action: 'AUTOMATION_SETTINGS_UPDATED' }).lean()
    expect(log?.metadata?.entityId).toBe(automation.key)
    expect(log?.metadata?.diff).toEqual([
      { field: 'enabled', before: automation.defaultEnabled, after: !automation.defaultEnabled },
    ])
  })

  it('stagiaires : journalise les destinataires des rapports', async () => {
    const { user, cookie } = await login('SUPER_ADMIN')
    await request(app)
      .patch('/api/admin/interns/settings/report-notifs')
      .set('Cookie', cookie)
      .send({ recipientIds: ['pas-un-id'] })
      .expect(400)
    await request(app)
      .patch('/api/admin/interns/settings/report-notifs')
      .set('Cookie', cookie)
      .send({ recipientIds: [String(user._id)] })
      .expect(200)
    const log = await AuditLog.findOne({ action: 'INTERN_SETTINGS_UPDATED' }).lean()
    expect(log?.metadata?.diff).toEqual([{ field: 'reportNotifRecipients', before: [], after: [String(user._id)] }])
  })
})
