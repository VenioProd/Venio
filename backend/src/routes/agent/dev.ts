import { parseCreatorModel } from './_middleware/creatorModel.js'
import { issueRecommendation } from '../../lib/dev/aiCatalog.js'
import { listInitiatives, saveInitiative } from '../initiatives.js'
import express, { type Request, type Response, type NextFunction } from 'express'
import mongoose from 'mongoose'
import { body, param, validationResult } from 'express-validator'
import { requireScope } from './_middleware/auth.js'
import { parsePagination, paginatedResponse } from './_middleware/pagination.js'
import { respondError } from './_middleware/errors.js'
import DevProject, { DEV_PROJECT_STATUSES } from '../../models/DevProject.js'
import DevIssue, { DEV_ISSUE_STATUSES, DEV_ISSUE_PRIORITIES, DEV_ISSUE_TYPES } from '../../models/DevIssue.js'
import DevIssueComment, { DEV_ISSUE_COMMENT_KINDS } from '../../models/DevIssueComment.js'
import User from '../../models/User.js'
import DevSuggestion, { DEV_SUGGESTION_STATUSES } from '../../models/DevSuggestion.js'
import {
  applySuggestionFields,
  bulkIssues,
  bulkSuggestions,
  convertSuggestion,
  notifyManagersOfSubmission,
  parseBulkIds,
  parseSuggestionBody,
  recordInitialStatus,
  serializeSuggestion,
  suggestionListQuery,
  transitionSuggestion,
} from '../../lib/dev/suggestions.js'
import { AGENT_PROJECT_STATUSES, applyProjectStatus, parseIncludeArchived } from '../../lib/dev/projectArchive.js'
import { computeStats, computeOverview, computeProjectCockpit } from '../../lib/dev/stats.js'
import { createIssueWithRetry } from '../../lib/dev/createIssue.js'
import { parseGithubPatch, mergeGithubLink } from '../../lib/dev/github.js'
import {
  applyIssueV2Patch,
  applyStatusTimestamps,
  CLOSED_ISSUE_STATUSES,
  recordIssueEvent,
  validateIssueReferences,
} from '../../lib/dev/issueMutations.js'

/**
 * Routes agent pour le suivi des développements (DevProject + DevIssue +
 * DevIssueComment) — inspiré de Linear. Scopes : read:dev / write:dev.
 *
 * authorId / reporter / author : par défaut on utilise un SUPER_ADMIN comme
 * compte de système (le token agent n'a pas de User associé).
 */

const router = express.Router()

router.get('/dev/initiatives', requireScope('read:dev'), listInitiatives)
router.post('/dev/initiatives', requireScope('write:dev'), saveInitiative)
router.patch('/dev/initiatives/:id', requireScope('write:dev'), saveInitiative)

const isObjectId = (v: unknown): v is string => typeof v === 'string' && mongoose.isValidObjectId(v)
const ACTIVE_ISSUE_FILTER = { archivedAt: null }

function emit(req: Request, res: Response): boolean {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    respondError(res, 400, 'VALIDATION_ERROR', errors.array()[0].msg, { errors: errors.array() })
    return true
  }
  return false
}

async function resolveSystemUserId(): Promise<mongoose.Types.ObjectId | null> {
  const admin = await User.findOne({ role: 'SUPER_ADMIN' }).select('_id').lean()
  return admin?._id ? (admin._id as mongoose.Types.ObjectId) : null
}

function sanitizeKey(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim().toUpperCase()
  if (!/^[A-Z][A-Z0-9]{1,7}$/.test(trimmed)) return null
  return trimmed
}

function parseLabels(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  return Array.from(
    new Set(
      raw
        .filter((l): l is string => typeof l === 'string')
        .map((l) => l.trim().toLowerCase())
        .filter((l) => l.length > 0 && l.length <= 32),
    ),
  ).slice(0, 16)
}

function parseCommentKind(raw: unknown) {
  return typeof raw === 'string' && (DEV_ISSUE_COMMENT_KINDS as readonly string[]).includes(raw)
    ? (raw as (typeof DEV_ISSUE_COMMENT_KINDS)[number])
    : 'NOTE'
}

