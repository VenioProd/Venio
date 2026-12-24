/** Trois fichiers : les cellules utiles quittent les tableurs et composent une seule fiche. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterTableurs(cadre: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const { $, $$ } = cibler(cadre)
  const cibles = $$('[data-s]')

  const reunir = () => {
    const origine = cadre.getBoundingClientRect()
    cibles.forEach((cible, i) => {
      const source = $(`[data-c="${cible.dataset.s}"]`)
      const a = source.getBoundingClientRect()
      const b = cible.getBoundingClientRect()
      const volante = document.createElement('div')
      volante.className = 'volante'
      volante.textContent = source.textContent
      cadre.append(volante)
      gsap.set(volante, { x: a.left - origine.left, y: a.top - origine.top, height: a.height })
      const x = b.left - origine.left + (i ? b.width - volante.offsetWidth + 14 : -14)
      const y = b.top - origine.top + b.height / 2 - a.height / 2
      gsap
        .timeline({ delay: i * 0.16 })
        .from(volante, { scale: 0.9, duration: 0.2 })
        .to(volante, { x, duration: 0.95, ease: 'power3.inOut' }, 0.15)
        .to(volante, { y, duration: 0.95, ease: 'power2.inOut' }, 0.15)
        .to(cible, { opacity: 1, duration: 0.2 }, 1.12)
        .to(volante, { opacity: 0, duration: 0.3, onComplete: () => volante.remove() }, 1.14)
    })
    gsap.to($$('.tableur > *'), { opacity: 0.45, duration: 0.8, delay: 1.6 })
  }

  gsap.set(cibles, { opacity: 0 })
  vie.entree(
    cadre,
    async () => {
      gsap.from($$('.tableur'), { y: 60, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' })
      await vie.attendre(1.3)
      reunir()
    },
    0.35,
  )
  return () => {
    vie.finir()
    $$('.volante').forEach((volante) => volante.remove())
    gsap.set(cibles, { opacity: 1 })
  }
}
