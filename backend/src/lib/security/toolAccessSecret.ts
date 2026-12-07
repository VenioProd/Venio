import { decrypt, encrypt, looksEncrypted, requireEncryptionConfigured } from '../crypto.js'

/**
 * Chiffrement des mots de passe du coffre d'outils (ToolAccess), partagé par
 * la route admin et l'API agent (audit S-09) : un secret ne doit jamais être
 * écrit en clair, quel que soit le chemin d'écriture. Sans ENCRYPTION_KEY,
 * l'écriture échoue plutôt que de retomber sur du clair.
 */
export function sealToolPassword(plain: string): string {
  requireEncryptionConfigured()
  return encrypt(plain)
}

export function openToolPassword(stored: string): string {
  requireEncryptionConfigured()
  if (!looksEncrypted(stored)) {
    throw new Error('This credential must be rotated before it can be revealed')
  }
  return decrypt(stored)
}

/**
 * État d'une valeur stockée, pour la migration :
 *   - `sealed` : se déchiffre avec la clé courante ;
 *   - `plain` : ne peut pas être un chiffré (trop court ou pas du base64) ;
 *   - `unreadable` : a la forme d'un chiffré mais ne se déchiffre pas (autre
 *     clé, ou long mot de passe en clair fait de caractères base64). On ne la
 *     touche pas : la rechiffrer pourrait envelopper un chiffré dans un autre.
 */
export type ToolPasswordState = 'sealed' | 'plain' | 'unreadable'

export function classifyToolPassword(stored: string): ToolPasswordState {
  if (!looksEncrypted(stored)) return 'plain'
  try {
    decrypt(stored)
    return 'sealed'
  } catch {
    return 'unreadable'
  }
}
