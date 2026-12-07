import { spawn } from 'child_process'
import { promises as fsp } from 'fs'
import os from 'os'
import path from 'path'
import logger from './logger.js'

// ─────────────────────────────────────────────────────────────
// Sauvegarde MongoDB (mongodump --archive --gzip).
//
// - asynchrone (spawn) avec délai maximal : la boucle d'événements n'est
//   jamais bloquée pendant le dump ;
// - l'URI MongoDB ne passe jamais en ligne de commande : elle est écrite dans
//   un fichier de configuration temporaire (0600) lu par `mongodump --config`,
//   et toute sortie de mongodump est nettoyée de ses identifiants avant d'être
//   journalisée ;
// - les erreurs renvoyées aux appelants sont des codes et des messages fixes,
//   jamais `err.message` ni la sortie du processus ;
// - écriture dans un fichier `.partial` renommé seulement en cas de succès ;
// - rotation : on garde les MAX_BACKUPS archives les plus récentes.
//
// En production, BACKUP_DIR (/app/backups) doit être monté sur un volume de
// l'hôte : voir docs/deploiement/GUIDE_CONFIGURATION.md.
// ─────────────────────────────────────────────────────────────

const BACKUP_PREFIX = 'venio-backup-'
const ARCHIVE_SUFFIX = '.archive.gz'

const backupDir = () => process.env.BACKUP_DIR || path.join(process.cwd(), 'backups')
const maxBackups = () => Math.max(1, parseInt(process.env.MAX_BACKUPS || '7', 10) || 7)
const timeoutMs = () => Math.max(1000, parseInt(process.env.BACKUP_TIMEOUT_MS || '', 10) || 10 * 60_000)
const mongodumpBin = () => process.env.MONGODUMP_BIN || 'mongodump'

export type BackupErrorCode =
  'NOT_CONFIGURED' | 'ALREADY_RUNNING' | 'MONGODUMP_NOT_FOUND' | 'TIMEOUT' | 'MONGODUMP_FAILED' | 'WRITE_FAILED'

/** Messages fixes, sans aucune donnée issue de l'environnement ou du processus fils. */
export const BACKUP_ERROR_MESSAGES: Record<BackupErrorCode, string> = {
  NOT_CONFIGURED: 'Sauvegarde impossible : MONGODB_URI n’est pas configurée.',
  ALREADY_RUNNING: 'Une sauvegarde est déjà en cours.',
  MONGODUMP_NOT_FOUND: 'Sauvegarde impossible : l’outil mongodump est introuvable sur le serveur.',
  TIMEOUT: 'La sauvegarde a dépassé le délai maximal et a été interrompue.',
  MONGODUMP_FAILED: 'La sauvegarde MongoDB a échoué (voir les journaux du serveur).',
  WRITE_FAILED: 'Sauvegarde impossible : le dossier de sauvegarde n’est pas accessible en écriture.',
}

export type BackupResult =
  | { success: true; path: string; name: string; sizeMB: number; durationMs: number }
  | { success: false; code: BackupErrorCode; error: string }

interface BackupEntry {
  name: string
  date: Date
  sizeMB: number
}

/**
 * Masque les identifiants d'une URI MongoDB (et l'URI complète si on la connaît)
 * dans un texte quelconque : message d'erreur, sortie d'un processus, etc.
 */
export function redactMongoUri(text: string, uri: string | undefined = process.env.MONGODB_URI): string {
  let out = String(text ?? '')
  if (uri) {
    out = out.split(uri).join('mongodb://[REDACTED]')
    // Mot de passe seul (encodé ou non), au cas où il apparaîtrait hors de l'URI.
    const m = /^mongodb(?:\+srv)?:\/\/[^:/@]*:([^@/]+)@/i.exec(uri)
    if (m && m[1].length >= 4) {
      for (const secret of new Set([m[1], safeDecode(m[1])])) out = out.split(secret).join('[REDACTED]')
    }
  }
  // Toute autre URI avec identifiants : mongodb://user:pass@host → mongodb://[REDACTED]@host
  return out.replace(/(mongodb(?:\+srv)?:\/\/)[^@\s/"']*@/gi, '$1[REDACTED]@')
}

function safeDecode(v: string): string {
  try {
    return decodeURIComponent(v)
  } catch {
    return v
  }
}

const fail = (code: BackupErrorCode): BackupResult => ({ success: false, code, error: BACKUP_ERROR_MESSAGES[code] })

// Une seule sauvegarde à la fois dans le processus (bouton admin + tâche planifiée).
let current: Promise<BackupResult> | null = null

/** Vrai si une sauvegarde est en cours dans ce processus. */
export function isBackupRunning(): boolean {
  return current !== null
}

/**
 * Crée une sauvegarde MongoDB complète. Ne lève jamais : renvoie un résultat
 * dont `error` est un message fixe, sûr à afficher ou notifier.
 */
export function createBackup(): Promise<BackupResult> {
  if (current) return Promise.resolve(fail('ALREADY_RUNNING'))
  current = runBackup().finally(() => {
    current = null
  })
  return current
}

async function runBackup(): Promise<BackupResult> {
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) return fail('NOT_CONFIGURED')

  const dir = backupDir()
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const name = `${BACKUP_PREFIX}${timestamp}${ARCHIVE_SUFFIX}`
  const finalPath = path.join(dir, name)
  const partialPath = `${finalPath}.partial`
  let configDir: string | null = null
  const startedAt = Date.now()

  try {
    try {
      await fsp.mkdir(dir, { recursive: true })
      configDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'venio-mongodump-'))
    } catch (err) {
      logger.error({ code: (err as NodeJS.ErrnoException).code }, '[Backup] Dossier de sauvegarde inaccessible')
      return fail('WRITE_FAILED')
    }

    // L'URI passe par un fichier de configuration privé, jamais par argv (visible dans `ps`).
    const configPath = path.join(configDir, 'mongodump.yaml')
    await fsp.writeFile(configPath, `uri: ${JSON.stringify(mongoUri)}\n`, { mode: 0o600 })

    const outcome = await runMongodump(
      ['--config', configPath, `--archive=${partialPath}`, '--gzip', '--quiet'],
      timeoutMs(),
    )
    if (outcome.code) {
      logger.error(
        { code: outcome.code, exitCode: outcome.exitCode, stderr: redactMongoUri(outcome.stderr, mongoUri) },
        '[Backup] Échec de la sauvegarde MongoDB',
      )
      await fsp.rm(partialPath, { force: true })
      return fail(outcome.code)
    }

    await fsp.rename(partialPath, finalPath)
    const { size } = await fsp.stat(finalPath)
    await cleanupOldBackups()

    const result = {
      success: true as const,
      path: finalPath,
      name,
      sizeMB: Math.round((size / (1024 * 1024)) * 100) / 100,
      durationMs: Date.now() - startedAt,
    }
    logger.info({ name, sizeMB: result.sizeMB, durationMs: result.durationMs }, '[Backup] Sauvegarde MongoDB créée')
    return result
  } catch (err) {
    logger.error({ detail: redactMongoUri((err as Error)?.message ?? '', mongoUri) }, '[Backup] Erreur inattendue')
    await fsp.rm(partialPath, { force: true }).catch(() => undefined)
    return fail('MONGODUMP_FAILED')
  } finally {
    if (configDir) await fsp.rm(configDir, { recursive: true, force: true }).catch(() => undefined)
  }
}

