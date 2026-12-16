import mongoose from 'mongoose'
import { readableProjectIds } from '../../lib/adminProjectAccess.js'
import express, { Request, Response, NextFunction } from 'express'
import auth from '../../middleware/auth.js'
import { requireAdmin, requireSuperAdmin, userHasPermission } from '../../middleware/role.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import Task from '../../models/Task.js'
import Project from '../../models/Project.js'
import User from '../../models/User.js'
import Lead from '../../models/Lead.js'
import MissionBrief from '../../models/MissionBrief.js'
import Decision from '../../models/Decision.js'
import InternalConversation from '../../models/InternalConversation.js'
import InternalConversationMember from '../../models/InternalConversationMember.js'
import { evaluatePulseRules, type PulseContext } from '../../lib/dashboard/pulseRules.js'
import {
  invoicedRevenueHt,
  monthlyInvoicedTrend,
  receivablesSummary,
  revenueSummary,
  revenueWindow,
  type RevenuePeriodKey,
} from '../../lib/dashboard/revenue.js'
import { countQualiopiOverdue, getBackupState } from '../../lib/dashboard/systemSignals.js'
import Intern from '../../models/Intern.js'
import { leadScopeFilter, teamOnlyCondition } from '../../lib/crmScope.js'
import { castLeadFilter } from '../../lib/callDeskScope.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)

const activeProjects = { $or: [{ isArchived: false }, { isArchived: { $exists: false } }] }

const dashboardLeadScope = (req: Request) => ({ ...leadScopeFilter(req), archivedAt: null })

async function readPipelineValue(req: Request, canSeeCrm: boolean): Promise<number | null> {
  if (!canSeeCrm) return null
  try {
    const [row] = await Lead.aggregate<{ total: number }>([
      { $match: { ...castLeadFilter(dashboardLeadScope(req)), status: { $nin: ['WON', 'LOST'] }, budget: { $gt: 0 } } },
      { $group: { _id: null, total: { $sum: '$budget' } } },
    ])
    return row?.total ?? 0
  } catch {
    return null
  }
}

router.get('/pulse', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const now = new Date()
    const { from, to } = revenueWindow('month', now)
    const readableIds = readableProjectIds(req.user!)
    const [activeProjectCount, totalRevenue, pipelineValue] = await Promise.all([
      readableIds.then((ids) => Project.countDocuments({ ...activeProjects, ...(ids && { _id: { $in: ids } }) })),
      Promise.all([readableIds, userHasPermission(req, PERMISSIONS.VIEW_BILLING)]).then(([ids, allowed]) =>
        allowed ? invoicedRevenueHt(from, to, ids) : null,
      ),
      userHasPermission(req, PERMISSIONS.VIEW_CRM).then((allowed) => readPipelineValue(req, allowed)),
    ])
    return res.json({ activeProjectCount, totalRevenue, pipelineValue })
  } catch (err) {
    return next(err)
  }
})

