import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import LeadActivity from '../models/LeadActivity.js'
import PasswordResetToken from '../models/PasswordResetToken.js'
import { ensureClientForWonLead } from '../lib/crmClientConversion.js'
import { CLIENT_ACTIVATION_TTL_MS } from '../lib/clientInvitation.js'
import authRoutes from '../routes/auth.js'
import adminClientRoutes from '../routes/admin/clients/index.js'

/**
 * Audit parcours du 7 décembre 2026, P4 : un lead gagné devenait un compte
 * client au mot de passe aléatoire jamais communiqué. Désormais une invitation
 * d'activation part à la création, et peut être renvoyée depuis la fiche.
 */
const sendClientActivationEmail = vi.hoisted(() =>
  vi.fn(async (_input: { to: string; activationUrl: string; expiresAt: Date }) => ({ sent: true })),
)
vi.mock('../lib/email.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/email.js')>()),
  sendClientActivationEmail,
}))

let app: Express

beforeAll(async () => {
  process.env.PUBLIC_APP_URL = 'https://venio.test'
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/auth', authRoutes)
  app.use('/api/admin/clients', adminClientRoutes)
})

afterAll(async () => {
  delete process.env.PUBLIC_APP_URL
  await teardownMongo()
})

beforeEach(async () => {
  await clearDb()
  sendClientActivationEmail.mockClear()
})

describe('client issu du CRM : invitation d’activation', () => {
  it('envoie un lien d’activation valable 7 jours, utilisable pour choisir le mot de passe', async () => {
    const lead = await Lead.create({
      company: 'ACME',
      contactName: 'Jean',
      contactEmail: 'Jean@Acme.fr',
      status: 'WON',
    })
    const before = Date.now()
    const client = await ensureClientForWonLead(lead)

    expect(client.email).toBe('jean@acme.fr')
    expect(sendClientActivationEmail).toHaveBeenCalledTimes(1)
    const { to, activationUrl, expiresAt } = sendClientActivationEmail.mock.calls[0][0]
    expect(to).toBe('jean@acme.fr')
    expect(activationUrl).toMatch(/^https:\/\/venio\.test\/espace-client\/login\?reset=[a-f0-9]{64}$/)
    expect(expiresAt.getTime()).toBeGreaterThanOrEqual(before + CLIENT_ACTIVATION_TTL_MS - 1000)
    expect(await PasswordResetToken.countDocuments({ userId: client._id })).toBe(1)
    expect(await LeadActivity.exists({ leadId: lead._id, type: 'CLIENT_INVITATION' })).toBeTruthy()

    const token = new URL(activationUrl).searchParams.get('reset')
    const password = 'Une phrase de passe solide 2026'
    await request(app).post('/api/auth/reset-password').send({ token, password }).expect(200)
    await request(app).post('/api/auth/login').send({ email: 'jean@acme.fr', password }).expect(200)
  })

  it('un lead sans email valide : conversion refusée sans choix explicite', async () => {
    for (const contactEmail of ['', 'pas-une-adresse']) {
      const lead = await Lead.create({ company: 'Sans Mail', contactEmail, status: 'WON' })
      await expect(ensureClientForWonLead(lead)).rejects.toMatchObject({ status: 400, code: 'CLIENT_EMAIL_REQUIRED' })
    }
    expect(await User.countDocuments({ role: 'CLIENT' })).toBe(0)
  })

  it('un lead sans email, « sans accès espace client » : compte créé, aucune invitation, trace dans l’activité', async () => {
    const lead = await Lead.create({ company: 'Sans Mail', contactEmail: 'pas-une-adresse', status: 'WON' })
    const client = await ensureClientForWonLead(lead, null, true, { withoutPortalAccess: true })
    expect(client.email).toMatch(/@placeholder\.local$/)
    expect(sendClientActivationEmail).not.toHaveBeenCalled()
    const activity = await LeadActivity.findOne({ leadId: lead._id, type: 'CLIENT_INVITATION' }).lean()
    expect(activity?.label).toMatch(/sans email/)
  })

  it('un compte existant relié par son email ne reçoit pas d’invitation', async () => {
    await User.create({ email: 'deja@client.fr', name: 'Déjà', passwordHash: 'x', role: 'CLIENT' })
    const lead = await Lead.create({ company: 'Déjà', contactEmail: 'deja@client.fr', status: 'WON' })
    await ensureClientForWonLead(lead)
    expect(sendClientActivationEmail).not.toHaveBeenCalled()
  })

  it('l’invitation se renvoie depuis la fiche client', async () => {
    const admin = await User.create({
      email: 'admin@venio.test',
      name: 'Admin',
      passwordHash: await bcrypt.hash('x', 4),
      role: 'SUPER_ADMIN',
    })
    const client = await User.create({ email: 'c@client.fr', name: 'C', passwordHash: 'x', role: 'CLIENT' })
    const { token } = await createSession(String(admin._id))
    await request(app)
      .post(`/api/admin/clients/${client._id}/send-invitation`)
      .set('Cookie', `venio_session=${token}`)
      .expect(200)
    expect(sendClientActivationEmail).toHaveBeenCalledWith(expect.objectContaining({ to: 'c@client.fr' }))
  })
})

describe('lead gagné sans email : conversion automatique en attente', () => {
  it('passer à WON sans adresse ne crée pas de compte ; l’adresse renseignée relance la conversion', async () => {
    const { applyLeadChange } = await import('../lib/crmLeadService.js')
    const { default: CrmSettings } = await import('../models/CrmSettings.js')
    await CrmSettings.create({ roundRobinEnabled: false, emailOnAssignment: false, activityLogging: true })
    const lead = await Lead.create({ company: 'Gagné', contactName: 'Zoé', status: 'PROPOSAL' })
    const opts = { actor: null, source: 'admin' as const, emit: false, validateAssignee: false }
    await applyLeadChange(lead, { status: 'WON' }, opts)
    await applyLeadChange((await Lead.findById(lead._id))!, { notes: 'relance' }, opts)
    expect(await User.countDocuments({ role: 'CLIENT' })).toBe(0)
    expect(await LeadActivity.countDocuments({ leadId: lead._id, type: 'CLIENT_EMAIL_REQUIRED' })).toBe(1)
    expect((await Lead.findById(lead._id).lean())?.wonProcessedAt ?? null).toBeNull()

    await applyLeadChange((await Lead.findById(lead._id))!, { contactEmail: 'zoe@gagne.fr' }, opts)
    const client = await User.findOne({ role: 'CLIENT' }).lean()
    expect(client?.email).toBe('zoe@gagne.fr')
    expect(sendClientActivationEmail).toHaveBeenCalledTimes(1)
  })
})
