import mongoose from 'mongoose'
import Project from '../models/Project.js'
import ProjectPhase from '../models/ProjectPhase.js'
import Task from '../models/Task.js'
import ProjectUpdate from '../models/ProjectUpdate.js'
import User from '../models/User.js'
import type { IProject } from '../types/models/index.js'
import ActivityLog from '../models/ActivityLog.js'
import BillingDocument from '../models/BillingDocument.js'
import ChangeRequest from '../models/ChangeRequest.js'
import ProjectPayment from '../models/ProjectPayment.js'
import { ADMIN_ROLES } from './permissions.js'
import { toCents } from './projectFinance/money.js'

/**
 * Vue d'ensemble du portefeuille projets : signaux de risque par projet,
 * file « À traiter », échéances, budget consommé et charge d'équipe.
 * Tout est calculé à la lecture : aucune donnée de plus à maintenir.
 */

const DAY = 86_400_000
const PARIS_DATE = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' })
const STALE_DAYS = 14
const QUEUE_MIN_URGENCY = 30
const PROJECTED_GAP_POINTS = 25
const DEFAULT_TASK_HOURS = 4
const LOAD_WINDOW_DAYS = 14
const OPEN_TASK_STATUSES = ['A_FAIRE', 'EN_COURS', 'EN_REVIEW', 'A_MODIFIER', 'NON_VALIDE'] as const

interface ProgressCounts {
  total: number
  done: number
}

export function computeClientProgress(
  project: Pick<IProject, 'status' | 'progressMode' | 'progressManualPercent'>,
  phases?: ProgressCounts,
  tasks?: ProgressCounts,
): number | null {
  if (project.status === 'TERMINE') return 100
  if (project.progressMode === 'MANUAL') return project.progressManualPercent ?? 0
  const counts = phases?.total ? phases : tasks
  return counts?.total ? Math.round((counts.done / counts.total) * 100) : null
}

export async function loadProjectPhaseCounts(ids: mongoose.Types.ObjectId[]) {
  const stats = await ProjectPhase.aggregate<ProgressCounts & { _id: mongoose.Types.ObjectId }>([
    { $match: { project: { $in: ids } } },
    {
      $group: {
        _id: '$project',
        total: { $sum: 1 },
        done: { $sum: { $cond: [{ $eq: ['$status', 'TERMINEE'] }, 1, 0] } },
      },
    },
  ])
  return new Map(stats.map((stat) => [String(stat._id), stat]))
}

export async function loadProjectTaskCounts(ids: mongoose.Types.ObjectId[]) {
  const stats = await Task.aggregate<ProgressCounts & { _id: mongoose.Types.ObjectId; lastTask: Date }>([
    { $match: { project: { $in: ids }, isArchived: { $ne: true } } },
    {
      $group: {
        _id: '$project',
        total: { $sum: 1 },
        done: { $sum: { $cond: [{ $in: ['$status', ['TERMINE', 'VALIDE']] }, 1, 0] } },
        lastTask: { $max: '$updatedAt' },
      },
    },
  ])
  return new Map(stats.map((stat) => [String(stat._id), stat]))
}

export type RiskCode =
  | 'LATE'
  | 'BUDGET_OVER'
  | 'PROJECTED_LATE'
  | 'DUE_SOON'
  | 'STALE'
  | 'TO_BILL'
  | 'WAITING_CLIENT'
  | 'CLIENT_VALIDATION_OVERDUE'
  | 'NO_CLIENT_UPDATE'
  | 'DELIVERY_THIS_WEEK'
  | 'OUTSTANDING_BALANCE'
  | 'UNANSWERED_CHANGE_REQUEST'
export type ProjectAction = 'POSTPONE' | 'REMIND_CLIENT' | 'REASSIGN' | 'RESUME' | 'INVOICE' | 'ARCHIVE'

export interface ProjectSignalsInput {
  status: string
  startDate?: Date | null
  endDate?: Date | null
  updatedAt?: Date | null
  budgetAmount?: number | null
  amountInvoiced?: number | null
  billingStatus?: string | null
  tasksTotal: number
  tasksDone: number
  lastActivityAt?: Date | null
  waitingSince?: Date
  lastClientUpdateAt?: Date
  deliveredAt?: Date | null
  hasOutstandingBalance?: boolean
  unansweredChangeRequest?: boolean
}

export interface Risk {
  code: RiskCode
  /** Nombre de jours (retard, inactivité) ou pourcentage (budget, avancement attendu). */
  value: number | null
}