// GET /api/admin/dashboard — aggregated stats for the dashboard
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id
    const now = new Date()
    const [ids, canSeeAmounts, canSeeCrm] = await Promise.all([
      readableProjectIds(req.user!),
      userHasPermission(req, PERMISSIONS.VIEW_BILLING),
      userHasPermission(req, PERMISSIONS.VIEW_CRM),
    ])
    const projectScope = { ...activeProjects, ...(ids && { _id: { $in: ids } }) }
    const taskScope = ids === null ? {} : { project: { $in: ids } }
    const objectIds = ids?.map((id) => new mongoose.Types.ObjectId(id))
    const taskAggregateScope = objectIds ? [{ $match: { project: { $in: objectIds } } }] : []

    const [
      myTasks,
      overdueTasks,
      taskCounts,
      activeProjectCount,
      revenue,
      receivables,
      hotLeads,
      pipelineValue,
      pendingDecisionCount,
      staleProjectCount,
      myBriefs,
      recentProjects,
    ] = await Promise.all([
      Task.find({ ...taskScope, assignee: userId, status: { $ne: 'TERMINE' } })
        .sort({ priority: -1, dueDate: 1 })
        .limit(10)
        .populate('project', 'name'),
      Task.find({ ...taskScope, status: { $ne: 'TERMINE' }, dueDate: { $lt: now, $ne: null } })
        .sort({ dueDate: 1 })
        .limit(10)
        .populate('assignee', 'name')
        .populate('project', 'name'),
      Task.aggregate([...taskAggregateScope, { $group: { _id: '$status', count: { $sum: 1 } } }]),
      Project.countDocuments(projectScope),
      canSeeAmounts ? revenueSummary('month', now, ids) : null,
      canSeeAmounts ? receivablesSummary(now, ids) : null,
      canSeeCrm
        ? Lead.find({
            ...dashboardLeadScope(req),
            leadTemperature: { $in: ['CHAUD', 'TRES_CHAUD'] },
            status: { $nin: ['WON', 'LOST'] },
          })
            .sort({ updatedAt: -1 })
            .limit(5)
            .select('company contactName status leadTemperature budget')
            .catch(() => [])
        : [],
      readPipelineValue(req, canSeeCrm),
      Decision.countDocuments({ status: 'PENDING' }).catch(() => 0),
      Project.countDocuments({
        ...projectScope,
        updatedAt: { $lt: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000) },
      }),
      MissionBrief.find({ destinataire: userId, statut: { $nin: ['VALIDE', 'LIVRE'] } })
        .sort({ briefPriority: 1, deadline: 1 })
        .limit(10)
        .populate('project', 'name'),
      Project.find(projectScope)
        .sort({ updatedAt: -1 })
        .limit(5)
        .populate('client', 'name')
        .select('name status priority client updatedAt'),
    ])

    return res.json({
      myTasks,
      myBriefs,
      overdueTasks,
      tasksByStatus: Object.fromEntries(taskCounts.map((t) => [t._id, t.count])),
      activeProjectCount,
      // CA facturé HT du mois en cours (même définition que la vue super-admin).
      totalRevenue: revenue ? revenue.invoicedHt : null,
      revenue,
      receivables,
      // Le pipeline agrège des budgets de leads, pas du facturé : il relève de
      // view_crm et reste visible pour qui travaille les affaires en cours.
      pipelineValue,
      pendingDecisionCount,
      staleProjectCount,
      hotLeads,
      recentProjects,
      generatedAt: now.toISOString(),
      cockpitMeta: {
        source: 'api/admin/dashboard',
        generatedAt: now.toISOString(),
        freshnessSlaMinutes: 5,
        staleProjectThresholdDays: 14,
        hotLeadFollowUpHours: 48,
      },
    })
  } catch (err) {
    return next(err)
  }
})

// GET /api/admin/dashboard/super — agrégation pour le super admin
// Inclut alertes, business KPIs, ops, équipe, messages/décisions en attente,
// trends CA sur les 6 derniers mois.
type Period = Exclude<RevenuePeriodKey, 'month'>
const PERIOD_VALUES: ReadonlyArray<Period> = ['7d', '30d', '90d', 'ytd']
const OBJECTIVE_LABELS: Record<Period, string> = { '7d': 'Obj 7j', '30d': 'Obj 30j', '90d': 'Obj 90j', ytd: 'Obj YTD' }

function parsePeriod(raw: unknown): Period {
  if (typeof raw === 'string' && (PERIOD_VALUES as readonly string[]).includes(raw)) {
    return raw as Period
  }
  return '30d'
}

