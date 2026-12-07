import { translate, type MessageKey } from '../i18n'

/**
 * Message à montrer à l'utilisateur quand une requête échoue : celui renvoyé
 * par l'API s'il existe, sinon un libellé générique. Sert aux `catch` qui
 * avalaient l'erreur et laissaient croire l'action enregistrée (audit ROB-09).
 */
export function errorMessage(err: unknown, fallback: MessageKey = 'common.error'): string {
  if (err instanceof Error && err.message.trim()) return err.message
  if (typeof err === 'string' && err.trim()) return err
  return translate(fallback)
}
