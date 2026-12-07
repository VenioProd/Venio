import type { NextFunction, Request, RequestHandler, Response } from 'express'
import rateLimit, { ipKeyGenerator } from 'express-rate-limit'

/**
 * Limite des essais de second facteur faits avec une session déjà ouverte
 * (audit S-06) : élévation, désactivation, confirmation d'enrôlement, codes de
 * secours, révélation d'un secret. Sans elle, une session volée pouvait
 * balayer l'espace des codes TOTP au rythme du quota global (200/min/IP).
 *
 * Même mécanique que le limiteur de connexion (express-rate-limit, seuls les
 * échecs comptent) avec deux compteurs :
 *   - par compte : 5 échecs / 15 min, quelle que soit l'IP (bloque un
 *     balayage réparti sur plusieurs adresses) ;
 *   - par IP : 10 échecs / 15 min (bloque une IP qui tourne sur plusieurs
 *     comptes).
 * À monter APRÈS l'authentification : le compteur par compte lit req.user.
 */
export const SECOND_FACTOR_WINDOW_MS = 15 * 60 * 1000
export const SECOND_FACTOR_MAX_FAILURES_PER_USER = 5
export const SECOND_FACTOR_MAX_FAILURES_PER_IP = 10

const message = {
  error: 'Trop de codes invalides. Réessayez dans 15 minutes.',
  code: 'SECOND_FACTOR_RATE_LIMITED',
}

function clientIp(req: Request): string {
  return ipKeyGenerator(req.ip || req.socket?.remoteAddress || 'unknown')
}

const perUser = rateLimit({
  windowMs: SECOND_FACTOR_WINDOW_MS,
  limit: SECOND_FACTOR_MAX_FAILURES_PER_USER,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  // Sans utilisateur (ordre de montage erroné), on retombe sur l'IP plutôt que
  // de partager un compteur unique entre tous les anonymes.
  keyGenerator: (req: Request) => (req.user?.id ? `user:${req.user.id}` : `ip:${clientIp(req)}`),
  message,
})

const perIp = rateLimit({
  windowMs: SECOND_FACTOR_WINDOW_MS,
  limit: SECOND_FACTOR_MAX_FAILURES_PER_IP,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  keyGenerator: (req: Request) => `ip:${clientIp(req)}`,
  message,
})

/** Chaîne de middlewares à monter sur une route Express. */
export const secondFactorLimiter: RequestHandler[] = [perUser, perIp]

/**
 * Variante appelable depuis un middleware existant (actions sensibles à code
 * TOTP) : renvoie false quand la limite est atteinte et que la réponse 429 est
 * déjà écrite.
 */
export async function passSecondFactorLimiter(req: Request, res: Response): Promise<boolean> {
  for (const limiter of secondFactorLimiter) {
    const passed = await new Promise<boolean>((resolve, reject) => {
      const next: NextFunction = (err?: unknown) => (err ? reject(err) : resolve(true))
      Promise.resolve(limiter(req, res, next)).then(() => {
        if (res.headersSent) resolve(false)
      }, reject)
    })
    if (!passed) return false
  }
  return true
}
