import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import AuditLog from '../models/AuditLog.js'
import User from '../models/User.js'
import { AUDIT_ACTION_META } from '../lib/audit/actionLabels.js'

/** Journal d'audit exploitable : filtres, période, auteur, pagination, export (audit SYS-05, SYS-07). */
const state = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!state.user) return res.sendStatus(401)
    req.user = state.user
    next()
  },
}))

let app: Express
let boss: InstanceType<typeof User>
let ada: InstanceType<typeof User>

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/audit', (await import('../routes/admin/audit.js')).default)
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  boss = await User.create({
    role: 'SUPER_ADMIN',
    name: 'Boss',
    email: 'boss@audit.test',
    passwordHash: 'x',
    twoFactorEnabled: true,
  })
  ada = await User.create({ role: 'ADMIN', name: 'Ada Lovelace', email: 'ada@audit.test', passwordHash: 'x' })
  state.user = {
    id: String(boss._id),
    role: 'SUPER_ADMIN',
    name: 'Boss',
    email: boss.email,
    mfaVerifiedAt: new Date().toISOString(),
  } as unknown as Request['user']
  await AuditLog.create([
    { action: 'LOGIN_SUCCESS', email: 'ada@audit.test', userId: ada._id, createdAt: new Date('2026-12-01T09:00:00Z') },
    {
      action: 'PERMISSION_CHANGED',
      email: 'boss@audit.test',
      userId: boss._id,
      createdAt: new Date('2026-12-03T09:00:00Z'),
    },
    { action: 'FEC_EXPORT', email: 'ada@audit.test', userId: ada._id, createdAt: new Date('2026-12-05T09:00:00Z') },
    {
      action: 'WEBHOOK_ENDPOINT_CREATE',
      email: 'ghost@audit.test',
      createdAt: new Date('2026-12-06T09:00:00Z'),
      metadata: { summary: 'Endpoint Kuro' },
    },
  ])
})

describe('GET /audit/actions', () => {
  it('liste toutes les actions du modèle, chacune avec un libellé français et une famille', async () => {
    const res = await request(app).get('/audit/actions')
    expect(res.status).toBe(200)
    const enumValues = (AuditLog.schema.path('action') as unknown as { enumValues: string[] }).enumValues
    expect(res.body.actions.map((a: { value: string }) => a.value)).toEqual(enumValues)
    expect(enumValues.length).toBeGreaterThan(100)
    for (const value of enumValues) expect(AUDIT_ACTION_META).toHaveProperty(value)
    for (const a of res.body.actions) expect(a.label).not.toBe(a.value)
    expect(res.body.actions.find((a: { value: string }) => a.value === 'MFA_RESET_BY_ADMIN').label).toBe(
      '2FA réinitialisée par un administrateur',
    )
  })
})

describe('GET /audit', () => {
  const actions = (res: request.Response) => (res.body.logs as Array<{ action: string }>).map((l) => l.action)

  it('filtre par action, famille, période et auteur (nom ou e-mail)', async () => {
    expect(actions(await request(app).get('/audit?action=FEC_EXPORT'))).toEqual(['FEC_EXPORT'])
    expect(actions(await request(app).get('/audit?family=security'))).toEqual(['PERMISSION_CHANGED'])
    expect(actions(await request(app).get('/audit?from=2026-12-02&to=2026-12-05'))).toEqual([
      'FEC_EXPORT',
      'PERMISSION_CHANGED',
    ])
    expect(actions(await request(app).get('/audit?actor=lovelace'))).toEqual(['FEC_EXPORT', 'LOGIN_SUCCESS'])
    expect(actions(await request(app).get('/audit?actor=ghost@'))).toEqual(['WEBHOOK_ENDPOINT_CREATE'])
    expect(actions(await request(app).get(`/audit?userId=${boss._id}`))).toEqual(['PERMISSION_CHANGED'])
  })

  it('échappe les expressions régulières et refuse les filtres invalides', async () => {
    expect((await request(app).get('/audit?actor=.*')).body.total).toBe(0)
    expect((await request(app).get('/audit?email=(a+)+$')).status).toBe(200)
    expect((await request(app).get('/audit?action=NOPE')).status).toBe(400)
    expect((await request(app).get('/audit?from=hier')).status).toBe(400)
    expect((await request(app).get('/audit?from=2026-12-05&to=2026-12-01')).status).toBe(400)
  })

  it('pagine', async () => {
    const res = await request(app).get('/audit?limit=3&page=2')
    expect(res.body).toMatchObject({ total: 4, page: 2, pages: 2, limit: 3 })
    expect(actions(res)).toEqual(['LOGIN_SUCCESS'])
  })

  it('reste réservé à manage_admins', async () => {
    state.user = { id: String(ada._id), role: 'ADMIN', name: 'Ada', email: ada.email } as Request['user']
    expect((await request(app).get('/audit')).status).toBe(403)
    expect((await request(app).get('/audit/export')).status).toBe(403)
  })
})

describe('GET /audit/export', () => {
  it('exporte le CSV filtré et journalise l’export', async () => {
    const res = await request(app).get('/audit/export?actor=lovelace')
    expect(res.status).toBe(200)
    expect(res.headers['content-type']).toContain('text/csv')
    expect(res.headers['content-disposition']).toMatch(/attachment; filename="journal-audit-\d{4}-\d{2}-\d{2}\.csv"/)
    const lines = res.text.replace(/^﻿/, '').split('\r\n')
    expect(lines[0]).toBe('Date;Action;Code action;Auteur;E-mail;Rôle;IP;Navigateur;Détail')
    expect(lines).toHaveLength(3)
    expect(lines[1]).toContain('Export FEC;FEC_EXPORT;Ada Lovelace;ada@audit.test')

    const logged = await AuditLog.findOne({ action: 'AUDIT_LOG_EXPORT' }).lean()
    expect(logged).toMatchObject({ email: 'boss@audit.test' })
    expect(logged?.metadata).toMatchObject({ rows: 2, truncated: false, filters: { actor: 'lovelace' } })
  })

  it('exige un second facteur récent', async () => {
    state.user = { id: String(boss._id), role: 'SUPER_ADMIN', name: 'Boss', email: boss.email } as Request['user']
    const res = await request(app).get('/audit/export')
    expect(res.status).toBe(403)
    expect(res.body.error).toBe('MFA_STEP_UP_REQUIRED')
    expect(await AuditLog.countDocuments({ action: 'AUDIT_LOG_EXPORT' })).toBe(0)
  })
})
