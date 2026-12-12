import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { promises as fsp } from 'fs'
import os from 'os'
import path from 'path'
import mongoose from 'mongoose'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import StripeEvent from '../models/StripeEvent.js'
import WebhookEndpoint from '../models/WebhookEndpoint.js'
import WebhookDelivery from '../models/WebhookDelivery.js'
import AutomationLog from '../automation/models/AutomationLog.js'
import { getIntegrationsHealth, type IntegrationHealth } from '../lib/health/integrations.js'

/** Santé des intégrations dans la santé système (audit SYS-03). */
const ENV_KEYS = [
  'STRIPE_SECRET_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'PUBLIC_APP_URL',
  'NEXTCLOUD_URL',
  'NEXTCLOUD_USER',
  'NEXTCLOUD_APP_PASSWORD',
  'BACKUP_DIR',
] as const
const saved: Record<string, string | undefined> = {}
let dir: string
const NOW = new Date('2026-12-07T10:00:00Z')

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  for (const key of ENV_KEYS) saved[key] = process.env[key]
  for (const key of ENV_KEYS) delete process.env[key]
  dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'venio-health-'))
  process.env.BACKUP_DIR = dir
})
afterEach(async () => {
  for (const key of ENV_KEYS) {
    if (saved[key] === undefined) delete process.env[key]
    else process.env[key] = saved[key]
  }
  await fsp.rm(dir, { recursive: true, force: true })
})

const byKey = (list: IntegrationHealth[], key: IntegrationHealth['key']) => list.find((i) => i.key === key)!

describe('getIntegrationsHealth', () => {
  it('signale les intégrations non configurées sans les compter en erreur', async () => {
    const list = await getIntegrationsHealth(NOW)
    expect(list.map((i) => i.key)).toEqual(['stripe', 'telephony', 'nextcloud', 'webhooks', 'backup'])
    expect(byKey(list, 'stripe').status).toBe('disabled')
    expect(byKey(list, 'telephony').status).toBe('disabled')
    expect(byKey(list, 'nextcloud').status).toBe('disabled')
    expect(byKey(list, 'webhooks').status).toBe('disabled')
    expect(byKey(list, 'backup')).toMatchObject({ status: 'error', detail: 'Aucune sauvegarde trouvée.' })
  })

  it('Stripe : dernière réussite et événements à reprendre', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_x'
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_x'
    process.env.PUBLIC_APP_URL = 'https://app.test'
    await StripeEvent.create({ eventId: 'evt_1', type: 'payment_intent.succeeded', status: 'PROCESSED' })
    let stripe = byKey(await getIntegrationsHealth(NOW), 'stripe')
    expect(stripe.status).toBe('ok')
    expect(stripe.lastSuccessAt).not.toBeNull()

    await StripeEvent.create({ eventId: 'evt_2', type: 'charge.refunded', status: 'NEEDS_REVIEW' })
    stripe = byKey(await getIntegrationsHealth(NOW), 'stripe')
    expect(stripe.status).toBe('warning')
    expect(stripe.detail).toContain('1 événement Stripe à reprendre')
    expect(stripe.lastFailureAt).not.toBeNull()
    expect(JSON.stringify(stripe)).not.toContain('sk_test_x')
  })

  it('Nextcloud : un échec plus récent que la dernière réussite passe en erreur', async () => {
    process.env.NEXTCLOUD_URL = 'https://cloud.test'
    process.env.NEXTCLOUD_USER = 'venio'
    process.env.NEXTCLOUD_APP_PASSWORD = 'app-pass'
    const run = (status: InstanceType<typeof AutomationLog>['status'], startedAt: Date) =>
      AutomationLog.create({
        automationKey: 'nextcloud.sync_uploads',
        executionType: 'cron',
        triggerSource: 'scheduler',
        idempotencyKey: `nc-${startedAt.getTime()}`,
        status,
        startedAt,
      })
    await run('SUCCESS', new Date('2026-12-07T08:00:00Z'))
    expect(byKey(await getIntegrationsHealth(NOW), 'nextcloud').status).toBe('ok')
    await run('FAILED', new Date('2026-12-07T09:00:00Z'))
    const nc = byKey(await getIntegrationsHealth(NOW), 'nextcloud')
    expect(nc.status).toBe('error')
    expect(nc.lastFailureAt).toBe('2026-12-07T09:00:00.000Z')
  })

  it('webhooks sortants : échecs récents puis endpoint désactivé', async () => {
    const endpoint = await WebhookEndpoint.create({
      name: 'Kuro',
      url: 'https://kuro.test/hook',
      secretEncrypted: 'enc',
      lastSuccessAt: new Date('2026-12-06T10:00:00Z'),
      lastFailureAt: new Date('2026-12-07T09:00:00Z'),
    })
    expect(byKey(await getIntegrationsHealth(NOW), 'webhooks').status).toBe('ok')

    await WebhookDelivery.create({
      endpoint: endpoint._id,
      eventId: new mongoose.Types.ObjectId().toString(),
      eventType: 'project.updated',
      payload: {},
      status: 'FAILED',
    })
    const failing = byKey(await getIntegrationsHealth(NOW), 'webhooks')
    expect(failing.status).toBe('warning')
    expect(failing.lastFailureAt).toBe('2026-12-07T09:00:00.000Z')

    await WebhookEndpoint.updateOne({ _id: endpoint._id }, { isActive: false, disabledAt: NOW })
    expect(byKey(await getIntegrationsHealth(NOW), 'webhooks').status).toBe('error')
  })

  it('sauvegardes : archive récente en ordre, ancienne en alerte', async () => {
    const file = path.join(dir, 'venio-backup-2026-12-07T00-00-00.archive.gz')
    await fsp.writeFile(file, 'x')
    const fresh = new Date('2026-12-07T00:01:00Z')
    await fsp.utimes(file, fresh, fresh)
    expect(byKey(await getIntegrationsHealth(NOW), 'backup').status).toBe('ok')
    const old = new Date('2026-12-04T00:01:00Z')
    await fsp.utimes(file, old, old)
    expect(byKey(await getIntegrationsHealth(NOW), 'backup').status).toBe('error')
  })
})
