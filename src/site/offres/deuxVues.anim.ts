/** Deux vues : la couture suit la main, la souris ou les flèches du clavier. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterDeuxVues(duo: HTMLElement): Demonter {
  const vie = creerVie()
  const { $ } = cibler(duo)
  const cadre = $('.duo-cadre')
  const curseur = $<HTMLInputElement>('input')
  const position = { v: 50 }
  const poser = () => cadre.style.setProperty('--p', `${position.v}%`)
  let touche = false
  vie.ecouter(curseur, 'input', () => {
    touche = true
    gsap.killTweensOf(position)
    position.v = Number(curseur.value)
    poser()
  })
  if (!reduit())
    vie.entree(
      cadre,
      () => {
        if (touche) return
        const suivre = () => {
          poser()
          curseur.value = String(position.v)
        }
        gsap
          .timeline({ delay: 0.3, defaults: { ease: 'power2.inOut', onUpdate: suivre } })
          .to(position, { v: 88, duration: 1.1 })
          .to(position, { v: 14, duration: 1.6 })
          .to(position, { v: 50, duration: 1.1 })
      },
      0.5,
    )
  return () => {
    vie.finir()
    gsap.killTweensOf(position)
  }
}
