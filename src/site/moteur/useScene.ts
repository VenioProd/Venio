import { useEffect, useRef } from 'react'
import type { Demonter } from './outils'

/**
 * Branche une scène sur son élément une fois la page affichée. Le module (et gsap avec lui) se charge à la
 * demande : sans lui, le balisage seul montre déjà l'état final.
 */
export function useScene<T extends HTMLElement>(charger: () => Promise<(racine: T) => Demonter | void>) {
  const racine = useRef<T>(null)
  const chargeur = useRef(charger)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function' || typeof IntersectionObserver === 'undefined') return
    let quitte = false
    let demonter: Demonter | void
    chargeur
      .current()
      .then((monter) => {
        if (!quitte && racine.current) demonter = monter(racine.current)
      })
      // Réseau coupé pendant le chargement : la page reste lisible dans son état final.
      .catch(() => {})
    return () => {
      quitte = true
      demonter?.()
    }
  }, [])
  return racine
}
