import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from '../__tests__/helpers/mongoTestEnv.js'
import User from '../models/User.js'
import Intern from '../models/Intern.js'
import AuditLog from '../models/AuditLog.js'
import AuthSession from '../models/AuthSession.js'
import { createSession } from '../lib/session.js'
import { migrateInternsToStagiaireRole } from './migrateInternsToStagiaireRole.js'

const log = vi.fn()

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  log.mockReset()
})

async function account(
  email: string,
  role: import('../types/enums.js').UserRole,
  tags: string[],
  ficheStatus?: 'ACTIF' | 'TERMINE',
) {
  const user = await User.create({ email, name: email, passwordHash: 'x', role, tags })
  if (ficheStatus) {
    await Intern.create({
      userId: user._id,
      poste: 'Stage',
      dateDebut: new Date('2026-09-01'),
      dateFin: new Date('2027-02-28'),
      status: ficheStatus,
      createdBy: user._id,
    })
  }
  return user
}

describe('migration des stagiaires ADMIN vers le rôle STAGIAIRE', () => {
  it('simule par défaut sans rien écrire', async () => {
    const intern = await account('stagiaire@v.test', 'ADMIN', ['STAGIAIRE'], 'ACTIF')
    const summary = await migrateInternsToStagiaireRole({ log })
    expect(summary).toMatchObject({ scanned: 1, migrated: 0, wouldMigrate: 1 })
    expect((await User.findById(intern._id).lean())!.role).toBe('ADMIN')
    expect(await AuditLog.countDocuments()).toBe(0)
  })

  it('migre les fiches actives, laisse les autres à vérifier, et reste idempotente', async () => {
    const stagiaire = await account('stagiaire@v.test', 'ADMIN', ['STAGIAIRE'], 'ACTIF')
    const alternant = await account('alternant@v.test', 'ADMIN', ['ALTERNANT'], 'ACTIF')
    const ancien = await account('ancien@v.test', 'ADMIN', ['STAGIAIRE'], 'TERMINE')
    const sansFiche = await account('sansfiche@v.test', 'ADMIN', ['ALTERNANT'])
    const vraiAdmin = await account('admin@v.test', 'ADMIN', [], 'ACTIF')
    const manager = await account('manager@v.test', 'MANAGER', ['STAGIAIRE'], 'ACTIF')
    await createSession(String(stagiaire._id))

    const first = await migrateInternsToStagiaireRole({ apply: true, log })
    expect(first).toMatchObject({ scanned: 4, migrated: 2, wouldMigrate: 0 })
    expect(first.toReview.map((r) => r.email).sort()).toEqual(['ancien@v.test', 'sansfiche@v.test'])

    const roles = async (id: unknown) => (await User.findById(id).lean())!.role
    expect(await roles(stagiaire._id)).toBe('STAGIAIRE')
    expect(await roles(alternant._id)).toBe('STAGIAIRE')
    expect(await roles(ancien._id)).toBe('ADMIN')
    expect(await roles(sansFiche._id)).toBe('ADMIN')
    expect(await roles(vraiAdmin._id)).toBe('ADMIN')
    expect(await roles(manager._id)).toBe('MANAGER')
    expect((await User.findById(stagiaire._id).lean())!.sessionVersion).toBe(1)
    expect(await AuthSession.exists({ userId: stagiaire._id, revokedAt: null })).toBeNull()
    expect(await AuditLog.countDocuments({ action: 'PERMISSION_CHANGED' })).toBe(2)

    const second = await migrateInternsToStagiaireRole({ apply: true, log })
    expect(second).toMatchObject({ scanned: 2, migrated: 0 })
    expect(await AuditLog.countDocuments({ action: 'PERMISSION_CHANGED' })).toBe(2)
  })
})
