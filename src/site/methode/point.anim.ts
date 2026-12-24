import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

const DEPARTS = [
  { x: -160, y: -90, z: 260, rotateX: 34, rotateZ: -16 },
  { x: 220, y: 0, z: 380, rotateY: -48, rotateZ: 9 },
  { x: -80, y: 150, z: 200, rotateX: -42, rotateZ: 12 },
]
// Sur téléphone, les feuillets partent d’en dessous : au-dessus d’eux, il y a le texte.
const DEPARTS_ETROITS = [
  { x: -24, y: 90, z: 60, rotateX: 26, rotateZ: -6 },
  { x: 30, y: 90, z: 80, rotateY: -28, rotateZ: 4 },
  { x: -20, y: 90, z: 60, rotateX: -26, rotateZ: 5 },
]

export function monterPoint(scene: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const { $$ } = cibler(scene)
  const feuillets = $$('.cr')
  const choix = $$('em')[0]
  const etroit = window.matchMedia('(max-width: 900px)').matches
  feuillets.forEach((feuillet, i) => gsap.set(feuillet, { ...(etroit ? DEPARTS_ETROITS : DEPARTS)[i], opacity: 0 }))
  vie.entree(scene, () => {
    const suite = gsap.timeline()
    suite.to(feuillets, {
      x: 0,
      y: 0,
      z: 0,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.16,
      ease: 'power3.inOut',
    })
    suite.fromTo(choix, { scale: 1 }, { scale: 0.94, duration: 0.14, yoyo: true, repeat: 1 }, '+=0.3')
    vie.aLaFin(() => suite.kill())
  })
  return vie.finir
}