export interface ProjectSignals {
  progress: number
  expectedProgress: number | null
  daysToDue: number | null
  overdueDays: number
  budgetPct: number | null
  staleDays: number
  lastActivityAt: Date | null
  risks: Risk[]
  urgency: number
  actions: ProjectAction[]
}

function parisCalendarDay(date: Date): Date {
  return new Date(PARIS_DATE.format(date) + 'T00:00:00Z')
}

function isThisWeek(date: Date, now: Date): boolean {
  const today = parisCalendarDay(now)
  const monday = today.getTime() - ((today.getUTCDay() + 6) % 7) * DAY
  const due = parisCalendarDay(date).getTime()
  return due >= monday && due < monday + 7 * DAY
}

export function computeSignals(input: ProjectSignalsInput, now: Date = new Date()): ProjectSignals {
  const active = input.status !== 'TERMINE'
  const progress =
    input.tasksTotal > 0 ? Math.round((input.tasksDone / input.tasksTotal) * 100) : input.status === 'TERMINE' ? 100 : 0

  const due = input.endDate ? new Date(input.endDate) : null
  const daysToDue = due ? Math.ceil((due.getTime() - now.getTime()) / DAY) : null
  const overdueDays = active && daysToDue !== null && daysToDue < 0 ? -daysToDue : 0

  let expectedProgress: number | null = null
  if (input.startDate && due && due > input.startDate) {
    const span = due.getTime() - new Date(input.startDate).getTime()
    expectedProgress = Math.max(
      0,
      Math.min(100, Math.round(((now.getTime() - new Date(input.startDate).getTime()) / span) * 100)),
    )
  }

  const budgetPct =
    input.budgetAmount && input.budgetAmount > 0 && input.amountInvoiced != null
      ? Math.round((input.amountInvoiced / input.budgetAmount) * 100)
      : null

  const lastActivityAt = input.lastActivityAt ?? input.updatedAt ?? null
  const staleDays = lastActivityAt
    ? Math.max(0, Math.floor((now.getTime() - new Date(lastActivityAt).getTime()) / DAY))
    : 0

  const risks: Risk[] = []
  if (overdueDays > 0) risks.push({ code: 'LATE', value: overdueDays })
  if (active && budgetPct !== null && budgetPct > 100) risks.push({ code: 'BUDGET_OVER', value: budgetPct })
  if (
    active &&
    overdueDays === 0 &&
    expectedProgress !== null &&
    daysToDue !== null &&
    daysToDue <= LOAD_WINDOW_DAYS &&
    expectedProgress - progress >= PROJECTED_GAP_POINTS
  ) {
    risks.push({ code: 'PROJECTED_LATE', value: expectedProgress })
  }
  if (active && daysToDue !== null && daysToDue >= 0 && daysToDue <= 3)
    risks.push({ code: 'DUE_SOON', value: daysToDue })
  if (active && staleDays >= STALE_DAYS) risks.push({ code: 'STALE', value: staleDays })
  if (input.status === 'EN_ATTENTE') risks.push({ code: 'WAITING_CLIENT', value: null })
  if (input.status === 'TERMINE' && input.billingStatus !== undefined && input.billingStatus !== 'FACTURE')
    risks.push({ code: 'TO_BILL', value: null })

  if (active && input.waitingSince && now.getTime() - input.waitingSince.getTime() > 3 * DAY) {
    risks.push({ code: 'CLIENT_VALIDATION_OVERDUE', value: null })
  }
  if (active && input.lastClientUpdateAt && now.getTime() - input.lastClientUpdateAt.getTime() >= 7 * DAY) {
    risks.push({ code: 'NO_CLIENT_UPDATE', value: null })
  }
  if (active && due && !input.deliveredAt && isThisWeek(due, now)) {
    risks.push({ code: 'DELIVERY_THIS_WEEK', value: null })
  }
  if (!active && input.hasOutstandingBalance) risks.push({ code: 'OUTSTANDING_BALANCE', value: null })
  if (input.unansweredChangeRequest) risks.push({ code: 'UNANSWERED_CHANGE_REQUEST', value: null })

  const weight: Record<RiskCode, number> = {
    LATE: 100,
    BUDGET_OVER: 70,
    PROJECTED_LATE: 60,
    DUE_SOON: 50,
    STALE: 40,
    TO_BILL: 30,
    WAITING_CLIENT: 10,
    CLIENT_VALIDATION_OVERDUE: 55,
    NO_CLIENT_UPDATE: 35,
    DELIVERY_THIS_WEEK: 45,
    OUTSTANDING_BALANCE: 35,
    UNANSWERED_CHANGE_REQUEST: 55,
  }
  const urgency = risks.reduce(
    (max, r) => Math.max(max, weight[r.code] + (r.code === 'LATE' ? Math.min(r.value ?? 0, 60) : 0)),
    0,
  )

  const actions: ProjectAction[] = []
  const has = (c: RiskCode) => risks.some((r) => r.code === c)
  if (has('LATE') || has('DUE_SOON') || has('PROJECTED_LATE')) actions.push('POSTPONE')
  if (has('LATE') || has('WAITING_CLIENT') || has('STALE') || has('CLIENT_VALIDATION_OVERDUE'))
    actions.push('REMIND_CLIENT')
  if (has('LATE') || has('PROJECTED_LATE') || has('BUDGET_OVER')) actions.push('REASSIGN')
  if (has('STALE') || has('WAITING_CLIENT')) actions.push('RESUME')
  if (has('TO_BILL')) actions.push('INVOICE', 'ARCHIVE')

  return {
    progress,
    expectedProgress,
    daysToDue,
    overdueDays,
    budgetPct,
    staleDays,
    lastActivityAt,
    risks,
    urgency,
    actions,
  }
}

