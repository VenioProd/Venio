import * as Sentry from '@sentry/node'
import { redactUrl } from './security/redactUrl.js'

/**
 * Initialise Sentry côté serveur. Skip si SENTRY_DSN n'est pas défini —
 * pas d'erreur fatale, juste un log info au boot.
 *
 * À appeler tout en haut du process (idéalement avant les autres imports
 * pour permettre le tracing automatique). Voir doc @sentry/node.
 *
 * Note : pas de dépendance au logger pino pour éviter les cycles d'init
 * (Sentry doit pouvoir tourner avant que le logger pino soit prêt).
 */
/** Masque les jetons d'URL (lien testeur, questionnaire, réinitialisation…) avant envoi (audit S-10). */
function scrubEvent<
  T extends {
    request?: { url?: string; query_string?: unknown; headers?: Record<string, string> }
    transaction?: string
  },
>(event: T): T {
  if (event.request) {
    if (event.request.url) event.request.url = redactUrl(event.request.url)
    if (typeof event.request.query_string === 'string') {
      event.request.query_string = redactUrl(`?${event.request.query_string}`)!.slice(1)
    }
    if (event.request.headers) {
      delete event.request.headers.referer
      delete event.request.headers.Referer
    }
  }
  if (event.transaction) event.transaction = redactUrl(event.transaction)
  return event
}

export function initSentry(): void {
  const dsn = process.env.SENTRY_DSN
  if (!dsn) {
    console.info('[sentry] SENTRY_DSN non défini — Sentry désactivé')
    return
  }

  Sentry.init({
    dsn,
    environment: process.env.SENTRY_ENV || process.env.NODE_ENV || 'development',
    release: process.env.SENTRY_RELEASE,
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    // Ne pas remonter les erreurs 4xx (client errors) en Sentry — on ne veut que les bugs serveur
    beforeSend(event) {
      const status = event.contexts?.response?.status_code
      if (typeof status === 'number' && status >= 400 && status < 500) return null
      return scrubEvent(event)
    },
    // Les transactions de traces portent aussi l'URL et son nom de route.
    beforeSendTransaction(event) {
      return scrubEvent(event)
    },
  })

  console.info(`[sentry] initialized (env=${process.env.SENTRY_ENV || process.env.NODE_ENV || 'development'})`)
}

export { Sentry }