function parseCommentContext(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().slice(0, 2000) : ''
}

// ─── Stats & overview (read:dev) ─────────────────────────────────────────────

router.get('/dev/stats', requireScope('read:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const match: Record<string, unknown> = {}
    const { project } = req.query
    if (isObjectId(project)) {
      match.project = new mongoose.Types.ObjectId(project)
    }
    const stats = await computeStats(match, { includeArchived: parseIncludeArchived(req.query.includeArchived) })
    res.json(stats)
  } catch (err) {
    next(err)
  }
})

router.get('/dev/overview', requireScope('read:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const overview = await computeOverview({ includeArchived: parseIncludeArchived(req.query.includeArchived) })
    res.json(overview)
  } catch (err) {
    next(err)
  }
})

// ─── Projects ────────────────────────────────────────────────────────────────

router.get('/dev/projects', requireScope('read:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pag = parsePagination(req)
    const filter: Record<string, unknown> = {}
    if (
      typeof req.query.status === 'string' &&
      (DEV_PROJECT_STATUSES as readonly string[]).includes(req.query.status)
    ) {
      filter.status = req.query.status
    } else if (!parseIncludeArchived(req.query.includeArchived)) {
      // Par défaut, les projets archivés sont masqués (includeArchived=true pour les voir).
      filter.status = { $ne: 'ARCHIVED' }
    }
    const [items, total] = await Promise.all([
      DevProject.find(filter).sort({ updatedAt: -1 }).skip(pag.skip).limit(pag.limit).lean(),
      DevProject.countDocuments(filter),
    ])
    res.json(paginatedResponse(items, pag, total))
  } catch (err) {
    next(err)
  }
})

router.post(
  '/dev/projects',
  requireScope('write:dev'),
  body('key').isString().withMessage('key requis'),
  body('name').isString().trim().isLength({ min: 1 }).withMessage('name requis'),
  async (req: Request, res: Response, next: NextFunction) => {
    if (emit(req, res)) return
    try {
      const key = sanitizeKey(req.body?.key)
      if (!key) return respondError(res, 400, 'VALIDATION_ERROR', 'Clé invalide (2-8 majuscules)')
      const systemId = await resolveSystemUserId()
      if (!systemId) return respondError(res, 500, 'NO_ADMIN', 'Aucun SUPER_ADMIN pour createdBy')

      const existing = await DevProject.findOne({ key })
      if (existing) return respondError(res, 409, 'DUPLICATE_KEY', `La clé "${key}" existe déjà`)

      const project = await DevProject.create({
        key,
        name: String(req.body.name).trim().slice(0, 120),
        description: typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 2000) : '',
        color:
          typeof req.body?.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(req.body.color) ? req.body.color : '#7c5cff',
        createdBy: systemId,
      })
      res.locals.audit = {
        entityType: 'DevProject',
        entityId: String(project._id),
        entityRef: project.key,
        summary: `Création projet dev "${project.key}"`,
        after: project.toObject(),
      }
      res.status(201).json(project.toObject())
    } catch (err) {
      next(err)
    }
  },
)

router.get('/dev/projects/:id', requireScope('read:dev'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const project = await DevProject.findById(req.params.id).lean()
    if (!project) return respondError(res, 404, 'NOT_FOUND', 'Projet introuvable')
    res.json(project)
  } catch (err) {
    next(err)
  }
})

