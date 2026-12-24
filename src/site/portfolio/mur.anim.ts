/** Le mur d'écrans, couché dans la perspective à l'ouverture, se redresse et devient la liste des projets. */
import { suivreDefilement } from '../moteur/defilement'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterMur(section: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  const mur = cibler(section).$('.mur')
  suivreDefilement(vie, section, 0.62, 0.02, (avance) => {
    const doux = avance * avance * (3 - 2 * avance)
    mur.style.setProperty('--couche', (1 - doux).toFixed(3))
    mur.classList.toggle('debout', avance >= 1)
  })
  return () => {
    vie.finir()
    mur.style.removeProperty('--couche')
  }
}