export interface WorkloadInput {
  capacityHours: number
  openHours: number
}

/** Charge en % sur la fenêtre de deux semaines (capacité hebdomadaire × 2). */
export function loadPercent({ capacityHours, openHours }: WorkloadInput): number {
  const capacity = capacityHours * (LOAD_WINDOW_DAYS / 7)
  return capacity > 0 ? Math.round((openHours / capacity) * 100) : 0
}

async function projectsWithOutstandingBalance(projects: mongoose.Types.ObjectId[]) {
  const outstanding = new Set<string>()
  if (!projects.length) return outstanding

  const issued = { $nin: ['DRAFT', 'CANCELLED'] } as const
  const invoices = await BillingDocument.find({
    project: { $in: projects },
    type: 'INVOICE',
    creditedInvoice: null,
    total: { $gt: 0 },
    status: issued,
  })
    .select('project total status currency')
    .lean()
  if (!invoices.length) return outstanding

  const invoiceIds = invoices.map((invoice) => invoice._id)
  const [credits, payments] = await Promise.all([
    BillingDocument.find({ creditedInvoice: { $in: invoiceIds }, type: 'INVOICE', total: { $lt: 0 }, status: issued })
      .select('creditedInvoice total currency')
      .lean(),
    ProjectPayment.aggregate<{ _id: mongoose.Types.ObjectId; receivedCents: number }>([
      { $match: { invoice: { $in: invoiceIds } } },
      { $group: { _id: '$invoice', receivedCents: { $sum: '$amountTtcCents' } } },
    ]),
  ])
  const creditsByInvoice = new Map<string, number>()
  for (const credit of credits) {
    const key = `${credit.creditedInvoice}:${credit.currency?.toUpperCase() ?? 'EUR'}`
    creditsByInvoice.set(key, (creditsByInvoice.get(key) ?? 0) + toCents(credit.total))
  }
  const received = new Map(payments.map((payment) => [String(payment._id), payment.receivedCents]))
  for (const invoice of invoices) {
    const id = String(invoice._id)
    const receivedCents = received.get(id)
    if (invoice.status === 'PAID' && receivedCents === undefined) continue
    const creditCents = creditsByInvoice.get(`${id}:${invoice.currency?.toUpperCase() ?? 'EUR'}`) ?? 0
    if (toCents(invoice.total) + creditCents - (receivedCents ?? 0) > 0) outstanding.add(String(invoice.project))
  }
  return outstanding
}

function answerlessChangeRequests(ids: mongoose.Types.ObjectId[]) {
  return ChangeRequest.aggregate<{ _id: mongoose.Types.ObjectId }>([
    { $match: { project: { $in: ids }, status: 'SOUMISE' } },
    {
      $lookup: {
        from: User.collection.name,
        localField: 'replies.authorId',
        foreignField: '_id',
        pipeline: [{ $match: { role: { $in: ADMIN_ROLES } } }, { $limit: 1 }],
        as: 'staffReplies',
      },
    },
    { $match: { 'staffReplies.0': { $exists: false } } },
    { $group: { _id: '$project' } },
  ])
}