router.patch(
  '/dev/projects/:id',
  requireScope('write:dev'),
  param('id').isMongoId(),
  body('status')
    .isString()
    .isIn([...AGENT_PROJECT_STATUSES])
    .withMessage(`status doit valoir ${AGENT_PROJECT_STATUSES.join(' ou ')}`),
  async (req: Request, res: Response, next: NextFunction) => {
    if (emit(req, res)) return
    try {
      const project = await DevProject.findById(req.params.id)
      if (!project) return respondError(res, 404, 'NOT_FOUND', 'Projet introuvable')
      const before = project.toObject()
      const change = applyProjectStatus(project, req.body.status as (typeof AGENT_PROJECT_STATUSES)[number])
      if (project.isModified()) await project.save()
      const verb = change === 'archived' ? 'Archivage' : change === 'restored' ? 'Restauration' : 'Statut inchangé :'
      res.locals.audit = {
        action:
          change === 'archived' ? 'DEV_PROJECT_ARCHIVED' : change === 'restored' ? 'DEV_PROJECT_RESTORED' : undefined,
        entityType: 'DevProject',
        entityId: String(project._id),
        entityRef: project.key,
        summary: `${verb} projet dev "${project.key}"`,
        before,
        after: project.toObject(),
      }
      res.json(project.toObject())
    } catch (err) {
      next(err)
    }
  },
)

router.get('/dev/projects/:id/dashboard', requireScope('read:dev'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const payload = await computeProjectCockpit(String(req.params.id))
    if (!payload) return respondError(res, 404, 'NOT_FOUND', 'Projet introuvable')
    res.json(payload)
  } catch (err) {
    next(err)
  }
})

// ─── Issues ──────────────────────────────────────────────────────────────────

router.get('/dev/issues', requireScope('read:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pag = parsePagination(req)
    const filter: Record<string, unknown> = { ...ACTIVE_ISSUE_FILTER }
    if (req.query.includeArchived === 'true') delete filter.archivedAt
    if (typeof req.query.project === 'string' && isObjectId(req.query.project)) {
      filter.project = req.query.project
    }
    if (typeof req.query.status === 'string') {
      if (req.query.status === 'open') filter.status = { $nin: CLOSED_ISSUE_STATUSES }
      else if ((DEV_ISSUE_STATUSES as readonly string[]).includes(req.query.status)) filter.status = req.query.status
    }
    if (
      typeof req.query.priority === 'string' &&
      (DEV_ISSUE_PRIORITIES as readonly string[]).includes(req.query.priority)
    ) {
      filter.priority = req.query.priority
    }
    if (typeof req.query.type === 'string' && (DEV_ISSUE_TYPES as readonly string[]).includes(req.query.type)) {
      filter.type = req.query.type
    }
    if (typeof req.query.assignee === 'string') {
      if (req.query.assignee === 'unassigned') filter.assignee = null
      else if (req.query.assignee === 'me') {
        // Agent tokens are not bound to a user; "me" has no meaning here.
        return respondError(
          res,
          400,
          'UNSUPPORTED_FILTER',
          "assignee=me n'est pas supporté pour un token agent (pas d'utilisateur lié). Passez l'ID utilisateur explicitement.",
        )
      } else if (isObjectId(req.query.assignee)) filter.assignee = req.query.assignee
    }
    if (typeof req.query.label === 'string' && req.query.label.trim()) {
      filter.labels = req.query.label.trim().toLowerCase()
    }
    if (typeof req.query.cycle === 'string' && req.query.cycle.trim()) filter.cycle = req.query.cycle.trim()
    if (typeof req.query.agentAssignee === 'string' && req.query.agentAssignee.trim()) {
      filter.agentAssignee = req.query.agentAssignee.trim()
    }
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const safe = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      filter.$or = [
        { title: { $regex: safe, $options: 'i' } },
        { identifier: { $regex: safe, $options: 'i' } },
        { description: { $regex: safe, $options: 'i' } },
        { 'external.linearIdentifier': { $regex: safe, $options: 'i' } },
      ]
    }
    const [items, total] = await Promise.all([
      DevIssue.find(filter).sort({ rank: 1, updatedAt: -1 }).skip(pag.skip).limit(pag.limit).lean(),
      DevIssue.countDocuments(filter),
    ])
    res.json(
      paginatedResponse(
        items.map((issue) => ({ ...issue, modelRecommendation: issueRecommendation(issue) })),
        pag,
        total,
      ),
    )
  } catch (err) {
    next(err)
  }
})

