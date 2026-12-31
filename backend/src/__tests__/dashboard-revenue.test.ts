import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import mongoose from 'mongoose'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import BillingDocument from '../models/BillingDocument.js'
import ProjectPayment from '../models/ProjectPayment.js'
import CompanySettings from '../models/CompanySettings.js'
import SalesTarget from '../models/SalesTarget.js'
import User from '../models/User.js'
import {
  collectedRevenueTtc,
  getMonthlyRevenueObjective,
  invoicedRevenueHt,
  objectiveForWindow,
  openInvoices,
  receivablesSummary,
  revenueSummary,
  revenueWindow,
} from '../lib/dashboard/revenue.js'

/**
 * Une seule définition du CA pour tous les tableaux de bord (audit centre de
 * contrôle DASH-01, DASH-02, DASH-03, DASH-06, DASH-10).
 */
const state = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!state.user) return res.sendStatus(401)
    req.user = state.user
    next()
  },
}))

const oid = () => new mongoose.Types.ObjectId()
const project = oid()
const otherProject = oid()
const creator = oid()
let client: mongoose.Types.ObjectId
let seq = 0

async function invoice(fields: {
  status: import('../types/enums.js').BillingDocumentStatus
  subtotal: number
  total?: number
  issuedAt?: Date | null
  currency?: string
  dueAt?: Date | null
  type?: 'INVOICE' | 'QUOTE'
  creditedInvoice?: mongoose.Types.ObjectId | null
  project?: mongoose.Types.ObjectId
}) {
  seq++
  return BillingDocument.create({
    type: fields.type ?? 'INVOICE',
    number: `F-${seq}`,
    project: fields.project ?? project,
    client,
    createdBy: creator,
    status: fields.status,
    currency: fields.currency,
    subtotal: fields.subtotal,
    taxTotal: (fields.total ?? fields.subtotal * 1.2) - fields.subtotal,
    total: fields.total ?? fields.subtotal * 1.2,
    issuedAt: fields.issuedAt === undefined ? new Date('2026-12-03T10:00:00Z') : fields.issuedAt,
    dueAt: fields.dueAt ?? null,
    creditedInvoice: fields.creditedInvoice ?? null,
  })
}

async function payment(invoiceId: mongoose.Types.ObjectId, amountTtcCents: number, receivedAt: Date) {
  seq++
  await ProjectPayment.collection.insertOne({
    project,
    invoice: invoiceId,
    kind: amountTtcCents > 0 ? 'PAYMENT' : 'REFUND',
    amountTtcCents,
    htCents: Math.round(amountTtcCents / 1.2),
    method: 'VIREMENT',
    receivedAt,
    entry: oid(),
    source: 'MANUAL',
    idempotencyKey: `pay-${seq}`,
    requestHash: 'h',
    createdBy: creator,
  })
}

const NOW = new Date('2026-12-07T10:00:00Z')
let app: Express

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/dashboard', (await import('../routes/admin/dashboard.js')).default)
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  state.user = null
  client = (await User.create({ role: 'CLIENT', name: 'Client SA', email: 'client@rev.test', passwordHash: 'x' }))._id
})

describe('revenueWindow (heure de Paris)', () => {
  it('le mois en cours commence le 1er à minuit, heure de Paris', () => {
    const w = revenueWindow('month', NOW)
    expect(w.from.toISOString()).toBe('2026-11-30T23:00:00.000Z')
    expect(w.previousFrom.toISOString()).toBe('2026-10-31T23:00:00.000Z')
    expect(w.previousTo).toEqual(w.from)
    expect(w.months).toBeGreaterThan(0.2)
    expect(w.months).toBeLessThan(0.25)
  })

  it('YTD part du 1er janvier, heure de Paris, et proratise l’objectif', () => {
    const w = revenueWindow('ytd', NOW)
    expect(w.from.toISOString()).toBe('2025-12-31T23:00:00.000Z')
    expect(w.months).toBeGreaterThan(11)
    expect(w.months).toBeLessThan(12)
    expect(objectiveForWindow(10000, w)).toBe(Math.round(10000 * w.months))
  })

  it('30 j glissants : objectif proratisé sur 30 jours', () => {
    const w = revenueWindow('30d', NOW)
    expect(NOW.getTime() - w.from.getTime()).toBe(30 * 86_400_000)
    expect(objectiveForWindow(36500, w)).toBe(36000)
  })
})

