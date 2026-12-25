/** Du site à l'outil : la demande envoyée devient un dossier. Le visiteur peut écrire la sienne. */
import { gsap } from '../moteur/gsap'
import { cibler, creerVie, reduit } from '../moteur/outils'
import type { Demonter } from '../moteur/outils'

export interface TextesRelais {
  etape: string
  merci: (prenom: string) => string
}

const initiales = (nom: string) =>
  nom
    .trim()
    .split(/\s+/)
    .map((mot) => mot[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

const creer = (balise: string, classe = '', texte = '') => {
  const element = document.createElement(balise)
  if (classe) element.className = classe
  element.textContent = texte
  return element
}

export function monterRelais(scene: HTMLElement, textes: TextesRelais): Demonter {
  const vie = creerVie()
  const calme = reduit()
  const { $ } = cibler(scene)
  const formulaire = $<HTMLFormElement>('.demande')
  const champNom = $<HTMLInputElement>('[name=nom]')
  const champProjet = $<HTMLInputElement>('[name=projet]')
  const envoi = $('button', formulaire)
  const liste = $('.lignes')
  const merci = $('.merci')
  const ouverts = $('[data-ouverts]')
  let numero = 124
  let nombre = 5
  let occupe = false
  // Le visiteur a pu commencer à écrire avant l'arrivée du module : on garde sa saisie, sans démonstration
  let touche =
    formulaire.contains(document.activeElement) ||
    [champNom, champProjet].some((champ) => champ.value !== champ.defaultValue)

  const ligne = (nom: string, projet: string, n: number) => {
    const li = creer('li')
    const milieu = creer('span')
    milieu.append(creer('b', '', nom), creer('small', '', projet))
    li.append(
      creer('span', 'av', initiales(nom)),
      milieu,
      creer('small', 'ref', `D-${n}`),
      creer('i', 'puce b', textes.etape),
    )
    return li
  }

  const envoyer = async () => {
    if (occupe) return
    const nom = champNom.value.trim()
    const projet = champProjet.value.trim()
    if (!nom || !projet) {
      formulaire.reportValidity()
      return
    }
    occupe = true
    const li = ligne(nom, projet, numero++)
    if (calme) liste.prepend(li)
    else {
      const cadre = scene.getBoundingClientRect()
      const a = envoi.getBoundingClientRect()
      const b = liste.getBoundingClientRect()
      const pli = creer('div', 'pli')
      pli.append(creer('b', '', nom), creer('small', '', projet))
      scene.append(pli)
      const y0 = a.top - cadre.top - 10
      const pliCourbe = window.matchMedia('(max-width: 900px)').matches ? 'power2.inOut' : 'back.inOut(1.4)'
      gsap.set(pli, { x: a.left - cadre.left + a.width / 2 - 115, y: y0, scale: 0.6, opacity: 0 })
      await gsap
        .timeline()
        .to(pli, { opacity: 1, scale: 1.06, y: y0 - 40, duration: 0.4, ease: 'back.out(2)' })
        .to(pli, { x: b.left - cadre.left + 14, duration: 0.85, ease: 'power2.inOut' }, 0.35)
        .to(pli, { y: b.top - cadre.top + 2, duration: 0.85, ease: pliCourbe }, 0.35)
        .to(pli, { scale: 1, duration: 0.3 }, 0.95)
      if (vie.fini) return
      liste.prepend(li)
      gsap.from(Array.from(liste.children).slice(1), { y: -li.offsetHeight, duration: 0.55, ease: 'power3.out' })
      gsap.from(li, { opacity: 0, duration: 0.3 })
      gsap.to(pli, { opacity: 0, scale: 0.97, duration: 0.35, onComplete: () => pli.remove() })
    }
    while (liste.children.length > 6) liste.lastElementChild?.remove()
    ouverts.textContent = String(++nombre)
    merci.textContent = textes.merci(nom.split(/\s+/)[0])
    occupe = false
  }

  vie.ecouter(formulaire, 'submit', (event) => {
    event.preventDefault()
    touche = true
    void envoyer()
  })
  vie.ecouter(formulaire, 'focusin', () => {
    touche = true
    merci.textContent = ''
  })
  if (!calme && !touche) {
    // Première démonstration : le dossier D-123 naît ici
    liste.firstElementChild?.remove()
    numero = 123
    nombre = 4
    ouverts.textContent = '4'
    const textesSaisis = [champNom.value, champProjet.value]
    champNom.value = ''
    champProjet.value = ''
    vie.entree(
      formulaire,
      async () => {
        for (const [i, champ] of [champNom, champProjet].entries())
          for (let c = 1; c <= textesSaisis[i].length; c++) {
            if (touche) return
            champ.value = textesSaisis[i].slice(0, c)
            await vie.attendre(0.045)
          }
        await vie.attendre(0.35)
        if (!touche) void envoyer()
      },
      0.6,
    )
  }
  return vie.finir
}
