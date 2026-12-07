import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import User from '../models/User.js'
import Project from '../models/Project.js'
import adminProjectRoutes from '../routes/admin/projects/index.js'
import { register } from '../automation/jobs/onboardingClientWelcome.js'
import { getAutomation } from '../automation/registry.js'
import type { AutomationContext } from '../automation/types.js'

/**
 * Audit parcours du 7 décembre 2026, C1 et C2 : l'email de bienvenue menait à
 * `/login` sur un autre domaine, les emails de projet à `/projects/:id`. Les
 * liens sont désormais construits par `lib/appUrls.ts` sur PUBLIC_APP_URL.
 */
const emails = vi.hoisted(() => ({
  sendWelcomeEmail: vi.fn(async (_input: { loginUrl: string }) => ({ sent: true })),
  sendProjectStartEmail: vi.fn(async (_input: { portalUrl: string }) => ({ sent: true })),
  sendProjectStatusEmail: vi.fn(async () => ({ sent: true })),
  sendProjectCompleteEmail: vi.fn(async () => ({ sent: true })),
  sendClientProjectUpdateEmail: vi.fn(async (_input: { projectUrl: string }) => ({ sent: true })),
}))
vi.mock('../lib/email.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/email.js')>()),
  ...emails,
}))

const BASE = 'https://venio.test'
let app: Express
let adminCookie: string
let clientId: string

beforeAll(async () => {
  process.env.PUBLIC_APP_URL = BASE
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/admin/projects', adminProjectRoutes)
  register()
})

afterAll(async () => {
  delete process.env.PUBLIC_APP_URL
  await teardownMongo()
})

beforeEach(async () => {
  await clearDb()
  vi.clearAllMocks()
  const passwordHash = await bcrypt.hash('x', 4)
  const [admin, client] = await User.create([
    { name: 'Admin', email: 'admin@venio.test', passwordHash, role: 'SUPER_ADMIN' },
    { name: 'Client', email: 'client@venio.test', passwordHash, role: 'CLIENT' },
  ])
  clientId = String(client._id)
  adminCookie = `venio_session=${(await createSession(String(admin._id))).token}`
})

describe('liens des emails client', () => {
  it('bienvenue : page de connexion de l’espace client', async () => {
    const automation = getAutomation('onboarding.client_welcome_sequence')!
    // La suite du job (notification de type ONBOARDING, absent de l'enum du
    // modèle Notification) échoue encore : hors de ce chantier, seul le lien compte ici.
    await automation.execute({ now: new Date(), meta: { clientId } } as unknown as AutomationContext).catch(() => {})
    expect(emails.sendWelcomeEmail.mock.calls[0][0].loginUrl).toBe(`${BASE}/espace-client/login`)
  })

  it('démarrage et mise à jour de projet : fiche projet de l’espace client', async () => {
    const project = await Project.create({ name: 'Site', client: clientId, status: 'EN_ATTENTE' })
    await request(app)
      .patch(`/api/admin/projects/${project._id}`)
      .set('Cookie', adminCookie)
      .send({ status: 'EN_COURS' })
      .expect(200)
    expect(emails.sendProjectStartEmail.mock.calls[0][0].portalUrl).toBe(`${BASE}/espace-client/projets/${project._id}`)

    await request(app)
      .post(`/api/admin/projects/${project._id}/updates`)
      .set('Cookie', adminCookie)
      .send({ title: 'Maquettes prêtes', description: 'À valider' })
      .expect(201)
    expect(emails.sendClientProjectUpdateEmail.mock.calls[0][0].projectUrl).toBe(
      `${BASE}/espace-client/projets/${project._id}`,
    )
  })
})
