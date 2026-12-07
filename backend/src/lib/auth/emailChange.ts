import crypto from 'node:crypto'
import type { Types } from 'mongoose'
import EmailChangeToken from '../../models/EmailChangeToken.js'

/** Durée de validité d'un lien de confirmation de changement d'adresse. */
export const EMAIL_CHANGE_TTL_MS = 24 * 60 * 60 * 1000

function hashEmailChangeToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex')
}

function looksLikeToken(token: unknown): token is string {
  return typeof token === 'string' && /^[a-f0-9]{64}$/i.test(token)
}

/**
 * Émet un jeton de confirmation pour la nouvelle adresse et annule toute
 * demande encore en attente : seul le dernier lien envoyé fonctionne.
 */
export async function issueEmailChangeToken(
  userId: Types.ObjectId | string,
  newEmail: string,
  now = new Date(),
  ttlMs = EMAIL_CHANGE_TTL_MS,
): Promise<{ token: string; expiresAt: Date }> {
  await cancelEmailChange(userId)
  const token = crypto.randomBytes(32).toString('hex')
  const expiresAt = new Date(now.getTime() + ttlMs)
  await EmailChangeToken.create({ userId, newEmail, tokenHash: hashEmailChangeToken(token), expiresAt })
  return { token, expiresAt }
}

/** Annule les demandes non confirmées d'un compte. Rend le nombre annulé. */
export async function cancelEmailChange(userId: Types.ObjectId | string): Promise<number> {
  const { deletedCount } = await EmailChangeToken.deleteMany({ userId, usedAt: null })
  return deletedCount ?? 0
}

/** Demande en attente d'un compte (adresse visée et échéance), ou null. */
export async function pendingEmailChange(
  userId: Types.ObjectId | string,
  now = new Date(),
): Promise<{ newEmail: string; expiresAt: Date } | null> {
  const pending = await EmailChangeToken.findOne({ userId, usedAt: null, expiresAt: { $gt: now } })
    .sort({ createdAt: -1 })
    .select('newEmail expiresAt')
    .lean()
  return pending ? { newEmail: pending.newEmail, expiresAt: pending.expiresAt } : null
}

/**
 * Consommation atomique : un même lien ne sert qu'une fois, même cliqué deux
 * fois en même temps. Rend le compte et l'adresse visée, ou null (jeton
 * inconnu, expiré ou déjà utilisé).
 */
export async function consumeEmailChangeToken(
  token: unknown,
  now = new Date(),
): Promise<{ userId: Types.ObjectId; newEmail: string } | null> {
  if (!looksLikeToken(token)) return null
  const entry = await EmailChangeToken.findOneAndUpdate(
    { tokenHash: hashEmailChangeToken(token), usedAt: null, expiresAt: { $gt: now } },
    { $set: { usedAt: now } },
    { new: true },
  ).lean()
  return entry ? { userId: entry.userId, newEmail: entry.newEmail } : null
}
