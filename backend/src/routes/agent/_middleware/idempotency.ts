import type { Request, Response, NextFunction } from 'express'
import mongoose from 'mongoose'
import AgentIdempotencyKey from '../../../models/AgentIdempotencyKey.js'
import { computeRequestHash, isValidIdempotencyKey } from '../../../lib/agent/idempotency.js'
import { respondError } from './errors.js'
import logger from '../../../lib/logger.js'

/**
 * Méthodes considérées comme des mutations et qui exigent une Idempotency-Key.
 */
const MUTATION_METHODS = new Set(['POST', 'PATCH', 'PUT', 'DELETE'])

/** Routes qui enregistrent leur reçu d'idempotence dans leur propre transaction (lib/callImports.ts). */
const SELF_MANAGED_ROUTES = [/^\/api\/v1\/agent\/leads\/import\/?$/i]

/** En-tête posé sur un rejeu dont la réponse d'origine contenait un secret expurgé. */
export const REDACTED_REPLAY_HEADER = 'Idempotency-Replay-Redacted'

/**
 * Déclare des champs de premier niveau de la réponse JSON qui portent un
 * secret en clair (jeton testeur, mot de passe…). Ils sont remplacés par null
 * dans le cache d'idempotence (conservé 24 h) : le secret n'est lisible que
 * dans la réponse d'origine (audit S-11). Un rejeu renvoie la réponse
 * expurgée, signalée par l'en-tête Idempotency-Replay-Redacted.
 */
export function markSecretResponseFields(res: Response, fields: string[]): void {
  res.locals.idempotencySecretFields = fields
}

function redactBody(body: unknown, fields: string[]): unknown {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return body
  const copy: Record<string, unknown> = { ...(body as Record<string, unknown>) }
  for (const field of fields) if (field in copy) copy[field] = null
  return copy
}

/**
 * Middleware d'idempotency pour l'API agent.
 *
 * Sémantique :
 *   - Méthode non mutante (GET, HEAD, OPTIONS) → pass-through, pas de check.
 *   - Mutation sans header Idempotency-Key → 400 MISSING_IDEMPOTENCY_KEY.
 *   - Mutation avec key invalide (regex) → 400 INVALID_IDEMPOTENCY_KEY.
 *   - Mutation avec key déjà vue sur la même méthode et route, et le même
 *     requestHash → on REJOUE la réponse stockée (mêmes status + body).
 *   - Réutilisation sur une autre opération, ou avec un hash différent →
 *     409 IDEMPOTENCY_CONFLICT.
 *   - Même clé pendant que la première requête s'exécute → 409
 *     IDEMPOTENCY_IN_PROGRESS (la clé est réservée atomiquement avant la route).
 *   - Base indisponible pendant le contrôle → 503 IDEMPOTENCY_UNAVAILABLE,
 *     sans exécuter la mutation.
 *   - Sinon : la réponse est enregistrée (TTL Mongo 24h) puis envoyée.
 *
 * À monter APRÈS agentAuth (req.agentToken requis).
 */
