/** Contrat : chaque garantie a son geste. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterContrat(section: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const { $, $$ } = cibler(section)
  const lot = $('.g-lot')
  const plan = $('.g-plan')
  const neufs = $$('.g-fonctions .neuf')
  gsap.set(lot, { x: -($('.g-lieu').offsetWidth + 14) })
  vie.entree($('.g-code'), () => gsap.to(lot, { x: 0, duration: 1.1, delay: 0.5, ease: 'back.out(1.2)' }), 0.8)
  vie.entree(
    plan,
    async () => {
      await vie.attendre(0.7)
      plan.classList.add('p1')
      await vie.attendre(1.7)
      plan.classList.replace('p1', 'p2')
      await vie.attendre(1.7)
      plan.classList.remove('p2')
    },
    0.8,
  )
  gsap.set(neufs, { opacity: 0, y: 34, scale: 0.8 })
  vie.entree(
    $('.g-fonctions'),
    () =>
      gsap.to(neufs, { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: 0.5, stagger: 0.25, ease: 'back.out(1.8)' }),
    0.8,
  )
  return vie.finir
}
