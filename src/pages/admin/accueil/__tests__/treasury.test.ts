import { describe, expect, it } from 'vitest'
import type { HomeTreasury } from '../../../../services/home'
import {
  TODAY,
  buildChart,
  buildLoadChart,
  buildProgressChart,
  nearestStop,
} from '../../../../components/bento/treasuryChart'

const treasury: HomeTreasury = {
  balance: 5000,
  points: [
    { date: '2026-10-01', balance: 1000 },
    { date: '2026-11-15', balance: -200 },
    { date: '2026-12-30', balance: 5000 },
  ],
  receipts: [{ month: '2026-11', amount: 900 }],
  movements: [],
  expected: {
    until: '2027-01-30',
    receipts: [
      { id: 'a', date: '2027-01-10', label: 'A', amount: 700 },
      { id: 'b', date: '2027-01-10', label: 'B', amount: 300 },
    ],
  },
}

describe('buildChart', () => {
  it('cumule les rentrées attendues après le solde du jour', () => {
    const { stops, today } = buildChart(treasury)
    expect(stops[today]).toMatchObject({ x: TODAY, balance: 5000, forecast: false })
    expect(stops.slice(today + 1).map((stop) => stop.balance)).toEqual([6000, 6000])
    // Deux rentrées le même jour : un seul relevé, qui porte les deux.
    expect(stops[today + 1]!.receipts?.map((receipt) => receipt.id)).toEqual(['a', 'b'])
    expect(stops[stops.length - 1]).toMatchObject({ x: 1, date: '2027-01-30' })
  })

  it('donne une courbe aux abscisses croissantes, au-dessus du sol même à découvert', () => {
    const { curve } = buildChart(treasury)
    expect(curve.every((point, i) => i === 0 || point.x > curve[i - 1]!.x)).toBe(true)
    expect(curve.every((point) => point.h > 0 && point.h < 1)).toBe(true)
  })

  it('sépare deux rentrées de jours différents à l’heure locale', () => {
    const at = (day: number, hour: number) => new Date(2027, 0, day, hour, 30).toISOString()
    const receipts = [
      { id: 'soir', date: at(9, 23), label: 'A', amount: 1 },
      { id: 'nuit', date: at(10, 0), label: 'B', amount: 1 },
      { id: 'jour', date: at(10, 14), label: 'C', amount: 1 },
    ]
    const { stops } = buildChart({ ...treasury, expected: { until: '2027-01-30', receipts } })
    expect(stops.flatMap((stop) => (stop.receipts ? [stop.receipts.map((r) => r.id)] : []))).toEqual([
      ['soir'],
      ['nuit', 'jour'],
    ])
  })

  it('ne prédit rien à qui ne voit pas les factures', () => {
    const { stops, today } = buildChart({ ...treasury, expected: null })
    expect(today).toBe(stops.length - 1)
  })

  it('tient avec un seul relevé et rien à venir', () => {
    const { stops, today } = buildChart({
      ...treasury,
      points: [{ date: '2026-12-30', balance: 5000 }],
      receipts: [],
      expected: { until: '2026-12-30', receipts: [] },
    })
    expect(stops.every((stop) => Number.isFinite(stop.x))).toBe(true)
    expect(stops[today]!.balance).toBe(5000)
  })
})

it('nearestStop choisit le relevé le plus proche', () => {
  const { stops } = buildChart(treasury)
  expect(nearestStop(stops, 0)).toBe(0)
  expect(nearestStop(stops, 1)).toBe(stops.length - 1)
})

describe('buildLoadChart', () => {
  it('compte les échéances de chaque jour, une semaine avant et deux après', () => {
    const now = new Date(2026, 11, 31, 18)
    const at = (day: number, hour: number) => new Date(2026, 11, day, hour).toISOString()
    const { stops, today } = buildLoadChart([at(31, 1), at(31, 23), at(32, 9), at(80, 9)], now)
    expect(stops).toHaveLength(22)
    expect(stops[today]).toMatchObject({ x: TODAY, balance: 2, forecast: false })
    expect(stops[today + 1]).toMatchObject({ balance: 1, forecast: true })
    expect(stops.reduce((sum, stop) => sum + stop.balance, 0)).toBe(3)
  })
})

describe('buildProgressChart', () => {
  const now = Date.parse('2026-12-31T12:00:00Z')

  it('place aujourd’hui entre le lancement et la livraison', () => {
    const chart = buildProgressChart({ start: '2026-12-01', end: '2027-01-30', progress: 40 }, now)!
    expect(chart.stops.map((stop) => stop.balance)).toEqual([0, 40, 100])
    expect(chart.stops[chart.today]!.x).toBeCloseTo(0.51, 1)
  })

  it('ne dessine rien sans dates, ni avant le lancement', () => {
    expect(buildProgressChart({ start: '2026-12-01', end: null, progress: 40 }, now)).toBeNull()
    expect(buildProgressChart({ start: '2027-01-02', end: '2027-02-01', progress: 0 }, now)).toBeNull()
  })
})
