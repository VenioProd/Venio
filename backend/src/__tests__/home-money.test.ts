import { describe, expect, it } from 'vitest'
import { balanceAt, expectedReceipts, runningBalance, type BankDay } from '../lib/home/money.js'
import type { OpenInvoice } from '../lib/dashboard/revenue.js'

const day = (fiscalYear: string, date: string, delta: number, opening = false): BankDay => ({
  fiscalYear,
  day: date,
  delta,
  opening,
})

describe('trésorerie de l’accueil', () => {
  it('ne compte pas deux fois le solde repris par les à-nouveaux', () => {
    const days = runningBalance(
      [
        day('A', '2025-12-10', 1000),
        day('A', '2025-12-20', -200),
        day('B', '2026-01-01', 800, true),
        day('B', '2026-01-05', 50),
      ],
      ['A', 'B'],
    )
    expect(balanceAt(days, '2025-12-31')).toBe(800)
    expect(balanceAt(days, '2026-01-01')).toBe(800)
    expect(balanceAt(days, '2026-02-01')).toBe(850)
  })

  it('poursuit le solde précédent tant que l’exercice n’a pas ses à-nouveaux', () => {
    const days = runningBalance([day('A', '2025-12-10', 1000), day('B', '2026-01-05', 50)], ['A', 'B'])
    expect(balanceAt(days, '2025-01-01')).toBe(0)
    expect(balanceAt(days, '2026-01-06')).toBe(1050)
  })

  it('n’attend que les factures à échoir sous 60 jours', () => {
    const now = new Date('2026-12-30T10:00:00Z')
    const invoice = (id: string, dueAt: string | null, overdue = false): OpenInvoice => ({
      id,
      number: `F-${id}`,
      projectId: 'p',
      clientName: null,
      dueAt,
      remainingTtc: 100,
      daysLate: overdue ? 3 : 0,
      overdue,
    })
    const { receipts } = expectedReceipts(
      [
        invoice('loin', '2027-04-01T00:00:00.000Z'),
        invoice('b', '2027-02-01T00:00:00.000Z'),
        invoice('a', '2027-01-10T00:00:00.000Z'),
        invoice('retard', '2026-12-27T00:00:00.000Z', true),
        invoice('sans', null),
      ],
      now,
    )
    expect(receipts.map((r) => r.id)).toEqual(['a', 'b'])
  })
})
