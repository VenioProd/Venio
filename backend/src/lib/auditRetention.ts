import AuditLog from '../models/AuditLog.js'
import logger from './logger.js'

/**
 * Durée de conservation du journal d'audit (RGPD, constat R-02).
 *
 * Le journal garde e-mails, adresses IP, navigateurs et copies avant/après de fiches : il ne peut pas être
 * illimité. Un index TTL MongoDB sur `createdAt` l'efface au-delà de `AUDIT_LOG_RETENTION_DAYS`.
 *
 * - Sans variable : pas d'expiration, tant que le propriétaire n'a pas choisi sa durée (une suppression
 *   irréversible ne part pas d'un déploiement). Durée recommandée : 730 jours (24 mois), la durée « sécurité et
 *   audit » de docs/security/DATA_GOVERNANCE.md. Voir docs/legal/durees-conservation-proposition.md.
 * - Bornes : 90 à 3650 jours. `0` désactive l'expiration (journal conservé sans limite).
 *
 * L'index est posé au démarrage par `ensureAuditLogTtl` et non dans le schéma : changer la durée d'un index TTL
 * demande un `collMod`, que la création automatique des index de Mongoose ne sait pas faire.
 */

/** Durée recommandée, appliquée seulement si `AUDIT_LOG_RETENTION_DAYS` la demande. */
export const RECOMMENDED_AUDIT_LOG_RETENTION_DAYS = 730
/** Sans variable ni valeur valide : pas d'expiration. */
export const DEFAULT_AUDIT_LOG_RETENTION_DAYS = 0
export const AUDIT_LOG_RETENTION_MIN_DAYS = 90
export const AUDIT_LOG_RETENTION_MAX_DAYS = 3650
const TTL_INDEX_NAME = 'createdAt_ttl'

/** Durée en jours lue dans l'environnement ; 0 = pas d'expiration. Absente ou invalide : pas d'expiration. */
export function auditLogRetentionDays(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.AUDIT_LOG_RETENTION_DAYS
  if (raw === undefined || raw.trim() === '') return DEFAULT_AUDIT_LOG_RETENTION_DAYS
  const n = Number(raw)
  if (n === 0) return 0
  if (!Number.isInteger(n) || n < 0) return DEFAULT_AUDIT_LOG_RETENTION_DAYS
  return Math.min(AUDIT_LOG_RETENTION_MAX_DAYS, Math.max(AUDIT_LOG_RETENTION_MIN_DAYS, n))
}

export type AuditTtlOutcome = 'CREATED' | 'UPDATED' | 'UNCHANGED' | 'DROPPED' | 'DISABLED'

/** Pose, ajuste ou retire l'index TTL du journal d'audit selon la durée voulue. */
export async function ensureAuditLogTtl(days: number = auditLogRetentionDays()): Promise<AuditTtlOutcome> {
  const collection = AuditLog.collection
  const indexes = await collection.indexes().catch(() => [] as Array<Record<string, unknown>>)
  const existing = indexes.find((index) => index.name === TTL_INDEX_NAME)

  if (days === 0) {
    if (!existing) return 'DISABLED'
    await collection.dropIndex(TTL_INDEX_NAME)
    logger.info('[audit-retention] expiration du journal d’audit désactivée')
    return 'DROPPED'
  }

  const seconds = days * 24 * 3600
  if (!existing) {
    await collection.createIndex({ createdAt: 1 }, { name: TTL_INDEX_NAME, expireAfterSeconds: seconds })
    logger.info({ days }, '[audit-retention] index TTL du journal d’audit créé')
    return 'CREATED'
  }
  if (existing.expireAfterSeconds === seconds) return 'UNCHANGED'
  await AuditLog.db.db!.command({
    collMod: collection.collectionName,
    index: { name: TTL_INDEX_NAME, expireAfterSeconds: seconds },
  })
  logger.info({ days }, '[audit-retention] durée du journal d’audit mise à jour')
  return 'UPDATED'
}

/** Entrées que l'expiration effacera (ou a commencé d'effacer) : pour le rapport de conservation. */
export async function countExpiredAuditLogs(now: Date, days: number = auditLogRetentionDays()): Promise<number> {
  if (days === 0) return 0
  return AuditLog.countDocuments({ createdAt: { $lt: new Date(now.getTime() - days * 24 * 3600_000) } })
}
