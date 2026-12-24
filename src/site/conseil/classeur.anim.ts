/** Le feuillet qui arrive se relève en approchant de la pile ; ceux du dessous s'enfoncent d'un cran. */
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterClasseur(section: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const places = cibler(section).$$('.feuillet-place')
  let prevu = 0
  const poser = () => {
    prevu = 0
    const hauteur = window.innerHeight
    const avances = places.map((place) => {
      const arrivee = parseFloat(getComputedStyle(place).top) || 0
      const reste = (place.getBoundingClientRect().top - arrivee) / (hauteur * 0.85)
      return 1 - Math.min(1, Math.max(0, reste))
    })
    places.forEach((place, i) => {
      place.style.setProperty('--avance', avances[i].toFixed(3))
      const dessus = avances.slice(i + 1).reduce((total, avance) => total + avance, 0)
      place.style.setProperty('--dessus', dessus.toFixed(3))
    })
  }
  const demander = () => {
    if (!prevu) prevu = requestAnimationFrame(poser)
  }
  vie.ecouter(window, 'scroll', demander, { passive: true })
  vie.ecouter(window, 'resize', demander)
  vie.aLaFin(() => cancelAnimationFrame(prevu))
  poser()
  return vie.finir
}
