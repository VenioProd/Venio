import mongoose from 'mongoose'
import type { IAgentIdempotencyKey } from '../types/models/index.js'

/**
 * AgentIdempotencyKey : enregistrement persistant pour garantir
 * l'idempotency des mutations (POST/PATCH/DELETE) côté API agent.
 *
 * Stockage : (tokenId, key) unique. À chaque mutation :
 *   1. insertion de la réservation (responseStatus null) : l'index unique
 *      garantit qu'une seule requête s'exécute pour une clé donnée ;
 *   2. clé déjà présente, même méthode, route et requestHash → rejouer
 *      responseStatus + responseBody, ou 409 IDEMPOTENCY_IN_PROGRESS si la
 *      première requête n'a pas fini ;
 *   3. sinon → 409 IDEMPOTENCY_CONFLICT ;
 *   4. réponse enregistrée avant d'être envoyée.
 *
 * TTL : 24h via index Mongo natif (`expireAfterSeconds: 86400` sur createdAt).
 */
const agentIdempotencyKeySchema = new mongoose.Schema<IAgentIdempotencyKey>(
  {
    tokenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AgentToken',
      required: true,
    },
    key: { type: String, required: true, maxlength: 255 },
    method: { type: String, required: true, maxlength: 10 },
    path: { type: String, required: true, maxlength: 500 },
    requestHash: { type: String, required: true, maxlength: 128 },
    // null tant que la requête qui a réservé la clé s'exécute (réservation atomique, audit S-11).
    responseStatus: { type: Number, default: null },
    responseBody: { type: mongoose.Schema.Types.Mixed, default: null },
    // Champs secrets (ex. jeton testeur) remplacés par null avant stockage.
    redactedFields: { type: [String], default: undefined },
    createdAt: { type: Date, default: Date.now, expires: 86400 },
  },
  { timestamps: false },
)

// Unicité de la clé par token
agentIdempotencyKeySchema.index({ tokenId: 1, key: 1 }, { unique: true })

export default mongoose.model<IAgentIdempotencyKey>('AgentIdempotencyKey', agentIdempotencyKeySchema)
