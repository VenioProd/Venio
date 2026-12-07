/**
 * Déplacement du focus après un changement de route (A11Y-07, RGAA 12.8, WCAG 2.4.3).
 *
 * Le focus va au titre principal (`h1`) du `<main>` courant, à défaut au `<main>` lui-même.
 * Les pages chargées à la demande n'ont pas encore leur `h1` au moment de la navigation : on
 * réessaie pendant deux secondes au plus. On ne vole jamais le focus à une modale ouverte, ni à
 * un champ que la page a déjà focalisé (connexion, recherche).
 */
const RETRY_MS = 50
const MAX_TRIES = 40

export function focusPageStart(): () => void {
  if (typeof document === 'undefined') return () => {}
  let cancelled = false
  let timer: number | undefined
  let tries = 0

  const attempt = () => {
    if (cancelled) return
    const active = document.activeElement as HTMLElement | null
    if (active?.closest('[role="dialog"], [role="alertdialog"]')) return
    const main = document.querySelector<HTMLElement>('main')
    const heading = main?.querySelector<HTMLElement>('h1') ?? null
    if (!heading && tries < MAX_TRIES) {
      tries += 1
      timer = window.setTimeout(attempt, RETRY_MS)
      return
    }
    if (!main) return
    if (active && active !== main && active !== heading && main.contains(active)) return
    const target = heading ?? main
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }

  timer = window.setTimeout(attempt, 0)
  return () => {
    cancelled = true
    if (timer !== undefined) window.clearTimeout(timer)
  }
}