router.post(
  '/dev/issues',
  requireScope('write:dev'),
  body('project').isMongoId().withMessage('project requis'),
  body('title').isString().trim().isLength({ min: 1 }).withMessage('title requis'),
  async (req: Request, res: Response, next: NextFunction) => {
    if (emit(req, res)) return
    try {
      const projectDoc = await DevProject.findById(req.body.project)
      if (!projectDoc) return respondError(res, 404, 'NOT_FOUND', 'Projet introuvable')
      const relationError = await validateIssueReferences({ projectId: projectDoc._id, body: req.body })
      if (relationError) return respondError(res, 400, 'INVALID_RELATION', relationError)

      const systemId = await resolveSystemUserId()
      if (!systemId) return respondError(res, 500, 'NO_ADMIN', 'Aucun SUPER_ADMIN pour reporter')

      const status =
        typeof req.body?.status === 'string' && (DEV_ISSUE_STATUSES as readonly string[]).includes(req.body.status)
          ? (req.body.status as (typeof DEV_ISSUE_STATUSES)[number])
          : 'BACKLOG'

      const dueDateRaw = req.body?.dueDate
      let dueDate: Date | null = null
      if (typeof dueDateRaw === 'string') {
        const d = new Date(dueDateRaw)
        if (!Number.isNaN(d.getTime())) dueDate = d
      }
      const assignee = isObjectId(req.body?.assignee) ? req.body.assignee : null

      const issue = await createIssueWithRetry({
        project: projectDoc._id,
        projectKey: projectDoc.key,
        title: String(req.body.title).trim().slice(0, 200),
        description: typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 20000) : '',
        type:
          typeof req.body?.type === 'string' && (DEV_ISSUE_TYPES as readonly string[]).includes(req.body.type)
            ? (req.body.type as (typeof DEV_ISSUE_TYPES)[number])
            : 'TASK',
        status,
        priority:
          typeof req.body?.priority === 'string' &&
          (DEV_ISSUE_PRIORITIES as readonly string[]).includes(req.body.priority)
            ? (req.body.priority as (typeof DEV_ISSUE_PRIORITIES)[number])
            : 'NO_PRIORITY',
        reporter: systemId,
        assignee,
        labels: parseLabels(req.body?.labels),
        dueDate,
        createdByModel: parseCreatorModel(req),
      })
      const changed = applyIssueV2Patch(issue, req.body)
      if (changed.length) await issue.save()

      await recordIssueEvent({
        issue: issue._id,
        project: issue.project,
        actor: systemId,
        type: 'created',
        summary: `Issue ${issue.identifier} créée par agent`,
        metadata: {
          status: issue.status,
          priority: issue.priority,
          type: issue.type,
          createdByModel: issue.createdByModel,
        },
      })

      res.locals.audit = {
        entityType: 'DevIssue',
        entityId: String(issue._id),
        entityRef: issue.identifier,
        summary: `Création issue ${issue.identifier} "${issue.title}"`,
        after: issue.toObject(),
      }
      res.status(201).json(issue.toObject())
    } catch (err) {
      next(err)
    }
  },
)

