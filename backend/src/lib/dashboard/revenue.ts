// ─────────────────────────────────────────────────────────────
// Chiffre d'affaires et encours : une seule définition pour tous les écrans
// de pilotage (vue business, vue super-admin, accueil).
//
// Définitions retenues
// ─────────────────────
// • CA facturé (HT) : somme des montants HT (`subtotal`) des factures
//   (`BillingDocument.type = 'INVOICE'`) sorties du brouillon et non annulées
//   (ISSUED, SENT, ACCEPTED, PARTIALLY_PAID, PAID), dont la date d'émission
//   (`issuedAt`) tombe dans la période [from, to[. Les avoirs sont des
//   factures à montant négatif rattachées à la facture d'origine
//   (`creditedInvoice`) : ils sont inclus et viennent donc en déduction.
//   Brouillons, annulées et devis ne comptent jamais.
// • CA encaissé (TTC) : somme des encaissements (`ProjectPayment`,
//   remboursements négatifs compris) reçus (`receivedAt`) dans la période.
// • Encours client (TTC) : pour chaque facture émise non soldée (ISSUED,
//   SENT, ACCEPTED, PARTIALLY_PAID, hors avoirs), total TTC moins les
//   encaissements déjà reçus. Une facture est « en retard » quand son
//   échéance (`dueAt`) est passée.
// • « Signé » (devis acceptés, propositions signées) n'est pas du CA : il
//   relève du pipeline et n'entre dans aucun de ces chiffres.
//
// Les périodes sont exprimées en heure de Paris (mois et année civils).
// L'objectif mensuel de CA (HT) vient du réglage de l'agence
// (`CompanySettings.monthlyRevenueTarget`), à défaut de la somme des
// objectifs commerciaux du mois (`SalesTarget`), sinon il n'y en a pas.
// ─────────────────────────────────────────────────────────────

import { toCents } from '../projectFinance/money.js'
import mongoose from 'mongoose'
import BillingDocument from '../../models/BillingDocument.js'
import ProjectPayment from '../../models/ProjectPayment.js'
import CompanySettings from '../../models/CompanySettings.js'
import SalesTarget from '../../models/SalesTarget.js'
import { parisParts, parisWallTimeToDate } from '../../automation/jobs/crmParisTime.js'

export const INVOICED_STATUSES = ['ISSUED', 'SENT', 'ACCEPTED', 'PARTIALLY_PAID', 'PAID'] as const
export const OUTSTANDING_STATUSES = ['ISSUED', 'SENT', 'ACCEPTED', 'PARTIALLY_PAID'] as const

const DAY_MS = 86_400_000

export type RevenuePeriodKey = 'month' | '7d' | '30d' | '90d' | 'ytd'

export interface RevenueWindow {
  key: RevenuePeriodKey
  from: Date
  to: Date
  /** Fenêtre précédente de même nature (comparaison). */
  previousFrom: Date
  previousTo: Date
  /** Nombre de mois (fractionnaire) couverts, pour proratiser l'objectif mensuel. */
  months: number
}

/** Projets lisibles par l'utilisateur ; `null` = tous. */
export type ProjectScope = string[] | null

function parisMonthStart(year: number, month: number): Date {
  // month : 1-12, débordements acceptés (13 → janvier suivant).
  const y = year + Math.floor((month - 1) / 12)
  const m = ((((month - 1) % 12) + 12) % 12) + 1
  return parisWallTimeToDate(y, m, 1, 0)
}

/** Clé de mois `YYYY-MM` à Paris. */
export function parisMonthKey(date: Date): string {
  const p = parisParts(date)
  return `${p.year}-${String(p.month).padStart(2, '0')}`
}

/**
 * Fenêtre d'une période de pilotage.
 * - `month` : mois civil en cours à Paris, du 1er à maintenant ; comparé au mois précédent entier.
 * - `ytd` : année civile en cours à Paris ; comparée à la même portion de l'année précédente.
 * - `7d` / `30d` / `90d` : jours glissants ; comparés à la fenêtre de même durée juste avant.
 */
