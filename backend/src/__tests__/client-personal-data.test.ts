import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import adminClientRoutes from '../routes/admin/clients/index.js'
import User from '../models/User.js'
import Project from '../models/Project.js'
import Message from '../models/Message.js'
import ClientContact from '../models/ClientContact.js'
import ClientNote from '../models/ClientNote.js'
import AuditLog from '../models/AuditLog.js'
import AuthSession from '../models/AuthSession.js'

/** Droits des personnes pour un client (RGPD art. 15, 17, 20) : export JSON et effacement par anonymisation. */

let app: Express

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/admin/clients', adminClientRoutes)
})
afterAll(teardownMongo)
beforeEach(clearDb)

async function cookieFor(userId: string): Promise<string> {
  const { token } = await createSession(userId)
  return `venio_session=${token}`
}

async function makeUser(
  email: string,
  role: import('../types/enums.js').UserRole,
  extra: Record<string, unknown> = {},
) {
  const passwordHash = await bcrypt.hash('x', 4)
  return User.create({ name: `Nom ${role}`, email, passwordHash, role, isActive: true, ...extra })
}

async function seedClient() {
  const client = await makeUser('jeanne@client.test', 'CLIENT', {
    companyName: 'Atelier Jeanne',
    phone: '0612345678',
    address: { line1: '3 rue des Lilas', postalCode: '75011', city: 'Paris', country: 'France' },
  })
  const admin = await makeUser('super@venio.test', 'SUPER_ADMIN')
  const project = await Project.create({ name: 'Site vitrine', client: client._id })
  await Message.create({ project: project._id, sender: client._id, content: 'Bonjour, voici le logo.' })
  await ClientContact.create({ clientId: client._id, firstName: 'Paul', lastName: 'Compta', email: 'paul@client.test' })
  await ClientNote.create({ clientId: client._id, content: 'Préfère être appelée le matin', createdBy: admin._id })
  return { client, admin, project }
}

describe('export des données personnelles d’un client', () => {
  it('renvoie le JSON complet sans secret et journalise l’export', async () => {
    const { client, admin } = await seedClient()
    const res = await request(app)
      .get(`/api/admin/clients/${client._id}/personal-data`)
      .set('Cookie', await cookieFor(String(admin._id)))
      .expect(200)

    expect(res.headers['content-disposition']).toContain('donnees-personnelles.json')
    expect(res.body.client).toMatchObject({ email: 'jeanne@client.test', phone: '0612345678' })
    expect(res.body.client.passwordHash).toBeUndefined()
    expect(res.body.client.twoFactorSecret).toBeUndefined()
    expect(res.body.projects).toHaveLength(1)
    expect(res.body.messages[0].content).toBe('Bonjour, voici le logo.')
    expect(res.body.contacts).toHaveLength(1)
    expect(res.body.notes).toHaveLength(1)
    expect(await AuditLog.countDocuments({ action: 'CLIENT_PERSONAL_DATA_EXPORT' })).toBe(1)
  })

  it('un administrateur ne voit pas le client d’un autre (404)', async () => {
    const { client } = await seedClient()
    const other = await makeUser('admin@venio.test', 'ADMIN')
    await request(app)
      .get(`/api/admin/clients/${client._id}/personal-data`)
      .set('Cookie', await cookieFor(String(other._id)))
      .expect(404)
  })
})

describe('effacement des données personnelles d’un client', () => {
  it('exige un SUPER_ADMIN, une confirmation explicite et un client archivé', async () => {
    const { client, admin } = await seedClient()
    const other = await makeUser('admin@venio.test', 'ADMIN')
    await request(app)
      .post(`/api/admin/clients/${client._id}/erase`)
      .set('Cookie', await cookieFor(String(other._id)))
      .send({ confirm: true })
      .expect(403)
    const cookie = await cookieFor(String(admin._id))
    const unconfirmed = await request(app).post(`/api/admin/clients/${client._id}/erase`).set('Cookie', cookie).send({})
    expect(unconfirmed.status).toBe(400)
    const active = await request(app)
      .post(`/api/admin/clients/${client._id}/erase`)
      .set('Cookie', cookie)
      .send({ confirm: true })
    expect(active.status).toBe(409)
    expect(active.body.code).toBe('CLIENT_NOT_ARCHIVED')
    expect((await User.findById(client._id).lean())?.email).toBe('jeanne@client.test')
  })

  it('anonymise le compte, efface contacts et notes, coupe les sessions, garde projets et messages', async () => {
    const { client, admin, project } = await seedClient()
    await User.updateOne({ _id: client._id }, { $set: { status: 'ARCHIVE', archivedAt: new Date() } })
    await createSession(String(client._id))
    const cookie = await cookieFor(String(admin._id))

    const res = await request(app)
      .post(`/api/admin/clients/${client._id}/erase`)
      .set('Cookie', cookie)
      .send({ confirm: true })
      .expect(200)
    expect(res.body.data?.deleted ?? res.body.deleted).toMatchObject({ contacts: 1, notes: 1 })

    const erased = await User.findById(client._id).select('+twoFactorSecret').lean()
    expect(erased).toMatchObject({
      name: 'Client anonymisé',
      email: `anonymise-${String(client._id)}@anonymise.invalid`,
      phone: '',
      isActive: false,
      companyName: 'Atelier Jeanne',
    })
    expect(erased?.address?.line1).toBe('')
    expect(erased?.anonymizedAt).toBeInstanceOf(Date)
    expect(await ClientContact.countDocuments({ clientId: client._id })).toBe(0)
    expect(await ClientNote.countDocuments({ clientId: client._id })).toBe(0)
    expect(await AuthSession.countDocuments({ userId: client._id, revokedAt: null })).toBe(0)
    // Exécution du contrat et obligations légales : le projet et ses échanges restent.
    expect(await Project.countDocuments({ _id: project._id })).toBe(1)
    expect(await Message.countDocuments({ project: project._id })).toBe(1)
    expect(await AuditLog.countDocuments({ action: 'CLIENT_ANONYMIZE' })).toBe(1)

    const again = await request(app)
      .post(`/api/admin/clients/${client._id}/erase`)
      .set('Cookie', cookie)
      .send({ confirm: true })
    expect(again.status).toBe(409)
    expect(again.body.code).toBe('ALREADY_ANONYMIZED')
  })
})
