import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AuthContext } from './AuthContext'
import locales, {
  formatMessage,
  isLocaleReady,
  loadMessages,
  setActiveLocale,
  type Locale,
  type MessageKey,
  type MessageParams,
} from '../i18n'
import { apiFetch } from '../lib/api'

export type { Locale, MessageKey, MessageParams }

const STORAGE_KEY = 'venio-lang'

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'fr' || stored === 'en') return stored
  } catch {
    // localStorage may not be available
  }
  return 'fr'
}

interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: MessageKey, params?: MessageParams) => string
}

function makeTranslator(locale: Locale): I18nContextValue['t'] {
  return (key, params) => {
    const template = locales[locale]?.[key] ?? locales.fr[key] ?? key
    return formatMessage(template, params, locale)
  }
}

// Outside a provider (isolated component tests) the UI stays in French.
const fallbackValue: I18nContextValue = { locale: 'fr', setLocale: () => {}, t: makeTranslator('fr') }

const I18nContext = createContext<I18nContextValue>(fallbackValue)

// Espaces privés : leurs libellés sont dans les dictionnaires chargés à la demande.
export function pathNeedsLazyMessages(path: string = typeof window === 'undefined' ? '/' : window.location.pathname) {
  return (
    path.startsWith('/admin') ||
    path.startsWith('/espace-client') ||
    path.startsWith('/commercial') ||
    path.startsWith('/beta')
  )
}

/**
 * `pathname` : chemin courant, fourni par l'application (sous le routeur) pour suivre la navigation ; à défaut,
 * celui de la fenêtre au rendu.
 */
export function I18nProvider({ children, pathname }: { children: React.ReactNode; pathname?: string }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)
  const auth = useContext(AuthContext)
  const user = auth?.user ?? null
  const isSignedIn = user !== null
  const isSignedInRef = useRef(isSignedIn)
  isSignedInRef.current = isSignedIn
  setActiveLocale(locale)

  // Dictionnaires privés : sur les espaces privés, et pour un compte connecté (cloche, ticket et menus
  // de l'en-tête public en dépendent). Un visiteur anonyme du site public n'en télécharge aucun.
  const privatePath = pathNeedsLazyMessages(pathname)
  const needsPrivate = privatePath || isSignedIn
  const ready = isLocaleReady(locale, needsPrivate)
  // Incrémenté quand un dictionnaire arrive : recalcule `t` et relâche le rendu retenu.
  const [loadedVersion, setLoadedVersion] = useState(0)
  // Chargement en échec (réseau) : on n'attend plus, l'interface retombe sur le français déjà chargé.
  const gateKey = `${locale}:${needsPrivate}`
  const [failedGate, setFailedGate] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    if (isLocaleReady(locale, needsPrivate)) return
    let active = true
    const key = `${locale}:${needsPrivate}`
    loadMessages(locale, needsPrivate)
      .catch(() => {
        if (active) setFailedGate(key)
      })
      .then(() => {
        if (active) setLoadedVersion((version) => version + 1)
      })
    return () => {
      active = false
    }
  }, [locale, needsPrivate])

  // The account preference wins once the session is known.
  const accountLocale = user?.locale
  useEffect(() => {
    if (accountLocale === 'fr' || accountLocale === 'en') setLocaleState(accountLocale)
  }, [accountLocale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // localStorage may not be available
    }
    // Signed-out visitors only keep the choice locally (venio-lang); a PATCH would 401.
    if (isSignedInRef.current) {
      apiFetch('/api/auth/locale', {
        method: 'PATCH',
        body: JSON.stringify({ locale: next }),
      }).catch(() => {})
    }
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps -- loadedVersion recrée t quand un dictionnaire est enregistré
  const t = useMemo(() => makeTranslator(locale), [locale, loadedVersion])
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])

  // Re-mount the tree on a language switch so that components which only format
  // dates/numbers through the module-level helpers refresh too.
  return (
    <I18nContext.Provider value={value}>
      <Fragment key={locale}>
        {/* Retenu le temps d'un dictionnaire indispensable : privé sur un espace privé, anglais public en anglais. */}
        {ready || failedGate === gateKey || (!privatePath && locale === 'fr') ? children : null}
      </Fragment>
    </I18nContext.Provider>
  )
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext)
}
