import type { UserRole } from './enums.js'

export interface JwtPayload {
  id: string
  _id?: string
  role: UserRole
  email: string
  name: string
  sessionVersion?: number
  mfaVerifiedAt?: number
  mfaEnrollmentOnly?: boolean
  impersonatorId?: string
  /** Appareil natif (MobileDevice) quand la requête est authentifiée par Bearer. */
  deviceId?: string
  /** Périmètre CRM par entité du groupe ; absent ou vide = aucune restriction. */
  crmEntities?: string[]
  iat?: number
  exp?: number
}

/**
 * Champs de sécurité du compte lus en même temps que la session par le
 * middleware `auth` : une requête authentifiée ne relit plus le même document
 * `User` à chaque étape (enrôlement MFA, permission, élévation). L'instantané
 * vit le temps d'une requête (`req.authAccount`) et n'est jamais conservé
 * d'une requête à l'autre : une révocation, un changement de rôle ou de
 * permissions s'applique dès la requête suivante.
 */
export interface AuthAccountSnapshot {
  /** Compte décrit : l'instantané n'est utilisé que s'il correspond à `req.user`. */
  id: string
  twoFactorEnabled: boolean
  mfaGraceUntil: Date | null
  grantedPermissions: string[]
  deniedPermissions: string[]
}

/**
 * Subset des champs AgentToken attachés à req.agentToken par le middleware
 * agent/auth. On ne propage jamais le tokenHash.
 */
export interface AgentTokenAttached {
  id: string
  name: string
  prefix: string
  scopes: string[]
  rateLimitPerMin: number
}

declare global {
  // Express request augmentation uses namespace merging by design.
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload
      /** Champs de sécurité du compte lus avec la session (voir `AuthAccountSnapshot`). */
      authAccount?: AuthAccountSnapshot
      agentToken?: AgentTokenAttached
      agentUser?: JwtPayload
      requestId?: string
    }
  }
}
