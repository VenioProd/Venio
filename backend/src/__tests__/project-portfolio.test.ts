import { afterAll, beforeAll, describe, it, expect } from 'vitest'
import { buildPortfolioOverview, computeSignals, loadPercent } from '../lib/projectPortfolio.js'
import { parseBulkRequest, BULK_MAX_IDS } from '../lib/projectBulk.js'
import { sanitizeViewFilters, sanitizeViewName } from '../lib/projectViews.js'

import { Types } from 'mongoose'
import User from '../models/User.js'
import Project from '../models/Project.js'
import ProjectPhase from '../models/ProjectPhase.js'
import ActivityLog from '../models/ActivityLog.js'
import ProjectUpdate from '../models/ProjectUpdate.js'
import BillingDocument from '../models/BillingDocument.js'
import ProjectPayment from '../models/ProjectPayment.js'
import ChangeRequest from '../models/ChangeRequest.js'
import Task from '../models/Task.js'
import { setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const NOW = new Date('2026-11-01T12:00:00Z')
const days = (n: number) => new Date(NOW.getTime() + n * 86_400_000)
const base = { status: 'EN_COURS', tasksTotal: 10, tasksDone: 5, lastActivityAt: NOW }

describe('computeSignals', () => {
  it('signale un retard avec le nombre de jours et les actions associées', () => {
    const s = computeSignals({ ...base, endDate: days(-12) }, NOW)
    expect(s.overdueDays).toBe(12)
    expect(s.risks.find((r) => r.code === 'LATE')?.value).toBe(12)
    expect(s.urgency).toBeGreaterThanOrEqual(100)
    expect(s.actions).toEqual(expect.arrayContaining(['POSTPONE', 'REMIND_CLIENT', 'REASSIGN']))
  })

  it('un projet terminé n’est jamais en retard', () => {
    const s = computeSignals({ ...base, status: 'TERMINE', endDate: days(-30), billingStatus: 'FACTURE' }, NOW)
    expect(s.overdueDays).toBe(0)
    expect(s.risks).toEqual([])
  })

  it('calcule le budget consommé = facturé / budget et alerte au-delà de 100 %', () => {
    const s = computeSignals({ ...base, budgetAmount: 18000, amountInvoiced: 20160 }, NOW)
    expect(s.budgetPct).toBe(112)
    expect(s.risks.some((r) => r.code === 'BUDGET_OVER')).toBe(true)
    expect(computeSignals({ ...base, budgetAmount: 0, amountInvoiced: 10 }, NOW).budgetPct).toBeNull()
  })

  it('détecte un retard projeté quand l’avancement est loin derrière le temps écoulé', () => {
    const s = computeSignals({ ...base, tasksDone: 4, tasksTotal: 10, startDate: days(-27), endDate: days(3) }, NOW)
    expect(s.expectedProgress).toBe(90)
    expect(s.risks.map((r) => r.code)).toEqual(expect.arrayContaining(['PROJECTED_LATE', 'DUE_SOON']))
  })

  it('détecte l’inactivité à partir de 14 jours', () => {
    expect(computeSignals({ ...base, lastActivityAt: days(-16) }, NOW).risks.some((r) => r.code === 'STALE')).toBe(true)
    expect(computeSignals({ ...base, lastActivityAt: days(-5) }, NOW).risks.some((r) => r.code === 'STALE')).toBe(false)
  })

  it('un projet livré non facturé est à facturer', () => {
    const s = computeSignals({ ...base, status: 'TERMINE', billingStatus: 'NON_FACTURE' }, NOW)
    expect(s.risks.map((r) => r.code)).toEqual(['TO_BILL'])
    expect(s.actions).toEqual(['INVOICE', 'ARCHIVE'])
  })

  it('avancement sans tâche : 0 en cours, 100 terminé', () => {
    expect(computeSignals({ status: 'EN_COURS', tasksTotal: 0, tasksDone: 0 }, NOW).progress).toBe(0)
    expect(
      computeSignals({ status: 'TERMINE', tasksTotal: 0, tasksDone: 0, billingStatus: 'FACTURE' }, NOW).progress,
    ).toBe(100)
  })
})

describe('données du portefeuille', () => {
  let owner: InstanceType<typeof User>
  let client: InstanceType<typeof User>
  let nextProject = 0

  const overviewDate = new Date('2026-11-04T12:00:00Z')
  const createProject = (extra = {}) =>
    Project.create({ name: 'Projet ' + ++nextProject, client: client._id, createdAt: days(-10), ...extra })
  const itemFor = async (id: unknown) => {
    const { items } = await buildPortfolioOverview([String(id)], overviewDate, { billing: true, changeRequests: true })
    return items[0]!
  }

  beforeAll(async () => {
    await setupMongo()
    owner = await User.create({ name: 'Admin', email: 'admin@portfolio.test', passwordHash: 'x', role: 'ADMIN' })
    client = await User.create({ name: 'Client', email: 'client@portfolio.test', passwordHash: 'x', role: 'CLIENT' })
  })
  afterAll(teardownMongo)

  it('date la validation en attente à partir de la demande, même après une retouche de l’étape', async () => {
    const project = await createProject()
    const phase = await ProjectPhase.create({
      project: project._id,
      title: 'Recette',
      status: 'EN_ATTENTE_VALIDATION',
      requiresClientValidation: true,
      createdBy: owner._id,
    })
    await ActivityLog.create({
      project: project._id,
      actor: owner._id,
      action: 'PHASE_VALIDATION_REQUESTED',
      metadata: { phaseId: String(phase._id) },
      createdAt: days(-1),
    })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).toContain('CLIENT_VALIDATION_OVERDUE')
  })

  it('retire le signal d’absence après la publication d’une actualité client', async () => {
    const project = await createProject()
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).toContain('NO_CLIENT_UPDATE')
    await ProjectUpdate.create({
      project: project._id,
      title: 'Livraison à venir',
      createdBy: owner._id,
      createdAt: overviewDate,
    })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).not.toContain('NO_CLIENT_UPDATE')
  })

  it('borne les livraisons à la semaine civile de Paris', () => {
    const sundayEvening = new Date('2026-11-08T23:30:00Z')
    const parisMonday = new Date('2026-11-09T00:00:00Z')
    const parisLastSunday = new Date('2026-11-08T00:00:00Z')
    expect(computeSignals({ ...base, endDate: parisMonday }, sundayEvening).risks.map((risk) => risk.code)).toContain(
      'DELIVERY_THIS_WEEK',
    )
    expect(
      computeSignals({ ...base, endDate: parisLastSunday }, sundayEvening).risks.map((risk) => risk.code),
    ).not.toContain('DELIVERY_THIS_WEEK')
  })

  it('signale un vrai solde à encaisser pour un projet clôturé malgré son statut facturé', async () => {
    const project = await createProject({ status: 'TERMINE', billing: { billingStatus: 'FACTURE' } })
    const issued = {
      project: project._id,
      type: 'INVOICE' as const,
      total: 120,
      subtotal: 100,
      taxTotal: 20,
      client: client._id,
      createdBy: owner._id,
    }
    await BillingDocument.create({ ...issued, number: 'INV-PORTFOLIO-1', status: 'PAID' })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).not.toContain('OUTSTANDING_BALANCE')
    await BillingDocument.create({ ...issued, number: 'INV-PORTFOLIO-2', status: 'SENT' })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).toContain('OUTSTANDING_BALANCE')
  })

  it('ne solde une facture que par ses paiements et ses avoirs liés dans la même devise', async () => {
    const project = await createProject({ status: 'TERMINE', billing: { billingStatus: 'FACTURE' } })
    const issued = {
      project: project._id,
      type: 'INVOICE' as const,
      client: client._id,
      createdBy: owner._id,
      status: 'SENT' as const,
    }
    const invoice = await BillingDocument.create({ ...issued, number: 'INV-BALANCE', total: 100 })
    await BillingDocument.create({ ...issued, number: 'INV-INDEPENDENT', total: -100 })
    await BillingDocument.create({
      ...issued,
      number: 'INV-CREDIT-USD',
      creditedInvoice: invoice._id,
      currency: 'USD',
      total: -100,
    })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).toContain('OUTSTANDING_BALANCE')
    await BillingDocument.create({ ...issued, number: 'INV-CREDIT-EUR', creditedInvoice: invoice._id, total: -40 })
    await ProjectPayment.collection.insertOne({
      invoice: invoice._id,
      project: project._id,
      amountTtcCents: 6000,
      htCents: 5000,
      receivedAt: NOW,
      kind: 'PAYMENT',
      method: 'VIREMENT',
      entry: new Types.ObjectId(),
      source: 'MANUAL',
      idempotencyKey: 'portfolio-balance',
      requestHash: 'balance',
      createdBy: owner._id,
    })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).not.toContain('OUTSTANDING_BALANCE')
  })

  it('maintient le signal jusqu’à une réponse de l’équipe à une demande soumise', async () => {
    const project = await createProject()
    const request = await ChangeRequest.create({
      project: project._id,
      client: client._id,
      title: 'Ajustement',
      description: 'Merci de revoir le pied de page.',
      createdBy: client._id,
      createdByName: client.name,
      replies: [{ authorId: client._id, authorName: client.name, message: 'Avez-vous des nouvelles ?' }],
    })
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).toContain('UNANSWERED_CHANGE_REQUEST')
    await ChangeRequest.updateOne(
      { _id: request._id },
      {
        $push: { replies: { authorId: owner._id, authorName: owner.name, message: 'Nous regardons.' } },
      },
    )
    expect((await itemFor(project._id)).risks.map((risk) => risk.code)).not.toContain('UNANSWERED_CHANGE_REQUEST')
  })

  it('calcule l’avancement client depuis les étapes et la production depuis les tâches non archivées', async () => {
    const project = await createProject()
    const common = { project: project._id, createdBy: owner._id }
    await ProjectPhase.create([
      { ...common, title: 'Conception', status: 'TERMINEE' },
      { ...common, title: 'Recette' },
    ])
    await Task.create([
      { ...common, title: 'Intégration', status: 'VALIDE' },
      { ...common, title: 'Ancien test', isArchived: true },
    ])
    expect(await itemFor(project._id)).toMatchObject({ clientProgress: 50, progress: 100 })
  })
})

