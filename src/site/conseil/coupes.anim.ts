import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterCoupes(section: HTMLElement): Demonter | void {
  if (reduit()) return
  const vie = creerVie()
  section.classList.add('a-retourner')
  cibler(section)
    .$$('li')
    .forEach((ligne) => vie.entree(ligne, () => ligne.classList.add('retournee'), 0.9))
  return () => {
    vie.finir()
    section.classList.remove('a-retourner')
  }
}
