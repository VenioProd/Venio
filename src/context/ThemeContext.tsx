import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

type Theme = 'dark' | 'light'
/** Habillage des espaces privés. Platine est toujours clair, Aurore toujours sombre ; Bento suit le réglage clair ou sombre. */
export type PortalStyle = 'bento' | 'platine' | 'aurore'
/** Choix proposé à l'utilisateur : un habillage et sa luminosité. */
export type Look = 'bento-dark' | 'bento-light' | 'platine' | 'aurore'
export const LOOKS: readonly Look[] = ['bento-dark', 'bento-light', 'platine', 'aurore'] as const
export type ColorAccent =
  | 'sky'
  | 'violet'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'coral'
  | 'yellow'
  | 'indigo'
  | 'teal'
  | 'fuchsia'
  | 'lime'
  | 'slate'

export const COLOR_ACCENTS: readonly ColorAccent[] = [
  'sky',
  'violet',
  'emerald',
  'amber',
  'rose',
  'coral',
  'yellow',
  'indigo',
  'teal',
  'fuchsia',
  'lime',
  'slate',
] as const

interface ThemeContextValue {
  /** Luminosité affichée, habillage compris. */
  theme: Theme
  /** `bento` hors des espaces privés : le site public n'a pas d'habillage. */
  style: PortalStyle
  look: Look
  setLook: (look: Look) => void
  toggleTheme: () => void
  colorAccent: ColorAccent
  setColorAccent: (a: ColorAccent) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const STORAGE_KEY = 'venio-theme'
const ACCENT_KEY = 'venio-accent'
const STYLE_KEY = 'venio-style'
const FIXED_THEME: Partial<Record<PortalStyle, Theme>> = { platine: 'light', aurore: 'dark' }

const isPortalPath = (pathname: string) => pathname.startsWith('/admin') || pathname.startsWith('/espace-client')

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isPortal = isPortalPath(location.pathname)

  const [preference, setPreference] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'light' ? 'light' : 'dark'
  })

  const [chosenStyle, setChosenStyle] = useState<PortalStyle>(() => {
    const stored = localStorage.getItem(STYLE_KEY)
    return stored === 'platine' || stored === 'aurore' ? stored : 'bento'
  })
  const style = isPortal ? chosenStyle : 'bento'
  const theme = FIXED_THEME[style] ?? preference

  const [colorAccent, setColorAccentState] = useState<ColorAccent>(() => {
    return (localStorage.getItem(ACCENT_KEY) as ColorAccent) || 'sky'
  })

  // Avant l'affichage, pour que les dessins sur canvas lisent déjà le bon habillage.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    if (style === 'bento') document.documentElement.removeAttribute('data-style')
    else document.documentElement.setAttribute('data-style', style)
  }, [theme, style])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, preference)
    localStorage.setItem(STYLE_KEY, chosenStyle)
  }, [preference, chosenStyle])

  useEffect(() => {
    localStorage.setItem(ACCENT_KEY, colorAccent)
    if (!isPortal || colorAccent === 'sky') {
      document.documentElement.removeAttribute('data-accent')
      return
    }
    document.documentElement.setAttribute('data-accent', colorAccent)
  }, [colorAccent, isPortal])

  const toggleTheme = () => {
    setPreference((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const setLook = (look: Look) => {
    if (look === 'platine' || look === 'aurore') {
      setChosenStyle(look)
      return
    }
    setChosenStyle('bento')
    setPreference(look === 'bento-light' ? 'light' : 'dark')
  }
  const look: Look = chosenStyle === 'bento' ? `bento-${preference}` : chosenStyle

  const setColorAccent = (a: ColorAccent) => {
    setColorAccentState(a)
  }

  return (
    <ThemeContext.Provider value={{ theme, style, look, setLook, toggleTheme, colorAccent, setColorAccent }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

/** Habillage affiché ; `bento` par défaut, y compris sans fournisseur (composants testés seuls). */
export function usePortalStyle(): PortalStyle {
  return useContext(ThemeContext)?.style ?? 'bento'
}
