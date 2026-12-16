import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import express, { type Express } from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createSession } from '../lib/session.js'
import projectRoutes from '../routes/projects.js'
import projectContentRoutes from '../routes/client/projectContent.js'
import projectMessageRoutes from '../routes/client/messages.js'
import adminMessageRoutes from '../routes/admin/messages.js'
import projectCollaborationRoutes from '../routes/client/collaboration.js'
import User from '../models/User.js'
import Project from '../models/Project.js'
import ProjectMember from '../models/ProjectMember.js'
import ProjectInvitation from '../models/ProjectInvitation.js'
import ProjectSection from '../models/ProjectSection.js'
import ProjectItem from '../models/ProjectItem.js'
import Message from '../models/Message.js'
import ActivityLog from '../models/ActivityLog.js'
import Document from '../models/Document.js'

let app: Express
let ownerId: string
let editorId: string
let viewerId: string
let outsiderId: string
let projectId: string
let otherProjectId: string

async function createInvitation(role: 'VIEWER' | 'EDITOR' = 'VIEWER') {
  const response = await request(app)
    .post(`/api/projects/${projectId}/invitations`)
    .set('Cookie', await cookieFor(ownerId))
    .send({ role })
    .expect(201)
  return { response, token: response.body.invitationUrl.split('#')[1] as string }
}

async function cookieFor(userId: string): Promise<string> {
  const { token } = await createSession(userId)
  return `venio_session=${token}`
}

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/api/projects', projectRoutes)
  app.use('/api/projects', projectContentRoutes)
  app.use('/api/projects', projectMessageRoutes)
  app.use('/api/projects', projectCollaborationRoutes)
  app.use('/api/admin/projects', adminMessageRoutes)
})

afterAll(async () => {
  await teardownMongo()
})

beforeEach(async () => {
  await clearDb()
  const passwordHash = await bcrypt.hash('test', 4)
  const [owner, editor, viewer, outsider] = await User.create([
    { name: 'Owner', email: 'owner@example.test', passwordHash, role: 'CLIENT' },
    { name: 'Editor', email: 'editor@example.test', passwordHash, role: 'CLIENT' },
    { name: 'Viewer', email: 'viewer@example.test', passwordHash, role: 'CLIENT' },
    { name: 'Outsider', email: 'outsider@example.test', passwordHash, role: 'CLIENT' },
  ])
  ownerId = String(owner._id)
  editorId = String(editor._id)
  viewerId = String(viewer._id)
  outsiderId = String(outsider._id)
  const [project, otherProject] = await Project.create([
    { name: 'Shared project', client: owner._id },
    { name: 'Other project', client: outsider._id },
  ])
  projectId = String(project._id)
  otherProjectId = String(otherProject._id)
  await ProjectSection.create({ project: project._id, title: 'Planification', createdBy: owner._id, isVisible: true })
})

describe('espace client : champs internes du projet', () => {
  const INTERNAL = [
    'internalNotes',
    'budget',
    'billing',
    'responsible',
    'assignedTo',
    'tags',
    'sourceLead',
    'reminderAt',
  ]

  beforeEach(async () => {
    await Project.updateOne(
      { _id: projectId },
      {
        internalNotes: 'Client difficile, marge serrée',
        budget: { amount: 18000, currency: 'EUR', note: 'Plafond négocié en interne' },
        billing: { amountInvoiced: 9000, billingStatus: 'PARTIEL', quoteReference: 'D-12' },
        responsible: 'Raphaël',
        tags: ['risque'],
        summary: 'Refonte du site',
        priority: 'HAUTE',
      },
    )
    await ProjectMember.create({ project: projectId, user: viewerId, role: 'VIEWER', createdBy: ownerId })
  })

  it.each(['owner', 'viewer'])('ne renvoie ni notes internes ni budget au %s', async (who) => {
    const cookie = await cookieFor(who === 'owner' ? ownerId : viewerId)
    const list = await request(app).get('/api/projects').set('Cookie', cookie).expect(200)
    const detail = await request(app).get(`/api/projects/${projectId}`).set('Cookie', cookie).expect(200)
    for (const project of [list.body.projects[0], detail.body.project]) {
      expect(project).toMatchObject({ name: 'Shared project', summary: 'Refonte du site', priority: 'HAUTE' })
      for (const field of INTERNAL) expect(project, field).not.toHaveProperty(field)
    }
  })
})

