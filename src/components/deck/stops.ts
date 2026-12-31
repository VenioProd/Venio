import type { DeckDomain, DeckEntry } from './types'

const TAU = Math.PI * 2
/** Part d'un secteur occupée par ses crans ; le reste sépare deux domaines. */
const SPREAD = 0.78
const MAX_GAP = 0.13

/** Cran de la molette : une entrée d'un domaine, ou le domaine lui-même s'il est vide. */
export interface Stop {
  domain: number
  index: number
  angle: number
  entry: DeckEntry | null
}

/** Répartit les entrées de chaque domaine autour de son mot, un secteur égal par domaine. */
export function layoutStops(domains: DeckDomain[]): Stop[] {
  const sector = TAU / Math.max(1, domains.length)
  return domains.flatMap<Stop>(({ entries }, domain) => {
    const centre = domain * sector
    if (!entries.length) return [{ domain, index: 0, angle: centre, entry: null }]
    const gap = Math.min(MAX_GAP, (sector * SPREAD) / entries.length)
    return entries.map((entry, index) => ({
      domain,
      index,
      angle: centre + (index - (entries.length - 1) / 2) * gap,
      entry,
    }))
  })
}

/** Écart signé le plus court entre deux angles. */
export const shortest = (angle: number) => ((((angle + Math.PI) % TAU) + TAU) % TAU) - Math.PI

/** Rang du cran le plus proche de l'aiguille pour une rotation donnée. */
export function stopUnder(stops: Stop[], rotation: number): number {
  let best = 0
  let distance = Infinity
  stops.forEach((stop, i) => {
    const d = Math.abs(shortest(stop.angle + rotation))
    if (d < distance) {
      distance = d
      best = i
    }
  })
  return best
}
