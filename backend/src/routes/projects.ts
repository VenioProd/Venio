import express, { Request, Response, NextFunction } from 'express'
import type { Types } from 'mongoose'
import auth from '../middleware/auth.js'
import Project from '../models/Project.js'
import Document from '../models/Document.js'
import ProjectUpdate from '../models/ProjectUpdate.js'
import Task from '../models/Task.js'
import ActivityLog from '../models/ActivityLog.js'
import ProjectMember from '../models/ProjectMember.js'
import { getProjectAccess, type ProjectAccessRole } from '../lib/projectAccess.js'
import { computeClientProgress, loadProjectPhaseCounts, loadProjectTaskCounts } from '../lib/projectPortfolio.js'
import { beforeCreatedAt } from '../lib/createdAtCursor.js'
import { projectCapabilities } from './client/projectCapabilities.js'

const router = express.Router()

const clientDocuments = (project: Types.ObjectId) =>
  Document.find({ project }).select('type originalName mimeType uploadedAt downloadedAt').sort({ uploadedAt: -1 })

/**
 * Champs d'un projet visibles dans l'espace client (liste blanche). Restent
 * côté agence : notes internes, budget (montant et note), facturation,
 * responsable, assignation, tags, lead d'origine, modèle, rappel.
 */
export const CLIENT_PROJECT_FIELDS = [
  '_id',
  'name',
  'description',
  'status',
  'client',
  'serviceTypes',
  'deliverableTypes',
  'deadlines',
  'startDate',
  'endDate',
  'deliveredAt',
  'projectNumber',
  'previewUrl',
  'progressMode',
  'progressManualPercent',
  'priority',
  'summary',
  'isArchived',
  'createdAt',
  'updatedAt',
] as const

function toClientProject(project: unknown): Record<string, unknown> {
  const doc = project as { toObject?: () => Record<string, unknown> } & Record<string, unknown>
  const source = typeof doc.toObject === 'function' ? doc.toObject() : doc
  const safe: Record<string, unknown> = {}
  for (const field of CLIENT_PROJECT_FIELDS) {
    if (source[field] !== undefined) safe[field] = source[field]
  }
  return safe
}

router.use(auth)

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const userId = req.user!.id
    const memberships = await ProjectMember.find({ user: userId }).select('project role').lean()
    const rolesByProject = new Map(memberships.map((member) => [String(member.project), member.role]))
    const projects = await Project.find({
      $or: [{ client: userId }, { _id: { $in: memberships.map((member) => member.project) } }],
    })
      .select(CLIENT_PROJECT_FIELDS.join(' '))
      .sort({ updatedAt: -1 })
      .lean()
    const ids = projects.map((project) => project._id)
    const [phaseCounts, taskCounts] = await Promise.all([loadProjectPhaseCounts(ids), loadProjectTaskCounts(ids)])
    return res.json({
      projects: projects.map((project) => {
        const id = String(project._id)
        const role: ProjectAccessRole = String(project.client) === userId ? 'OWNER' : rolesByProject.get(id)!
        return {
          ...project,
          clientProgress: computeClientProgress(project, phaseCounts.get(id), taskCounts.get(id)),
          capabilities: projectCapabilities(role),
        }
      }),
    })
  } catch (err) {
    return next(err)
  }
})

// GET /api/projects/task-progress-all — résumé avancement tâches pour tous les projets du client
router.get('/task-progress-all', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const membershipProjectIds = await ProjectMember.distinct('project', { user: req.user!.id })
    const projects = await Project.find({
      $or: [{ client: req.user!.id }, { _id: { $in: membershipProjectIds } }],
    }).select('_id')
    const projectIds = projects.map((p) => p._id)

    const tasks = await Task.find({ project: { $in: projectIds } }).select('project status')

    const progressMap: Record<string, { total: number; done: number }> = {}
    for (const pid of projectIds) {
      progressMap[pid.toString()] = { total: 0, done: 0 }
    }
    for (const t of tasks) {
      const key = t.project.toString()
      if (progressMap[key]) {
        progressMap[key].total++
        if (t.status === 'TERMINE') progressMap[key].done++
      }
    }

    // Build result: { projectId: { total, done, percent } }
    const result: Record<string, { total: number; done: number; percent: number }> = {}
    for (const [pid, val] of Object.entries(progressMap)) {
      result[pid] = {
        total: val.total,
        done: val.done,
        percent: val.total > 0 ? Math.round((val.done / val.total) * 100) : 0,
      }
    }

    return res.json({ progress: result })
  } catch (err) {
    return next(err)
  }
})

