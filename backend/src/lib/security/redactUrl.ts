/**
 * Masque les jetons d'accès portés par une URL avant qu'elle n'atteigne les
 * journaux HTTP ou Sentry (audit S-10). Un lien testeur beta, un lien de
 * questionnaire ou un lien de réinitialisation suffit à agir à la place de son
 * destinataire : quiconque lit les journaux ne doit pas pouvoir le rejouer.
 *
 * Le reste du chemin est conservé pour garder des journaux exploitables.
 */
const REDACTED = '[REDACTED]'

/** Segments de chemin dont le suivant est un jeton (ancrés en début de chemin). */
const PATH_TOKEN_PATTERNS: RegExp[] = [
  // Liens de paiement : /payer/<jeton>, /api/public/pay/<jeton>.
  /^(\/payer|\/api\/public\/pay)\/[^/?#]+/i,
  // Espace testeur beta : /beta/<jeton>, /api/beta/<jeton>/… (pas /api/admin/beta).
  /^(\/beta|\/api\/beta)\/[^/?#]+/i,
  // Maquettes de prospection : /api/public/maquettes/<jeton>.
  /^(\/api\/public\/maquettes)\/[^/?#]+/i,
  // Questionnaires publics : création (/creer côté SPA, /create côté API) et réponse.
  /^(\/questionnaire\/creer|\/questionnaire|\/api\/questionnaire\/create|\/api\/questionnaire)\/[^/?#]+/i,
]

/** Paramètres de requête porteurs d'un secret, quel que soit le chemin. */
const SECRET_QUERY_PARAMS = /([?&](?:token|reset|access_token|mfaToken|invite|invitation)=)[^&#]*/gi

export function redactUrl(url: string | undefined): string | undefined {
  if (!url) return url
  let redacted = url
  for (const pattern of PATH_TOKEN_PATTERNS) {
    if (pattern.test(redacted)) {
      redacted = redacted.replace(pattern, `$1/${REDACTED}`)
      break
    }
  }
  return redacted.replace(SECRET_QUERY_PARAMS, `$1${REDACTED}`)
}
