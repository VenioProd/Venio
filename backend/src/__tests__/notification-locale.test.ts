import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import User from '../models/User.js'
import Notification from '../models/Notification.js'
import { createNotification } from '../lib/notifications.js'
import { emailLayout } from '../lib/email/layout.js'
import { routeEmail } from '../lib/email/notificationEmail.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

vi.mock('../lib/webPush.js', () => ({ sendPushToUser: vi.fn(async () => undefined) }))
vi.mock('../lib/apns.js', () => ({ sendApnsToUser: vi.fn(async () => undefined) }))
vi.mock('../lib/webhookEvents.js', () => ({ emitWebhookEventInBackground: vi.fn() }))

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

async function account(email: string, locale: 'fr' | 'en' | null) {
  return User.create({ email, name: 'Compte', role: 'ADMIN', passwordHash: 'x', locale })
}

describe('langue du compte — notifications web', () => {
  it('rédige la notification en anglais pour un compte en anglais quand la traduction existe', async () => {
    const user = await account('en@example.test', 'en')
    await createNotification({
      recipient: user._id,
      type: 'CRM_LEAD_ASSIGNED',
      title: 'Lead assigné',
      message: 'ACME',
    })
    const stored = await Notification.findOne({ recipient: user._id }).lean()
    expect(stored?.title).toBe('Lead assigned to you')
    expect(stored?.message).toBe('ACME')
  })

  it('garde le français pour un compte en français, ou sans traduction disponible', async () => {
    const fr = await account('fr@example.test', 'fr')
    const en = await account('en2@example.test', 'en')
    await createNotification({ recipient: fr._id, type: 'CRM_LEAD_ASSIGNED', title: 'Lead assigné' })
    await createNotification({ recipient: en._id, type: 'TASK_ASSIGNED', title: 'Nouvelle tâche' })
    expect((await Notification.findOne({ recipient: fr._id }).lean())?.title).toBe('Lead assigné')
    expect((await Notification.findOne({ recipient: en._id }).lean())?.title).toBe('Nouvelle tâche')
  })
})

describe('langue du compte — e-mails', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('rend le cadre commun dans la langue du destinataire, avec la mention de préférence', async () => {
    vi.stubEnv('VENIO_AUTOMATIC_EMAILS_ENABLED', 'true')
    await account('mail-en@example.test', 'en')
    let html = ''
    await routeEmail('sendTaskAssignedEmail', async () => {
      html = emailLayout({ title: 'x', body: 'y' })
      return { sent: true }
    })({ to: 'mail-en@example.test' })
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('All rights reserved.')
    expect(html).toContain('Task assigned')
  })

  it('reste en français par défaut et sans mention pour un e-mail transactionnel', async () => {
    let html = ''
    await routeEmail('sendPasswordResetEmail', async () => {
      html = emailLayout({ title: 'x', body: 'y' })
      return { sent: true }
    })({ to: 'personne@example.test' })
    expect(html).toContain('<html lang="fr">')
    expect(html).not.toContain('Vous recevez cet e-mail car')
  })
})
