import mongoose from 'mongoose'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import AccountingEntry from '../models/AccountingEntry.js'
import AccountingLine from '../models/AccountingLine.js'
import FiscalYear from '../models/FiscalYear.js'
import { setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import {
  balanceAt,
  bankMovements,
  bankSeries,
  expectedReceipts,
  runningBalance,
  type BankDay,
} from '../lib/home/money.js'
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
      currency: 'EUR',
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
        { ...invoice('dollars', '2027-01-12T00:00:00.000Z'), currency: 'USD' },
      ],
      now,
    )
    expect(receipts.map((r) => r.id)).toEqual(['a', 'b'])
  })
})

describe('écritures de banque', () => {
  beforeAll(setupMongo)
  afterAll(teardownMongo)

  it('ne compte ni les virements entre comptes, ni le futur, et range les mois à l’heure de Paris', async () => {
    const fiscalYear = new mongoose.Types.ObjectId()
    await FiscalYear.collection.insertOne({ _id: fiscalYear, startDate: new Date('2026-01-01') })
    const write = async (date: string, label: string, lines: [string, number][], currency = 'EUR') => {
      const entry = new mongoose.Types.ObjectId()
      const common = { entry, fiscalYear, date: new Date(date), journalCode: 'BQ', label, currency }
      await AccountingEntry.collection.insertOne({ _id: entry, status: 'VALIDATED', label, entryNumber: date })
      await AccountingLine.collection.insertMany(
        lines.map(([accountCode, amount]) => ({
          ...common,
          accountCode,
          debit: Math.max(amount, 0),
          credit: Math.max(-amount, 0),
        })),
      )
    }
    // 23 h 30 UTC le 30 novembre : déjà décembre à Paris.
    await write('2026-11-30T23:30:00Z', 'Carte', [
      ['512800', 980],
      ['627800', 20],
      ['411000', -1000],
    ])
    await write('2026-12-03T10:00:00Z', 'Virement Stripe', [
      ['512000', 980],
      ['512800', -980],
    ])
    await write('2026-12-04T10:00:00Z', 'Vers épargne', [
      ['580000', 300],
      ['512000', -300],
    ])
    await write('2026-12-05T10:00:00Z', 'Depuis courant', [
      ['517000', 300],
      ['580000', -300],
    ])
    await write('2026-12-06T10:00:00Z', 'Loyer', [
      ['613000', 200],
      ['512000', -200],
    ])
    await write('2027-02-01T10:00:00Z', 'À venir', [
      ['512000', 5000],
      ['411000', -5000],
    ])
    await write(
      '2026-12-07T10:00:00Z',
      'En dollars',
      [
        ['512000', 500],
        ['411000', -500],
      ],
      'USD',
    )

    const now = new Date('2026-12-30T10:00:00Z')
    const series = await bankSeries(now)
    expect(series.balance).toBe(780)
    expect(series.receipts).toEqual([{ month: '2026-12', amount: 980 }])
    expect((await bankMovements(now)).map(({ label, amount }) => [label, amount])).toEqual([
      ['Loyer', -200],
      ['Carte', 980],
    ])
  })
})