router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const access = await getProjectAccess(req.params.id, req.user!.id)
    if (!access) {
      return res.status(404).json({ error: 'Project not found' })
    }

    const projectId = access.project._id
    const summaryOnly = req.query.summary === '1'
    const [phaseCounts, taskCounts, documents, updates] = await Promise.all([
      loadProjectPhaseCounts([projectId]),
      loadProjectTaskCounts([projectId]),
      summaryOnly ? undefined : clientDocuments(projectId),
      summaryOnly ? undefined : ProjectUpdate.find({ project: projectId }).sort({ createdAt: -1 }),
    ])

    const id = String(projectId)
    return res.json({
      project: {
        ...toClientProject(access.project),
        clientProgress: computeClientProgress(access.project, phaseCounts.get(id), taskCounts.get(id)),
        capabilities: projectCapabilities(access.role),
      },
      documents,
      updates,
      accessRole: access.role,
    })
  } catch (err) {
    return next(err)
  }
})

router.get('/:id/documents', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const access = await getProjectAccess(req.params.id, req.user!.id)
    if (!access) {
      return res.status(404).json({ error: 'Project not found' })
    }

    const documents = await clientDocuments(access.project._id)
    return res.json({ documents })
  } catch (err) {
    return next(err)
  }
})

router.get('/:id/updates', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') return res.status(403).json({ error: 'Forbidden' })
    const access = await getProjectAccess(req.params.id, req.user!.id)
    if (!access) return res.status(404).json({ error: 'Project not found' })
    const updates = await ProjectUpdate.find({ project: access.project._id }).sort({ createdAt: -1 })
    return res.json({ updates })
  } catch (err) {
    return next(err)
  }
})

// GET /api/projects/:id/task-progress — résumé avancement tâches pour le client
router.get('/:id/task-progress', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const access = await getProjectAccess(req.params.id, req.user!.id)
    if (!access) {
      return res.status(404).json({ error: 'Project not found' })
    }

    const tasks = await Task.find({ project: access.project._id, isArchived: { $ne: true } }).select('status')
    const total = tasks.length
    const byStatus: Record<string, number> = { A_FAIRE: 0, EN_COURS: 0, EN_REVIEW: 0, TERMINE: 0 }
    for (const t of tasks) {
      const status = t.status === 'VALIDE' ? 'TERMINE' : t.status
      if (byStatus[status] !== undefined) byStatus[status]++
    }
    const percent = total > 0 ? Math.round((byStatus.TERMINE / total) * 100) : 0

    return res.json({ total, byStatus, percent })
  } catch (err) {
    return next(err)
  }
})

// GET /api/projects/:id/activity — activité récente visible par le client
router.get('/:id/activity', async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.user!.role !== 'CLIENT') {
      return res.status(403).json({ error: 'Forbidden' })
    }

    const access = await getProjectAccess(req.params.id, req.user!.id)
    if (!access) {
      return res.status(404).json({ error: 'Project not found' })
    }

    const clientVisibleActions = [
      'STATUS_CHANGED',
      'UPDATE_POSTED',
      'DOCUMENT_UPLOADED',
      'ITEM_CREATED',
      'PHASE_STATUS_CHANGED',
      'PHASE_VALIDATED',
      'PHASE_REVISION_REQUESTED',
    ] as const

    const limit = Math.max(1, Math.min(Number.parseInt(String(req.query.limit), 10) || 20, 50))
    const cursor = beforeCreatedAt(req.query)
    if (!cursor) return res.status(400).json({ error: 'Paramètres de pagination invalides' })
    const activities = await ActivityLog.find({
      project: access.project._id,
      action: { $in: clientVisibleActions },
      ...cursor,
    })
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .select('action actor createdAt')
      .populate('actor', 'name')

    return res.json({ activities })
  } catch (err) {
    return next(err)
  }
})

export default router
