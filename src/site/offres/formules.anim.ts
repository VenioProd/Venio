/** Formules : la liste commande l'écran, qui se recompose pour chaque usage. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterFormules(section: HTMLElement): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const etroit = window.matchMedia('(max-width: 900px)')
  const { $, $$ } = cibler(section)
  const formules = $$('.formule')
  const minis = $$('.mini')
  const ecran = $('.ecran')
  const maison = $('.formules-in')
  let active = -1

  /** Sur mobile, l'écran se range dans la formule ouverte. */
  const ranger = () => (etroit.matches ? $('.formule-corps > div', formules[active]) : maison).append(ecran)
  const ouvrir = (choix: number, anime = true) => {
    if (choix === active) return
    active = choix
    formules.forEach((formule, j) => {
      formule.classList.toggle('close', j !== choix)
      $('button', formule).setAttribute('aria-expanded', String(j === choix))
    })
    ranger()
    minis.forEach((mini, j) => mini.classList.toggle('la', j === choix))
    if (anime && !calme)
      gsap.fromTo(
        Array.from(minis[choix].children),
        { opacity: 0, y: 26, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.07, ease: 'back.out(1.5)', overwrite: true },
      )
  }
  formules.forEach((formule, i) => vie.ecouter($('button', formule), 'click', () => ouvrir(i)))
  ouvrir(0, false)
  vie.ecouter(etroit, 'change', ranger)
  if (!calme)
    vie.entree(ecran, () => {
      const choix = active
      active = -1
      ouvrir(choix)
    })
  return () => {
    vie.finir()
    maison.append(ecran)
  }
}
