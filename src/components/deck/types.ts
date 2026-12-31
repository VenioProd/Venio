import type { ReactNode } from 'react'
import type { DialTone } from '../bento/LeadDial'

export interface DeckAction {
  label: string
  ariaLabel?: string
  to?: string
  onClick?: () => void
}

/** Une chose à faire, à lire ou à décider : un cran de la molette, une ligne d'une colonne. */
export interface DeckEntry {
  id: string
  title: string
  /** Précision sous le titre, quand la ligne est choisie. */
  detail?: string | null
  value?: string | null
  tone: DialTone
  /** Lu en grand au centre de la molette. */
  hub: string
  hubNote?: string
  /** Avancement de 0 à 100. */
  progress?: number
  /** La première est l'action principale. */
  actions: DeckAction[]
}

export interface DeckDomain {
  id: string
  label: string
  /** Mot gravé sur la molette. */
  word: string
  summary?: string
  entries: DeckEntry[]
  /** Entrée montrée d'abord ; la première par défaut. */
  initial?: number
  /** Dit quand il n'y a rien. */
  empty: string
  /** Chargement ou échec, à la place des lignes. */
  status?: ReactNode
  /** Dessin au-dessus des lignes, pour la ligne choisie. */
  chart?: (index: number) => ReactNode
  /** Vue complète du domaine. */
  full?: ReactNode
  links?: DeckAction[]
}
