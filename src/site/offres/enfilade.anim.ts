/** Enfilade : l'écran choisi vient devant, les autres reculent d'un cran. Le composant tient le choix, la scène l'anime. */
import type { MutableRefObject } from 'react'
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

const DETAILS = '.donnees > div, .fil-temps li, .ec-sem span, .ec-tb div, .ec-barres li, .ec-pas span, .ec-dessin'

export function monterEnfilade(
  section: HTMLElement,
  choisir: (ecran: number) => void,
  touche: MutableRefObject<boolean>,
): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $, $$ } = cibler(section)
  const ecrans = $$('.ec')
  const boutons = $$<HTMLButtonElement>('.onglets button')
  const pile = $('.pile')
  const n = ecrans.length

  const montrer = (choix: number) => {
    ecrans.forEach((ecran, j) => {
      const d = (j - choix + n) % n
      // L'écran qui repart au fond passe sous les autres sans les traverser
      const recule = Number(getComputedStyle(ecran).getPropertyValue('--d')) < d
      if (recule && !calme) gsap.fromTo(ecran, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.25 })
    })
    choisir(choix)
    if (calme) return
    const ecran = ecrans[choix]
    gsap.from($$(DETAILS, ecran), {
      opacity: 0.3,
      y: 12,
      duration: 0.5,
      stagger: 0.025,
      delay: 0.1,
      ease: 'power3.out',
      overwrite: true,
      clearProps: 'all',
    })
    const barres = $$('.ec-barres i', ecran)
    if (barres.length)
      gsap.from(barres, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 0.8,
        stagger: 0.06,
        delay: 0.45,
        ease: 'power3.out',
        clearProps: 'transform',
      })
  }

  boutons.forEach((bouton, i) =>
    vie.ecouter(bouton, 'click', () => {
      touche.current = true
      montrer(i)
    }),
  )
  if (calme) return vie.finir

  const arrivee = gsap.context(() => {
    gsap.from($$('.tete-texte > *'), { y: 40, opacity: 0, duration: 1.1, stagger: 0.09, ease: 'expo.out' })
    gsap.from(pile, { x: 180, opacity: 0, duration: 1.4, ease: 'expo.out' })
  })
  // Une seule visite guidée à l'arrivée, qui s'arrête au tableau de bord
  void (async () => {
    for (const i of [1, 2, 3]) {
      await vie.attendre(i === 1 ? 2.8 : 2.4)
      if (touche.current) return
      montrer(i)
    }
  })()
  if (window.matchMedia('(pointer: fine)').matches)
    vie.ecouter<PointerEvent>(
      section,
      'pointermove',
      (event) => {
        pile.style.setProperty('--px', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
        pile.style.setProperty('--py', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
      },
      { passive: true },
    )
  return () => {
    vie.finir()
    arrivee.revert()
  }
}
