/** Les trois faces, écartées dans l'espace à l'ouverture, se rejoignent pendant le défilement. */
import { suivreDefilement } from '../moteur/defilement'
import { creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterAssemblage(scene: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  suivreDefilement(vie, scene, 0.7, 0.1, (avance) => {
    scene.style.setProperty('--ecart', (1 - avance * avance * (3 - 2 * avance)).toFixed(3))
  })
  if (window.matchMedia('(pointer: fine)').matches)
    vie.ecouter<PointerEvent>(
      scene,
      'pointermove',
      (event) => {
        scene.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
        scene.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
      },
      { passive: true },
    )
  return () => {
    vie.finir()
    scene.style.removeProperty('--ecart')
  }
}
