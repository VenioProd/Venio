import { currentEmailLanguage, type EmailLanguage } from './notificationEmail.js'
import { escapeHtml } from './transport.js'

/**
 * Petit dictionnaire des gabarits d'e-mail. La langue est celle posée par
 * `routeEmail` (compte destinataire unique, sinon français) : les gabarits
 * n'ont pas à la recevoir en paramètre.
 */

export type { EmailLanguage }

/** Texte dans la langue de l'e-mail en cours. */
export function t(fr: string, en: string): string {
  return currentEmailLanguage() === 'en' ? en : fr
}

/** Valeur quelconque (libellé, table, fonction) dans la langue de l'e-mail en cours. */
export function pick<T>(values: { fr: T; en: T }): T {
  return values[currentEmailLanguage()]
}

/** Locale Intl de l'e-mail en cours. */
export function emailLocale(): 'fr-FR' | 'en-GB' {
  return currentEmailLanguage() === 'en' ? 'en-GB' : 'fr-FR'
}

/**
 * Date lisible dans la langue de l'e-mail, à l'heure de Paris. Par défaut,
 * jour/mois/année numériques (format de `toLocaleDateString`).
 */
export function formatEmailDate(date: Date | string | number, options?: Intl.DateTimeFormatOptions): string {
  const value = date instanceof Date ? date : new Date(date)
  if (Number.isNaN(value.getTime())) return String(date)
  return value.toLocaleDateString(emailLocale(), { timeZone: 'Europe/Paris', ...options })
}

/** Montant en euros dans la langue de l'e-mail (« 12 000 € » / « €12,000 »). */
export function formatEmailAmount(amount: number): string {
  return new Intl.NumberFormat(emailLocale(), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

/** Nombre avec les séparateurs de la langue de l'e-mail. */
export function formatEmailNumber(value: number): string {
  return value.toLocaleString(emailLocale())
}

/** « 3 jours » / « 3 days » (accord au pluriel). */
export function daysLabel(count: number): string {
  const n = Math.abs(count)
  return t(`${n} jour${n > 1 ? 's' : ''}`, `${n} day${n === 1 ? '' : 's'}`)
}

/** Formule d'appel, texte brut : « Bonjour Marie, » / « Hello Marie, ». */
export function greeting(name?: string | null): string {
  const who = name?.trim()
  return who ? t(`Bonjour ${who},`, `Hello ${who},`) : t('Bonjour,', 'Hello,')
}

/** Formule d'appel, HTML échappé. */
export function greetingHtml(name?: string | null, strong = false): string {
  const who = name?.trim()
  if (!who) return t('Bonjour,', 'Hello,')
  const safe = strong ? `<strong>${escapeHtml(who)}</strong>` : escapeHtml(who)
  return t(`Bonjour ${safe},`, `Hello ${safe},`)
}

/** Signature, texte brut : « — L'équipe Venio » / « — The Venio team ». */
export function signature(appName: string): string {
  return t(`— L'équipe ${appName}`, `— The ${appName} team`)
}

/** Signature, HTML échappé. */
export function signatureHtml(appName: string): string {
  return signature(escapeHtml(appName))
}

/**
 * Séparateur « libellé : valeur » : espace avant les deux-points en français,
 * aucun en anglais.
 */
export function colon(): string {
  return t(' :', ':')
}

/** Montant transmis par l'appelant : déjà formaté, ou valeur brute à formater dans la langue de l'e-mail. */
export type EmailMoney = string | { value: number; currency: string }

/** « 1 200 EUR » / « 1,200 EUR » selon la langue de l'e-mail ; une chaîne passe telle quelle. */
export function formatEmailMoney(amount: EmailMoney): string {
  if (typeof amount === 'string') return amount
  return `${amount.value.toLocaleString(emailLocale(), { maximumFractionDigits: 2 })} ${amount.currency}`
}

/** Date transmise par l'appelant : chaîne déjà formatée, date à formater, ou absente. */
export function formatEmailDateValue(value: string | Date | null | undefined): string {
  if (value instanceof Date) return formatEmailDate(value)
  if (typeof value === 'string' && value) return value
  return t('Non définie', 'Not set')
}
