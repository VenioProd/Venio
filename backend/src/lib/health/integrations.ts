// ─────────────────────────────────────────────────────────────
// Santé des intégrations pour /api/admin/health : pour chacune, configurée
// ou non, dernière réussite, dernier échec, et un statut déduit des données
// déjà enregistrées en base (aucun appel sortant vers les services tiers).
//
// - Stripe : StripeEvent (PROCESSED = réussite, NEEDS_REVIEW = à reprendre).
// - Téléphonie (Twilio) : Call terminés (COMPLETED) contre appels FAILED.
// - Nextcloud : exécutions des automatisations nextcloud.*.
// - Webhooks sortants : WebhookEndpoint.lastSuccessAt / lastFailureAt et
//   livraisons FAILED des dernières 24 h.
// - Sauvegardes : dernière archive et dernière exécution de infra.auto_backup.
// ─────────────────────────────────────────────────────────────

import StripeEvent from '../../models/StripeEvent.js'
import Call from '../../models/Call.js'
import WebhookEndpoint from '../../models/WebhookEndpoint.js'
import WebhookDelivery from '../../models/WebhookDelivery.js'
import AutomationLog from '../../automation/models/AutomationLog.js'
import { stripeConfigured } from '../stripe/client.js'
import { telephonyConfig } from '../telephony/index.js'
import { isNextcloudEnabled } from '../nextcloud.js'
import { getBackupState } from '../dashboard/systemSignals.js'
import { BACKUP_OK_HOURS, BACKUP_WARN_HOURS } from '../dashboard/pulseRules.js'

export type IntegrationStatus = 'ok' | 'warning' | 'error' | 'disabled'

export interface IntegrationHealth {
  key: 'stripe' | 'telephony' | 'nextcloud' | 'webhooks' | 'backup'
  label: string
  configured: boolean
  status: IntegrationStatus
  lastSuccessAt: string | null
  lastFailureAt: string | null
  /** Explication courte et sûre à afficher (jamais de secret ni de sortie brute). */
  detail: string
}

const DAY_MS = 86_400_000
const iso = (d: Date | null | undefined) => (d ? new Date(d).toISOString() : null)
const newer = (a: Date | null | undefined, b: Date | null | undefined) =>
  Boolean(a && (!b || new Date(a).getTime() > new Date(b).getTime()))

/** Repli sûr : une source illisible ne doit pas faire tomber toute la page santé. */
async function safely(
  key: IntegrationHealth['key'],
  label: string,
  run: () => Promise<IntegrationHealth>,
): Promise<IntegrationHealth> {
  try {
    return await run()
  } catch {
    return {
      key,
      label,
      configured: true,
      status: 'error',
      lastSuccessAt: null,
      lastFailureAt: null,
      detail: 'État illisible : la lecture en base a échoué.',
    }
  }
}

async function stripeHealth(): Promise<IntegrationHealth> {
  const configured = stripeConfigured()
  const [lastProcessed, lastReview, pendingReview] = await Promise.all([
    StripeEvent.findOne({ status: 'PROCESSED' }).sort({ createdAt: -1 }).select('createdAt processedAt').lean(),
    StripeEvent.findOne({ status: 'NEEDS_REVIEW' }).sort({ createdAt: -1 }).select('createdAt').lean(),
    StripeEvent.countDocuments({ status: 'NEEDS_REVIEW' }),
  ])
  const base = {
    key: 'stripe' as const,
    label: 'Stripe',
    configured,
    lastSuccessAt: iso(lastProcessed?.processedAt ?? lastProcessed?.createdAt),
    lastFailureAt: iso(lastReview?.createdAt),
  }
  if (!configured)
    return {
      ...base,
      status: 'disabled',
      detail: 'Non configuré : STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET et PUBLIC_APP_URL sont requis.',
    }
  if (pendingReview > 0)
    return {
      ...base,
      status: 'warning',
      detail: `${pendingReview} événement${pendingReview > 1 ? 's' : ''} Stripe à reprendre à la main.`,
    }
  return {
    ...base,
    status: 'ok',
    detail: lastProcessed ? 'Événements traités normalement.' : 'Aucun événement reçu pour l’instant.',
  }
}

async function telephonyHealth(now: Date): Promise<IntegrationHealth> {
  const configured = telephonyConfig() !== null
  const since = new Date(now.getTime() - DAY_MS)
  const [lastCompleted, lastFailed, failed24h] = await Promise.all([
    Call.findOne({ status: 'COMPLETED' }).sort({ updatedAt: -1 }).select('updatedAt').lean(),
    Call.findOne({ status: 'FAILED' }).sort({ updatedAt: -1 }).select('updatedAt').lean(),
    Call.countDocuments({ status: 'FAILED', updatedAt: { $gte: since } }),
  ])
  const base = {
    key: 'telephony' as const,
    label: 'Téléphonie (Twilio)',
    configured,
    lastSuccessAt: iso(lastCompleted?.updatedAt),
    lastFailureAt: iso(lastFailed?.updatedAt),
  }
  if (!configured)
    return { ...base, status: 'disabled', detail: 'Non configurée : variables TWILIO_* et TELEPHONY_PUBLIC_URL.' }
  if (failed24h > 0 && newer(lastFailed?.updatedAt, lastCompleted?.updatedAt))
    return {
      ...base,
      status: 'warning',
      detail: `${failed24h} appel${failed24h > 1 ? 's' : ''} en échec sur 24 h, aucun abouti depuis.`,
    }
  return {
    ...base,
    status: 'ok',
    detail: failed24h > 0 ? `${failed24h} appel(s) en échec sur 24 h.` : 'Aucun échec d’appel sur 24 h.',
  }
}

