import Lead from '../models/Lead.js'
import Interaction from '../models/Interaction.js'
import CrmSettings from '../models/CrmSettings.js'
import Call from '../models/Call.js'
import CallTranscript from '../models/CallTranscript.js'
import CallAnalysis from '../models/CallAnalysis.js'
import { anonymizeLead } from './crmPrivacy.js'
import { HELD_STATUSES } from './telephony/recording.js'
import { auditLogRetentionDays, countExpiredAuditLogs } from './auditRetention.js'
import logger from './logger.js'

/**
 * Durées de conservation du CRM (RGPD, chantier 3D et constat R-02).
 *
 * - Un lead non gagné, sans échange ni modification depuis `retentionMonths` (36 par défaut), est anonymisé, pas
 *   supprimé : les statistiques du pilotage restent justes.
 * - Un appel plus ancien que `callRetentionMonths` (24 par défaut) voit son numéro neutralisé ; un audio encore
 *   conservé est mis à échéance immédiate, puis effacé par le cycle d'enregistrement.
 *
 * Tant que `retentionPurgeEnabled` est faux (défaut), la purge ne fait que compter : aucun effet sans activation
 * explicite par un SUPER_ADMIN. Le rapport détaille chaque catégorie, y compris celles qui expirent seules
 * (transcriptions, analyses, journal d'audit). Durées proposées : docs/legal/durees-conservation-proposition.md.
 */

export const RETENTION_MIN_MONTHS = 6
export const RETENTION_MAX_MONTHS = 120
export const DEFAULT_RETENTION_MONTHS = 36
export const DEFAULT_CALL_RETENTION_MONTHS = 24
/** Leads traités au plus par passage : la purge rattrape un stock sur plusieurs jours. */
export const RETENTION_BATCH = 500
/** Appels traités au plus par passage. */
export const CALL_RETENTION_BATCH = 2000
const ANONYMIZED_NUMBER = /^anonymise:/

export function clampRetentionMonths(value: unknown, fallback = DEFAULT_RETENTION_MONTHS): number {
  const n = Math.round(Number(value))
  if (!Number.isFinite(n) || n <= 0) return fallback
  return Math.min(RETENTION_MAX_MONTHS, Math.max(RETENTION_MIN_MONTHS, n))
}

export function retentionCutoff(now: Date, months: number): Date {
  const cutoff = new Date(now.getTime())
  cutoff.setMonth(cutoff.getMonth() - months)
  return cutoff
}

/** Leads candidats : non gagnés, pas encore anonymisés, rien depuis la date limite. */
export function retentionFilter(cutoff: Date): Record<string, unknown> {
  return {
    status: { $ne: 'WON' },
    anonymizedAt: null,
    updatedAt: { $lt: cutoff },
    $and: [
      { $or: [{ lastInteractionAt: null }, { lastInteractionAt: { $lt: cutoff } }] },
      { $or: [{ lastContactAt: null }, { lastContactAt: { $lt: cutoff } }] },
    ],
  }
}

export type RetentionCategoryKey = 'leads' | 'calls' | 'recordings' | 'transcripts' | 'auditLogs'

export interface RetentionCategory {
  key: RetentionCategoryKey
  label: string
  /** Durée appliquée, en clair (« 36 mois », « 730 jours »). */
  retention: string
  /** Ce qui arrive aux éléments échus. */
  action: string
  /** Éléments échus à ce jour. */
  due: number
  /** Éléments traités par ce passage : toujours 0 en simulation. */
  processed: number
  /** Vrai si la catégorie expire d'elle-même, indépendamment de l'interrupteur. */
  automatic: boolean
}

export interface RetentionPurgeResult {
  dryRun: boolean
  mode: 'SIMULATION' | 'REEL'
  retentionMonths: number
  callRetentionMonths: number
  cutoff: string
  /** Leads éligibles dans ce passage (après vérification du journal des échanges). */
  eligible: number
  anonymized: number
  failed: number
  categories: RetentionCategory[]
  /** Rapport en clair, une ligne par catégorie. */
  summary: string[]
}

async function eligibleLeads(cutoff: Date, batch: number) {
  const candidates = await Lead.find(retentionFilter(cutoff)).sort({ updatedAt: 1 }).limit(batch)
  // Le compteur dénormalisé peut manquer un échange : le journal fait foi.
  const recent = new Set(
    (
      await Interaction.distinct('subjectId', {
        subjectType: 'LEAD',
        subjectId: { $in: candidates.map((l) => l._id) },
        occurredAt: { $gte: cutoff },
      })
    ).map(String),
  )
  return candidates.filter((l) => !recent.has(String(l._id)))
}

const callFilter = (cutoff: Date) => ({ createdAt: { $lt: cutoff }, to: { $not: ANONYMIZED_NUMBER } })
/** Audio encore conservé et pas encore mis à échéance. */
const heldAudioFilter = (cutoff: Date, now: Date) => ({
  createdAt: { $lt: cutoff },
  'recording.status': { $in: HELD_STATUSES },
  $or: [{ 'recording.deleteAt': null }, { 'recording.deleteAt': { $gt: now } }],
})