router.get('/super', requireSuperAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id
    const now = new Date()
    const period = parsePeriod(req.query.period)
    const window = revenueWindow(period, now)
    const objectiveLabel = OBJECTIVE_LABELS[period]
    const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000)
    const pipelineSnapshotAgo = window.from

    const [
      overdueTasksCount,
      coldLeadsCount,
      overdueLeadsCount,
      staleProjectsCount,
      overdueBriefsP1Count,
      pendingDecisions,
      pendingDecisionsCount,
      myTasksCount,
      myBriefsCount,
      activeProjectCount,
      archivedProjectCount,
      projectsByStatus,
      tasksByStatus,
      briefsByPriority,
      revenue,
      pipelineSum,
      clientCount,
      adminCount,
      internCount,
      hotLeadsCount,
      revenueTrend,
      adminLoadRaw,
      myConversationMembers,
      pipelinePrev30Raw,
      hotLeadsNeglectedCount,
      receivables,
      backupState,
      qualiopiOverdue,
    ] = await Promise.all([
      Task.countDocuments({ status: { $ne: 'TERMINE' }, dueDate: { $lt: now, $ne: null } }),
      Lead.countDocuments({ leadTemperature: 'FROID', status: { $nin: ['WON', 'LOST'] } }).catch(() => 0),
      Lead.countDocuments({
        nextActionAt: { $lt: now, $ne: null },
        status: { $nin: ['WON', 'LOST'] },
      }).catch(() => 0),
      Project.countDocuments({
        $or: [{ isArchived: false }, { isArchived: { $exists: false } }],
        updatedAt: { $lt: fourteenDaysAgo },
      }),
      MissionBrief.countDocuments({
        briefPriority: 'P1',
        deadline: { $lt: now, $ne: null },
        statut: { $nin: ['VALIDE', 'LIVRE'] },
      }),
      Decision.find({ status: 'PENDING' })
        .sort({ priority: -1, createdAt: -1 })
        .limit(5)
        .populate('submittedBy', 'name email avatarUrl')
        .lean(),
      Decision.countDocuments({ status: 'PENDING' }),
      Task.countDocuments({ assignee: userId, status: { $ne: 'TERMINE' } }),
      MissionBrief.countDocuments({ destinataire: userId, statut: { $nin: ['VALIDE', 'LIVRE'] } }),
      Project.countDocuments({
        $or: [{ isArchived: false }, { isArchived: { $exists: false } }],
      }),
      Project.countDocuments({ isArchived: true }),
      Project.aggregate([
        { $match: { $or: [{ isArchived: false }, { isArchived: { $exists: false } }] } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Task.aggregate([{ $match: { status: { $ne: 'TERMINE' } } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
      MissionBrief.aggregate([
        { $match: { statut: { $nin: ['VALIDE', 'LIVRE'] } } },
        { $group: { _id: '$briefPriority', count: { $sum: 1 } } },
      ]),
      revenueSummary(period, now),
      Lead.aggregate([
        { $match: { ...teamOnlyCondition(), status: { $nin: ['WON', 'LOST'] }, budget: { $gt: 0 } } },
        { $group: { _id: null, total: { $sum: '$budget' } } },
      ]).catch(() => []),
      User.countDocuments({ role: 'CLIENT' }).catch(() => 0),
      User.countDocuments({
        role: { $in: ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'RH', 'COMMERCIAL', 'COMPTABLE', 'VIEWER', 'STAGIAIRE'] },
      }).catch(() => 0),
      // Stagiaires et alternants : fiches actives (il n'existe pas de rôle INTERN).
      Intern.countDocuments({ status: 'ACTIF' }).catch(() => 0),
      Lead.countDocuments({
        leadTemperature: { $in: ['CHAUD', 'TRES_CHAUD'] },
        status: { $nin: ['WON', 'LOST'] },
      }).catch(() => 0),
      monthlyInvoicedTrend(6, now),
      Task.aggregate([
        { $match: { status: { $ne: 'TERMINE' }, assignee: { $ne: null } } },
        {
          $group: {
            _id: '$assignee',
            total: { $sum: 1 },
            overdue: {
              $sum: {
                $cond: [{ $and: [{ $ne: ['$dueDate', null] }, { $lt: ['$dueDate', now] }] }, 1, 0],
              },
            },
          },
        },
        { $sort: { total: -1 } },
        { $limit: 10 },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'user',
          },
        },
        { $unwind: '$user' },
        {
          $project: {
            _id: 1,
            total: 1,
            overdue: 1,
            name: '$user.name',
            email: '$user.email',
            avatarUrl: '$user.avatarUrl',
            role: '$user.role',
          },
        },
      ]),
      InternalConversationMember.find({ user: userId }).select('conversation lastReadAt').lean(),

      // Pipeline as of N days ago (heuristic: leads created before -N days, still open)
      Lead.aggregate([
        {
          $match: {
            status: { $nin: ['WON', 'LOST'] },
            budget: { $gt: 0 },
            createdAt: { $lt: pipelineSnapshotAgo },
          },
        },
        { $group: { _id: null, total: { $sum: '$budget' } } },
      ]).catch(() => []),

      // Hot leads sans contact 7j+ (or never contacted)
      Lead.countDocuments({
        leadTemperature: { $in: ['CHAUD', 'TRES_CHAUD'] },
        status: { $nin: ['WON', 'LOST'] },
        $or: [
          { nextActionAt: { $exists: false } },
          { nextActionAt: null },
          { nextActionAt: { $lt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) } },
        ],
      }).catch(() => 0),
      receivablesSummary(now),
      getBackupState(),
      countQualiopiOverdue(now),
    ])

    // Messages en attente : conversations dont lastMessageAt > lastReadAt
    const conversationIds = myConversationMembers.map((m) => m.conversation)
    const conversations = await InternalConversation.find({
      _id: { $in: conversationIds },
      isArchived: false,
      lastMessageAt: { $ne: null },
    })
      .select('_id type name lastMessageAt')
      .lean()
    const lastReadMap = new Map(myConversationMembers.map((m) => [String(m.conversation), m.lastReadAt]))
    const unreadConversations = conversations.filter((c) => {
      const lastRead = lastReadMap.get(String(c._id))
      return !lastRead || (c.lastMessageAt && c.lastMessageAt > lastRead)
    })
    const pendingMessagesCount = unreadConversations.length

    // --- Pulse + enriched KPIs ---
    const monthlyInvoicedTotal = revenue.invoicedHt
    const monthlyInvoicedPrevTotal = revenue.previousInvoicedHt
    const caObjective = revenue.objective?.target ?? null
    const pipelineTotal = pipelineSum[0]?.total ?? 0
    const pipelinePrev30Total = (pipelinePrev30Raw as Array<{ total: number }>)[0]?.total ?? 0

    // CA delta vs previous period (same length, immediately before)
    const caDeltaPct =
      monthlyInvoicedPrevTotal > 0
        ? Math.round(((monthlyInvoicedTotal - monthlyInvoicedPrevTotal) / monthlyInvoicedPrevTotal) * 100)
        : 0
    const caDirection = caDeltaPct > 0 ? 'up' : caDeltaPct < 0 ? 'down' : 'flat'

    // Pipeline delta vs N days ago (N = periodDays)
    const pipelineDeltaPct =
      pipelinePrev30Total > 0 ? Math.round(((pipelineTotal - pipelinePrev30Total) / pipelinePrev30Total) * 100) : 0
    const pipelineDirection = pipelineDeltaPct > 0 ? 'up' : pipelineDeltaPct < 0 ? 'down' : 'flat'

    // Build Pulse context (CA scaled to selected period)
    const pulseCtx: PulseContext = {
      monthlyCA: monthlyInvoicedTotal,
      caObjective,
      pipelinePrev30: pipelinePrev30Total,
      pipelineCurrent: pipelineTotal,
      hotLeadsNeglected: hotLeadsNeglectedCount as number,
      adminLoads: adminLoadRaw.map((a: { name?: string; total: number }) => ({ name: a.name ?? '?', total: a.total })),
      briefsP1Overdue: overdueBriefsP1Count,
      backup: backupState,
      qualiopiOverdue,
      now,
    }

    const pulseChecks = await evaluatePulseRules(pulseCtx)

    // Enriched KPIs (frontend-friendly shape)
    const kpis = {
      ca: {
        value: monthlyInvoicedTotal,
        delta: { value: caDeltaPct, direction: caDirection as 'up' | 'down' | 'flat' },
        // target null : aucun objectif défini (réglage agence ni objectifs commerciaux).
        objective: { current: monthlyInvoicedTotal, target: caObjective, label: objectiveLabel },
      },
      pipeline: {
        value: pipelineTotal,
        delta: { value: pipelineDeltaPct, direction: pipelineDirection as 'up' | 'down' | 'flat' },
      },
      hotLeads: { value: hotLeadsCount },
      activeProjects: { value: activeProjectCount },
    }

    return res.json({
      generatedAt: now.toISOString(),
      period,

      alerts: {
        overdueTasks: overdueTasksCount,
        coldLeads: coldLeadsCount,
        overdueLeads: overdueLeadsCount,
        staleProjects: staleProjectsCount,
        overdueBriefsP1: overdueBriefsP1Count,
      },

      mine: {
        tasks: myTasksCount,
        briefs: myBriefsCount,
        pendingMessages: pendingMessagesCount,
      },

      messages: {
        unreadCount: pendingMessagesCount,
        unreadConversations: unreadConversations.slice(0, 5),
      },

      decisions: {
        pendingCount: pendingDecisionsCount,
        pending: pendingDecisions,
      },

      business: {
        monthlyInvoiced: monthlyInvoicedTotal,
        pipelineTotal: pipelineSum[0]?.total || 0,
        hotLeads: hotLeadsCount,
        revenueTrend,
      },

      operations: {
        activeProjects: activeProjectCount,
        archivedProjects: archivedProjectCount,
        projectsByStatus: Object.fromEntries(
          projectsByStatus.map((p: { _id: string; count: number }) => [p._id, p.count]),
        ),
        tasksByStatus: Object.fromEntries(tasksByStatus.map((t: { _id: string; count: number }) => [t._id, t.count])),
        briefsByPriority: Object.fromEntries(
          briefsByPriority.map((b: { _id: string; count: number }) => [b._id, b.count]),
        ),
      },

      team: {
        clients: clientCount,
        admins: adminCount,
        interns: internCount,
        load: adminLoadRaw,
      },

      pulseChecks,
      kpis,
      revenue,
      receivables,
      backup: {
        lastSuccessAt: backupState.lastSuccessAt?.toISOString() ?? null,
        lastFailureAt: backupState.lastFailureAt?.toISOString() ?? null,
        lastFailureMessage: backupState.lastFailureMessage,
      },
    })
  } catch (err) {
    return next(err)
  }
})

export default router
