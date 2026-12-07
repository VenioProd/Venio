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

/**
 * Adresses e-mail et numéros de téléphone retirés des messages d'erreur : une
 * erreur de tâche planifiée peut citer le destinataire qu'elle traitait.
 */
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g
const PHONE = /\+\d[\d .-]{7,}\d|\b0[1-9](?:[ .-]?\d{2}){4}\b/g
export function scrubPersonalData(text: string): string {
  return text.replace(EMAIL, '[email]').replace(PHONE, '[téléphone]')
}
function scrubExceptions<T extends { exception?: { values?: { value?: string }[] }; message?: string }>(event: T): T {
  for (const value of event.exception?.values ?? []) {
    if (value.value) value.value = scrubPersonalData(value.value)
  }
  if (event.message) event.message = scrubPersonalData(event.message)
  return event
}

/**
 * Sentry est attendu en production (audit OBS-01) : sans DSN, aucune alerte
 * n'existe. On ne bloque pas le démarrage pour autant — un service sans
 * alertes vaut mieux qu'un service arrêté — mais l'absence est signalée
 * explicitement à chaque démarrage (message renvoyé, sinon null).
 */
export function sentryConfigurationWarning(env: NodeJS.ProcessEnv = process.env): string | null {
  if (env.NODE_ENV !== 'production' || env.SENTRY_DSN) return null
  return '[sentry] ATTENTION : SENTRY_DSN absent en production — aucune erreur serveur ni échec de tâche planifiée ne sera remonté. Définissez SENTRY_DSN.'
}

export function initSentry(): void {
  const dsn = process.env.SENTRY_DSN
  if (!dsn) {
    const warning = sentryConfigurationWarning()
    if (warning) console.warn(warning)
    else console.info('[sentry] SENTRY_DSN non défini — Sentry désactivé')
    return
  }

  Sentry.init({
    dsn,
    environment: process.env.SENTRY_ENV || process.env.NODE_ENV || 'development',
    // Rattache chaque erreur au déploiement (SHA injecté à la construction de l'image).
    release:
      process.env.SENTRY_RELEASE ||
      (process.env.VENIO_BUILD_SHA !== 'unknown' ? process.env.VENIO_BUILD_SHA : undefined) ||
      undefined,
    sendDefaultPii: false,
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    // Ne pas remonter les erreurs 4xx (client errors) en Sentry — on ne veut que les bugs serveur
    beforeSend(event) {
      const status = event.contexts?.response?.status_code
      if (typeof status === 'number' && status >= 400 && status < 500) return null
      return scrubExceptions(scrubEvent(event))
    },
    // Les transactions de traces portent aussi l'URL et son nom de route.
    beforeSendTransaction(event) {
      return scrubEvent(event)
    },
  })

  console.info(`[sentry] initialized (env=${process.env.SENTRY_ENV || process.env.NODE_ENV || 'development'})`)
}

export { Sentry }
