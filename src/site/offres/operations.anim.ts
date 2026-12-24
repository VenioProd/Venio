/** Opérations : tout suit le dossier choisi. Entreprises et montants d'illustration. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, euros, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

type Evenement = 'devis' | 'cotes' | 'dessin' | 'atelier' | 'pose'

export interface TextesOperations {
  aucun: string
  evenements: Record<Evenement, string>
  /** Dates des versements, dans l'ordre où les dossiers ci-dessous les citent. */
  dates: string[]
}

interface Dossier {
  nom: string
  ville: string
  montant: number
  etape: number
  semaine: Partial<Record<number, Evenement>>
  /** [indice dans `dates`, montant réglé] */
  versements: [number, number][]
}

const DOSSIERS: Record<string, Dossier> = {
  'D-123': {
    nom: 'Inès Marchal',
    ville: 'Vincennes',
    montant: 5200,
    etape: 0,
    semaine: { 0: 'devis' },
    versements: [],
  },
  'D-121': {
    nom: 'Hôtel Belloy',
    ville: 'Paris 2e',
    montant: 12600,
    etape: 1,
    semaine: { 0: 'cotes', 3: 'dessin' },
    versements: [[0, 5040]],
  },
  'D-119': {
    nom: 'Cabinet Aubry',
    ville: 'Paris 9e',
    montant: 9800,
    etape: 2,
    semaine: { 2: 'atelier' },
    versements: [[1, 3920]],
  },
  'D-118': {
    nom: 'Claire Vasseur',
    ville: 'Paris 11e',
    montant: 8400,
    etape: 3,
    semaine: { 1: 'atelier', 3: 'pose' },
    versements: [
      [2, 3360],
      [3, 2520],
    ],
  },
  'D-115': {
    nom: 'Karim Haddad',
    ville: 'Montreuil',
    montant: 14200,
    etape: 3,
    semaine: { 4: 'pose' },
    versements: [
      [4, 5680],
      [5, 4260],
    ],
  },
}

export function monterOperations(outil: HTMLElement, textes: TextesOperations): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $, $$ } = cibler(outil)
  const champ = (nom: string) => $(`[data-o="${nom}"]`)
  const jours = $$('.op-sem > div > div')
  const pas = $$('.op-pas span')
  const boutons = $$<HTMLButtonElement>('.op-liste button')
  const somme = { v: 5880 }
  let touche = false

  const versement = (jour: string, montant: string) => {
    const li = document.createElement('li')
    const a = document.createElement('span')
    const b = document.createElement('b')
    a.textContent = jour
    b.textContent = montant
    li.append(a, b)
    return li
  }

  const choisir = (reference: string) => {
    const dossier = DOSSIERS[reference]
    if (!dossier) return
    const regle = dossier.versements.reduce((total, [, montant]) => total + montant, 0)
    boutons.forEach((bouton) => bouton.setAttribute('aria-pressed', String(bouton.dataset.d === reference)))
    champ('nom').textContent = dossier.nom
    champ('ville').textContent = dossier.ville
    champ('montant').textContent = euros(dossier.montant)
    pas.forEach((etape, i) => etape.classList.toggle('ici', i === dossier.etape))
    $('.op-jauge i').style.setProperty('--v', String(regle / dossier.montant))
    champ('versements').replaceChildren(
      ...(dossier.versements.length
        ? dossier.versements.map(([date, montant]) => versement(textes.dates[date], euros(montant)))
        : [versement(textes.aucun, '')]),
    )
    jours.forEach((jour, i) => {
      jour.querySelector('span')?.remove()
      const evenement = dossier.semaine[i]
      if (!evenement) return
      const span = document.createElement('span')
      span.textContent = textes.evenements[evenement]
      jour.append(span)
    })
    if (calme) {
      champ('regle').textContent = euros(regle)
      return
    }
    gsap.to(somme, {
      v: regle,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: true,
      onUpdate: () => {
        champ('regle').textContent = euros(somme.v)
      },
    })
    gsap.from([champ('nom'), champ('ville')], {
      x: -18,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power3.out',
      overwrite: true,
    })
    gsap.from($$('.op-paie li'), { y: 12, opacity: 0, duration: 0.45, stagger: 0.07, delay: 0.1, ease: 'power3.out' })
    gsap.from($$('.op-sem span'), {
      y: -34,
      opacity: 0,
      scale: 1.12,
      duration: 0.65,
      stagger: 0.1,
      delay: 0.12,
      ease: 'back.out(1.7)',
    })
  }

  boutons.forEach((bouton) =>
    vie.ecouter(bouton, 'click', () => {
      touche = true
      choisir(bouton.dataset.d ?? '')
    }),
  )
  if (!calme)
    vie.entree(
      outil,
      async () => {
        await vie.attendre(0.7)
        if (!touche) choisir('D-121')
        await vie.attendre(2)
        if (!touche) choisir('D-118')
      },
      0.35,
    )
  return () => {
    vie.finir()
    gsap.killTweensOf(somme)
  }
}
