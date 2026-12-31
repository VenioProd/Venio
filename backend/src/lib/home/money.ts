import AccountingLine from '../../models/AccountingLine.js'
import FiscalYear from '../../models/FiscalYear.js'
import { VALID_STATUSES, round2 } from '../accounting/reports/balanceCompute.js'
import type { OpenInvoice } from '../dashboard/revenue.js'

/** Trésorerie de l'accueil : comptes 512, 514 et 517, écritures validées ou verrouillées. */

const DAY_MS = 86_400_000
const PAST_DAYS = 273
const STEP_DAYS = 7
export const FORECAST_DAYS = 60
/** Le solde est en euros : une ligne tenue dans une autre devise n'y entre pas. */
const EURO_BANK_LINES = { accountCode: /^(512|514|517)/, currency: { $in: [/^EUR$/i, null] } }

const TIME_ZONE = 'Europe/Paris'
const PARIS_DAY = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })
const isoDay = (date: Date) => PARIS_DAY.format(date)

/** Virements entre comptes de banque passés en deux écritures par le compte 580. */
const internalTransfers = () => AccountingLine.distinct('entry', { accountCode: /^58/ })

export interface BankDay {
  fiscalYear: string
  day: string
  delta: number
  /** Écriture d'à-nouveaux : elle reprend le solde de clôture, elle ne l'ajoute pas. */
  opening: boolean
}

/**
 * Solde après chaque jour mouvementé. Un exercice ouvert par des à-nouveaux
 * repart de zéro (ils portent déjà le solde de clôture) ; sans eux, le solde
 * de l'exercice précédent se poursuit.
 */
export function runningBalance(rows: BankDay[], fiscalYears: string[]): { day: string; balance: number }[] {
  const out: { day: string; balance: number }[] = []
  let balance = 0
  for (const fiscalYear of fiscalYears) {
    const own = rows.filter((row) => row.fiscalYear === fiscalYear)
    if (own.some((row) => row.opening)) balance = 0
    own.sort((a, b) => a.day.localeCompare(b.day) || Number(b.opening) - Number(a.opening))
    for (const row of own) {
      balance = round2(balance + row.delta)
      if (out.at(-1)?.day === row.day) out[out.length - 1] = { day: row.day, balance }
      else out.push({ day: row.day, balance })
    }
  }
  return out
}

/** Solde à la date voulue : dernier jour mouvementé avant elle, 0 avant le premier. */
export function balanceAt(days: { day: string; balance: number }[], day: string): number {
  let balance = 0
  for (const row of days) {
    if (row.day > day) break
    balance = row.balance
  }
  return balance
}

export interface BankSeries {
  balance: number
  points: { date: string; balance: number }[]
  /** Argent entré par mois civil : ni à-nouveaux, ni virements entre comptes de banque. */
  receipts: { month: string; amount: number }[]
}