export default async function agentIdempotency(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!MUTATION_METHODS.has(req.method.toUpperCase())) {
    next()
    return
  }

  const token = req.agentToken
  if (!token) {
    // Bug d'ordre de middleware
    respondError(res, 401, 'MISSING_TOKEN', 'Authentification requise')
    return
  }

  const rawKey = req.headers['idempotency-key']
  const key = Array.isArray(rawKey) ? rawKey[0] : rawKey
  if (!key) {
    respondError(res, 400, 'MISSING_IDEMPOTENCY_KEY', 'Header Idempotency-Key requis sur POST/PATCH/PUT/DELETE')
    return
  }
  if (!isValidIdempotencyKey(key)) {
    respondError(
      res,
      400,
      'INVALID_IDEMPOTENCY_KEY',
      'Idempotency-Key invalide (lettres, chiffres, tirets, 8-255 chars)',
    )
    return
  }

  const requestHash = computeRequestHash(req.body)
  const method = req.method.toUpperCase()
  const path = req.originalUrl.split('?')[0] || req.path

  const tokenObjId = new mongoose.Types.ObjectId(token.id)

  // Réservation atomique de la clé AVANT d'exécuter la route (audit S-11) :
  // l'index unique (tokenId, key) ne laisse passer qu'une requête ; une seconde
  // requête simultanée avec la même clé n'exécute donc jamais la mutation.
  // Exception : une route qui écrit elle-même son reçu dans la transaction de
  // la mutation (import de leads) est déjà atomique ; une réservation préalable
  // ferait échouer sa propre insertion. On ne fait que la lecture de rejeu.
  const selfManaged = SELF_MANAGED_ROUTES.some((route) => route.test(path))
  let reservedId: mongoose.Types.ObjectId | null = null
  let existing
  try {
    if (selfManaged) {
      existing = await AgentIdempotencyKey.findOne({ tokenId: tokenObjId, key }).lean()
      if (!existing) {
        next()
        return
      }
    } else {
      // Upsert plutôt qu'insertion : une clé déjà enregistrée est retrouvée par la
      // requête elle-même, sans dépendre de la présence de l'index unique (bâti
      // en arrière-plan au démarrage) ; l'index tranche les requêtes simultanées.
      const result = await AgentIdempotencyKey.findOneAndUpdate(
        { tokenId: tokenObjId, key },
        {
          $setOnInsert: {
            tokenId: tokenObjId,
            key,
            method,
            path,
            requestHash,
            responseStatus: null,
            createdAt: new Date(),
          },
        },
        { upsert: true, new: false, includeResultMetadata: true, lean: true },
      )
      if (result.value) existing = result.value
      else reservedId = result.lastErrorObject?.upserted as mongoose.Types.ObjectId
    }
  } catch (err) {
    if ((err as { code?: number }).code !== 11000) {
      // Base indisponible : on ne sait pas si la clé a déjà servi. Exécuter
      // quand même risquerait un doublon ; le client peut rejouer la même clé.
      logger.error({ err }, '[agent-idempotency] reservation failed')
      res.setHeader('Retry-After', '5')
      respondError(
        res,
        503,
        'IDEMPOTENCY_UNAVAILABLE',
        'Contrôle d’idempotence indisponible, réessayez avec la même clé',
      )
      return
    }
    try {
      existing = await AgentIdempotencyKey.findOne({ tokenId: tokenObjId, key }).lean()
    } catch (lookupErr) {
      logger.error({ err: lookupErr }, '[agent-idempotency] lookup failed')
      res.setHeader('Retry-After', '5')
      respondError(
        res,
        503,
        'IDEMPOTENCY_UNAVAILABLE',
        'Contrôle d’idempotence indisponible, réessayez avec la même clé',
      )
      return
    }
  }

  if (!reservedId) {
    if (!existing || existing.method !== method || existing.path !== path || existing.requestHash !== requestHash) {
      respondError(
        res,
        409,
        'IDEMPOTENCY_CONFLICT',
        'Idempotency-Key déjà utilisée pour une autre opération ou avec un body différent',
        existing ? { previousMethod: existing.method, previousPath: existing.path } : undefined,
      )
      return
    }
    if (existing.responseStatus === null || existing.responseStatus === undefined) {
      res.setHeader('Retry-After', '1')
      respondError(
        res,
        409,
        'IDEMPOTENCY_IN_PROGRESS',
        'La même requête est en cours de traitement, réessayez dans un instant avec la même clé',
      )
      return
    }
    // Rejouer la réponse stockée
    if (existing.redactedFields?.length) res.setHeader(REDACTED_REPLAY_HEADER, existing.redactedFields.join(', '))
    res.status(existing.responseStatus).json(existing.responseBody)
    return
  }

  // La réponse est enregistrée AVANT d'être envoyée : un client qui l'a reçue
  // peut toujours la rejouer, sans fenêtre où la clé paraîtrait libre.
  let stored = false
  const store = (body: unknown) => {
    stored = true
    const secretFields = res.locals.idempotencySecretFields as string[] | undefined
    return AgentIdempotencyKey.updateOne(
      { _id: reservedId },
      {
        $set: {
          responseStatus: res.statusCode || 200,
          responseBody: secretFields?.length ? redactBody(body, secretFields) : body,
          ...(secretFields?.length ? { redactedFields: secretFields } : {}),
        },
      },
    )
  }
  const originalJson = res.json.bind(res)
  res.json = function wrappedJson(body: unknown): Response {
    store(body).then(
      () => originalJson(body),
      (err: unknown) => {
        logger.error({ err }, '[agent-idempotency] store failed')
        originalJson(body)
      },
    )
    return res
  }
  // Réponse hors res.json (fichier, gestionnaire d'erreurs par défaut) : la clé
  // est enregistrée sans corps pour ne pas rester bloquée « en cours ».
  res.on('finish', () => {
    if (!stored) store(null).catch(() => {})
  })

  next()
}
