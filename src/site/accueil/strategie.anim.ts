/** Stratégie : tout poser, tracer le seuil, décider. Flip relie les deux mises en page de la même liste. */
import { Flip, gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export function monterTri(tri: HTMLElement): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $, $$ } = cibler(tri)
  const idees = $$('.idee')
  const trait = $<SVGPathElement>('.seuil path')
  const boutons = $$<HTMLButtonElement>('.bascule button')
  let touche = false

  const tracer = (delai = 0, duree = 1) =>
    gsap.fromTo(
      trait,
      { strokeDashoffset: 1200 },
      {
        strokeDashoffset: 0,
        duration: duree,
        delay: delai,
        ease: 'power2.inOut',
        onComplete: () => tri.classList.add('tranche-faite'),
      },
    )
  const montrer = (vue: string, anime = true) => {
    if (tri.dataset.vue === vue) return
    gsap.killTweensOf(trait)
    const etat = Flip.getState(idees)
    tri.dataset.vue = vue
    tri.classList.remove('tranche-faite')
    boutons.forEach((bouton) => bouton.setAttribute('aria-pressed', String(bouton.dataset.vers === vue)))
    if (anime && !calme)
      Flip.from(etat, {
        duration: 0.95,
        ease: 'power3.inOut',
        stagger: vue === 'decisions' ? 0.06 : 0.03,
        nested: true,
      })
    if (vue !== 'bilan') return
    if (calme) {
      gsap.set(trait, { strokeDashoffset: 0 })
      tri.classList.add('tranche-faite')
    } else if (anime) tracer(1.1, 1.1)
  }

  boutons.forEach((bouton) =>
    vie.ecouter(bouton, 'click', () => {
      touche = true
      gsap.set(idees, { opacity: 1, scale: 1 })
      montrer(bouton.dataset.vers ?? 'decisions')
    }),
  )
  if (!calme) {
    montrer('bilan', false)
    gsap.set(trait, { strokeDashoffset: 1200 })
    gsap.set(idees, { opacity: 0, scale: 0.8 })
    vie.entree($('.tri-plan'), async () => {
      gsap.to(idees, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: { each: 0.08, from: 'random' },
        ease: 'back.out(1.6)',
      })
      await vie.attendre(1.3)
      if (touche) return
      tracer()
      await vie.attendre(1.9)
      if (!touche) montrer('decisions')
    })
  }
  return () => {
    vie.finir()
    gsap.killTweensOf([trait, ...idees])
  }
}