export async function bankSeries(now: Date): Promise<BankSeries> {
  const internal = await internalTransfers()
  const [fiscalYears, rows] = await Promise.all([
    FiscalYear.find().sort({ startDate: 1 }).select('_id').lean(),
    AccountingLine.aggregate<BankDay & { income: number }>([
      { $match: { ...EURO_BANK_LINES, date: { $lte: now } } },
      { $lookup: { from: 'accountingentries', localField: 'entry', foreignField: '_id', as: 'entryDoc' } },
      { $match: { 'entryDoc.0.status': { $in: [...VALID_STATUSES] } } },
      // Par écriture d'abord : un virement Stripe vers la banque s'annule, ce n'est pas une rentrée.
      {
        $group: {
          _id: {
            entry: '$entry',
            fiscalYear: '$fiscalYear',
            day: { $dateToString: { format: '%Y-%m-%d', date: '$date', timezone: TIME_ZONE } },
            opening: { $eq: ['$journalCode', 'AN'] },
          },
          delta: { $sum: { $subtract: ['$debit', '$credit'] } },
        },
      },
      {
        $group: {
          _id: { fiscalYear: '$_id.fiscalYear', day: '$_id.day', opening: '$_id.opening' },
          delta: { $sum: '$delta' },
          income: { $sum: { $cond: [{ $in: ['$_id.entry', internal] }, 0, { $max: ['$delta', 0] }] } },
        },
      },
      {
        $project: {
          _id: 0,
          fiscalYear: { $toString: '$_id.fiscalYear' },
          day: '$_id.day',
          opening: '$_id.opening',
          income: 1,
          delta: 1,
        },
      },
    ]),
  ])
  const days = runningBalance(
    rows,
    fiscalYears.map((fy) => String(fy._id)),
  )
  const points: BankSeries['points'] = []
  for (let back = PAST_DAYS; back >= 0; back -= STEP_DAYS) {
    const date = isoDay(new Date(now.getTime() - back * DAY_MS))
    points.push({ date, balance: balanceAt(days, date) })
  }
  const first = points[0]!.date.slice(0, 7)
  const receipts = new Map<string, number>()
  for (const row of rows) {
    const month = row.day.slice(0, 7)
    if (row.opening || !row.income || month < first) continue
    receipts.set(month, round2((receipts.get(month) ?? 0) + row.income))
  }
  return {
    balance: balanceAt(days, isoDay(now)),
    points,
    receipts: [...receipts]
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => a.month.localeCompare(b.month)),
  }
}

export interface BankMovement {
  id: string
  date: string
  label: string
  amount: number
}

/** Dernières écritures qui ont changé le solde, virements internes exclus. */
export async function bankMovements(now: Date, limit = 5): Promise<BankMovement[]> {
  const rows = await AccountingLine.aggregate<{
    _id: unknown
    date: Date
    label: string
    entryLabel?: string
    amount: number
  }>([
    {
      $match: {
        ...EURO_BANK_LINES,
        journalCode: { $ne: 'AN' },
        date: { $lte: now },
        entry: { $nin: await internalTransfers() },
      },
    },
    {
      $group: {
        _id: '$entry',
        date: { $first: '$date' },
        label: { $first: '$label' },
        amount: { $sum: { $subtract: ['$debit', '$credit'] } },
      },
    },
    { $set: { amount: { $round: ['$amount', 2] } } },
    { $match: { amount: { $ne: 0 } } },
    { $lookup: { from: 'accountingentries', localField: '_id', foreignField: '_id', as: 'entryDoc' } },
    { $match: { 'entryDoc.0.status': { $in: [...VALID_STATUSES] } } },
    { $sort: { date: -1, _id: -1 } },
    { $limit: limit },
    { $project: { date: 1, label: 1, amount: 1, entryLabel: { $first: '$entryDoc.label' } } },
  ])
  return rows.map((row) => ({
    id: String(row._id),
    date: row.date.toISOString(),
    label: row.entryLabel || row.label,
    amount: round2(row.amount),
  }))
}

/**
 * Rentrées attendues : factures à échoir sous 60 jours. Une facture déjà en
 * retard n'y figure pas, sa date de paiement est inconnue ; une facture en
 * devise non plus, le solde est en euros.
 */
export function expectedReceipts(invoices: OpenInvoice[], now: Date) {
  const limit = new Date(now.getTime() + FORECAST_DAYS * DAY_MS).toISOString()
  return {
    until: limit,
    receipts: invoices
      .filter((invoice) => invoice.currency === 'EUR' && invoice.dueAt && !invoice.overdue && invoice.dueAt <= limit)
      .sort((a, b) => a.dueAt!.localeCompare(b.dueAt!))
      .map((invoice) => ({
        id: invoice.id,
        date: invoice.dueAt!,
        label: invoice.clientName ?? invoice.number,
        amount: invoice.remainingTtc,
      })),
  }
}
