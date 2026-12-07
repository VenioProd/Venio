// ─────────────────────────────────────────────────────────────
// Idempotency Service — prevents duplicate automation runs
//
// Cycle d'un verrou :
//   1. acquireLock  → RUNNING, avec une échéance courte (bail)
//   2. finishLock   → SUCCESS / SKIPPED / FAILED / DEAD_LETTER, conservé 25 h
//
// Un verrou resté RUNNING au-delà de son bail signale une exécution
// interrompue (processus tué pendant un déploiement, plantage) : il peut être
// repris par le passage suivant du planificateur, au lieu de bloquer la
// journée comme le faisait l'ancien verrou posé directement en SUCCESS.
// Un verrou en échec (FAILED, DEAD_LETTER) peut aussi être repris : un
// relancement manuel ou un redémarrage dans la fenêtre de rattrapage rejoue
// la tâche. Seuls SUCCESS et SKIPPED bloquent la clé jusqu'à leur échéance.
// ─────────────────────────────────────────────────────────────

import AutomationLock from './models/AutomationLock.js'
import type { ExecutionStatus } from './types.js'

const DEFAULT_LOCK_TTL_HOURS = 25 // slightly over 24h for daily jobs
export const DEFAULT_RUNNING_LEASE_MINUTES = 30

/**
 * - `acquired` : verrou posé (ou repris après interruption), l'automatisation doit tourner ;
 * - `running`  : une autre exécution est en cours et son bail n'a pas expiré ;
 * - `done`     : déjà exécutée (réussie ou sautée) pour cette clé.
 */
export type LockAcquisition = 'acquired' | 'running' | 'done'

/**
 * Pose le verrou d'idempotence en RUNNING. Un verrou RUNNING dont le bail a
 * expiré, ou un verrou en échec, est repris atomiquement (une seule instance
 * peut le reprendre).
 */
export async function acquireLock(
  idempotencyKey: string,
  automationKey: string,
  leaseMinutes: number = DEFAULT_RUNNING_LEASE_MINUTES,
): Promise<LockAcquisition> {
  const now = new Date()
  const expiresAt = new Date(now.getTime() + leaseMinutes * 60_000)
  try {
    await AutomationLock.create({ idempotencyKey, automationKey, status: 'RUNNING', createdAt: now, expiresAt })
    return 'acquired'
  } catch (err: unknown) {
    if ((err as { code?: number }).code !== 11000) throw err
  }

  // Reprise d'une exécution interrompue (RUNNING dont le bail est échu) ou en échec.
  const resumed = await AutomationLock.findOneAndUpdate(
    {
      idempotencyKey,
      $or: [{ status: 'RUNNING', expiresAt: { $lte: now } }, { status: { $in: ['FAILED', 'DEAD_LETTER'] } }],
    },
    { $set: { status: 'RUNNING', automationKey, createdAt: now, expiresAt } },
    { new: true },
  )
  if (resumed) return 'acquired'

  const existing = await AutomationLock.findOne({ idempotencyKey }).select('status').lean()
  // Supprimé entre-temps (TTL Mongo, libération) : on retente une fois.
  if (!existing) {
    try {
      await AutomationLock.create({ idempotencyKey, automationKey, status: 'RUNNING', createdAt: now, expiresAt })
      return 'acquired'
    } catch (err: unknown) {
      if ((err as { code?: number }).code !== 11000) throw err
      return 'running'
    }
  }
  return existing.status === 'RUNNING' ? 'running' : 'done'
}

/**
 * Termine le verrou : statut final, conservé `ttlHours` pour bloquer les
 * nouvelles exécutions de la même clé.
 */
export async function finishLock(
  idempotencyKey: string,
  status: ExecutionStatus,
  ttlHours: number = DEFAULT_LOCK_TTL_HOURS,
): Promise<void> {
  await AutomationLock.updateOne(
    { idempotencyKey },
    { $set: { status, expiresAt: new Date(Date.now() + ttlHours * 3600_000) } },
  )
}

/**
 * Release a lock (so it can be retried immediately).
 */
export async function releaseLock(idempotencyKey: string): Promise<void> {
  await AutomationLock.deleteOne({ idempotencyKey })
}

/**
 * Libère les verrous RUNNING donnés (arrêt du processus avant leur fin) : le
 * prochain passage du planificateur, dans ce processus ou le suivant, les reprend.
 */
export async function releaseRunningLocks(idempotencyKeys: string[]): Promise<number> {
  if (idempotencyKeys.length === 0) return 0
  const res = await AutomationLock.deleteMany({ idempotencyKey: { $in: idempotencyKeys }, status: 'RUNNING' })
  return res.deletedCount ?? 0
}

/**
 * Check if a lock exists and is successful.
 */
export async function isAlreadyExecuted(idempotencyKey: string): Promise<boolean> {
  const lock = await AutomationLock.findOne({ idempotencyKey, status: 'SUCCESS' })
  return !!lock
}
