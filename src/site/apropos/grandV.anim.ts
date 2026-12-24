/** Les pièces du V convergent à l'ouverture, puis le V suit légèrement le curseur. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterGrandV(scene: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const { $, $$ } = cibler(scene)
  const eclats = $$('.eclat')
  // Dispersion fixe : la même à chaque visite, équilibrée autour du centre
  const depart = (i: number) => {
    const angle = i * 2.4
    return {
      x: Math.cos(angle) * (260 + i * 22),
      y: Math.sin(angle) * (190 + i * 14),
      z: 240 + ((i * 97) % 5) * 130,
      rotateX: ((i * 53) % 120) - 60,
      rotateY: ((i * 71) % 140) - 70,
      rotateZ: ((i * 37) % 80) - 40,
      opacity: 0,
    }
  }
  const montage = gsap.timeline()
  montage.from(eclats, {
    x: (i: number) => depart(i).x,
    y: (i: number) => depart(i).y,
    z: (i: number) => depart(i).z,
    rotateX: (i: number) => depart(i).rotateX,
    rotateY: (i: number) => depart(i).rotateY,
    rotateZ: (i: number) => depart(i).rotateZ,
    duration: 1.7,
    stagger: { each: 0.06, from: 'end' },
    ease: 'power4.inOut',
  })
  montage.from(eclats, { opacity: 0, duration: 0.5, stagger: { each: 0.06, from: 'end' } }, 0)
  vie.aLaFin(() => montage.revert())
  const corps = $('.grand-v-corps')
  if (window.matchMedia('(pointer: fine)').matches)
    vie.ecouter<PointerEvent>(
      window,
      'pointermove',
      (event) => {
        corps.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
        corps.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
      },
      { passive: true },
    )
  return vie.finir
}
