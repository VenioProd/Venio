/** Appel final : les emplacements vides viennent se ranger autour de la première brique. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

const DEPARTS = [
  [-90, 0],
  [0, -70],
  [90, -30],
  [0, 70],
  [90, 60],
]

export function monterAppel(cadre: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const places = cibler(cadre).$$('.place')
  places.forEach((place, i) => gsap.set(place, { x: DEPARTS[i][0], y: DEPARTS[i][1], opacity: 0 }))
  vie.entree(
    cadre,
    () => gsap.to(places, { x: 0, y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'back.out(1.4)' }),
    0.3,
  )
  return vie.finir
}
