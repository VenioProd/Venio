import type { Types } from 'mongoose'
import { issuePasswordResetToken } from './auth/passwordReset.js'
import { appUrl, APP_PATHS } from './appUrls.js'
import { sendClientActivationEmail } from './email.js'
import logger from './logger.js'

/** Un compte créé pour le client lui laisse une semaine pour choisir son mot de passe. */
export const CLIENT_ACTIVATION_TTL_MS = 7 * 24 * 60 * 60 * 1000

/** Domaine des comptes créés sans adresse (lead CRM sans email) : aucune invitation possible. */
export const PLACEHOLDER_EMAIL_DOMAIN = '@placeholder.local'

export type ClientInvitationResult =
  { sent: true; expiresAt: Date } | { sent: false; reason: 'NO_EMAIL' | 'EMAIL_FAILED'; error?: string }

/**
 * Invitation d'activation d'un compte client : jeton à usage unique (même
 * mécanisme que « mot de passe oublié », valable 7 jours) et email avec un lien
 * vers `/espace-client/login?reset=…`, où le client choisit son mot de passe.
 * Émettre une invitation invalide les liens précédents.
 */
export async function sendClientInvitation(client: {
  _id: Types.ObjectId | string
  email?: string | null
  name?: string | null
  companyName?: string | null
}): Promise<ClientInvitationResult> {
  const email = String(client.email ?? '')
  if (!email || email.endsWith(PLACEHOLDER_EMAIL_DOMAIN)) return { sent: false, reason: 'NO_EMAIL' }

  const { token, expiresAt } = await issuePasswordResetToken(client._id, new Date(), CLIENT_ACTIVATION_TTL_MS)
  const result = await sendClientActivationEmail({
    to: email,
    name: client.name || client.companyName || email,
    email,
    activationUrl: appUrl(APP_PATHS.clientPasswordReset(token)),
    expiresAt,
  })
  if (!result.sent) {
    logger.warn({ clientId: String(client._id), error: result.error }, '[clients] Invitation d’activation non envoyée')
    return { sent: false, reason: 'EMAIL_FAILED', error: result.error }
  }
  return { sent: true, expiresAt }
}
