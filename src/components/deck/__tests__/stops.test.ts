import { expect, it } from 'vitest'
import { layoutStops, shortest, stopUnder } from '../stops'
import type { DeckDomain } from '../types'

const domain = (id: string, count: number): DeckDomain => ({
  id,
  label: id,
  word: id,
  empty: '',
  entries: Array.from(
    { length: count },
    (_, i) => ({ id: `${id}${i}`, title: `${id}${i}` }) as DeckDomain['entries'][0],
  ),
})

it('retrouve chaque cran sous l’aiguille, domaine vide et domaine chargé compris', () => {
  const domains = [domain('a', 3), domain('b', 0), domain('c', 200), domain('d', 1)]
  const stops = layoutStops(domains)
  expect(stops).toHaveLength(3 + 1 + 200 + 1)
  stops.forEach((stop, i) => expect(stopUnder(stops, -stop.angle)).toBe(i))
  // Aucun cran ne déborde sur le secteur voisin.
  for (const stop of stops)
    expect(Math.abs(shortest(stop.angle - (stop.domain * Math.PI) / 2))).toBeLessThan(Math.PI / 4)
})

it('tourne toujours par le plus court chemin', () => {
  expect(shortest(Math.PI * 1.5)).toBeCloseTo(-Math.PI / 2)
  expect(shortest(-Math.PI * 1.5)).toBeCloseTo(Math.PI / 2)
})