router.patch('/dev/issues/:id', requireScope('write:dev'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const issue = await DevIssue.findById(req.params.id)
    if (!issue) return respondError(res, 404, 'NOT_FOUND', 'Issue introuvable')
    const relationError = await validateIssueReferences({
      projectId: issue.project,
      issueId: issue._id,
      body: req.body,
    })
    if (relationError) return respondError(res, 400, 'INVALID_RELATION', relationError)
    const before = issue.toObject()
    const oldStatus = issue.status
    const oldPriority = issue.priority
    const oldType = issue.type
    const oldAssignee = issue.assignee ? String(issue.assignee) : null
    const oldGithub = issue.github ? JSON.stringify(issue.github) : null

    if (typeof req.body?.title === 'string' && req.body.title.trim()) issue.title = req.body.title.trim().slice(0, 200)
    if (typeof req.body?.description === 'string') issue.description = req.body.description.slice(0, 20000)
    if (typeof req.body?.type === 'string' && (DEV_ISSUE_TYPES as readonly string[]).includes(req.body.type)) {
      issue.type = req.body.type as typeof issue.type
    }
    if (typeof req.body?.status === 'string' && (DEV_ISSUE_STATUSES as readonly string[]).includes(req.body.status)) {
      const next = req.body.status as typeof issue.status
      applyStatusTimestamps(issue, next)
    }
    if (
      typeof req.body?.priority === 'string' &&
      (DEV_ISSUE_PRIORITIES as readonly string[]).includes(req.body.priority)
    ) {
      issue.priority = req.body.priority as typeof issue.priority
    }
    if (req.body?.assignee === null) issue.assignee = null
    else if (isObjectId(req.body?.assignee)) issue.assignee = new mongoose.Types.ObjectId(req.body.assignee)
    if (Array.isArray(req.body?.labels)) issue.labels = parseLabels(req.body.labels)
    if (req.body?.dueDate === null) issue.dueDate = null
    else if (typeof req.body?.dueDate === 'string') {
      const d = new Date(req.body.dueDate)
      if (!Number.isNaN(d.getTime())) issue.dueDate = d
    }
    const githubPatch = parseGithubPatch(req.body?.github)
    if (githubPatch === null) issue.github = null
    else if (githubPatch !== undefined) issue.github = mergeGithubLink(issue.github, githubPatch)
    const metadataChanged = applyIssueV2Patch(issue, req.body)

    await issue.save()
    const systemId = await resolveSystemUserId()
    const eventBase = { issue: issue._id, project: issue.project, actor: systemId }
    if (oldStatus !== issue.status) {
      await recordIssueEvent({
        ...eventBase,
        type: 'status_changed',
        summary: `${issue.identifier} ${oldStatus} → ${issue.status}`,
        metadata: { from: oldStatus, to: issue.status },
      })
    }
    if (oldPriority !== issue.priority) {
      await recordIssueEvent({
        ...eventBase,
        type: 'priority_changed',
        summary: `${issue.identifier} priorité ${oldPriority} → ${issue.priority}`,
        metadata: { from: oldPriority, to: issue.priority },
      })
    }
    if (oldType !== issue.type) {
      await recordIssueEvent({
        ...eventBase,
        type: 'type_changed',
        summary: `${issue.identifier} type ${oldType} → ${issue.type}`,
        metadata: { from: oldType, to: issue.type },
      })
    }
    const newAssignee = issue.assignee ? String(issue.assignee) : null
    if (oldAssignee !== newAssignee) {
      await recordIssueEvent({
        ...eventBase,
        type: 'assigned',
        summary: `${issue.identifier} assignation modifiée`,
        metadata: { from: oldAssignee, to: newAssignee },
      })
    }
    const newGithub = issue.github ? JSON.stringify(issue.github) : null
    if (oldGithub !== newGithub) {
      await recordIssueEvent({
        ...eventBase,
        type: 'github_linked',
        summary: `${issue.identifier} lien GitHub mis à jour`,
        metadata: { github: issue.github },
      })
    }
    if (metadataChanged.length) {
      await recordIssueEvent({
        ...eventBase,
        type: 'metadata_changed',
        summary: `${issue.identifier} métadonnées mises à jour`,
        metadata: { fields: metadataChanged },
      })
    }
    res.locals.audit = {
      entityType: 'DevIssue',
      entityId: String(issue._id),
      entityRef: issue.identifier,
      before,
      after: issue.toObject(),
    }
    res.json(issue.toObject())
  } catch (err) {
    next(err)
  }
})