export function revenueWindow(key: RevenuePeriodKey, now: Date = new Date()): RevenueWindow {
  const p = parisParts(now)
  if (key === 'month') {
    const from = parisMonthStart(p.year, p.month)
    const previousFrom = parisMonthStart(p.year, p.month - 1)
    const nextStart = parisMonthStart(p.year, p.month + 1)
    return {
      key,
      from,
      to: now,
      previousFrom,
      previousTo: from,
      months: (now.getTime() - from.getTime()) / (nextStart.getTime() - from.getTime()),
    }
  }
  if (key === 'ytd') {
    const from = parisMonthStart(p.year, 1)
    const previousFrom = parisMonthStart(p.year - 1, 1)
    const elapsed = now.getTime() - from.getTime()
    const nextStart = parisMonthStart(p.year, p.month + 1)
    const monthStart = parisMonthStart(p.year, p.month)
    return {
      key,
      from,
      to: now,
      previousFrom,
      previousTo: new Date(previousFrom.getTime() + elapsed),
      months: p.month - 1 + (now.getTime() - monthStart.getTime()) / (nextStart.getTime() - monthStart.getTime()),
    }
  }
  const days = key === '7d' ? 7 : key === '90d' ? 90 : 30
  const from = new Date(now.getTime() - days * DAY_MS)
  return {
    key,
    from,
    to: now,
    previousFrom: new Date(now.getTime() - 2 * days * DAY_MS),
    previousTo: from,
    months: (days * 12) / 365,
  }
}

function projectMatch(scope: ProjectScope): Record<string, unknown> {
  if (scope === null) return {}
  return { project: { $in: scope.map((id) => new mongoose.Types.ObjectId(id)) } }
}

const round2 = (n: number) => Math.round(n * 100) / 100

/** CA facturé HT sur [from, to[ (avoirs déduits). */
export async function invoicedRevenueHt(from: Date, to: Date, scope: ProjectScope = null): Promise<number> {
  const [row] = await BillingDocument.aggregate<{ total: number }>([
    {
      $match: {
        ...projectMatch(scope),
        type: 'INVOICE',
        currency: { $in: [/^EUR$/i, null] },
        status: { $in: [...INVOICED_STATUSES] },
        issuedAt: { $gte: from, $lt: to },
      },
    },
    { $group: { _id: null, total: { $sum: '$subtotal' } } },
  ])
  return round2(row?.total ?? 0)
}

/** CA encaissé TTC sur [from, to[ (remboursements déduits). */
export async function collectedRevenueTtc(from: Date, to: Date, scope: ProjectScope = null): Promise<number> {
  const [row] = await ProjectPayment.aggregate<{ cents: number }>([
    { $match: { ...projectMatch(scope), receivedAt: { $gte: from, $lt: to } } },
    { $group: { _id: null, cents: { $sum: '$amountTtcCents' } } },
  ])
  return (row?.cents ?? 0) / 100
}

/** CA facturé HT par mois civil (Paris), des `months` derniers mois, mois en cours compris. */
export async function monthlyInvoicedTrend(
  months: number,
  now: Date = new Date(),
  scope: ProjectScope = null,
): Promise<Array<{ year: number; month: number; total: number }>> {
  const p = parisParts(now)
  const slots = Array.from({ length: months }, (_, index) => {
    const offset = months - 1 - index
    const from = parisMonthStart(p.year, p.month - offset)
    const to = offset === 0 ? now : parisMonthStart(p.year, p.month - offset + 1)
    return { from, to, parts: parisParts(from) }
  })
  const totals = await Promise.all(slots.map((slot) => invoicedRevenueHt(slot.from, slot.to, scope)))
  return slots.map((slot, i) => ({ year: slot.parts.year, month: slot.parts.month, total: totals[i] }))
}

export interface RevenueObjective {
  /** Objectif mensuel HT. */
  monthly: number
  source: 'SETTINGS' | 'SALES_TARGETS'
}