async function expireCalls(cutoff: Date, now: Date): Promise<{ calls: number; recordings: number }> {
  const heldIds = (await Call.find(heldAudioFilter(cutoff, now)).select('_id').limit(CALL_RETENTION_BATCH).lean()).map(
    (c) => c._id,
  )
  const recordings = heldIds.length
    ? (await Call.updateMany({ _id: { $in: heldIds } }, { $set: { 'recording.deleteAt': now } })).modifiedCount
    : 0
  let calls = 0
  for (const call of await Call.find(callFilter(cutoff)).select('_id').limit(CALL_RETENTION_BATCH).lean()) {
    await Call.updateOne({ _id: call._id }, { $set: { to: `anonymise:${String(call._id)}`, bridgeTo: null } })
    calls++
  }
  return { calls, recordings }
}

/**
 * Passage de conservation. En simulation (`retentionPurgeEnabled` faux, ou `forceDryRun`), rien n'est modifié :
 * le résultat est le rapport de ce que le mode réel ferait.
 */
export async function runRetentionPurge(
  now: Date = new Date(),
  opts: { batch?: number; forceDryRun?: boolean } = {},
): Promise<RetentionPurgeResult> {
  const settings = await CrmSettings.getSettings()
  const months = clampRetentionMonths(settings.retentionMonths)
  const callMonths = clampRetentionMonths(settings.callRetentionMonths, DEFAULT_CALL_RETENTION_MONTHS)
  const dryRun = opts.forceDryRun === true || settings.retentionPurgeEnabled !== true
  const cutoff = retentionCutoff(now, months)
  const callCutoff = retentionCutoff(now, callMonths)
  const auditDays = auditLogRetentionDays()

  const eligible = await eligibleLeads(cutoff, opts.batch ?? RETENTION_BATCH)
  const [leadsDue, callsDue, recordingsDue, transcriptsDue, analysesDue, auditDue] = await Promise.all([
    Lead.countDocuments(retentionFilter(cutoff)),
    Call.countDocuments(callFilter(callCutoff)),
    Call.countDocuments(heldAudioFilter(callCutoff, now)),
    CallTranscript.countDocuments({ purgeAt: { $lte: now } }),
    CallAnalysis.countDocuments({ purgeAt: { $lte: now } }),
    countExpiredAuditLogs(now, auditDays),
  ])

  let anonymized = 0
  let failed = 0
  let expired = { calls: 0, recordings: 0 }
  if (!dryRun) {
    for (const lead of eligible) {
      try {
        const out = await anonymizeLead(lead, { actor: null, source: 'scheduler', reason: 'RETENTION', now })
        if (out.anonymized) anonymized++
      } catch (err) {
        failed++
        logger.warn({ data: (err as Error).message }, `[crm-retention] lead ${String(lead._id)}`)
      }
    }
    expired = await expireCalls(callCutoff, now)
  }

  const transcriptMonths = settings.callTranscription?.retentionMonths ?? 12
  const analysisMonths = settings.callAnalysis?.retentionMonths ?? 12
  const categories: RetentionCategory[] = [
    {
      key: 'leads',
      label: 'Leads non gagnés inactifs',
      retention: `${months} mois sans échange ni modification`,
      action: 'anonymisation (statistiques conservées)',
      due: leadsDue,
      processed: anonymized,
      automatic: false,
    },
    {
      key: 'calls',
      label: 'Appels (numéro composé)',
      retention: `${callMonths} mois`,
      action: 'numéro neutralisé',
      due: callsDue,
      processed: expired.calls,
      automatic: false,
    },
    {
      key: 'recordings',
      label: 'Enregistrements audio encore conservés',
      retention: `${callMonths} mois au plus (sinon effacés après transcription)`,
      action: 'effacement chez l’opérateur et en local',
      due: recordingsDue,
      processed: expired.recordings,
      automatic: false,
    },
    {
      key: 'transcripts',
      label: 'Transcriptions et analyses d’appels',
      retention: `${transcriptMonths} mois (transcriptions), ${analysisMonths} mois (analyses)`,
      action: 'suppression par leur purge quotidienne',
      due: transcriptsDue + analysesDue,
      processed: 0,
      automatic: true,
    },
    {
      key: 'auditLogs',
      label: 'Journal d’audit',
      retention: auditDays === 0 ? 'illimitée (AUDIT_LOG_RETENTION_DAYS=0)' : `${auditDays} jours`,
      action: auditDays === 0 ? 'aucune' : 'expiration automatique (index TTL)',
      due: auditDue,
      processed: 0,
      automatic: true,
    },
  ]
  const summary = categories.map((c) => {
    const what = c.automatic
      ? `${c.due} échu(s), traités automatiquement`
      : dryRun
        ? `${c.due} échu(s), rien n’est modifié (simulation)`
        : `${c.due} échu(s), ${c.processed} traité(s) ce passage`
    return `${c.label} — conservation ${c.retention} — ${c.action} : ${what}`
  })

  const result: RetentionPurgeResult = {
    dryRun,
    mode: dryRun ? 'SIMULATION' : 'REEL',
    retentionMonths: months,
    callRetentionMonths: callMonths,
    cutoff: cutoff.toISOString(),
    eligible: eligible.length,
    anonymized,
    failed,
    categories,
    summary,
  }
  logger.info(
    { mode: result.mode, summary },
    dryRun ? '[crm-retention] simulation (purge non activée)' : '[crm-retention] purge',
  )
  return result
}
