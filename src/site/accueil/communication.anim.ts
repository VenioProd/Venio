/** Communication : la pile de contenus se distribue dans le mois, puis se filtre par public. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, euros, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

/** Visites amenées par chaque contenu, dans l'ordre du mois (données d'illustration). */
const VISITES = [260, 150, 130, 210, 120, 140, 170, 140]
const SUPPORTS = ['site', 'reseaux', 'lettre'] as const

export function monterAgenda(agenda: HTMLElement): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $, $$ } = cibler(agenda)
  const cartes = $$('.contenu')
  const total = $('[data-visites]')
  const boutons = $$<HTMLButtonElement>('.publics button')

  const mesurer = (cible: string) => {
    const sommes = { site: 0, reseaux: 0, lettre: 0 }
    cartes.forEach((carte, i) => {
      const support = SUPPORTS.find((nom) => carte.classList.contains(nom))
      if (support && (!cible || carte.dataset.public === cible)) sommes[support] += VISITES[i]
    })
    total.textContent = euros(sommes.site + sommes.reseaux + sommes.lettre).replace(/\s€/, '')
    SUPPORTS.forEach((support) => {
      const valeur = $(`[data-m=${support}]`)
      valeur.textContent = String(sommes[support])
      ;(valeur.previousElementSibling as HTMLElement).style.setProperty('--v', String(sommes[support] / 640))
    })
  }

  boutons.forEach((bouton) =>
    vie.ecouter(bouton, 'click', () => {
      const cible = bouton.dataset.public ?? ''
      boutons.forEach((autre) => autre.setAttribute('aria-pressed', String(autre === bouton)))
      agenda.classList.toggle('filtre', Boolean(cible))
      const vises = cartes.filter((carte) => {
        const vise = Boolean(cible) && carte.dataset.public === cible
        carte.classList.toggle('vise', vise)
        return vise
      })
      if (!calme)
        gsap.fromTo(
          vises,
          { y: 0 },
          { y: -7, duration: 0.22, yoyo: true, repeat: 1, stagger: 0.05, ease: 'power2.out' },
        )
      mesurer(cible)
    }),
  )

  if (calme) agenda.classList.add('pret')
  else {
    gsap.set(cartes, { opacity: 0 })
    $$('.mesure i').forEach((barre) => barre.style.setProperty('--v', '0'))
    vie.entree(
      $('.mois'),
      () => {
        const titre = $('h3').getBoundingClientRect()
        const haut = Math.max(titre.top, 110) // la pile reste visible si le titre est déjà passé
        const t = gsap.timeline()
        // Sur téléphone, chaque carte part de sa propre ligne : la pile couvrirait l’en-tête.
        const etroit = window.matchMedia('(max-width: 900px)').matches
        cartes.forEach((carte, i) => {
          const place = carte.getBoundingClientRect()
          const depart = 0.06 + i * 0.055
          t.set(
            carte,
            {
              x: etroit ? 46 + i * 4 : titre.right + 30 - place.left,
              y: etroit ? 70 : haut - place.top - i * 3,
              rotation: -6 + i * 2,
              zIndex: Math.max(1, 10 - i),
            },
            0,
          )
          t.to(carte, { opacity: 1, duration: 0.15 }, 0.02 * i)
          t.to(carte, { x: 0, duration: 0.6, ease: 'power2.out' }, depart)
          t.to(carte, { y: 0, duration: 0.7, ease: 'power1.inOut' }, depart)
          t.to(carte, { rotation: 0, duration: 0.7, ease: 'back.out(2.2)', clearProps: 'zIndex' }, depart + 0.39)
        })
        t.call(
          () => mesurer(boutons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.public ?? ''),
          [],
          1,
        ).call(() => {
          gsap.set(cartes, { clearProps: 'opacity' })
          agenda.classList.add('pret')
        })
      },
      window.matchMedia('(max-width: 900px)').matches ? 0.12 : 0.3,
    )
  }
  return () => {
    vie.finir()
    gsap.killTweensOf(cartes)
  }
}
