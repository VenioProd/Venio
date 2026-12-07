// Sauvegarde MongoDB : processus asynchrone, échec réellement enregistré,
// rotation, et l'URI MongoDB n'apparaît jamais dans un message, un log, une
// réponse HTTP ou une notification. `mongodump` est remplacé par un faux
// exécutable (MONGODUMP_BIN) dont le comportement est piloté par FAKE_DUMP_MODE.
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { promises as fsp } from 'fs'
import os from 'os'
import path from 'path'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import { createTestApp, createAgentTokenInDb, authHeaders, uniqueIdempotencyKey } from './helpers/agentTestApp.js'

vi.mock('../lib/notifications.js', () => ({ createNotification: vi.fn().mockResolvedValue(null) }))

import logger from '../lib/logger.js'
import { createNotification } from '../lib/notifications.js'
import { createBackup, listBackups, redactMongoUri } from '../lib/backup.js'
import User from '../models/User.js'
import AutomationLock from '../automation/models/AutomationLock.js'
import AutomationLog from '../automation/models/AutomationLog.js'
import { buildContext, runAutomation } from '../automation/engine.js'
import { definition as backupJob } from '../automation/jobs/infraAutoBackup.js'

const SECRET_URI = 'mongodb://venio_admin:S3cr3t%2FPass@db.internal:27017/venio?authSource=admin'
const PASSWORD = 'S3cr3t%2FPass'

let tmp: string
let realUri: string | undefined

const FAKE_DUMP = `#!/usr/bin/env node
const fs = require('fs')
const args = process.argv.slice(2)
fs.writeFileSync(process.env.FAKE_DUMP_ARGV, JSON.stringify(args))
const cfg = args[args.indexOf('--config') + 1]
fs.writeFileSync(process.env.FAKE_DUMP_CONFIG, fs.readFileSync(cfg, 'utf8'))
const archive = (args.find((a) => a.startsWith('--archive=')) || '').slice('--archive='.length)
const mode = process.env.FAKE_DUMP_MODE
if (mode === 'fail') {
  const uri = JSON.parse(fs.readFileSync(cfg, 'utf8').replace(/^uri: /, ''))
  process.stderr.write('Failed: error connecting to db server: ' + uri + '\\n')
  fs.writeFileSync(archive, 'partiel')
  process.exit(1)
}
if (mode === 'slow') setTimeout(() => {}, 60000)
else fs.writeFileSync(archive, 'archive-gz')
`

beforeAll(async () => {
  await setupMongo()
  await AutomationLock.init()
  tmp = await fsp.mkdtemp(path.join(os.tmpdir(), 'venio-backup-test-'))
  const bin = path.join(tmp, 'fake-mongodump')
  await fsp.writeFile(bin, FAKE_DUMP, { mode: 0o755 })
  realUri = process.env.MONGODB_URI
  process.env.MONGODUMP_BIN = bin
  process.env.FAKE_DUMP_ARGV = path.join(tmp, 'argv.json')
  process.env.FAKE_DUMP_CONFIG = path.join(tmp, 'config.yaml')
})

afterAll(async () => {
  process.env.MONGODB_URI = realUri
  for (const k of ['MONGODUMP_BIN', 'FAKE_DUMP_ARGV', 'FAKE_DUMP_CONFIG', 'FAKE_DUMP_MODE', 'BACKUP_DIR'])
    delete process.env[k]
  delete process.env.MAX_BACKUPS
  delete process.env.BACKUP_TIMEOUT_MS
  await fsp.rm(tmp, { recursive: true, force: true })
  await teardownMongo()
})

beforeEach(async () => {
  await clearDb()
  vi.clearAllMocks()
  vi.restoreAllMocks()
  process.env.MONGODB_URI = SECRET_URI
  process.env.BACKUP_DIR = await fsp.mkdtemp(path.join(tmp, 'out-'))
  process.env.MONGODUMP_BIN = path.join(tmp, 'fake-mongodump')
  delete process.env.FAKE_DUMP_MODE
  delete process.env.MAX_BACKUPS
  delete process.env.BACKUP_TIMEOUT_MS
})

const leaks = (value: unknown) => {
  const text = JSON.stringify(value)
  return text.includes(PASSWORD) || text.includes('S3cr3t/Pass') || text.includes('venio_admin:')
}

describe('redactMongoUri', () => {
  it('masque les identifiants, que l’URI soit connue ou non', () => {
    expect(redactMongoUri(`Command failed: mongodump --uri="${SECRET_URI}"`, SECRET_URI)).not.toContain(PASSWORD)
    expect(redactMongoUri('connexion à mongodb+srv://bob:hunter22@cluster0.example.net/db', undefined)).toBe(
      'connexion à mongodb+srv://[REDACTED]@cluster0.example.net/db',
    )
    // Mot de passe décodé isolé dans un message.
    expect(redactMongoUri('auth failed for password S3cr3t/Pass', SECRET_URI)).not.toContain('S3cr3t/Pass')
    expect(redactMongoUri('rien à masquer', SECRET_URI)).toBe('rien à masquer')
  })
})

