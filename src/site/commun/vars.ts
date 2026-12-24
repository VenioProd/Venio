import type { CSSProperties } from 'react'

/** Variables CSS en ligne : `vars({ x: 4 })` donne `--x: 4`. */
export const vars = (valeurs: Record<string, string | number>): CSSProperties =>
  Object.fromEntries(Object.entries(valeurs).map(([nom, valeur]) => [`--${nom}`, valeur])) as CSSProperties
