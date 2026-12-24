import { useCallback, useRef } from 'react'
import { flushSync } from 'react-dom'
import { reduit } from './outils'

/** Change une liste filtrée en laissant chaque pièce glisser vers sa nouvelle place. */
export function useFlip<T extends HTMLElement>(selecteur: string) {
  const liste = useRef<T>(null)
  const changer = useCallback(
    async (mettreAJour: () => void) => {
      if (typeof window.matchMedia !== 'function' || reduit() || !liste.current) {
        mettreAJour()
        return
      }
      const charge = await import('./gsap').catch(() => null)
      if (!charge || !liste.current) {
        mettreAJour()
        return
      }
      const { Flip, gsap } = charge
      const etat = Flip.getState(liste.current.querySelectorAll(selecteur))
      flushSync(mettreAJour)
      Flip.from(etat, {
        targets: liste.current.querySelectorAll(selecteur),
        duration: 0.8,
        ease: 'power3.inOut',
        stagger: 0.02,
        absoluteOnLeave: true,
        onEnter: (entrants) =>
          gsap.fromTo(entrants, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.25 }),
      })
    },
    [selecteur],
  )
  return { liste, changer }
}
