import type { Vie } from './outils'

/**
 * Avancement de 0 à 1 pendant que le haut de `element` passe de `debut` à `fin`
 * (fractions de la hauteur d'écran, mesurées depuis le haut).
 */
export function suivreDefilement(
  vie: Vie,
  element: Element,
  debut: number,
  fin: number,
  suite: (avance: number) => void,
) {
  let prevu = 0
  const mesurer = () => {
    prevu = 0
    const haut = element.getBoundingClientRect().top / window.innerHeight
    suite(Math.min(1, Math.max(0, (debut - haut) / (debut - fin))))
  }
  const demander = () => {
    if (!prevu) prevu = requestAnimationFrame(mesurer)
  }
  vie.ecouter(window, 'scroll', demander, { passive: true })
  vie.ecouter(window, 'resize', demander)
  vie.aLaFin(() => cancelAnimationFrame(prevu))
  mesurer()
}
