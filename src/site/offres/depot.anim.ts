/** Documentation : trois pages à lire. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterDepot(depot: HTMLElement): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $$ } = cibler(depot)
  const boutons = $$<HTMLButtonElement>('.arbre button')
  const pages = $$('.lecture article')
  boutons.forEach((bouton, i) =>
    vie.ecouter(bouton, 'click', () => {
      boutons.forEach((autre, j) => autre.setAttribute('aria-pressed', String(i === j)))
      pages.forEach((page, j) => {
        page.hidden = i !== j
      })
      if (!calme)
        gsap.from(Array.from(pages[i].children), {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
        })
    }),
  )
  if (!calme)
    vie.entree(depot, () => {
      gsap.from($$('.arbre li, .arbre p, .arbre button'), {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
      })
      gsap.from(Array.from(pages[0].children), {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.5,
        ease: 'power3.out',
      })
    })
  return vie.finir
}
