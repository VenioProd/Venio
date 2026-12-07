import fr from './fr'
import type frLazy from './fr/lazy'

export type Locale = 'fr' | 'en'
/** Every key of the French dictionary — `en` is typed to cover exactly the same set. */
export type MessageKey = keyof typeof fr | keyof typeof frLazy
export type MessageParams = Record<string, string | number>

// Découpage par espace et par langue (audit perf F1) : seul le dictionnaire public français est dans le
// chunk d'entrée. L'anglais public et les dictionnaires privés (admin, espace client, bêta) sont chargés à la
// demande, et seulement dans la langue active : un visiteur du site public ne télécharge aucun libellé privé.
const locales: Record<Locale, Record<string, string>> = { fr: { ...fr }, en: {} }

type Part = 'public' | 'private'
const loaded: Record<Locale, Record<Part, boolean>> = {
  fr: { public: true, private: false },
  en: { public: false, private: false },
}
const loading = new Map<string, Promise<void>>()

/** Le dictionnaire public de `locale`, et ses dictionnaires privés si `withPrivate`, sont-ils disponibles ? */
export function isLocaleReady(locale: Locale, withPrivate: boolean): boolean {
  return loaded[locale].public && (!withPrivate || loaded[locale].private)
}

/** Ajoute des libellés au registre d'une langue (idempotent). */
function register(locale: Locale, part: Part, messages: Record<string, string>): void {
  Object.assign(locales[locale], messages)
  loaded[locale][part] = true
}

/** Enregistre le dictionnaire public anglais (tests, préchargement). */
export function registerPublicMessages(locale: Locale, messages: Record<string, string>): void {
  register(locale, 'public', messages)
}

/** Enregistre les dictionnaires privés (admin / client / bêta) des langues fournies. */
export function registerLazyMessages(frMessages?: Record<string, string>, enMessages?: Record<string, string>): void {
  if (frMessages) register('fr', 'private', frMessages)
  if (enMessages) register('en', 'private', enMessages)
}

/** Vrai quand les dictionnaires privés de la langue active sont chargés. */
export function isLazyLoaded(locale: Locale = activeLocale): boolean {
  return loaded[locale].private
}

// Le public français est déjà dans le registre (import statique ci-dessus).
const importers: Partial<Record<`${Locale}:${Part}`, () => Promise<{ default: Record<string, string> }>>> = {
  'en:public': () => import('./en'),
  'fr:private': () => import('./fr/lazy'),
  'en:private': () => import('./en/lazy'),
}

function loadPart(locale: Locale, part: Part): Promise<void> {
  if (loaded[locale][part]) return Promise.resolve()
  const key = `${locale}:${part}` as const
  let pending = loading.get(key)
  if (!pending) {
    pending = importers[key]!()
      .then((module) => register(locale, part, module.default))
      .finally(() => loading.delete(key))
    loading.set(key, pending)
  }
  return pending
}

/** Charge le dictionnaire public de `locale` et, si demandé, ses dictionnaires privés (chunks séparés). */
export function loadMessages(locale: Locale, withPrivate: boolean): Promise<void> {
  return Promise.all([loadPart(locale, 'public'), withPrivate ? loadPart(locale, 'private') : undefined]).then(
    () => undefined,
  )
}

/** Charge les dictionnaires privés de la langue active (sans paramètre : utilisable tel quel en `beforeAll`). */
export function loadLazyMessages(): Promise<void> {
  return loadMessages(activeLocale, true)
}

/** BCP 47 tags handed to `Intl` for each UI language. */
export const INTL_LOCALES: Record<Locale, string> = { fr: 'fr-FR', en: 'en-GB' }

function initialLocale(): Locale {
  try {
    const stored = localStorage.getItem('venio-lang')
    if (stored === 'fr' || stored === 'en') return stored
  } catch {
    // localStorage may not be available
  }
  return 'fr'
}

// Read at load so the very first render (before I18nProvider mounts) already uses the saved language.
let activeLocale: Locale = initialLocale()

/** Called by I18nProvider so that non-React code (formatters, toasts) follows the UI language. */
export function setActiveLocale(locale: Locale): void {
  activeLocale = locale
}

export function getActiveLocale(): Locale {
  return activeLocale
}

/** `Intl` tag of the active UI language (`fr-FR` / `en-GB`). */
export function intlLocale(locale: Locale = activeLocale): string {
  return INTL_LOCALES[locale]
}

/**
 * Message syntax: `{name}` for a value, and
 * `{count, plural, one {# item} other {# items}}` for plurals (`#` = the number).
 */
export function formatMessage(template: string, params: MessageParams | undefined, locale: Locale): string {
  if (!params || !template.includes('{')) return template
  let out = ''
  let i = 0
  while (i < template.length) {
    const ch = template[i]
    if (ch !== '{') {
      out += ch
      i += 1
      continue
    }
    let depth = 1
    let j = i + 1
    while (j < template.length && depth > 0) {
      if (template[j] === '{') depth += 1
      else if (template[j] === '}') depth -= 1
      j += 1
    }
    const inner = template.slice(i + 1, j - 1)
    out += resolveToken(inner, params, locale)
    i = j
  }
  return out
}

function resolveToken(inner: string, params: MessageParams, locale: Locale): string {
  const firstComma = inner.indexOf(',')
  if (firstComma === -1) {
    const name = inner.trim()
    return name in params ? String(params[name]) : `{${inner}}`
  }
  const name = inner.slice(0, firstComma).trim()
  const rest = inner.slice(firstComma + 1)
  const secondComma = rest.indexOf(',')
  const kind = (secondComma === -1 ? rest : rest.slice(0, secondComma)).trim()
  if (kind !== 'plural' || secondComma === -1 || !(name in params)) return `{${inner}}`
  const count = Number(params[name])
  const branches = parseBranches(rest.slice(secondComma + 1))
  const category = new Intl.PluralRules(INTL_LOCALES[locale]).select(count)
  const branch = branches[`=${count}`] ?? branches[category] ?? branches.other ?? ''
  return formatMessage(branch.replace(/#/g, new Intl.NumberFormat(INTL_LOCALES[locale]).format(count)), params, locale)
}

function parseBranches(source: string): Record<string, string> {
  const branches: Record<string, string> = {}
  let i = 0
  while (i < source.length) {
    const open = source.indexOf('{', i)
    if (open === -1) break
    const label = source.slice(i, open).trim()
    let depth = 1
    let j = open + 1
    while (j < source.length && depth > 0) {
      if (source[j] === '{') depth += 1
      else if (source[j] === '}') depth -= 1
      j += 1
    }
    branches[label] = source.slice(open + 1, j - 1)
    i = j
  }
  return branches
}

/** Translate outside React (services, event handlers). Inside components prefer `useI18n().t`. */
export function translate(key: MessageKey, params?: MessageParams, locale: Locale = activeLocale): string {
  const template = locales[locale]?.[key] ?? locales.fr[key] ?? key
  return formatMessage(template, params, locale)
}

export default locales
