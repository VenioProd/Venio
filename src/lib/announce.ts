/**
 * Annonce vocale ponctuelle (WCAG 4.1.3) : écrit un message dans une région live
 * visuellement masquée, créée à la demande dans `body`. Sert aux retours d'action
 * sans toast : déplacement d'une carte de kanban, changement de page, tri…
 */
type Politeness = 'polite' | 'assertive'

const regions: Partial<Record<Politeness, HTMLElement>> = {}

function regionFor(politeness: Politeness): HTMLElement | null {
  if (typeof document === 'undefined') return null
  const existing = regions[politeness]
  if (existing?.isConnected) return existing
  const region = document.createElement('div')
  region.className = 'sr-only'
  region.setAttribute('data-announcer', politeness)
  region.setAttribute('aria-live', politeness)
  region.setAttribute('aria-atomic', 'true')
  region.setAttribute('role', politeness === 'assertive' ? 'alert' : 'status')
  document.body.appendChild(region)
  regions[politeness] = region
  return region
}

export function announce(message: string, politeness: Politeness = 'polite'): void {
  const region = regionFor(politeness)
  if (!region) return
  // Vider puis réécrire au tour suivant : un message identique est relu.
  region.textContent = ''
  window.setTimeout(() => {
    region.textContent = message
  }, 30)
}
