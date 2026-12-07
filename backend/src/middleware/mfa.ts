import type { Request, Response, NextFunction } from 'express'
import { requiresMfa } from '../lib/mfa.js'
import { loadAuthAccount } from '../lib/authAccount.js'

const STEP_UP_MAX_AGE_MS = 15 * 60 * 1000

/**
 * Vérifie une élévation MFA récente et écrit la réponse d'erreur homogène.
 * Exporté pour les politiques d'actions sensibles : celles-ci ne doivent pas
 * réimplémenter leur propre fenêtre de validité MFA.
 *
 * L'élévation est exigée de tout compte qui a activé sa 2FA, quel que soit
 * MFA_ENABLED (audit S-05) : sinon une session volée suffisait pour les actions
 * sensibles, le second facteur n'étant demandé qu'à la connexion.
 * MFA_ENABLED ne sert plus qu'à rendre la 2FA obligatoire pour les rôles
 * privilégiés : un tel compte sans 2FA est envoyé vers l'enrôlement. Un compte
 * sans 2FA dont le rôle ne l'impose pas passe, comme avant.
 */
export async function requireRecentMfaStepUp(req: Request, res: Response): Promise<boolean> {
  if (!req.user) return true
  const verifiedAt = req.user.mfaVerifiedAt ? new Date(req.user.mfaVerifiedAt).getTime() : 0
  if (verifiedAt && Date.now() - verifiedAt <= STEP_UP_MAX_AGE_MS) return true

  const user = await loadAuthAccount(req)
  if (user?.twoFactorEnabled) {
    res.status(403).json({
      error: 'MFA_STEP_UP_REQUIRED',
      code: 'MFA_STEP_UP_REQUIRED',
      message: 'Une vérification MFA récente est requise.',
    })
    return false
  }
  if (!requiresMfa(req.user.role)) return true
  res.status(403).json({ error: 'MFA_SETUP_REQUIRED', message: 'Configurez la MFA avant cette action sensible.' })
  return false
}

/** Require a recent second factor for security-sensitive endpoints. */
export default async function requireMfa(req: Request, res: Response, next: NextFunction): Promise<void> {
  // Les lectures natives restent couvertes par la MFA passée à la connexion de l'appareil.
  if (req.method === 'GET' && req.user?.deviceId && req.user.mfaVerifiedAt) {
    next()
    return
  }
  if (await requireRecentMfaStepUp(req, res)) next()
}