export async function buildPortfolioOverview(
  projectIds: string[] | null,
  now: Date = new Date(),
  include = { billing: false, changeRequests: false },
) {
  const filter: Record<string, unknown> = { $or: [{ isArchived: false }, { isArchived: { $exists: false } }] }
  if (projectIds !== null) filter._id = { $in: projectIds }

  const projects = await Project.find(filter)
    .populate('client', 'name companyName')
    .populate('assignedTo', 'name')
    .limit(500)
    .lean()
  const ids = projects.map((p) => p._id)

  const closedIds = projects.filter((project) => project.status === 'TERMINE').map((project) => project._id)
  const [statByProject, updates, openTasks, phases, validationRequests, changeRequests, unpaid] = await Promise.all([
    loadProjectTaskCounts(ids),
    ProjectUpdate.aggregate([
      { $match: { project: { $in: ids } } },
      { $group: { _id: '$project', last: { $max: '$createdAt' } } },
    ]),
    Task.find({
      project: { $in: ids },
      isArchived: { $ne: true },
      status: { $in: OPEN_TASK_STATUSES },
      assignee: { $ne: null },
      $or: [{ dueDate: null }, { dueDate: { $lte: new Date(now.getTime() + LOAD_WINDOW_DAYS * DAY) } }],
    })
      .select('assignee estimatedDuration project')
      .lean(),
    ProjectPhase.find({ project: { $in: ids } })
      .select('project status requiresClientValidation updatedAt createdAt revisionRequests.resolvedAt')
      .lean(),
    ActivityLog.aggregate<{ _id: string; requestedAt: Date }>([
      {
        $match: { project: { $in: ids }, action: 'PHASE_VALIDATION_REQUESTED', 'metadata.phaseId': { $exists: true } },
      },
      { $group: { _id: '$metadata.phaseId', requestedAt: { $max: '$createdAt' } } },
    ]),
    include.changeRequests ? answerlessChangeRequests(ids) : [],
    include.billing ? projectsWithOutstandingBalance(closedIds) : new Set<string>(),
  ])
  const updateByProject = new Map(updates.map((u) => [String(u._id), u.last as Date]))

  const validationByPhase = new Map(validationRequests.map((row) => [String(row._id), row.requestedAt]))
  const unansweredProjects = new Set(changeRequests.map((row) => String(row._id)))
  const phasesByProject = new Map<string, { total: number; done: number; waitingSince?: Date }>()
  for (const phase of phases) {
    const id = String(phase.project)
    const summary = phasesByProject.get(id) ?? { total: 0, done: 0 }
    summary.total++
    if (phase.status === 'TERMINEE') summary.done++
    if (phase.status === 'EN_ATTENTE_VALIDATION' && phase.requiresClientValidation) {
      const requestedAt = validationByPhase.get(String(phase._id)) ?? phase.updatedAt ?? phase.createdAt
      if (requestedAt && (!summary.waitingSince || requestedAt < summary.waitingSince)) {
        summary.waitingSince = requestedAt
      }
    }
    if (phase.revisionRequests?.some((revision) => !revision.resolvedAt)) unansweredProjects.add(id)
    phasesByProject.set(id, summary)
  }

  const items = projects.map((p) => {
    const id = String(p._id)
    const stat = statByProject.get(id)
    const phases = phasesByProject.get(id)
    const clientProgress = computeClientProgress(p, phases, stat)
    const candidates = [p.updatedAt, stat?.lastTask, updateByProject.get(id)].filter(Boolean) as Date[]
    const lastActivityAt = candidates.length
      ? new Date(Math.max(...candidates.map((d) => new Date(d).getTime())))
      : null
    const budget = include.billing
      ? {
          amount: p.budget?.amount ?? null,
          invoiced: p.billing?.amountInvoiced ?? null,
          currency: p.budget?.currency?.toUpperCase() ?? 'EUR',
        }
      : null
    const signals = computeSignals(
      {
        status: p.status,
        startDate: p.startDate,
        endDate: p.endDate,
        updatedAt: p.updatedAt,
        budgetAmount: budget?.amount,
        amountInvoiced: budget?.invoiced,
        billingStatus: include.billing ? (p.billing?.billingStatus ?? null) : undefined,
        tasksTotal: stat?.total ?? 0,
        tasksDone: stat?.done ?? 0,
        lastActivityAt,
        waitingSince: phases?.waitingSince,
        lastClientUpdateAt: updateByProject.get(id) ?? p.createdAt,
        deliveredAt: p.deliveredAt,
        hasOutstandingBalance: unpaid.has(id),
        unansweredChangeRequest: unansweredProjects.has(id),
      },
      now,
    )
    const client = p.client as unknown as { _id: unknown; name?: string; companyName?: string } | null
    const assignee = p.assignedTo as unknown as { _id: unknown; name?: string } | null
    return {
      _id: id,
      name: p.name,
      projectNumber: p.projectNumber || '',
      status: p.status,
      priority: p.priority,
      client: client ? { _id: String(client._id), name: client.companyName || client.name || '' } : null,
      assignedTo: assignee ? { _id: String(assignee._id), name: assignee.name || '' } : null,
      endDate: p.endDate ?? null,
      updatedAt: p.updatedAt ?? null,
      clientProgress,
      budget,
      tasks: { total: stat?.total ?? 0, done: stat?.done ?? 0 },
      ...signals,
    }
  })

  const active = items.filter((i) => i.status !== 'TERMINE')
  const budgeted = active.filter((i) => i.budget?.currency === 'EUR' && i.budget.amount && i.budget.invoiced != null)
  const budgetTotal = budgeted.reduce((s, i) => s + (i.budget?.amount ?? 0), 0)
  const budgetInvoiced = budgeted.reduce((s, i) => s + (i.budget?.invoiced ?? 0), 0)

  const hoursByUser = new Map<string, { hours: number; projects: Set<string>; tasks: number }>()
  for (const t of openTasks) {
    const key = String(t.assignee)
    const entry = hoursByUser.get(key) ?? { hours: 0, projects: new Set<string>(), tasks: 0 }
    entry.hours += t.estimatedDuration && t.estimatedDuration > 0 ? t.estimatedDuration : DEFAULT_TASK_HOURS
    entry.projects.add(String(t.project))
    entry.tasks += 1
    hoursByUser.set(key, entry)
  }
  const userDocs = await User.find({ _id: { $in: [...hoursByUser.keys()].filter((k) => mongoose.isValidObjectId(k)) } })
    .select('name weeklyCapacityHours')
    .lean()
  const workload = userDocs
    .map((u) => {
      const e = hoursByUser.get(String(u._id))!
      const capacityHours = u.weeklyCapacityHours ?? 35
      return {
        _id: String(u._id),
        name: u.name,
        projects: e.projects.size,
        openTasks: e.tasks,
        capacityHours,
        loadPct: loadPercent({ capacityHours, openHours: e.hours }),
      }
    })
    .sort((a, b) => b.loadPct - a.loadPct)

  const queue = items
    .filter((i) => i.urgency >= QUEUE_MIN_URGENCY)
    .sort((a, b) => b.urgency - a.urgency)
    .slice(0, 10)

  const upcoming = items
    .filter((i) => i.status !== 'TERMINE' && i.endDate && i.daysToDue !== null && i.daysToDue <= LOAD_WINDOW_DAYS)
    .sort((a, b) => (a.daysToDue ?? 0) - (b.daysToDue ?? 0))
    .slice(0, 10)
    .map((i) => ({
      _id: i._id,
      name: i.name,
      assignedTo: i.assignedTo,
      endDate: i.endDate,
      daysToDue: i.daysToDue,
      overdueDays: i.overdueDays,
    }))

  return {
    pulse: {
      total: items.length,
      active: active.length,
      done: items.length - active.length,
      late: active.filter((i) => i.overdueDays > 0).length,
      atRisk: active.filter((i) => i.risks.some((r) => r.code !== 'WAITING_CLIENT')).length,
      dueIn7Days: active.filter((i) => i.daysToDue !== null && i.daysToDue >= 0 && i.daysToDue <= 7).length,
      dueIn48h: active.filter((i) => i.daysToDue !== null && i.daysToDue >= 0 && i.daysToDue <= 2).length,
      toBill: items.filter((i) => i.risks.some((r) => r.code === 'TO_BILL')).length,
      budget: include.billing
        ? {
            total: budgetTotal,
            invoiced: budgetInvoiced,
            pct: budgetTotal > 0 ? Math.round((budgetInvoiced / budgetTotal) * 100) : null,
          }
        : null,
      load: {
        pct: workload.length ? Math.round(workload.reduce((s, w) => s + w.loadPct, 0) / workload.length) : null,
        overloaded: workload.filter((w) => w.loadPct > 100).length,
      },
    },
    queue,
    upcoming,
    workload,
    items,
  }
}
