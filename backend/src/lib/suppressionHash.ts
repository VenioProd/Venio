import crypto from 'crypto'

/**
 * Forme minimale d'une opposition qui doit survivre à la suppression de la fiche (R-03, art. 17 et 21 RGPD) :
 * l'adresse ou le numéro normalisé n'est plus gardé en clair, seulement son empreinte SHA-256, préfixée
 * `sha256:`. L'empreinte suffit à reconnaître la personne si ses coordonnées reviennent (réimport, formulaire),
 * sans permettre de les relire.
 *
 * L'empreinte n'utilise pas de secret : elle doit rester stable même si les clés de l'application changent,
 * faute de quoi les oppositions seraient perdues sans bruit. Le préfixe de domaine évite la réutilisation de
 * tables d'empreintes génériques.
 */
export const SUPPRESSION_HASH_PREFIX = 'sha256:'

export function suppressionHash(normalized: string): string {
  return (
    SUPPRESSION_HASH_PREFIX +
    crypto.createHash('sha256').update(`venio-suppression:v1:${normalized}`, 'utf8').digest('hex')
  )
}

export const isSuppressionHash = (value: unknown): boolean =>
  typeof value === 'string' && value.startsWith(SUPPRESSION_HASH_PREFIX)

/** Valeurs à chercher dans la liste pour des coordonnées normalisées : en clair et sous forme d'empreinte. */
export function suppressionLookupKeys(normalized: string[]): { keys: string[]; original: Map<string, string> } {
  const original = new Map<string, string>()
  for (const value of normalized) {
    original.set(value, value)
    original.set(suppressionHash(value), value)
  }
  return { keys: [...original.keys()], original }
}