interface DumpOutcome {
  code: Exclude<BackupErrorCode, 'NOT_CONFIGURED' | 'ALREADY_RUNNING' | 'WRITE_FAILED'> | null
  exitCode: number | null
  stderr: string
}

function runMongodump(args: string[], limitMs: number): Promise<DumpOutcome> {
  return new Promise((resolve) => {
    let stderr = ''
    let timedOut = false
    let settled = false
    const done = (o: DumpOutcome) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(o)
    }

    // Pas de shell : arguments séparés, aucune interpolation.
    const child = spawn(mongodumpBin(), args, { stdio: ['ignore', 'ignore', 'pipe'] })
    child.stderr?.on('data', (chunk: Buffer) => {
      // Seule la fin de la sortie est gardée (diagnostic), bornée à 4 Kio.
      stderr = (stderr + chunk.toString('utf8')).slice(-4096)
    })
    const timer = setTimeout(() => {
      timedOut = true
      child.kill('SIGKILL')
    }, limitMs)

    child.on('error', (err: NodeJS.ErrnoException) => {
      done({ code: err.code === 'ENOENT' ? 'MONGODUMP_NOT_FOUND' : 'MONGODUMP_FAILED', exitCode: null, stderr })
    })
    child.on('close', (exitCode) => {
      if (timedOut) return done({ code: 'TIMEOUT', exitCode, stderr })
      done({ code: exitCode === 0 ? null : 'MONGODUMP_FAILED', exitCode, stderr })
    })
  })
}

/** Rotation : garde les MAX_BACKUPS sauvegardes les plus récentes, supprime les `.partial` orphelins. */
async function cleanupOldBackups(): Promise<void> {
  try {
    const dir = backupDir()
    const names = (await fsp.readdir(dir)).filter((n) => n.startsWith(BACKUP_PREFIX))
    const entries = await Promise.all(
      names.map(async (name) => ({ name, fullPath: path.join(dir, name), stat: await fsp.stat(path.join(dir, name)) })),
    )
    const partials = entries.filter((e) => e.name.endsWith('.partial'))
    const complete = entries.filter((e) => !e.name.endsWith('.partial')).sort((a, b) => b.stat.mtimeMs - a.stat.mtimeMs)
    for (const e of [...complete.slice(maxBackups()), ...partials]) {
      if (isBackupRunning() && e.name.endsWith('.partial') && Date.now() - e.stat.mtimeMs < timeoutMs()) continue
      await fsp.rm(e.fullPath, { recursive: true, force: true })
      logger.info({ name: e.name }, '[Backup] Ancienne sauvegarde supprimée')
    }
  } catch (err) {
    logger.error({ code: (err as NodeJS.ErrnoException).code }, '[Backup] Rotation des sauvegardes impossible')
  }
}

async function sizeOf(fullPath: string): Promise<number> {
  const stat = await fsp.stat(fullPath)
  if (!stat.isDirectory()) return stat.size
  let total = 0
  for (const entry of await fsp.readdir(fullPath, { withFileTypes: true })) {
    total += await sizeOf(path.join(fullPath, entry.name))
  }
  return total
}

/**
 * Liste les sauvegardes terminées, de la plus récente à la plus ancienne
 * (archives `.archive.gz` et anciens dossiers `mongodump --out`).
 */
export async function listBackups(): Promise<BackupEntry[]> {
  try {
    const dir = backupDir()
    const names = (await fsp.readdir(dir)).filter((n) => n.startsWith(BACKUP_PREFIX) && !n.endsWith('.partial'))
    const entries = await Promise.all(
      names.map(async (name) => {
        const fullPath = path.join(dir, name)
        const stat = await fsp.stat(fullPath)
        const size = await sizeOf(fullPath)
        return { name, date: stat.mtime, sizeMB: Math.round((size / (1024 * 1024)) * 100) / 100 }
      }),
    )
    return entries.sort((a, b) => b.date.getTime() - a.date.getTime())
  } catch {
    return []
  }
}