router.post(
  '/dev/issues/:id/comments',
  requireScope('write:dev'),
  param('id').isMongoId(),
  body('body').isString().trim().isLength({ min: 1 }).withMessage('body requis'),
  async (req, res, next) => {
    if (emit(req, res)) return
    try {
      const issue = await DevIssue.findById(req.params.id).select('_id project identifier')
      if (!issue) return respondError(res, 404, 'NOT_FOUND', 'Issue introuvable')
      const systemId = await resolveSystemUserId()
      if (!systemId) return respondError(res, 500, 'NO_ADMIN', 'Aucun SUPER_ADMIN pour author')

      const comment = await DevIssueComment.create({
        issue: issue._id,
        project: issue.project,
        author: systemId,
        body: String(req.body.body).trim().slice(0, 10000),
        kind: parseCommentKind(req.body?.kind),
        context: parseCommentContext(req.body?.context),
      })
      await DevIssue.updateOne({ _id: issue._id }, { $set: { updatedAt: new Date() } })
      await recordIssueEvent({
        issue: issue._id,
        project: issue.project,
        actor: systemId,
        type: 'commented',
        summary: `${comment.kind} ajouté par agent`,
        metadata: { commentId: String(comment._id), kind: comment.kind, context: comment.context },
      })

      res.locals.audit = {
        entityType: 'DevIssueComment',
        entityId: String(comment._id),
        entityRef: issue.identifier,
        summary: `${comment.kind} ajouté sur ${issue.identifier}`,
        after: comment.toObject(),
      }
      res.status(201).json(comment.toObject())
    } catch (err) {
      next(err)
    }
  },
)

// ─── Boîte à idées (suggestions de features) ─────────────────────────────────
// read:dev pour lire, write:dev pour créer / modifier / convertir. Le token
// agent n'a pas d'utilisateur : le reporter des issues créées est le compte
// système, et le demandeur est un nom libre (requesterName).

router.get('/dev/suggestions', requireScope('read:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pag = parsePagination(req)
    const { filter, sort } = suggestionListQuery(req.query)
    const [items, total] = await Promise.all([
      DevSuggestion.find(filter).sort(sort).skip(pag.skip).limit(pag.limit),
      DevSuggestion.countDocuments(filter),
    ])
    res.json(
      paginatedResponse(
        items.map((s) => serializeSuggestion(s)),
        pag,
        total,
      ),
    )
  } catch (err) {
    next(err)
  }
})

router.get('/dev/suggestions/:id', requireScope('read:dev'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const s = await DevSuggestion.findById(req.params.id)
    if (!s) return respondError(res, 404, 'NOT_FOUND', 'Suggestion introuvable')
    res.json(serializeSuggestion(s))
  } catch (err) {
    next(err)
  }
})

router.post('/dev/suggestions', requireScope('write:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = await parseSuggestionBody(req.body, 'create')
    if ('error' in parsed) return respondError(res, 400, 'VALIDATION_ERROR', parsed.error)
    const s = new DevSuggestion({
      source: { kind: 'agent', name: parseCreatorModel(req) ?? req.agentToken?.name ?? null },
    })
    applySuggestionFields(s, {
      ...parsed.data,
      requesterName: parsed.data.requesterName || req.agentToken?.name || 'Agent',
    })
    recordInitialStatus(s, null)
    await s.save()
    notifyManagersOfSubmission(s).catch(() => {})
    res.locals.audit = {
      entityType: 'DevSuggestion',
      entityId: String(s._id),
      entityRef: s.title,
      summary: `Création suggestion "${s.title}"`,
      after: s.toObject(),
    }
    res.status(201).json(serializeSuggestion(s))
  } catch (err) {
    next(err)
  }
})

router.patch('/dev/suggestions/:id', requireScope('write:dev'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const s = await DevSuggestion.findById(req.params.id)
    if (!s) return respondError(res, 404, 'NOT_FOUND', 'Suggestion introuvable')
    const before = s.toObject()
    const parsed = await parseSuggestionBody(req.body, 'patch')
    if ('error' in parsed) return respondError(res, 400, 'VALIDATION_ERROR', parsed.error)
    applySuggestionFields(s, parsed.data)
    if (req.body?.archived === true) s.archivedAt = new Date()
    if (req.body?.archived === false) s.archivedAt = null
    await s.save()
    if (typeof req.body?.status === 'string') {
      if (!(DEV_SUGGESTION_STATUSES as readonly string[]).includes(req.body.status)) {
        return respondError(res, 400, 'VALIDATION_ERROR', 'status invalide')
      }
      const r = await transitionSuggestion(s, req.body.status, {
        actorId: null,
        reason: typeof req.body.reason === 'string' ? req.body.reason : null,
      })
      if (!r.ok) return respondError(res, 400, r.code, r.error)
    }
    res.locals.audit = {
      entityType: 'DevSuggestion',
      entityId: String(s._id),
      entityRef: s.title,
      before,
      after: s.toObject(),
    }
    res.json(serializeSuggestion(s))
  } catch (err) {
    next(err)
  }
})