async function nextcloudHealth(): Promise<IntegrationHealth> {
  const configured = isNextcloudEnabled()
  const keyFilter = { automationKey: { $regex: '^nextcloud\\.' } }
  const [lastSuccess, lastFailure] = await Promise.all([
    AutomationLog.findOne({ ...keyFilter, status: 'SUCCESS' })
      .sort({ startedAt: -1 })
      .select('startedAt')
      .lean(),
    AutomationLog.findOne({ ...keyFilter, status: { $in: ['FAILED', 'DEAD_LETTER'] } })
      .sort({ startedAt: -1 })
      .select('startedAt automationKey')
      .lean(),
  ])
  const base = {
    key: 'nextcloud' as const,
    label: 'Nextcloud',
    configured,
    lastSuccessAt: iso(lastSuccess?.startedAt),
    lastFailureAt: iso(lastFailure?.startedAt),
  }
  if (!configured)
    return {
      ...base,
      status: 'disabled',
      detail: 'Non configuré : NEXTCLOUD_URL, NEXTCLOUD_USER et NEXTCLOUD_APP_PASSWORD.',
    }
  if (newer(lastFailure?.startedAt, lastSuccess?.startedAt))
    return { ...base, status: 'error', detail: `Dernière synchronisation en échec (${lastFailure!.automationKey}).` }
  return { ...base, status: 'ok', detail: lastSuccess ? 'Synchronisations à jour.' : 'Aucune synchronisation encore.' }
}

async function webhooksHealth(now: Date): Promise<IntegrationHealth> {
  const since = new Date(now.getTime() - DAY_MS)
  const [endpoints, failed24h] = await Promise.all([
    WebhookEndpoint.find().select('isActive disabledAt lastSuccessAt lastFailureAt').lean(),
    WebhookDelivery.countDocuments({ status: 'FAILED', updatedAt: { $gte: since } }),
  ])
  const active = endpoints.filter((e) => e.isActive)
  const disabled = endpoints.filter((e) => !e.isActive && e.disabledAt)
  const latest = (field: 'lastSuccessAt' | 'lastFailureAt') =>
    endpoints.reduce<Date | null>((acc, e) => (newer(e[field], acc) ? (e[field] as Date) : acc), null)
  const base = {
    key: 'webhooks' as const,
    label: 'Webhooks sortants',
    configured: endpoints.length > 0,
    lastSuccessAt: iso(latest('lastSuccessAt')),
    lastFailureAt: iso(latest('lastFailureAt')),
  }
  if (endpoints.length === 0) return { ...base, status: 'disabled', detail: 'Aucun endpoint déclaré.' }
  if (disabled.length > 0)
    return {
      ...base,
      status: 'error',
      detail: `${disabled.length} endpoint${disabled.length > 1 ? 's' : ''} désactivé${disabled.length > 1 ? 's' : ''} après des échecs répétés.`,
    }
  if (failed24h > 0)
    return {
      ...base,
      status: 'warning',
      detail: `${failed24h} livraison${failed24h > 1 ? 's' : ''} en échec sur 24 h (${active.length} endpoint(s) actif(s)).`,
    }
  return { ...base, status: 'ok', detail: `${active.length} endpoint(s) actif(s), aucun échec sur 24 h.` }
}

async function backupHealth(now: Date): Promise<IntegrationHealth> {
  const state = await getBackupState()
  const base = {
    key: 'backup' as const,
    label: 'Sauvegardes MongoDB',
    configured: Boolean(process.env.MONGODB_URI),
    lastSuccessAt: iso(state.lastSuccessAt),
    lastFailureAt: iso(state.lastFailureAt),
  }
  if (newer(state.lastFailureAt, state.lastSuccessAt))
    return { ...base, status: 'error', detail: state.lastFailureMessage ?? 'La dernière sauvegarde a échoué.' }
  if (!state.lastSuccessAt) return { ...base, status: 'error', detail: 'Aucune sauvegarde trouvée.' }
  const ageH = (now.getTime() - state.lastSuccessAt.getTime()) / 3_600_000
  const detail = `${state.count} archive(s) conservée(s), dernière il y a ${Math.round(ageH)} h.`
  if (ageH <= BACKUP_OK_HOURS) return { ...base, status: 'ok', detail }
  return { ...base, status: ageH <= BACKUP_WARN_HOURS ? 'warning' : 'error', detail }
}

export async function getIntegrationsHealth(now: Date = new Date()): Promise<IntegrationHealth[]> {
  return Promise.all([
    safely('stripe', 'Stripe', stripeHealth),
    safely('telephony', 'Téléphonie (Twilio)', () => telephonyHealth(now)),
    safely('nextcloud', 'Nextcloud', nextcloudHealth),
    safely('webhooks', 'Webhooks sortants', () => webhooksHealth(now)),
    safely('backup', 'Sauvegardes MongoDB', () => backupHealth(now)),
  ])
}