it('exclut les tâches internes et leur contenu du journal d’un lecteur invité', async () => {
  await ProjectMember.create({ project: projectId, user: viewerId, role: 'VIEWER', createdBy: ownerId })
  await ActivityLog.create([
    {
      project: projectId,
      actor: ownerId,
      action: 'TASK_CREATED',
      summary: 'Marge interne',
      metadata: { title: 'Marge interne' },
    },
    { project: projectId, actor: ownerId, action: 'TASK_MOVED', summary: 'Marge interne' },
    { project: projectId, actor: ownerId, action: 'UPDATE_POSTED', metadata: { internal: 'Secret' } },
  ])
  const { body } = await request(app)
    .get(`/api/projects/${projectId}/activity`)
    .set('Cookie', await cookieFor(viewerId))
    .expect(200)
  expect(body.activities).toEqual([
    {
      _id: expect.any(String),
      createdAt: expect.any(String),
      action: 'UPDATE_POSTED',
      actor: { _id: ownerId, name: 'Owner' },
    },
  ])
})

it('limite les documents historiques aux champs destinés au client', async () => {
  await ProjectMember.create({ project: projectId, user: viewerId, role: 'VIEWER', createdBy: ownerId })
  const document = await Document.create({
    project: projectId,
    uploadedBy: ownerId,
    type: 'FICHIER_PROJET',
    originalName: 'Brief.pdf',
    storagePath: 'uploads/fichier-prive.pdf',
    mimeType: 'application/pdf',
  })
  const cookie = await cookieFor(viewerId)
  for (const suffix of ['', '/documents']) {
    const { body } = await request(app).get(`/api/projects/${projectId}${suffix}`).set('Cookie', cookie).expect(200)
    expect(body.documents).toEqual([
      {
        _id: String(document._id),
        originalName: 'Brief.pdf',
        type: 'FICHIER_PROJET',
        mimeType: 'application/pdf',
        uploadedAt: expect.any(String),
        downloadedAt: null,
      },
    ])
  }
})

it('reprend le journal après deux entrées à la même date', async () => {
  const createdAt = new Date('2026-11-30T00:00:00Z')
  const events = await ActivityLog.insertMany(
    ['UPDATE_POSTED', 'STATUS_CHANGED'].map((action) => ({
      project: projectId,
      actor: ownerId,
      action,
      createdAt,
    })),
  )
  const cookie = await cookieFor(ownerId)
  const path = `/api/projects/${projectId}/activity`
  const first = await request(app).get(path).query({ limit: 1 }).set('Cookie', cookie).expect(200)
  const last = first.body.activities[0]
  expect(last._id).toBe(String(events[1]._id))
  const second = await request(app)
    .get(path)
    .query({ before: last.createdAt, beforeId: last._id })
    .set('Cookie', cookie)
    .expect(200)
  expect(second.body.activities.map((entry: { _id: string }) => entry._id)).toEqual([String(events[0]._id)])
  const legacy = await request(app).get(path).query({ before: last.createdAt }).set('Cookie', cookie).expect(200)
  expect(legacy.body.activities).toEqual([])
})

