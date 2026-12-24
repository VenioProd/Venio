/** Aides communes aux animations du site public. Aucune dépendance : gsap n'est chargé qu'avec les scènes. */

export type Demonter = () => void

export const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** 13220 → « 13 220 € », espaces insécables. */
export const euros = (n: number) =>
  `${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0€`

/** Sélecteurs limités à une racine : une scène ne touche jamais au reste de la page. */
export function cibler(racine: ParentNode) {
  const $ = <T extends Element = HTMLElement>(selecteur: string, dans: ParentNode = racine) =>
    dans.querySelector<T>(selecteur) as T
  const $$ = <T extends Element = HTMLElement>(selecteur: string, dans: ParentNode = racine) =>
    Array.from(dans.querySelectorAll<T>(selecteur))
  return { $, $$ }
}

/**
 * Cycle de vie d'une scène : tout ce qui survit au montage (écouteurs, observateurs, minuteries)
 * s'inscrit ici et s'éteint quand la page se ferme.
 */
export function creerVie() {
  const fins: Demonter[] = []
  let fini = false
  return {
    get fini() {
      return fini
    },
    aLaFin: (fin: Demonter) => fins.push(fin),
    ecouter<E extends Event = Event>(
      cible: EventTarget,
      type: string,
      suite: (event: E) => void,
      options?: AddEventListenerOptions,
    ) {
      cible.addEventListener(type, suite as EventListener, options)
      fins.push(() => cible.removeEventListener(type, suite as EventListener, options))
    },
    /** Appelle `suite` une fois, quand l'élément entre assez dans l'écran. */
    entree(element: Element | null, suite: () => void, seuil = 0.35) {
      if (!element) return
      const observateur = new IntersectionObserver(
        (entrees) => {
          if (!entrees.some((entree) => entree.isIntersecting)) return
          observateur.disconnect()
          suite()
        },
        { threshold: seuil },
      )
      observateur.observe(element)
      fins.push(() => observateur.disconnect())
    },
    /** Attente en secondes ; ne se résout jamais après la fermeture de la scène. */
    attendre: (secondes: number) =>
      new Promise<void>((suite) => {
        const minuterie = window.setTimeout(suite, secondes * 1000)
        fins.push(() => window.clearTimeout(minuterie))
      }),
    finir() {
      fini = true
      fins.splice(0).forEach((fin) => fin())
    },
  }
}

export type Vie = ReturnType<typeof creerVie>
