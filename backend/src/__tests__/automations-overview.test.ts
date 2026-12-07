import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import AutomationLog from '../automation/models/AutomationLog.js'
import AutomationLock from '../automation/models/AutomationLock.js'
import { nextScheduledRun } from '../automation/nextRun.js'

/** Écran de suivi des automatisations (audit SYS-01, RBAC-05). */
const state = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!state.user) return res.sendStatus(401)
    req.user = state.user
    next()
  },
}))

describe('nextScheduledRun (heure de Paris)', () => {
  // 7 décembre 2026, 10:00 UTC = 11:00 à Paris (heure d'hiver), un lundi.
  const now = new Date('2026-12-07T10:00:00Z')

  it('horaire quotidien : aujourd’hui s’il est à venir, sinon demain', () => {
    expect(nextScheduledRun('12:30', now)?.toISOString()).toBe('2026-12-07T11:30:00.000Z')
    expect(nextScheduledRun('01:00', now)?.toISOString()).toBe('2026-12-08T00:00:00.000Z')
    expect(nextScheduledRun('daily 08:00', now)?.toISOString()).toBe('2026-12-08T07:00:00.000Z')
  })

  it('horaire hebdomadaire', () => {
    expect(nextScheduledRun('monday:09:00', now)?.toISOString()).toBe('2026-12-14T08:00:00.000Z')
    expect(nextScheduledRun('monday:12:00', now)?.toISOString()).toBe('2026-12-07T11:00:00.000Z')
    expect(nextScheduledRun('friday:08:00', now)?.toISOString()).toBe('2026-12-11T07:00:00.000Z')
  })

  it('heure d’été : 08:00 à Paris = 06:00 UTC', () => {
    expect(nextScheduledRun('08:00', new Date('2026-07-01T10:00:00Z'))?.toISOString()).toBe('2026-07-02T06:00:00.000Z')
  })

  it('expressions à la minute', () => {
    expect(nextScheduledRun('* * * * *', new Date('2026-12-07T10:00:30Z'))?.toISOString()).toBe(
      '2026-12-07T10:01:00.000Z',
    )
    expect(nextScheduledRun('*/5 * * * *', new Date('2026-12-07T10:03:00Z'))?.toISOString()).toBe(
      '2026-12-07T10:05:00.000Z',
    )
    expect(nextScheduledRun('*/5 * * * *', new Date('2026-12-07T10:05:00Z'))?.toISOString()).toBe(
      '2026-12-07T10:10:00.000Z',
    )
  })

  it('null pour un horaire absent ou illisible', () => {
    expect(nextScheduledRun(undefined, now)).toBeNull()
    expect(nextScheduledRun('tous les jours', now)).toBeNull()
  })
})

describe('GET /api/admin/automations/overview', () => {
  let app: Express

  beforeAll(async () => {
    await setupMongo()
    const { register: registerBackup } = await import('../automation/jobs/infraAutoBackup.js')
    const { register: registerArchive } = await import('../automation/jobs/taskAutoArchive.js')
    registerBackup()
    registerArchive()
    app = express()
    app.use(express.json())
    app.use('/automations', (await import('../routes/admin/automations.js')).default)
  })
  afterAll(teardownMongo)
  beforeEach(async () => {
    await clearDb()
    state.user = null
  })

  const actAs = (role: string) => {
    state.user = { id: '507f1f77bcf86cd799439011', role, name: role, email: `${role}@a.test` } as Request['user']
  }

  it('est réservé à manage_admins', async () => {
    actAs('VIEWER')
    expect((await request(app).get('/automations/overview')).status).toBe(403)
    expect((await request(app).get('/automations')).status).toBe(403)
  })

  it('donne dernière exécution, exécution en cours, prochaine exécution et échecs', async () => {
    await AutomationLog.create({
      automationKey: 'infra.auto_backup',
      executionType: 'cron',
      triggerSource: 'scheduler',
      idempotencyKey: 'infra.backup:2026-12-06',
      status: 'FAILED',
      startedAt: new Date(Date.now() - 3600_000),
      errorMessage: 'connect mongodb://venio:s3cr3t-pass@db.internal failed',
    })
    await AutomationLock.create({
      idempotencyKey: 'task.archive:x',
      automationKey: 'task.auto_archive',
      status: 'RUNNING',
      expiresAt: new Date(Date.now() + 600_000),
    })
    actAs('SUPER_ADMIN')
    const res = await request(app).get('/automations/overview')
    expect(res.status).toBe(200)
    const backup = res.body.jobs.find((j: { key: string }) => j.key === 'infra.auto_backup')
    expect(backup).toMatchObject({ status: 'FAILED', canTrigger: true, stats30d: { runs: 1, failed: 1 } })
    expect(backup.nextRunAt).toEqual(expect.any(String))
    expect(backup.lastRun.errorMessage).toContain('[REDACTED]')
    expect(JSON.stringify(res.body)).not.toContain('s3cr3t-pass')
    const archive = res.body.jobs.find((j: { key: string }) => j.key === 'task.auto_archive')
    expect(archive.status).toBe('RUNNING')
    expect(archive.runningSince).toEqual(expect.any(String))
    expect(res.body.backup).toHaveProperty('lastFailureAt')
  })

  it('canTrigger suit le permissionsScope du job', async () => {
    const { default: User } = await import('../models/User.js')
    const admin = await User.create({
      role: 'ADMIN',
      name: 'Admin',
      email: 'admin@a.test',
      passwordHash: 'x',
      twoFactorEnabled: true,
      grantedPermissions: ['manage_admins'],
    })
    state.user = { id: String(admin._id), role: 'ADMIN', name: 'Admin', email: admin.email } as Request['user']
    const res = await request(app).get('/automations/overview')
    expect(res.status).toBe(200)
    expect(res.body.jobs.find((j: { key: string }) => j.key === 'infra.auto_backup').canTrigger).toBe(false)
  })
})
