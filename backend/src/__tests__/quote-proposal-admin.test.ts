import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongoReplSet, teardownMongo } from './helpers/mongoTestEnv.js'
import { resetTransactionSupportCache } from '../lib/transaction.js'
import { createSession } from '../lib/session.js'
import adminQuoteRoutes from '../routes/admin/quoteProposals.js'
import User from '../models/User.js'
import Project from '../models/Project.js'
import QuoteProposal from '../models/QuoteProposal.js'
import BillingDocument from '../models/BillingDocument.js'
import Notification from '../models/Notification.js'

const sendQuoteAvailableEmail = vi.hoisted(() =>
  vi.fn(async (_input: { to: string; viewUrl: string }) => ({ sent: true })),
)
vi.mock('../lib/email.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/email.js')>()),
  sendQuoteAvailableEmail,
}))

let app: Express
let adminId: string
let clientId: string
let projectId: string

async function cookieFor(userId: string): Promise<string> {
  const { token } = await createSession(userId)
  return `venio_session=${token}`
}

beforeAll(async () => {
  await setupMongoReplSet()
  resetTransactionSupportCache()
  app = express()
  app.use(express.json())
  app.use('/api/admin/quote-proposals', adminQuoteRoutes)
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()))
})

afterAll(teardownMongo)

beforeEach(async () => {
  await clearDb()
  const passwordHash = await bcrypt.hash('test', 4)
  const [admin, client] = await User.create([
    { name: 'Admin', email: 'admin@example.test', passwordHash, role: 'SUPER_ADMIN' },
    { name: 'Client', email: 'client@example.test', passwordHash, role: 'CLIENT' },
  ])
  adminId = String(admin._id)
  clientId = String(client._id)
  const project = await Project.create({ name: 'Site', client: client._id })
  projectId = String(project._id)
})

describe('reprise de génération', () => {
  it('reconstruit le document manquant d’une proposition signée', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'Refonte',
      status: 'SIGNED',
      billingDocument: null,
      lines: [{ description: 'Conception', quantity: 1, unitPrice: 1000, taxRate: 20, isOptional: false, order: 0 }],
    })

    await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/rebuild-document`)
      .set('Cookie', await cookieFor(adminId))
      .expect(201)

    expect((await QuoteProposal.findById(proposal._id))!.billingDocument).not.toBeNull()
    expect(await BillingDocument.countDocuments({ project: projectId })).toBe(1)
  })

  it('est idempotent et ne consomme pas un second numéro', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'Refonte',
      status: 'SIGNED',
      lines: [{ description: 'Conception', quantity: 1, unitPrice: 1000, taxRate: 20, isOptional: false, order: 0 }],
    })
    const cookie = await cookieFor(adminId)

    const first = await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/rebuild-document`)
      .set('Cookie', cookie)
      .expect(201)
    const second = await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/rebuild-document`)
      .set('Cookie', cookie)
      .expect(201)

    expect(second.body.billingDocument.number).toBe(first.body.billingDocument.number)
    expect(await BillingDocument.countDocuments({ project: projectId })).toBe(1)
  })

  it('refuse une proposition non signée', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'Brouillon',
      status: 'DRAFT',
    })
    await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/rebuild-document`)
      .set('Cookie', await cookieFor(adminId))
      .expect(409)
  })

  it('refuse une session client', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'Refonte',
      status: 'SIGNED',
    })
    await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/rebuild-document`)
      .set('Cookie', await cookieFor(clientId))
      .expect(403)
  })
})

describe('administration des propositions', () => {
  it('crée un brouillon puis l’envoie', async () => {
    const cookie = await cookieFor(adminId)
    const created = await request(app)
      .post('/api/admin/quote-proposals')
      .set('Cookie', cookie)
      .send({
        project: projectId,
        title: 'Refonte',
        lines: [{ description: 'Conception', quantity: 1, unitPrice: 1000, taxRate: 20, isOptional: false }],
      })
      .expect(201)

    expect(created.body.proposal.status).toBe('DRAFT')

    const sent = await request(app)
      .post(`/api/admin/quote-proposals/${created.body.proposal._id}/send`)
      .set('Cookie', cookie)
      .expect(200)

    expect(sent.body.proposal.status).toBe('SENT')

    // Hors demande de changement, le client est prévenu par email et en
    // notification, avec un lien direct vers la proposition (audit P2).
    const proposalPath = `/espace-client/projets/${projectId}/propositions/${created.body.proposal._id}`
    expect(sendQuoteAvailableEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'client@example.test',
        viewUrl: expect.stringMatching(new RegExp(`${proposalPath}$`)),
      }),
    )
    await vi.waitFor(async () => {
      expect(await Notification.exists({ recipient: clientId, link: proposalPath })).toBeTruthy()
    })
  })

  it('refuse de modifier une proposition signée', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'Signée',
      status: 'SIGNED',
    })
    await request(app)
      .patch(`/api/admin/quote-proposals/${proposal._id}`)
      .set('Cookie', await cookieFor(adminId))
      .send({ title: 'Modifiée' })
      .expect(409)
  })

  it('resynchronise les options cochées par défaut quand on édite les lignes d’un brouillon', async () => {
    const cookie = await cookieFor(adminId)
    const created = await request(app)
      .post('/api/admin/quote-proposals')
      .set('Cookie', cookie)
      .send({
        project: projectId,
        title: 'Refonte',
        lines: [{ description: 'Conception', quantity: 1, unitPrice: 1000, taxRate: 20 }],
      })
      .expect(201)
    expect(created.body.proposal.selectedOptionalLineIds).toEqual([])

    const updated = await request(app)
      .patch(`/api/admin/quote-proposals/${created.body.proposal._id}`)
      .set('Cookie', cookie)
      .send({
        lines: [
          { _id: created.body.proposal.lines[0]._id, description: 'Conception', quantity: 1, unitPrice: 1000 },
          { description: 'Maintenance', quantity: 1, unitPrice: 300, isOptional: true, isSelectedByDefault: true },
          { description: 'Traduction', quantity: 1, unitPrice: 500, isOptional: true },
        ],
      })
      .expect(200)

    const maintenance = updated.body.proposal.lines.find(
      (line: { description: string }) => line.description === 'Maintenance',
    )
    expect(updated.body.proposal.selectedOptionalLineIds).toEqual([maintenance._id])
    expect(updated.body.proposal.specification.content).toContain('Maintenance')
  })

  it('annule une proposition envoyée', async () => {
    const proposal = await QuoteProposal.create({
      project: projectId,
      client: clientId,
      createdBy: adminId,
      title: 'À annuler',
      status: 'SENT',
    })
    const response = await request(app)
      .post(`/api/admin/quote-proposals/${proposal._id}/cancel`)
      .set('Cookie', await cookieFor(adminId))
      .expect(200)

    expect(response.body.proposal.status).toBe('CANCELLED')
  })

  it('liste les propositions d’un projet, tous statuts confondus', async () => {
    await QuoteProposal.create([
      { project: projectId, client: clientId, createdBy: adminId, title: 'A', status: 'DRAFT' },
      { project: projectId, client: clientId, createdBy: adminId, title: 'B', status: 'SENT' },
    ])
    const response = await request(app)
      .get(`/api/admin/quote-proposals?project=${projectId}`)
      .set('Cookie', await cookieFor(adminId))
      .expect(200)

    expect(response.body.proposals).toHaveLength(2)
  })
})
