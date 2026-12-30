import type { CurvePoint } from '../../../../components/bento/curve'
import type { HomeTreasury } from '../../../../services/home'

/** Part de la largeur occupée par le passé. */
export const TODAY = 0.64
/** Hauteur du reflet sous la courbe. */
export const FLOOR = 0.09
/** La courbe n'atteint jamais le haut : le chiffre s'y lit. */
const HEADROOM = 0.52
const BAR_HEIGHT = 0.13

/** Position que l'on peut lire : un relevé hebdomadaire passé ou une rentrée attendue. */
export interface Stop {
  x: number
  date: string
  balance: number
  forecast: boolean
}

export interface TreasuryChart {
  curve: CurvePoint[]
  stops: Stop[]
  /** Rang d'aujourd'hui dans `stops`. */
  today: number
  bars: { x: number; h: number; width: number }[]
}

const time = (date: string) => new Date(date).getTime()

export function buildChart({ balance, points, receipts, expected }: HomeTreasury): TreasuryChart {
  const start = time(points[0]!.date)
  const now = time(points[points.length - 1]!.date)
  const end = Math.max(time(expected.until), now + 1)
  const pastX = (date: string) => (TODAY * (time(date) - start)) / Math.max(1, now - start)
  const futureX = (date: string) => TODAY + ((1 - TODAY) * (time(date) - now)) / (end - now)

  const past = points.map((p) => ({ x: pastX(p.date), date: p.date, balance: p.balance, forecast: false }))
  let running = balance
  const future = expected.receipts.map((receipt) => {
    running += receipt.amount
    return { x: futureX(receipt.date), date: receipt.date, balance: running, forecast: true }
  })
  if (!future.length || future[future.length - 1]!.x < 0.999)
    future.push({ x: 1, date: expected.until, balance: running, forecast: true })
  const stops = [...past, ...future]

  const values = stops.map((stop) => stop.balance)
  const low = Math.min(0, ...values)
  const span = Math.max(1, Math.max(...values) - low)
  const height = (value: number) => 0.04 + (HEADROOM * (value - low)) / span

  const curve: CurvePoint[] = past.map((p) => ({ x: p.x, h: height(p.balance) }))
  let previous = height(balance)
  for (const stop of future) {
    const h = height(stop.balance)
    const before = Math.max(curve[curve.length - 1]!.x + 0.001, stop.x - 0.015)
    if (before < stop.x) curve.push({ x: before, h: previous, linear: true })
    curve.push({ x: Math.max(stop.x, before + 0.001), h, linear: true })
    previous = h
  }

  const best = Math.max(1, ...receipts.map((r) => r.amount))
  const bars = receipts
    .map((r) => ({ x: pastX(`${r.month}-15`), h: (BAR_HEIGHT * r.amount) / best, width: 0.013 }))
    .filter((bar) => bar.x > 0 && bar.x < TODAY)
  return { curve, stops, today: past.length - 1, bars }
}

/** Rang du relevé le plus proche d'une abscisse. */
export function nearestStop(stops: Stop[], x: number): number {
  let best = 0
  stops.forEach((stop, i) => {
    if (Math.abs(stop.x - x) < Math.abs(stops[best]!.x - x)) best = i
  })
  return best
}
