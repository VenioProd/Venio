import express, { type NextFunction, type Request, type RequestHandler, type Response } from 'express'
import mongoose from 'mongoose'
import Prospect from '../../models/Prospect.js'
import ProspectNiche from '../../models/ProspectNiche.js'
import { requireScope } from './_middleware/auth.js'
import { respondError } from './_middleware/errors.js'
import { paginatedResponse, parsePagination } from './_middleware/pagination.js'
import { claimJob, finishJob, heartbeatJob, peekJob, recordResult } from '../../lib/prospecting/jobs.js'
import { importProspects, ProspectingError } from '../../lib/prospecting/prospects.js'

/**
 * API du poste d'agents de prospection (Mac mini). Le jeton lit et traite les lots ; il ne peut ni approuver
 * ni envoyer un message, ni lire les leads du CRM.
 */
const router = express.Router()
const read = requireScope('read:prospecting')
const write = requireScope('write:prospecting')

const wrap =
  (fn: (req: Request, res: Response) => Promise<unknown>): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id
    if (id !== undefined && !mongoose.isValidObjectId(id))
      return respondError(res, 400, 'VALIDATION_ERROR', 'Identifiant invalide')
    fn(req, res).catch((err) =>
      err instanceof ProspectingError ? respondError(res, err.status, err.code, err.message) : next(err),
    )
  }
const workerOf = (req: Request) => String(req.query.worker ?? req.body?.worker ?? req.agentToken?.name ?? 'poste')

router.get(
  '/prospecting/niches',
  read,
  wrap(async (_req, res) => {
    const items = await ProspectNiche.find({ archivedAt: null }).sort({ name: 1 }).select('-createdBy').lean()
    res.json({ items })
  }),
)

router.get(
  '/prospecting/prospects',
  read,
  wrap(async (req, res) => {
    const pag = parsePagination(req)
    const filter: Record<string, unknown> = {}
    if (typeof req.query.stage === 'string') filter.stage = req.query.stage
    if (typeof req.query.niche === 'string' && mongoose.isValidObjectId(req.query.niche)) filter.niche = req.query.niche
    const [items, total] = await Promise.all([
      Prospect.find(filter)
        .select('-messages -notes -mockupToken')
        .sort({ createdAt: -1 })
        .skip(pag.skip)
        .limit(pag.limit)
        .lean(),
      Prospect.countDocuments(filter),
    ])
    res.json(paginatedResponse(items, pag, total))
  }),
)

/** Reprise d'une base déjà constituée ailleurs : 200 lignes au plus par appel. */
router.post(
  '/prospecting/niches/:id/import',
  write,
  wrap(async (req, res) => {
    const rows = req.body?.prospects
    if (!Array.isArray(rows) || rows.length === 0 || rows.length > 200)
      return respondError(res, 400, 'VALIDATION_ERROR', 'prospects : de 1 à 200 lignes')
    const niche = await ProspectNiche.findOne({ _id: req.params.id, archivedAt: null })
    if (!niche) return respondError(res, 404, 'NOT_FOUND', 'Niche introuvable')
    const result = await importProspects(niche._id, rows)
    res.locals.audit = {
      entityType: 'ProspectNiche',
      entityId: String(niche._id),
      summary: `Import de ${result.created.length} prospect(s)`,
    }
    res.status(201).json({ ...result, created: result.created.length })
  }),
)

router.get(
  '/prospecting/jobs/next',
  write,
  wrap(async (req, res) => res.json({ jobId: await peekJob(workerOf(req)) })),
)
router.post(
  '/prospecting/jobs/:id/claim',
  write,
  wrap(async (req, res) => res.json(await claimJob(String(req.params.id), workerOf(req)))),
)
router.post(
  '/prospecting/jobs/:id/heartbeat',
  write,
  wrap(async (req, res) => {
    await heartbeatJob(String(req.params.id), req.body?.leaseId)
    res.json({ ok: true })
  }),
)
router.post(
  '/prospecting/jobs/:id/results',
  write,
  wrap(async (req, res) => res.json(await recordResult(String(req.params.id), req.body ?? {}))),
)
router.post(
  '/prospecting/jobs/:id/finish',
  write,
  wrap(async (req, res) => res.json(await finishJob(String(req.params.id), req.body ?? {}))),
)

export default router
