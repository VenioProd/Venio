import { beforeAll, afterAll, expect, it, vi } from 'vitest'
import express, { type Request, type Response, type NextFunction } from 'express'
import mongoose from 'mongoose'
import request from 'supertest'
import { setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import DevIssue from '../models/DevIssue.js'
import DevIssueEvent from '../models/DevIssueEvent.js'
import releases from '../routes/admin/dev/releases.js'

vi.mock('../middleware/role.js', () => ({
  requirePermission: (permission: string) => (req: Request, res: Response, next: NextFunction) =>
    req.headers['x-perms'] === permission ? next() : res.sendStatus(403),
}))
const app = express().use(releases)
beforeAll(async () => {
  await setupMongo()
})
afterAll(async () => {
  await teardownMongo()
})
const project = new mongoose.Types.ObjectId()
const url = '/projects/' + project + '/releases'
it('requires dev view permission', async () => {
  await request(app).get(url).expect(403)
})
it('only reads eligible events and issues from this project, dropping private metadata', async () => {
  const other = new mongoose.Types.ObjectId()
  const issue = await DevIssue.create({
    project,
    number: 1,
    title: 'Paiement',
    status: 'DONE',
    identifier: 'A-1',
    reporter: other,
  })
  const foreign = await DevIssue.create({
    project: other,
    number: 1,
    title: 'private',
    status: 'DONE',
    identifier: 'B-1',
    reporter: other,
  })
  const event = {
    project,
    issue: issue._id,
    type: 'deployed' as const,
    metadata: { status: 'SUCCESS', changedFeatures: ['Paiement'], github: { commitSha: 'abcdef12' }, logs: 'private' },
  }
  await DevIssueEvent.create([
    event,
    { ...event, project: other },
    { ...event, issue: foreign._id },
    { ...event, metadata: {} },
    ...['failed', 'queued', 'skipped', 'timed_out', 'pending', 'unknown'].map((status) => ({
      ...event,
      metadata: { status },
    })),
    { ...event, type: 'created' as const },
  ])
  const { body } = await request(app).get(url).set('x-perms', 'view_dev').expect(200)
  expect(body.recentIssues).toEqual([{ identifier: 'A-1', title: 'Paiement', labels: [] }])
  expect(body.deployments).toHaveLength(1)
  expect(body.deployments[0]).toMatchObject({ commit: 'abcdef12', features: ['Paiement'], identifier: 'A-1' })
  expect(JSON.stringify(body)).not.toContain('private')
})