/** Objectif mensuel de CA HT, ou `null` s'il n'a jamais été défini. */
export async function getMonthlyRevenueObjective(now: Date = new Date()): Promise<RevenueObjective | null> {
  const settings = await CompanySettings.findOne({ singletonKey: 'MAIN' }).select('monthlyRevenueTarget').lean()
  const configured = (settings as { monthlyRevenueTarget?: number | null } | null)?.monthlyRevenueTarget
  if (typeof configured === 'number' && Number.isFinite(configured) && configured > 0) {
    return { monthly: configured, source: 'SETTINGS' }
  }
  const [row] = await SalesTarget.aggregate<{ total: number }>([
    { $match: { month: parisMonthKey(now) } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ])
  if (row && row.total > 0) return { monthly: round2(row.total), source: 'SALES_TARGETS' }
  return null
}

/** Objectif proratisé à la durée de la fenêtre. */
export function objectiveForWindow(monthly: number, window: RevenueWindow): number {
  return Math.round(monthly * window.months)
}

/** Résumé du CA d'une période, avec sa définition, prêt à renvoyer à l'écran. */
export interface RevenueSummary {
  period: RevenuePeriodKey
  from: string
  to: string
  invoicedHt: number
  previousInvoicedHt: number
  collectedTtc: number
  objective: { target: number; monthly: number; source: RevenueObjective['source'] } | null
  definition: string
}

export const REVENUE_DEFINITION =
  'CA facturé HT en EUR : factures émises (hors brouillons et annulées), avoirs déduits, datées de la période (heure de Paris).'

export async function revenueSummary(
  key: RevenuePeriodKey,
  now: Date = new Date(),
  scope: ProjectScope = null,
): Promise<RevenueSummary> {
  const window = revenueWindow(key, now)
  const [invoicedHt, previousInvoicedHt, collectedTtc, objective] = await Promise.all([
    invoicedRevenueHt(window.from, window.to, scope),
    invoicedRevenueHt(window.previousFrom, window.previousTo, scope),
    collectedRevenueTtc(window.from, window.to, scope),
    // L'objectif est celui de l'agence : il n'a de sens que sur le périmètre complet.
    scope === null ? getMonthlyRevenueObjective(now) : Promise.resolve(null),
  ])
  return {
    period: key,
    from: window.from.toISOString(),
    to: window.to.toISOString(),
    invoicedHt,
    previousInvoicedHt,
    collectedTtc,
    objective: objective
      ? { target: objectiveForWindow(objective.monthly, window), monthly: objective.monthly, source: objective.source }
      : null,
    definition: REVENUE_DEFINITION,
  }
}

// ── Encours et impayés ────────────────────────────────────────

export interface OverdueInvoice {
  id: string
  number: string
  projectId: string
  clientName: string | null
  dueAt: string
  remainingTtc: number
  currency: string
  daysLate: number
}

export interface ReceivablesSummary {
  /** Reste dû TTC, en euros, sur les factures émises non soldées. */
  outstandingTtc: number
  outstandingCount: number
  /** Reste dû dans les autres devises. */
  others: { currency: string; total: number; overdue: number }[]
  /** Part échue (échéance passée). */
  overdueTtc: number
  overdueCount: number
  /** Retard moyen (jours), pondéré par facture, sur les factures échues. */
  averageDaysLate: number
  /** Les plus gros retards (montant restant dû décroissant). */
  topOverdue: OverdueInvoice[]
  generatedAt: string
}

interface ReceivableRow {
  _id: mongoose.Types.ObjectId
  number: string
  project: mongoose.Types.ObjectId
  dueAt: Date | null
  total: number
  currency?: string | null
  /** Totaux des avoirs émis, négatifs. */
  credits: number[]
  receivedCents: number
  payerName?: string | null
  clientName?: string | null
}

/** Facture émise non soldée, avec son reste dû. */
export interface OpenInvoice {
  id: string
  number: string
  projectId: string
  /** Celui qui doit payer : le payeur de la facture, sinon le client du projet. */
  clientName: string | null
  dueAt: string | null
  remainingTtc: number
  currency: string
  /** 0 tant que l'échéance n'est pas passée. */
  daysLate: number
  overdue: boolean
}

/** Factures émises non soldées, reste dû après avoirs et encaissements (comme `invoicePaymentBalance`). */
export async function openInvoices(now: Date = new Date(), scope: ProjectScope = null): Promise<OpenInvoice[]> {
  const rows = await BillingDocument.aggregate<ReceivableRow>([
    {
      $match: {
        ...projectMatch(scope),
        type: 'INVOICE',
        status: { $in: [...OUTSTANDING_STATUSES] },
        creditedInvoice: null,
        total: { $gt: 0 },
      },
    },
    {
      $lookup: {
        from: ProjectPayment.collection.name,
        localField: '_id',
        foreignField: 'invoice',
        as: 'payments',
      },
    },
    {
      $lookup: {
        from: BillingDocument.collection.name,
        localField: '_id',
        foreignField: 'creditedInvoice',
        pipeline: [{ $match: { status: { $nin: ['DRAFT', 'CANCELLED'] } } }, { $project: { total: 1 } }],
        as: 'credits',
      },
    },
    { $set: { debtor: { $ifNull: ['$payer.user', '$client'] } } },
    { $lookup: { from: 'users', localField: 'debtor', foreignField: '_id', as: 'clientDoc' } },
    { $lookup: { from: 'subsidiaries', localField: 'payer.subsidiary', foreignField: '_id', as: 'subsidiaryDoc' } },
    {
      $project: {
        number: 1,
        project: 1,
        dueAt: 1,
        total: 1,
        currency: 1,
        credits: '$credits.total',
        receivedCents: { $sum: '$payments.amountTtcCents' },
        payerName: { $ifNull: ['$payer.billingContact.name', { $first: '$subsidiaryDoc.name' }] },
        clientName: { $first: '$clientDoc.name' },
      },
    },
  ])

  return rows.flatMap((row) => {
    const remainingCents =
      [row.total, ...row.credits].reduce((sum, amount) => sum + toCents(amount), 0) - row.receivedCents
    if (remainingCents <= 0) return []
    const overdue = !!row.dueAt && row.dueAt.getTime() < now.getTime()
    return [
      {
        id: String(row._id),
        number: row.number,
        projectId: String(row.project),
        clientName: row.payerName || row.clientName || null,
        dueAt: row.dueAt ? row.dueAt.toISOString() : null,
        remainingTtc: remainingCents / 100,
        currency: (row.currency || 'EUR').toUpperCase(),
        daysLate: overdue ? Math.floor((now.getTime() - row.dueAt!.getTime()) / DAY_MS) : 0,
        overdue,
      },
    ]
  })
}

/** Somme en centimes, pour ne pas cumuler les erreurs d'arrondi. */
export function sumRemaining(invoices: Pick<OpenInvoice, 'remainingTtc'>[]): number {
  return invoices.reduce((sum, invoice) => sum + Math.round(invoice.remainingTtc * 100), 0) / 100
}

/** Reste dû en euros, puis dans chaque autre devise : ces montants ne s'additionnent pas. */
export function remainingTotals(invoices: OpenInvoice[]) {
  const totalsOf = (currency: string) => {
    const own = invoices.filter((invoice) => invoice.currency === currency)
    return { total: sumRemaining(own), overdue: sumRemaining(own.filter((invoice) => invoice.overdue)) }
  }
  const currencies = [...new Set(invoices.map((invoice) => invoice.currency))].filter((currency) => currency !== 'EUR')
  return { ...totalsOf('EUR'), others: currencies.map((currency) => ({ currency, ...totalsOf(currency) })) }
}

export async function receivablesSummary(
  now: Date = new Date(),
  scope: ProjectScope = null,
  topLimit = 5,
): Promise<ReceivablesSummary> {
  const invoices = await openInvoices(now, scope)
  const { total, overdue: overdueTotal, others } = remainingTotals(invoices)
  // Sans taux de change, les euros passent d'abord : 1 000 yens ne dépassent pas 950 €.
  const euroFirst = (a: OpenInvoice, b: OpenInvoice) => Number(b.currency === 'EUR') - Number(a.currency === 'EUR')
  const overdue = invoices
    .filter((invoice) => invoice.overdue)
    .sort((a, b) => euroFirst(a, b) || b.remainingTtc - a.remainingTtc || b.daysLate - a.daysLate)
  const lateDaysSum = overdue.reduce((sum, invoice) => sum + invoice.daysLate, 0)
  return {
    outstandingTtc: total,
    outstandingCount: invoices.length,
    overdueTtc: overdueTotal,
    overdueCount: overdue.length,
    others,
    averageDaysLate: overdue.length ? Math.round(lateDaysSum / overdue.length) : 0,
    topOverdue: overdue
      .slice(0, topLimit)
      .map(({ id, number, projectId, clientName, dueAt, remainingTtc, currency, daysLate }) => ({
        id,
        number,
        projectId,
        clientName,
        dueAt: dueAt!,
        remainingTtc,
        currency,
        daysLate,
      })),
    generatedAt: now.toISOString(),
  }
}
