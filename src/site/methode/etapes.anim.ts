/** Suit l'étape au centre de l'écran et lève la plaque correspondante. Les mouvements sont en CSS. */
import { cibler, creerVie } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterEtapes(racine: HTMLElement): Demonter {
  const vie = creerVie()
  const { $$ } = cibler(racine)
  const etapes = $$('.parcours-etapes > li')
  const plaques = $$('.plaque')
  const choisir = (rang: number) => {
    racine.dataset.etape = String(rang + 1)
    etapes.forEach((etape, i) => etape.classList.toggle('active', i === rang))
    plaques.forEach((plaque, i) => {
      plaque.classList.toggle('levee', i === rang)
      plaque.classList.toggle('posee', i < rang)
    })
  }
  const observateur = new IntersectionObserver(
    (entrees) =>
      entrees.forEach((entree) => {
        if (entree.isIntersecting) choisir(etapes.indexOf(entree.target as HTMLElement))
      }),
    { rootMargin: '-50% 0px -50% 0px' },
  )
  etapes.forEach((etape) => observateur.observe(etape))
  vie.aLaFin(() => observateur.disconnect())
  return vie.finir
}
