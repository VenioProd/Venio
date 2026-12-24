/** Réalisations : l'écran qui arrive se redresse face au visiteur. */
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterRail(section: HTMLElement): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $, $$ } = cibler(section)
  const rail = $('.rail-rea')
  const cartes = $$('.rail-rea > li')
  const pas = () => cartes[1].offsetLeft - cartes[0].offsetLeft
  $$<HTMLButtonElement>('.rea-boutons button').forEach((bouton) =>
    vie.ecouter(bouton, 'click', () =>
      rail.scrollBy({ left: pas() * Number(bouton.dataset.sens), behavior: calme ? 'auto' : 'smooth' }),
    ),
  )
  if (calme) return vie.finir
  const ecrans = $$('.rea-ecrans')
  let prevu = 0
  const incliner = () => {
    prevu = 0
    const ecart = pas()
    cartes.forEach((carte, i) => {
      const brut = (carte.offsetLeft - cartes[0].offsetLeft - rail.scrollLeft) / ecart
      const d = Math.min(1.6, Math.max(-1, brut))
      ecrans[i].style.transform =
        `perspective(1600px) rotateY(${(-22 * d).toFixed(2)}deg) scale(${(1 - Math.abs(d) * 0.07).toFixed(3)})`
    })
  }
  const demander = () => {
    if (!prevu) prevu = requestAnimationFrame(incliner)
  }
  vie.ecouter(rail, 'scroll', demander, { passive: true })
  vie.ecouter(window, 'resize', demander)
  vie.aLaFin(() => cancelAnimationFrame(prevu))
  incliner()
  return vie.finir
}