// Un token agent n'a pas d'utilisateur : l'appui est donné au nom de `userId`.
router.post(
  '/dev/suggestions/:id/vote',
  requireScope('write:dev'),
  param('id').isMongoId(),
  body('userId').isMongoId().withMessage('userId requis (utilisateur au nom duquel appuyer)'),
  async (req: Request, res: Response, next: NextFunction) => {
    if (emit(req, res)) return
    try {
      const s = await DevSuggestion.findById(req.params.id)
      if (!s) return respondError(res, 404, 'NOT_FOUND', 'Suggestion introuvable')
      if (!(await User.exists({ _id: req.body.userId })))
        return respondError(res, 404, 'NOT_FOUND', 'Utilisateur introuvable')
      const uid = String(req.body.userId)
      const had = s.voters.some((v) => String(v) === uid)
      s.voters = had ? s.voters.filter((v) => String(v) !== uid) : [...s.voters, new mongoose.Types.ObjectId(uid)]
      s.voteCount = s.voters.length
      await s.save()
      res.json(serializeSuggestion(s, uid))
    } catch (err) {
      next(err)
    }
  },
)

router.post(
  '/dev/suggestions/:id/convert',
  requireScope('write:dev'),
  param('id').isMongoId(),
  async (req, res, next) => {
    if (emit(req, res)) return
    try {
      const s = await DevSuggestion.findById(req.params.id)
      if (!s) return respondError(res, 404, 'NOT_FOUND', 'Suggestion introuvable')
      const systemId = await resolveSystemUserId()
      const r = await convertSuggestion(
        s,
        { userId: null, fallbackReporterId: systemId },
        {
          createdByModel: parseCreatorModel(req),
          projectId: typeof req.body?.project === 'string' ? req.body.project : null,
          assignee: typeof req.body?.assignee === 'string' ? req.body.assignee : null,
        },
      )
      if (!r.ok) return respondError(res, r.status, r.code, r.error)
      res.locals.audit = {
        entityType: 'DevSuggestion',
        entityId: String(s._id),
        entityRef: s.title,
        summary: `Suggestion convertie en issue ${String((r.issue as { identifier?: string }).identifier ?? '')}`,
      }
      res.status(r.created ? 201 : 200).json({ suggestion: serializeSuggestion(s), issue: r.issue })
    } catch (err) {
      next(err)
    }
  },
)

// Suppression définitive réservée à l'admin : un agent archive.
router.post(
  '/dev/suggestions/bulk',
  requireScope('write:dev'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const ids = parseBulkIds(req.body?.ids)
      if (!ids) return respondError(res, 400, 'VALIDATION_ERROR', 'ids requis (1 à 100 ObjectId)')
      const systemId = await resolveSystemUserId()
      const report = await bulkSuggestions(
        ids,
        String(req.body?.action),
        req.body ?? {},
        { userId: null, fallbackReporterId: systemId },
        { allowDelete: false, createdByModel: parseCreatorModel(req) },
      )
      if ('error' in report) return respondError(res, 400, 'VALIDATION_ERROR', report.error)
      res.json(report)
    } catch (err) {
      next(err)
    }
  },
)

router.post('/dev/issues/bulk', requireScope('write:dev'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ids = parseBulkIds(req.body?.ids)
    if (!ids) return respondError(res, 400, 'VALIDATION_ERROR', 'ids requis (1 à 100 ObjectId)')
    const report = await bulkIssues(ids, String(req.body?.action), req.body ?? {}, null, { allowDelete: false })
    if ('error' in report) return respondError(res, 400, 'VALIDATION_ERROR', report.error)
    res.json(report)
  } catch (err) {
    next(err)
  }
})

export default router
