import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import settingsRoutes from '../routes/admin/accounting/settings.js'
import User from '../models/User.js'
import CompanySettings from '../models/CompanySettings.js'
import AuditLog from '../models/AuditLog.js'
import { createSession } from '../lib/session.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/admin/accounting/settings', settingsRoutes)

let seq = 0
async function login(role: import('../types/enums.js').UserRole = 'SUPER_ADMIN') {
  seq += 1
  const user = await User.create({ email: `compta${seq}@example.test`, name: 'Compta', role, passwordHash: 'x' })
  const { token } = await createSession(String(user._id))
  return { user, cookie: `venio_session=${token}` }
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('PATCH /api/admin/accounting/settings — champs morts', () => {
  it('calcule isConfigured au lieu de le recevoir du client', async () => {
    const { cookie } = await login()
    const forced = await request(app)
      .patch('/api/admin/accounting/settings')
      .set('Cookie', cookie)
      .send({ isConfigured: true, legalName: 'Venio' })
      .expect(200)
    expect(forced.body.settings.isConfigured).toBe(false)

    const complete = await request(app)
      .patch('/api/admin/accounting/settings')
      .set('Cookie', cookie)
      .send({ siret: '12345678900011', address: { line1: '1 rue de Paris', zip: '75001', city: 'Paris' } })
      .expect(200)
    expect(complete.body.settings.isConfigured).toBe(true)
  })

  it('ignore logoPath (sans lecteur) et enregistre la note de pied de facture', async () => {
    const { cookie } = await login()
    await request(app)
      .patch('/api/admin/accounting/settings')
      .set('Cookie', cookie)
      .send({ logoPath: '/etc/passwd', invoiceFooterNote: 'Merci de votre confiance.' })
      .expect(200)
    const stored = await CompanySettings.findOne({ singletonKey: 'MAIN' }).lean()
    expect(stored?.logoPath).toBe('')
    expect(stored?.invoiceFooterNote).toBe('Merci de votre confiance.')
  })
})

describe('PATCH /api/admin/accounting/settings — coordonnées et IBAN', () => {
  it('refuse un IBAN dont la clé est fausse, un BIC ou un e-mail invalides', async () => {
    const { cookie } = await login()
    const send = (body: Record<string, unknown>) =>
      request(app).patch('/api/admin/accounting/settings').set('Cookie', cookie).send(body)
    const badIban = await send({ ibanList: [{ iban: 'FR7630006000011234567890188' }] })
    expect(badIban.status).toBe(400)
    expect(badIban.body.field).toBe('ibanList.0.iban')
    const badBic = await send({ ibanList: [{ iban: 'FR7630006000011234567890189', bic: 'XX' }] })
    expect(badBic.status).toBe(400)
    const badEmail = await send({ contactEmail: 'pas-un-email' })
    expect(badEmail.status).toBe(400)
    expect(badEmail.body.field).toBe('contactEmail')
  })

  it('formate les IBAN, garde un seul compte par défaut et journalise sans IBAN en clair', async () => {
    const { cookie } = await login()
    const res = await request(app)
      .patch('/api/admin/accounting/settings')
      .set('Cookie', cookie)
      .send({
        contactEmail: 'compta@example.test',
        contactPhone: '+33 1 23 45 67 89',
        ibanList: [
          { label: 'Principal', iban: 'fr76 3000 6000 0112 3456 7890 189', bic: 'agrifrpp', isDefault: true },
          { label: 'Second', iban: 'DE89370400440532013000', isDefault: true },
        ],
      })
    expect(res.status).toBe(200)
    const list = res.body.settings.ibanList as Array<{ iban: string; bic?: string; isDefault: boolean }>
    expect(list.map((entry) => [entry.iban, entry.isDefault])).toEqual([
      ['FR76 3000 6000 0112 3456 7890 189', true],
      ['DE89 3704 0044 0532 0130 00', false],
    ])
    expect(list[0].bic).toBe('AGRIFRPP')

    const log = await AuditLog.findOne({ action: 'COMPANY_SETTINGS_UPDATED' }).lean()
    const fields = (log?.metadata?.diff as Array<{ field: string }>).map((change) => change.field)
    expect(fields).toEqual(expect.arrayContaining(['contactEmail', 'contactPhone', 'ibanList']))
    expect(JSON.stringify(log)).not.toContain('3000 6000 0112')
    expect(JSON.stringify(log)).not.toContain('30006000011234567890')
  })
})
