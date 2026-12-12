import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { promises as fsp } from 'fs'
import os from 'os'
import path from 'path'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import AutomationLog from '../automation/models/AutomationLog.js'
import QualiopiCriterion from '../models/QualiopiCriterion.js'
import { backupFailureMessage, countQualiopiOverdue, getBackupState } from '../lib/dashboard/systemSignals.js'

/** Voyants « Sauvegarde » et « Qualiopi » branchés sur des données réelles (audit DASH-04). */
let dir: string
const previousDir = process.env.BACKUP_DIR

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'venio-signals-'))
  process.env.BACKUP_DIR = dir
})
afterEach(async () => {
  if (previousDir === undefined) delete process.env.BACKUP_DIR
  else process.env.BACKUP_DIR = previousDir
  await fsp.rm(dir, { recursive: true, force: true })
})

function log(status: InstanceType<typeof AutomationLog>['status'], startedAt: Date, errorMessage?: string) {
  return AutomationLog.create({
    automationKey: 'infra.auto_backup',
    executionType: 'cron',
    triggerSource: 'scheduler',
    idempotencyKey: `infra.backup:${startedAt.toISOString()}`,
    status,
    startedAt,
    finishedAt: startedAt,
    errorMessage,
  })
}

describe('getBackupState', () => {
  it('sans archive ni exécution : aucune réussite, aucun échec', async () => {
    expect(await getBackupState()).toMatchObject({ lastSuccessAt: null, lastFailureAt: null, count: 0 })
  })

  it('lit la dernière archive et le dernier échec de la tâche planifiée', async () => {
    const file = path.join(dir, 'venio-backup-2026-12-06T00-00-00.archive.gz')
    await fsp.writeFile(file, 'x')
    const archiveDate = new Date('2026-12-06T00:01:00Z')
    await fsp.utimes(file, archiveDate, archiveDate)
    await log('FAILED', new Date('2026-12-07T00:00:00Z'), 'BACKUP_FAILED:MONGODUMP_NOT_FOUND')

    const state = await getBackupState()
    expect(state.count).toBe(1)
    expect(state.lastSuccessAt?.toISOString()).toBe(archiveDate.toISOString())
    expect(state.lastFailureAt?.toISOString()).toBe('2026-12-07T00:00:00.000Z')
    expect(state.lastFailureMessage).toMatch(/mongodump est introuvable/)
  })

  it('une exécution réussie sans archive visible compte comme réussite', async () => {
    await log('SUCCESS', new Date('2026-12-07T00:00:00Z'))
    expect((await getBackupState()).lastSuccessAt?.toISOString()).toBe('2026-12-07T00:00:00.000Z')
  })

  it('message générique pour une erreur inconnue, jamais le texte brut', () => {
    expect(backupFailureMessage('Error: mongodb://user:secret@host')).not.toContain('secret')
    expect(backupFailureMessage(null)).toBeNull()
  })
})

describe('countQualiopiOverdue', () => {
  const now = new Date('2026-12-07T10:00:00Z')
  const past = new Date('2026-11-01T00:00:00Z')
  const future = new Date('2027-01-01T00:00:00Z')

  it('null quand le référentiel Qualiopi est vide', async () => {
    expect(await countQualiopiOverdue(now)).toBeNull()
  })

  it('compte indicateurs et sous-éléments ouverts dont l’échéance est passée', async () => {
    await QualiopiCriterion.create({
      number: 1,
      title: 'Critère 1',
      indicators: [
        { number: 1, title: 'En retard', status: 'EN_COURS', endDate: past },
        { number: 2, title: 'Fait', status: 'FAIT', endDate: past },
        {
          number: 3,
          title: 'À venir',
          status: 'A_FAIRE',
          endDate: future,
          subElements: [
            { title: 'Sous-élément en retard', status: 'A_FAIRE', dueDate: past },
            { title: 'Sous-élément fait', status: 'FAIT', dueDate: past },
            { title: 'Sans échéance', status: 'A_FAIRE' },
          ],
        },
      ],
    })
    await QualiopiCriterion.create({ number: 2, title: 'Critère 2', indicators: [] })
    expect(await countQualiopiOverdue(now)).toBe(2)
  })
})