it('parcourt les 250 messages du projet dans l’ordre et retrouve le nouveau message', async () => {
  const history = await Message.insertMany(
    Array.from({ length: 250 }, (_, index) => ({
      project: projectId,
      sender: ownerId,
      content: `Message ${index + 1}`,
      createdAt: new Date(Date.UTC(2025, 0, 1) + Math.floor(index / 3) * 1000),
    })),
  )
  const ids = history.map((message) => String(message._id))
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@example.test',
    passwordHash: await bcrypt.hash('test', 4),
    role: 'ADMIN',
    twoFactorEnabled: true,
  })
  const { token } = await createSession(String(admin._id), { mfaVerifiedAt: new Date() })
  const clientCookie = await cookieFor(ownerId)
  const adminCookie = `venio_session=${token}`
  const clientPath = `/api/projects/${projectId}/messages`
  const adminPath = `/api/admin/projects/${projectId}/messages`
  const messageIds = (messages: { _id: string }[]) => messages.map((message) => message._id)

  const latest = await request(app).get(clientPath).set('Cookie', clientCookie).expect(200)
  expect(latest.body.hasMore).toBe(true)
  expect(messageIds(latest.body.messages)).toEqual(ids.slice(200))

  await Message.deleteOne({ _id: ids[200] })
  let page = latest.body
  for (let end = 200; end > 0; end -= 50) {
    const response = await request(app)
      .get(adminPath)
      .query({ before: page.messages[0].createdAt, beforeId: page.messages[0]._id })
      .set('Cookie', adminCookie)
      .expect(200)
    page = response.body
    expect(messageIds(page.messages)).toEqual(ids.slice(end - 50, end))
    expect(page.hasMore).toBe(end > 50)
  }

  const byDate = await request(app)
    .get(clientPath)
    .query({ before: history[150]!.createdAt.toISOString(), beforeId: ids[150], limit: 500 })
    .set('Cookie', clientCookie)
    .expect(200)
  expect(messageIds(byDate.body.messages)).toEqual(ids.slice(50, 150))
  expect(byDate.body.hasMore).toBe(true)
  const legacy = await request(app)
    .get(clientPath)
    .query({ before: history[150]!.createdAt.toISOString(), limit: 500 })
    .set('Cookie', clientCookie)
    .expect(200)
  expect(messageIds(legacy.body.messages)).toEqual(ids.slice(50, 150))

  const sent = await request(app)
    .post(adminPath)
    .set('Cookie', adminCookie)
    .send({ content: 'Nouveau message' })
    .expect(201)
  const refreshed = await request(app).get(clientPath).set('Cookie', clientCookie).expect(200)
  expect(messageIds(refreshed.body.messages)).toEqual([...ids.slice(201), sent.body.message._id])
})

