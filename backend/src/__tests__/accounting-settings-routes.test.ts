import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express from 'express'
import request from 'supertest'
import settingsRoutes from '../routes/admin/accounting/settings.js'
import User from '../models/User.js'
import CompanySettings from '../models/CompanySettings.js'
import { createSession } from '../lib/session.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/admin/accounting/settings', settingsRoutes)

let seq = 0
async function login(role = 'SUPER_ADMIN') {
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
