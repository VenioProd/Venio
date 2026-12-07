/**
 * Normalisation unique de l'adresse email d'un compte (identifiant de
 * connexion) : espaces retirés, minuscules. Rien d'autre.
 *
 * Elle s'applique à la création, à l'invitation, à la connexion et à la
 * réinitialisation. Les points et les sous-adresses (`+suffixe`) sont gardés :
 * `normalizeEmail()` d'express-validator les retirait pour Gmail à la création,
 * si bien que l'adresse stockée différait de celle saisie à la connexion
 * (audit parcours du 7 décembre 2026, C3).
 *
 * Même règle que le schéma `User.email` (`lowercase: true, trim: true`).
 */
export function normalizeAccountEmail(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase() : ''
}