describe('CA facturé HT', () => {
  it('compte les factures émises de la période en HT, avoirs déduits', async () => {
    const issued = await invoice({ status: 'ISSUED', subtotal: 1000 })
    await invoice({ status: 'SENT', subtotal: 500 })
    await invoice({ status: 'PAID', subtotal: 250 })
    await invoice({ status: 'PARTIALLY_PAID', subtotal: 100 })
    await invoice({ status: 'ISSUED', subtotal: -200, creditedInvoice: issued._id })
    // Exclus : brouillon, annulée, devis, hors période.
    await invoice({ status: 'DRAFT', subtotal: 9000, issuedAt: null })
    await invoice({ status: 'CANCELLED', subtotal: 9000 })
    await invoice({ type: 'QUOTE', status: 'ACCEPTED', subtotal: 9000 })
    await invoice({ status: 'PAID', subtotal: 9000, issuedAt: new Date('2026-11-30T22:59:00Z') })

    const w = revenueWindow('month', NOW)
    expect(await invoicedRevenueHt(w.from, w.to)).toBe(1650)
    expect(await invoicedRevenueHt(w.previousFrom, w.previousTo)).toBe(9000)
  })

  it('limite le CA affiché en euros aux factures en EUR', async () => {
    const current = await invoice({ status: 'ISSUED', subtotal: 1000, currency: 'eur' })
    expect(current.currency).toBe('EUR')
    const legacy = await invoice({ status: 'ISSUED', subtotal: 500, currency: 'EUR' })
    await BillingDocument.collection.updateOne({ _id: legacy._id }, { $set: { currency: 'eUr' } })
    await invoice({ status: 'ISSUED', subtotal: 1000, currency: 'usd' })
    const w = revenueWindow('month', NOW)
    expect(await invoicedRevenueHt(w.from, w.to)).toBe(1500)
  })

  it('respecte le périmètre de projets lisibles', async () => {
    await invoice({ status: 'ISSUED', subtotal: 1000 })
    await invoice({ status: 'ISSUED', subtotal: 400, project: otherProject })
    const w = revenueWindow('month', NOW)
    expect(await invoicedRevenueHt(w.from, w.to, [String(otherProject)])).toBe(400)
    expect(await invoicedRevenueHt(w.from, w.to, [])).toBe(0)
  })
})

describe('CA encaissé TTC', () => {
  it('somme les encaissements de la période, remboursements déduits', async () => {
    const inv = await invoice({ status: 'PARTIALLY_PAID', subtotal: 1000 })
    await payment(inv._id, 60000, new Date('2026-12-02T09:00:00Z'))
    await payment(inv._id, -10000, new Date('2026-12-04T09:00:00Z'))
    await payment(inv._id, 30000, new Date('2026-11-20T09:00:00Z'))
    const w = revenueWindow('month', NOW)
    expect(await collectedRevenueTtc(w.from, w.to)).toBe(500)
  })
})

describe('encours et impayés', () => {
  it('reste dû TTC, part échue, retard moyen et plus gros retards', async () => {
    const late = await invoice({ status: 'PARTIALLY_PAID', subtotal: 1000, dueAt: new Date('2026-11-27T10:00:00Z') })
    await payment(late._id, 20000, new Date('2026-11-28T10:00:00Z'))
    await invoice({ status: 'SENT', subtotal: 100, dueAt: new Date('2026-12-04T10:00:00Z') })
    await invoice({ status: 'ISSUED', subtotal: 500, dueAt: new Date('2027-01-06T10:00:00Z') })
    // Exclus : payée, annulée, brouillon. L'avoir (120 € TTC) vient en déduction de la facture en retard.
    await invoice({ status: 'PAID', subtotal: 700, dueAt: new Date('2026-11-01T10:00:00Z') })
    await invoice({ status: 'CANCELLED', subtotal: 700, dueAt: new Date('2026-11-01T10:00:00Z') })
    await invoice({ status: 'DRAFT', subtotal: 700, issuedAt: null })
    await invoice({ status: 'ISSUED', subtotal: -100, creditedInvoice: late._id })

    const r = await receivablesSummary(NOW)
    expect(r.outstandingCount).toBe(3)
    expect(r.outstandingTtc).toBe(880 + 120 + 600)
    expect(r.overdueCount).toBe(2)
    expect(r.overdueTtc).toBe(1000)
    expect(r.averageDaysLate).toBe(Math.round((10 + 3) / 2))
    expect(r.topOverdue.map((i) => i.remainingTtc)).toEqual([880, 120])
    expect(r.topOverdue[0]).toMatchObject({ number: late.number, clientName: 'Client SA', daysLate: 10 })
  })
})

describe('factures ouvertes', () => {
  it('déduit les avoirs émis, garde la devise et nomme le payeur', async () => {
    const soldee = await invoice({ status: 'ISSUED', subtotal: 1000 })
    await invoice({ status: 'ISSUED', subtotal: -1000, creditedInvoice: soldee._id })
    const entamee = await invoice({ status: 'ISSUED', subtotal: 100 })
    await invoice({ status: 'ISSUED', subtotal: -10, creditedInvoice: entamee._id })
    await invoice({ status: 'DRAFT', subtotal: -50, creditedInvoice: entamee._id })
    const dollars = await invoice({ status: 'ISSUED', subtotal: 200, currency: 'USD' })
    await BillingDocument.updateOne(
      { _id: dollars._id },
      { payer: { payerId: oid(), kind: 'THIRD_PARTY', billingContact: { name: 'Payeur tiers' } } },
    )

    const open = await openInvoices(NOW)
    expect(open).toHaveLength(2)
    expect(open.find((row) => row.id === String(entamee._id))).toMatchObject({
      remainingTtc: 108,
      currency: 'EUR',
      clientName: 'Client SA',
    })
    expect(open.find((row) => row.id === String(dollars._id))).toMatchObject({
      remainingTtc: 240,
      currency: 'USD',
      clientName: 'Payeur tiers',
    })
    // Une facture en dollars reste suivie, sans entrer dans le total en euros.
    expect(await receivablesSummary(NOW)).toMatchObject({
      outstandingTtc: 108,
      outstandingCount: 2,
      others: [{ currency: 'USD', total: 240, overdue: 0 }],
    })
  })
})

