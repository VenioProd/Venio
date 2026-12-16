// @vitest-environment node

import { createRequire } from 'node:module'
import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, expect, it, vi } from 'vitest'
import type { Request, Response, NextFunction } from '../../../../backend/node_modules/@types/express'
import type {} from '../../../../backend/src/types/express.js'
import type { Collection, ObjectId, Document } from '../../../../backend/node_modules/mongodb'

const serverSource = '../../../../backend/src'
const { setupMongoReplSet, teardownMongo } = (await import(`${serverSource}/__tests__/helpers/mongoTestEnv.ts`)) as {
  setupMongoReplSet: () => Promise<void>
  teardownMongo: () => Promise<void>
}
const { default: Lead } = (await import(`${serverSource}/models/Lead.ts`)) as {
  default: {
    collection: Collection
    create: (rows: Document[]) => Promise<Array<{ _id: ObjectId }>>
  }
}
const { default: User } = (await import(`${serverSource}/models/User.ts`)) as {
  default: { create: (row: Document) => Promise<{ _id: ObjectId; name: string; email: string }> }
}
const { default: crm } = (await import(`${serverSource}/routes/admin/crm.ts`)) as {
  default: import('../../../../backend/node_modules/@types/express').Router
}

const backendRequire = createRequire(new URL('../../../../backend/package.json', import.meta.url))
const express: typeof import('../../../../backend/node_modules/@types/express') = backendRequire('express')
const auth = vi.hoisted(() => ({ user: undefined as Request['user'] }))

vi.mock('../../../../backend/src/middleware/auth.js', () => ({
  default: (req: Request, _res: Response, next: NextFunction) => {
    req.user = auth.user
    next()
  },
}))

let server: Server
let base: string
let olderId: string
let reservedId: string

beforeAll(async () => {
  await setupMongoReplSet()
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@crm.test',
    passwordHash: 'x',
    role: 'SUPER_ADMIN',
    twoFactorEnabled: true,
  })
  auth.user = { id: String(admin._id), name: admin.name, email: admin.email, role: 'SUPER_ADMIN' }
  const now = new Date()
  const nextActionAt = new Date(now.getTime() - 3 * 86400_000)
  const older = new Date(now.getTime() - 60 * 86400_000)
  await Lead.collection.insertMany(
    Array.from({ length: 5005 }, (_, i) => ({
      company: `Prospect ${i}`,
      status: 'CONTACTED',
      entity: 'ARROW',
      project: 'ARROW',
      assignedTo: admin._id,
      archivedAt: null,
      createdAt: now,
      updatedAt: now,
      lastInteractionAt: now,
      nextActionAt,
    })),
  )
  const [ancien, reserve] = await Lead.create([
    {
      company: 'Ancien Montreuil',
      entity: 'ARROW',
      project: 'ARROW',
      status: 'CONTACTED',
      assignedTo: admin._id,
      updatedAt: older,
      lastInteractionAt: older,
      nextActionAt,
    },
    {
      company: 'Ancien Montreuil réservé',
      entity: 'ARROW',
      project: 'ARROW',
      status: 'CONTACTED',
      assignedTo: admin._id,
      externalRep: admin._id,
      enteredByRep: true,
      lastInteractionAt: older,
      nextActionAt,
    },
  ])
  olderId = String(ancien._id)
  reservedId = String(reserve._id)
  await Lead.collection.updateOne({ _id: ancien._id }, { $set: { updatedAt: older } })

  const app = express()
  app.use('/crm', crm)
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({ error: err.message })
  })
  await new Promise<void>((resolve, reject) => {
    server = app.listen(0, '127.0.0.1', (error) => (error ? reject(error) : resolve()))
  })
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/crm`
}, 30_000)

afterAll(async () => {
  if (server) await new Promise<void>((resolve) => server.close(() => resolve()))
  await teardownMongo()
})

async function get(path: string) {
  const res = await fetch(`${base}${path}`)
  const body = await res.json()
  expect(res.status, JSON.stringify(body)).toBe(200)
  return body
}

it('recherche un ancien prospect parmi plus de 5 000 fiches dans le périmètre filtré', async () => {
  const result = await get(
    `/leads?paged=true&search=montreuil&project=ARROW&entity=ARROW&status=CONTACTED&assignedTo=${auth.user!.id}`,
  )
  expect(result.leads.map((lead: { _id: string }) => lead._id)).toEqual([olderId])
})

it('reprend le tri Mongo après des valeurs identiques sans répéter de fiche', async () => {
  const path = '/leads?paged=true&bucket=pipeline&status=CONTACTED&sort=lastInteractionAt&dir=desc&limit=2'
  const first = await get(path)
  expect(first.nextCursor).toBeTruthy()
  const second = await get(`${path}&cursor=${encodeURIComponent(first.nextCursor)}`)
  const expected = await Lead.collection
    .find({ company: /^Prospect / }, { projection: { _id: 1 } })
    .sort({ _id: 1 })
    .limit(4)
    .toArray()
  expect([...first.leads, ...second.leads].map((lead: { _id: string }) => lead._id)).toEqual(
    expected.map((lead) => String(lead._id)),
  )
})

it('reprend le tri par jours dans le statut lorsque plusieurs dates sont nulles', async () => {
  const path = '/leads?paged=true&search=Prospect&sort=daysInStage&dir=desc&limit=2'
  const first = await get(path)
  expect(first.nextCursor).toBeTruthy()
  await new Promise((resolve) => setTimeout(resolve, 5))
  const second = await get(`${path}&cursor=${encodeURIComponent(first.nextCursor)}`)
  expect(second.leads.map((lead: { company: string }) => lead.company)).toEqual(['Prospect 2', 'Prospect 3'])
})

it('compte une relance au-delà de 5 000 fiches et exclut la relance réservée', async () => {
  const result = await get('/worklist?countsOnly=true')
  expect(result.counts.overdue).toBe(5006)
  const scoped = await get('/worklist?entity=ARROW')
  const overdue = scoped.groups.overdue.map((lead: { _id: string }) => lead._id)
  expect(overdue).toContain(olderId)
  expect(overdue).not.toContain(reservedId)
})

it('exporte en une seule réponse les fiches du périmètre, sans la limite de pagination', async () => {
  const res = await fetch(`${base}/leads/export-rows?entity=ARROW&search=Prospect&limit=1`)
  expect(res.status).toBe(200)
  const batches = (await res.text())
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line) as { _id: string }[])
  expect(batches.every((batch) => batch.length <= 200)).toBe(true)
  const ids = batches.flat().map((lead) => lead._id)
  const expected = await Lead.collection
    .find({ company: /^Prospect / }, { projection: { _id: 1 } })
    .sort({ _id: 1 })
    .toArray()
  expect(ids).toEqual(expected.map((lead) => String(lead._id)))
})