describe('project collaboration', () => {
  it('lets the owner grant read or edit access by normalized exact email without a share secret', async () => {
    const response = await request(app)
      .post(`/api/projects/${projectId}/collaborators`)
      .set('Cookie', await cookieFor(ownerId))
      .send({ email: '  EDITOR@EXAMPLE.TEST  ', role: 'EDITOR' })
      .expect(201)

    expect(response.body.collaborator).toMatchObject({ role: 'EDITOR', user: { _id: editorId, name: 'Editor' } })
    expect(response.body.collaborator).not.toHaveProperty('token')
    expect(await ProjectMember.countDocuments({ project: projectId, user: editorId })).toBe(1)

    await request(app)
      .post(`/api/projects/${projectId}/collaborators`)
      .set('Cookie', await cookieFor(ownerId))
      .send({ email: 'viewer@example.test', role: 'VIEWER' })
      .expect(201)

    const ownerList = await request(app)
      .get(`/api/projects/${projectId}/collaborators`)
      .set('Cookie', await cookieFor(ownerId))
      .expect(200)
    expect(ownerList.body.collaborators).toHaveLength(2)
  })

  it('gives editors project-scoped access and lets them comment, not manage membership', async () => {
    await ProjectMember.create({ project: projectId, user: editorId, role: 'EDITOR', createdBy: ownerId })

    const detail = await request(app)
      .get(`/api/projects/${projectId}`)
      .set('Cookie', await cookieFor(editorId))
      .expect(200)
    expect(detail.body.accessRole).toBe('EDITOR')

    const content = await request(app)
      .get(`/api/projects/${projectId}/sections`)
      .set('Cookie', await cookieFor(editorId))
      .expect(200)
    expect(content.body.sections).toHaveLength(1)

    const comment = await request(app)
      .post(`/api/projects/${projectId}/messages`)
      .set('Cookie', await cookieFor(editorId))
      .send({ content: 'Je peux commenter' })
      .expect(201)
    expect(comment.body.message).toMatchObject({ content: 'Je peux commenter', sender: { _id: editorId } })
    expect(await Message.countDocuments({ project: projectId })).toBe(1)

    await request(app)
      .post(`/api/projects/${projectId}/collaborators`)
      .set('Cookie', await cookieFor(editorId))
      .send({ email: 'viewer@example.test', role: 'VIEWER' })
      .expect(403)

    await request(app)
      .get(`/api/projects/${projectId}/collaborators`)
      .set('Cookie', await cookieFor(editorId))
      .expect(403)

    await request(app)
      .get(`/api/projects/${otherProjectId}`)
      .set('Cookie', await cookieFor(editorId))
      .expect(404)
  })

  it('keeps viewers read-only and revocation blocks all future project reads', async () => {
    const member = await ProjectMember.create({
      project: projectId,
      user: viewerId,
      role: 'VIEWER',
      createdBy: ownerId,
    })
    const item = await ProjectItem.create({
      project: projectId,
      title: 'Visible Gantt item',
      type: 'NOTE',
      createdBy: ownerId,
      isVisible: true,
    })

    await request(app)
      .get(`/api/projects/${projectId}/messages`)
      .set('Cookie', await cookieFor(viewerId))
      .expect(200)
    await request(app)
      .get(`/api/projects/${projectId}/items/${item._id}`)
      .set('Cookie', await cookieFor(viewerId))
      .expect(200)
    expect((await ProjectItem.findById(item._id))!.viewedAt).toBeNull()
    await request(app)
      .post(`/api/projects/${projectId}/messages`)
      .set('Cookie', await cookieFor(viewerId))
      .send({ content: 'Mutation interdite' })
      .expect(403)
    await request(app)
      .post(`/api/projects/${projectId}/messages/read`)
      .set('Cookie', await cookieFor(viewerId))
      .expect(403)

    // A member id from another project cannot be used to target this project.
    await request(app)
      .delete(`/api/projects/${otherProjectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(outsiderId))
      .expect(404)

    await request(app)
      .delete(`/api/projects/${projectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(ownerId))
      .expect(200)
    await request(app)
      .get(`/api/projects/${projectId}/sections`)
      .set('Cookie', await cookieFor(viewerId))
      .expect(404)
  })

  it('lets only the owner update and revoke a collaborator', async () => {
    await ProjectMember.create({
      project: projectId,
      user: editorId,
      role: 'EDITOR',
      createdBy: ownerId,
    })
    const member = await ProjectMember.create({
      project: projectId,
      user: viewerId,
      role: 'VIEWER',
      createdBy: ownerId,
    })

    await request(app)
      .patch(`/api/projects/${projectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(editorId))
      .send({ role: 'EDITOR' })
      .expect(403)

    const updated = await request(app)
      .patch(`/api/projects/${projectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(ownerId))
      .send({ role: 'EDITOR' })
      .expect(200)
    expect(updated.body.collaborator).toMatchObject({ _id: String(member._id), role: 'EDITOR' })

    await request(app)
      .delete(`/api/projects/${projectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(editorId))
      .expect(403)

    await request(app)
      .delete(`/api/projects/${projectId}/collaborators/${member._id}`)
      .set('Cookie', await cookieFor(ownerId))
      .expect(200)
    expect(await ProjectMember.findById(member._id)).toBeNull()
  })

  it('creates short-lived hashed invitation links and keeps their metadata owner-only', async () => {
    const previousClientUrl = process.env.CLIENT_URL
    const previousCorsOrigin = process.env.CORS_ORIGIN
    delete process.env.CLIENT_URL
    process.env.CORS_ORIGIN = 'https://venio.paris'
    let created: Awaited<ReturnType<typeof createInvitation>> | undefined
    try {
      created = await createInvitation('EDITOR')
    } finally {
      if (previousClientUrl === undefined) delete process.env.CLIENT_URL
      else process.env.CLIENT_URL = previousClientUrl
      if (previousCorsOrigin === undefined) delete process.env.CORS_ORIGIN
      else process.env.CORS_ORIGIN = previousCorsOrigin
    }
    const { response, token } = created!
    await ProjectMember.create({ project: projectId, user: editorId, role: 'EDITOR', createdBy: ownerId })

    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/)
    expect(response.body.invitationUrl).toMatch(/^https:\/\/venio\.paris\/espace-client\/invitation#/)
    expect(response.body.invitation).toMatchObject({ role: 'EDITOR', revokedAt: null, usedAt: null })
    expect(response.body.invitation).not.toHaveProperty('tokenHash')

    const stored = await ProjectInvitation.findById(response.body.invitation._id).lean()
    expect(stored).not.toHaveProperty('tokenHash')
    const storedWithHash = await ProjectInvitation.findById(response.body.invitation._id).select('+tokenHash').lean()
    expect(storedWithHash!.tokenHash).not.toBe(token)
    expect(storedWithHash!.tokenHash).toMatch(/^[a-f0-9]{64}$/)
    expect(new Date(response.body.invitation.expiresAt).getTime()).toBeGreaterThan(Date.now())

    await request(app)
      .get(`/api/projects/${projectId}/invitations`)
      .set('Cookie', await cookieFor(ownerId))
      .expect(200)

    await request(app)
      .get(`/api/projects/${projectId}/invitations`)
      .set('Cookie', await cookieFor(editorId))
      .expect(403)
    await request(app)
      .post(`/api/projects/${projectId}/invitations`)
      .set('Cookie', await cookieFor(editorId))
      .send({ role: 'VIEWER' })
      .expect(403)
    await request(app)
      .delete(`/api/projects/${projectId}/invitations/${response.body.invitation._id}`)
      .set('Cookie', await cookieFor(editorId))
      .expect(403)
  })

  it('accepts an invitation once and never widens access on replay or a concurrent accept', async () => {
    const { token } = await createInvitation('EDITOR')
    const outsiderCookie = await cookieFor(outsiderId)

    const [first, concurrent] = await Promise.all([
      request(app).post('/api/projects/invitations/accept').set('Cookie', outsiderCookie).send({ token }),
      request(app).post('/api/projects/invitations/accept').set('Cookie', outsiderCookie).send({ token }),
    ])
    expect([first.status, concurrent.status].sort()).toEqual([201, 409])
    expect(await ProjectMember.countDocuments({ project: projectId, user: outsiderId })).toBe(1)
    expect((await ProjectMember.findOne({ project: projectId, user: outsiderId }))!.role).toBe('EDITOR')

    const replay = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', outsiderCookie)
      .send({ token })
      .expect(409)
    expect(replay.body.code).toBe('INVITATION_ALREADY_USED')
  })

  it('handles invalid, expired, revoked, owner, and existing-member invitation states safely', async () => {
    await request(app)
      .post('/api/projects/invitations/accept')
      .send({ token: 'a'.repeat(43) })
      .expect(401)

    const invalid = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', await cookieFor(outsiderId))
      .send({ token: 'not-an-invitation' })
      .expect(404)
    expect(invalid.body.code).toBe('INVITATION_INVALID')

    const ownerInvitation = await createInvitation()
    const ownerResult = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', await cookieFor(ownerId))
      .send({ token: ownerInvitation.token })
      .expect(422)
    expect(ownerResult.body.code).toBe('INVITATION_OWNER')

    await ProjectMember.create({ project: projectId, user: viewerId, role: 'VIEWER', createdBy: ownerId })
    const memberInvitation = await createInvitation()
    const memberResult = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', await cookieFor(viewerId))
      .send({ token: memberInvitation.token })
      .expect(409)
    expect(memberResult.body.code).toBe('INVITATION_ALREADY_MEMBER')

    const expired = await createInvitation()
    await ProjectInvitation.findByIdAndUpdate(expired.response.body.invitation._id, {
      $set: { expiresAt: new Date(Date.now() - 1) },
    })
    const expiredResult = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', await cookieFor(outsiderId))
      .send({ token: expired.token })
      .expect(410)
    expect(expiredResult.body.code).toBe('INVITATION_EXPIRED')

    const revoked = await createInvitation()
    await request(app)
      .delete(`/api/projects/${projectId}/invitations/${revoked.response.body.invitation._id}`)
      .set('Cookie', await cookieFor(ownerId))
      .expect(200)
    const revokedResult = await request(app)
      .post('/api/projects/invitations/accept')
      .set('Cookie', await cookieFor(outsiderId))
      .send({ token: revoked.token })
      .expect(410)
    expect(revokedResult.body.code).toBe('INVITATION_REVOKED')
  })
})