describe('loadPercent', () => {
  it('compare les heures ouvertes à deux semaines de capacité', () => {
    expect(loadPercent({ capacityHours: 35, openHours: 70 })).toBe(100)
    expect(loadPercent({ capacityHours: 35, openHours: 73.5 })).toBe(105)
    expect(loadPercent({ capacityHours: 0, openHours: 10 })).toBe(0)
  })
})

describe('parseBulkRequest', () => {
  const id = '65a1b2c3d4e5f6a7b8c9d0e1'
  it('accepte une demande valide et dédoublonne les ids', () => {
    const r = parseBulkRequest({ action: 'archive', ids: [id, id] })
    expect(r).toEqual({ request: { action: 'archive', ids: [id], value: null } })
  })
  it('refuse action inconnue, liste vide, id invalide et dépassement', () => {
    expect('error' in parseBulkRequest({ action: 'nuke', ids: [id] })).toBe(true)
    expect('error' in parseBulkRequest({ action: 'archive', ids: [] })).toBe(true)
    expect('error' in parseBulkRequest({ action: 'archive', ids: ['x'] })).toBe(true)
    const many = Array.from({ length: BULK_MAX_IDS + 1 }, (_, i) => i.toString(16).padStart(24, '0'))
    expect('error' in parseBulkRequest({ action: 'archive', ids: many })).toBe(true)
  })
  it('valide la valeur selon l’action', () => {
    expect('error' in parseBulkRequest({ action: 'set-status', ids: [id], value: 'NOPE' })).toBe(true)
    expect('error' in parseBulkRequest({ action: 'set-status', ids: [id], value: 'TERMINE' })).toBe(false)
    expect('error' in parseBulkRequest({ action: 'set-assignee', ids: [id], value: null })).toBe(false)
    expect('error' in parseBulkRequest({ action: 'set-assignee', ids: [id], value: 'zzz' })).toBe(true)
  })
})

describe('vues sauvegardées', () => {
  it('ne garde que les filtres connus et valides', () => {
    const f = sanitizeViewFilters({
      status: 'X',
      priority: 'HAUTE',
      risk: true,
      late: 'yes',
      q: '  lumen ',
      evil: 1,
      sort: 'zzz',
    })
    expect(f).toMatchObject({ status: '', priority: 'HAUTE', risk: true, late: false, q: 'lumen', sort: 'urgency' })
    expect(f).not.toHaveProperty('evil')
  })
  it('valide le nom', () => {
    expect(sanitizeViewName('  Mes retards ')).toBe('Mes retards')
    expect(sanitizeViewName('')).toBeNull()
    expect(sanitizeViewName('x'.repeat(61))).toBeNull()
  })
})
