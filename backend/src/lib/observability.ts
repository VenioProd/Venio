import type { Request, Response } from 'express'
import { logger } from './logger.js'
import { Sentry } from './sentry.js'

/**
 * Remontée des erreurs qui n'atteignent pas le gestionnaire Express central
 * (audit ROB-04 et OBS-01) : réponses 500 écrites par les routes elles-mêmes et
 * échecs des tâches planifiées. Journal pino + Sentry (no-op sans DSN).
 *
 * Aucune donnée personnelle : on ne transmet ni l'URL réelle (identifiants,
 * jetons), ni le corps, ni l'utilisateur ; seulement le motif de route, la
 * méthode ou le nom de la tâche.
 */
export function reportError(err: unknown, context: { route?: string; method?: string; job?: string }): void {
  const tags = Object.fromEntries(Object.entries(context).filter(([, value]) => value)) as Record<string, string>
  logger.error({ err, ...tags }, context.job ? 'Scheduled job failed' : 'Request failed')
  Sentry.withScope((scope) => {
    scope.setTags(tags)
    if (context.job) scope.setFingerprint(['job', context.job, String((err as Error)?.name ?? 'Error')])
    Sentry.captureException(err)
  })
}

/** Motif de la route Express (`/api/admin/tickets/:id`), jamais l'URL concrète. */
function routePattern(req: Request): string {
  const route = (req.route as { path?: unknown } | undefined)?.path
  return `${req.baseUrl ?? ''}${typeof route === 'string' ? route : ''}` || 'unknown'
}

/**
 * Répond une erreur serveur en gardant le corps attendu par le front et les
 * tests, après l'avoir journalisée et envoyée à Sentry. À utiliser dans les
 * `catch` qui répondaient 500 sans rien tracer.
 */
export function sendServerError(
  req: Request,
  res: Response,
  err: unknown,
  body: Record<string, unknown> = { error: 'Erreur serveur' },
  status = 500,
): Response {
  reportError(err, { route: routePattern(req), method: req.method })
  // Erreur levée après l'envoi de la réponse : on la trace sans tenter d'en écrire une seconde.
  if (res.headersSent) return res
  return res.status(status).json(body)
}

/** Échec d'une tâche planifiée : nom de la tâche seul, pour regrouper les alertes. */
export function reportJobFailure(job: string, err: unknown): void {
  reportError(err, { job })
}
