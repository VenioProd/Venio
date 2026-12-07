import type { Request } from 'express'
import User from '../models/User.js'
import type { AuthAccountSnapshot } from '../types/express.js'

/** Champs du compte lus avec la session pour les middlewares de rôle et de MFA (voir `AuthAccountSnapshot`). */
export const AUTH_ACCOUNT_FIELDS = 'twoFactorEnabled mfaGraceUntil grantedPermissions deniedPermissions'

export function toAuthAccountSnapshot(
  id: string,
  user: {
    twoFactorEnabled?: boolean | null
    mfaGraceUntil?: Date | null
    grantedPermissions?: readonly string[] | null
    deniedPermissions?: readonly string[] | null
  },
): AuthAccountSnapshot {
  return {
    id,
    twoFactorEnabled: Boolean(user.twoFactorEnabled),
    mfaGraceUntil: user.mfaGraceUntil ?? null,
    grantedPermissions: [...(user.grantedPermissions ?? [])],
    deniedPermissions: [...(user.deniedPermissions ?? [])],
  }
}

/**
 * Champs de sécurité du compte courant. Le middleware `auth` les a lus avec la
 * session (même requête Mongo) : on les réutilise au lieu de relire `User` à
 * chaque middleware. À défaut (requête authentifiée autrement, tests qui posent
 * `req.user` à la main), on les lit une fois et on les garde pour la suite de
 * la requête — jamais au-delà.
 */
export async function loadAuthAccount(req: Request): Promise<AuthAccountSnapshot | null> {
  if (!req.user) return null
  if (req.authAccount && req.authAccount.id === req.user.id) return req.authAccount
  const user = await User.findById(req.user.id).select(AUTH_ACCOUNT_FIELDS).lean()
  if (!user) return null
  req.authAccount = toAuthAccountSnapshot(req.user.id, user)
  return req.authAccount
}
