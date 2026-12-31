import type { ExpectedReceipt, HomeTreasury } from '../../services/home'
import type { CurvePoint } from './curve'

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
  /** Rentrées attendues ce jour-là. */
  receipts?: ExpectedReceipt[]
}

export interface TreasuryChart {
  curve: CurvePoint[]
  stops: Stop[]
  /** Rang d'aujourd'hui dans `stops`. */
  today: number
  bars: { x: number; h: number; width: number }[]
}

const time = (date: string) => new Date(date).getTime()
/** Jour affiché, à l'heure locale. */
const dayOf = (date: string) => new Date(date).toDateString()

export function buildChart({ balance, points, receipts, expected }: HomeTreasury): TreasuryChart {
  const start = time(points[0]!.date)
  const now = time(points[points.length - 1]!.date)
  const end = Math.max(expected ? time(expected.until) : 0, now + 1)
  const pastX = (date: string) => (TODAY * (time(date) - start)) / Math.max(1, now - start)
  const futureX = (date: string) => TODAY + ((1 - TODAY) * (time(date) - now)) / (end - now)

  const past = points.map((p) => ({ x: pastX(p.date), date: p.date, balance: p.balance, forecast: false }))
  let running = balance
  const future: Stop[] = []
  for (const receipt of expected?.receipts ?? []) {
    running += receipt.amount
    const last = future[future.length - 1]
    // Deux rentrées le même jour forment un seul relevé, au solde du soir.
    if (last && dayOf(last.date) === dayOf(receipt.date)) {
      last.balance = running
      last.receipts!.push(receipt)
    } else
      future.push({
        x: futureX(receipt.date),
        date: receipt.date,
        balance: running,
        forecast: true,
        receipts: [receipt],
      })
  }
  if (expected && (!future.length || future[future.length - 1]!.x < 0.999))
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

const DAY = 86_400_000
const BEFORE = 7
const AFTER = 14

/** Actions à faire, jour par jour autour d'aujourd'hui : le rideau de ceux qui ne voient pas la trésorerie. */
export function buildLoadChart(dueDates: string[], now: Date): TreasuryChart {
  const midnight = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  const today = midnight(now)
  const counts = new Map<number, number>()
  for (const date of dueDates) {
    const offset = Math.round((midnight(new Date(date)) - today) / DAY)
    counts.set(offset, (counts.get(offset) ?? 0) + 1)
  }
  const stops = Array.from({ length: BEFORE + AFTER + 1 }, (_, i) => {
    const offset = i - BEFORE
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset)
    return {
      x: offset <= 0 ? (TODAY * i) / BEFORE : TODAY + ((1 - TODAY) * offset) / AFTER,
      date: day.toISOString(),
      balance: counts.get(offset) ?? 0,
      forecast: offset > 0,
    }
  })
  const best = Math.max(1, ...stops.map((stop) => stop.balance))
  const curve = stops.map((stop) => ({ x: stop.x, h: 0.05 + (HEADROOM * stop.balance) / best }))
  return { curve, stops, today: BEFORE, bars: [] }
}

/** Avancement d'un projet, de son lancement à sa livraison ; `null` si une date manque. */
export function buildProgressChart(
  { start, end, progress }: { start?: string | null; end?: string | null; progress: number },
  now: number,
): TreasuryChart | null {
  if (!start || !end) return null
  const from = time(start)
  const to = Math.max(time(end), now + DAY)
  if (!(from < now)) return null
  const today = Math.max(0.12, Math.min(0.88, (now - from) / (to - from)))
  const stops = [
    { x: 0.02, date: start, balance: 0, forecast: false },
    { x: today, date: new Date(now).toISOString(), balance: progress, forecast: false },
    { x: 0.97, date: end, balance: 100, forecast: true },
  ]
  const curve = stops.map((stop) => ({ x: stop.x, h: 0.05 + (HEADROOM * stop.balance) / 100 }))
  return { curve: [...curve, { ...curve[2]!, x: 1 }], stops, today: 1, bars: [] }
}