describe('createBackup', () => {
  it('écrit une archive, sans passer l’URI en ligne de commande', async () => {
    const result = await createBackup()
    expect(result).toMatchObject({ success: true })
    if (!result.success) return
    expect(path.basename(result.path)).toMatch(/^venio-backup-.*\.archive\.gz$/)
    expect(await fsp.readFile(result.path, 'utf8')).toBe('archive-gz')

    const argv = JSON.parse(await fsp.readFile(process.env.FAKE_DUMP_ARGV!, 'utf8')) as string[]
    expect(argv.join(' ')).not.toContain('mongodb://')
    expect(argv).toEqual(expect.arrayContaining(['--gzip', '--quiet']))
    // L'URI passe par un fichier de configuration temporaire, supprimé ensuite.
    expect(await fsp.readFile(process.env.FAKE_DUMP_CONFIG!, 'utf8')).toBe(`uri: ${JSON.stringify(SECRET_URI)}\n`)
    const cfg = argv[argv.indexOf('--config') + 1]
    await expect(fsp.access(cfg)).rejects.toThrow()

    expect(await listBackups()).toEqual([expect.objectContaining({ name: path.basename(result.path) })])
  })

  it('en cas d’échec : message fixe, journal nettoyé de l’URI, pas d’archive partielle', async () => {
    process.env.FAKE_DUMP_MODE = 'fail'
    const errorSpy = vi.spyOn(logger, 'error')
    const result = await createBackup()
    expect(result).toMatchObject({ success: false, code: 'MONGODUMP_FAILED' })
    expect(leaks(result)).toBe(false)
    expect(errorSpy).toHaveBeenCalled()
    expect(leaks(errorSpy.mock.calls)).toBe(false)
    // Le diagnostic reste utile : la sortie est journalisée, identifiants masqués.
    expect(JSON.stringify(errorSpy.mock.calls)).toContain('error connecting to db server')
    expect(await fsp.readdir(process.env.BACKUP_DIR!)).toEqual([])
  })

  it('signale l’absence de mongodump', async () => {
    process.env.MONGODUMP_BIN = path.join(tmp, 'absent')
    expect(await createBackup()).toMatchObject({ success: false, code: 'MONGODUMP_NOT_FOUND' })
  })

  it('interrompt un dump qui dépasse le délai maximal', async () => {
    process.env.FAKE_DUMP_MODE = 'slow'
    process.env.BACKUP_TIMEOUT_MS = '1000'
    expect(await createBackup()).toMatchObject({ success: false, code: 'TIMEOUT' })
  })

  it('refuse une seconde sauvegarde simultanée', async () => {
    const first = createBackup()
    expect(await createBackup()).toMatchObject({ success: false, code: 'ALREADY_RUNNING' })
    expect((await first).success).toBe(true)
  })

  it('garde les MAX_BACKUPS sauvegardes les plus récentes', async () => {
    process.env.MAX_BACKUPS = '2'
    const dir = process.env.BACKUP_DIR!
    // Deux anciennes sauvegardes, dont un dossier au format historique `--out`.
    await fsp.writeFile(path.join(dir, 'venio-backup-2026-01-01T00-00-00.archive.gz'), 'x')
    await fsp.mkdir(path.join(dir, 'venio-backup-2026-01-02T00-00-00'))
    const old = new Date('2026-01-02T00:00:00Z')
    await fsp.utimes(path.join(dir, 'venio-backup-2026-01-01T00-00-00.archive.gz'), old, old)
    await fsp.utimes(path.join(dir, 'venio-backup-2026-01-02T00-00-00'), old, new Date('2026-01-03T00:00:00Z'))
    const result = await createBackup()
    expect(result.success).toBe(true)
    const left = await fsp.readdir(dir)
    expect(left).toHaveLength(2)
    expect(left).not.toContain('venio-backup-2026-01-01T00-00-00.archive.gz')
  })
})

describe('tâche infra.auto_backup', () => {
  it('un échec est enregistré comme échec et notifié sans l’URI', async () => {
    process.env.FAKE_DUMP_MODE = 'fail'
    await User.create({ email: 'sa@venio.test', passwordHash: 'x', role: 'SUPER_ADMIN', name: 'SA' })
    const out = await runAutomation(backupJob, buildContext())
    expect(['FAILED', 'DEAD_LETTER']).toContain(out.status)
    const log = await AutomationLog.findOne({ automationKey: 'infra.auto_backup' }).lean()
    expect(['FAILED', 'DEAD_LETTER']).toContain(log?.status)
    expect(leaks(log)).toBe(false)
    expect(createNotification).toHaveBeenCalledTimes(1)
    const notification = vi.mocked(createNotification).mock.calls[0][0]
    expect(notification.title).toBe('Échec de la sauvegarde automatique')
    expect(leaks(notification)).toBe(false)
  })

  it('une réussite est enregistrée en SUCCESS', async () => {
    const out = await runAutomation(backupJob, buildContext())
    expect(out.status).toBe('SUCCESS')
    expect(createNotification).not.toHaveBeenCalled()
  })
})

describe('route agent POST /backup/trigger', () => {
  it('répond 500 avec un message fixe, sans l’URI', async () => {
    process.env.FAKE_DUMP_MODE = 'fail'
    const app = await createTestApp()
    const { plainSecret } = await createAgentTokenInDb(['manage:backup'])
    const res = await request(app)
      .post('/api/v1/agent/backup/trigger')
      .set(authHeaders(plainSecret, { idempotencyKey: uniqueIdempotencyKey() }))
      .send({})
    expect(res.status).toBe(500)
    expect(res.body.error?.code ?? res.body.code).toBe('BACKUP_FAILED')
    expect(leaks(res.body)).toBe(false)
  })
})