describe('objectif de CA', () => {
  it('réglage agence, sinon objectifs commerciaux du mois, sinon aucun', async () => {
    expect(await getMonthlyRevenueObjective(NOW)).toBeNull()

    await SalesTarget.create({ user: oid(), month: '2026-12', amount: 20000, updatedBy: creator })
    await SalesTarget.create({ user: oid(), month: '2026-12', amount: 15000, updatedBy: creator })
    await SalesTarget.create({ user: oid(), month: '2026-11', amount: 99999, updatedBy: creator })
    expect(await getMonthlyRevenueObjective(NOW)).toEqual({ monthly: 35000, source: 'SALES_TARGETS' })

    await CompanySettings.create({ singletonKey: 'MAIN', monthlyRevenueTarget: 50000 })
    expect(await getMonthlyRevenueObjective(NOW)).toEqual({ monthly: 50000, source: 'SETTINGS' })
  })

  it('le résumé porte période, définition et objectif proratisé', async () => {
    await CompanySettings.create({ singletonKey: 'MAIN', monthlyRevenueTarget: 36500 })
    await invoice({ status: 'ISSUED', subtotal: 1000 })
    const summary = await revenueSummary('30d', NOW)
    expect(summary.invoicedHt).toBe(1000)
    expect(summary.objective).toEqual({ target: 36000, monthly: 36500, source: 'SETTINGS' })
    expect(summary.definition).toMatch(/HT/)
    // Périmètre restreint : pas d'objectif d'agence.
    expect((await revenueSummary('month', NOW, [String(project)])).objective).toBeNull()
  })
})

describe('GET /api/admin/dashboard : CA visible des rôles view_billing', () => {
  async function actAs(role: import('../types/enums.js').UserRole) {
    const user = await User.create({ role, name: role, email: `${role.toLowerCase()}@rev.test`, passwordHash: 'x' })
    state.user = { id: String(user._id), role, name: role, email: user.email } as Request['user']
  }

  it.each(['ADMIN', 'COMPTABLE'])('%s reçoit le CA du mois, son encours et sa définition', async (role) => {
    await invoice({ status: 'ISSUED', subtotal: 1000, issuedAt: new Date(), dueAt: new Date(Date.now() - 86_400_000) })
    await invoice({
      status: 'ISSUED',
      subtotal: 5000,
      issuedAt: new Date('2020-01-15T10:00:00Z'),
      dueAt: new Date('2020-02-15T10:00:00Z'),
    })
    await actAs(role as import('../types/enums.js').UserRole)
    const res = await request(app).get('/dashboard')
    expect(res.status).toBe(200)
    expect(res.body.totalRevenue).toBe(1000)
    expect(res.body.revenue).toMatchObject({ period: 'month', invoicedHt: 1000 })
    expect(res.body.receivables).toMatchObject({ overdueCount: 2, overdueTtc: 7200 })
  })

  it('un rôle sans view_billing ne reçoit aucun montant', async () => {
    await invoice({ status: 'ISSUED', subtotal: 1000, issuedAt: new Date() })
    await actAs('RH')
    const res = await request(app).get('/dashboard')
    expect(res.status).toBe(200)
    expect(res.body.totalRevenue).toBeNull()
    expect(res.body.revenue).toBeNull()
    expect(res.body.receivables).toBeNull()
  })

  it('la vue super-admin calcule le même CA, son objectif et les voyants réels', async () => {
    await CompanySettings.create({ singletonKey: 'MAIN', monthlyRevenueTarget: 30000 })
    await invoice({ status: 'ISSUED', subtotal: 1000, issuedAt: new Date() })
    await actAs('SUPER_ADMIN')
    const res = await request(app).get('/dashboard/super?period=30d')
    expect(res.status).toBe(200)
    expect(res.body.kpis.ca.value).toBe(1000)
    expect(res.body.kpis.ca.objective.target).toBe(objectiveForWindow(30000, revenueWindow('30d')))
    const ids = (res.body.pulseChecks as Array<{ id: string }>).map((c) => c.id)
    expect(ids).toContain('backup-success')
    // Aucun critère Qualiopi en base : pas de voyant factice.
    expect(ids).not.toContain('qualiopi-compliant')
  })
})
