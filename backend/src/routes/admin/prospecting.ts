import express, { type NextFunction, type Request, type RequestHandler, type Response } from 'express'
import mongoose from 'mongoose'
import auth from '../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import CrmSettings from '../../models/CrmSettings.js'
import Prospect, { type IProspect } from '../../models/Prospect.js'
import ProspectJob from '../../models/ProspectJob.js'
import ProspectMockup from '../../models/ProspectMockup.js'
import ProspectNiche from '../../models/ProspectNiche.js'
import ProspectingSettings, { getProspectingSettings } from '../../models/ProspectingSettings.js'
import { buildActorFromReq, recordAudit } from '../../lib/audit/auditHelpers.js'
import { addPhoneSuppression } from '../../lib/callGuards.js'
import { createLead, isLeadChangeError } from '../../lib/crmLeadService.js'
import { addSuppression } from '../../lib/crmPrivacy.js'
import { administersCrm, crmEntityRestriction } from '../../lib/crmScope.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import {
  AUTOMATED_CHANNELS,
  MESSAGE_STATUSES,
  PROSPECT_CHANNELS,
  PROSPECT_STAGES,
  SITE_VERDICTS,
} from '../../lib/prospecting/constants.js'
import { cancelJob, createJob } from '../../lib/prospecting/jobs.js'
import {
  channelTarget,
  dedupKeyOf,
  mockupUrl,
  normalizeProspectFields,
  ProspectingError,
} from '../../lib/prospecting/prospects.js'
import {
  approveMessages,
  emailsStartedToday,
  markSentManually,
  prepareManual,
  unapproveMessage,
  type MessageRef,
} from '../../lib/prospecting/sending.js'
import { csvCell } from '../crmExtras.js'

/** Prospection (/api/admin/prospecting) : niches, prospects, lots d'agents et messages. */
const router = express.Router()

const PAGE_MAX = 100
const BULK_MAX = 200
const isId = (value: unknown): value is string => typeof value === 'string' && mongoose.isValidObjectId(value)
const fail = (status: number, code: string, message: string): never => {
  throw new ProspectingError(status, code, message)
}

const wrap =
  (fn: (req: Request, res: Response) => Promise<unknown>): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    if ([req.params.id, req.params.messageId].some((id) => id !== undefined && !isId(id)))
      return void res.status(400).json({ error: 'Identifiant invalide', code: 'VALIDATION_ERROR' })
    fn(req, res).catch((err) => {
      if (err instanceof ProspectingError || isLeadChangeError(err))
        return void res.status(err.status).json({ error: err.message, code: err.code })
      next(err)
    })
  }

router.use(auth, requireAdmin, requirePermission(PERMISSIONS.MANAGE_CRM), (req, res, next) => {
  // La prospection est portée par Venio : un membre limité à d'autres entités n'y a pas accès.
  const entities = crmEntityRestriction(req)
  if (entities && !entities.includes('VENIO'))
    return void res.status(403).json({ error: 'Prospection réservée à l’entité Venio', code: 'FORBIDDEN' })
  next()
})

/** Envoyer en nombre et changer les réglages engage le groupe : mêmes droits que les séquences d'e-mails. */
const adminOnly: RequestHandler = (req, res, next) => {
  if (administersCrm(req)) return next()
  res.status(403).json({ error: 'Réservé aux administrateurs du CRM', code: 'FORBIDDEN' })
}

// ───────────────── Vue d'ensemble et réglages ─────────────────

router.get(
  '/overview',
  wrap(async (req, res) => {
    const [stages, niches, settings, sentToday, queued, activeJobs, due] = await Promise.all([
      Prospect.aggregate<{ _id: string; n: number }>([{ $group: { _id: '$stage', n: { $sum: 1 } } }]),
      ProspectNiche.find({ archivedAt: null }).sort({ createdAt: -1 }).lean(),
      getProspectingSettings(),
      emailsStartedToday(),
      Prospect.countDocuments({ 'messages.status': 'APPROVED' }),
      ProspectJob.countDocuments({ status: { $in: ['QUEUED', 'RUNNING'] } }),
      Prospect.countDocuments({ stage: 'CONTACTED', nextFollowUpAt: { $lte: new Date() } }),
    ])
    const perNiche = await Prospect.aggregate<{ _id: mongoose.Types.ObjectId; total: number; kept: number }>([
      {
        $group: {
          _id: '$niche',
          total: { $sum: 1 },
          kept: { $sum: { $cond: [{ $in: ['$stage', ['DISCARDED', 'FOUND']] }, 0, 1] } },
        },
      },
    ])
    const counts = new Map(perNiche.map((row) => [String(row._id), row]))
    res.json({
      stages: Object.fromEntries(PROSPECT_STAGES.map((s) => [s, stages.find((row) => row._id === s)?.n ?? 0])),
      niches: niches.map((niche) => ({
        ...niche,
        total: counts.get(String(niche._id))?.total ?? 0,
        kept: counts.get(String(niche._id))?.kept ?? 0,
      })),
      settings,
      sentToday,
      queued,
      activeJobs,
      followUpsDue: due,
      canSend: administersCrm(req),
    })
  }),
)

router.patch(
  '/settings',
  adminOnly,
  wrap(async (req, res) => {
    const b = req.body ?? {}
    const set: Record<string, unknown> = {}
    for (const [key, max] of [
      ['senderName', 80],
      ['signature', 1000],
      ['pitch', 2000],
    ] as const)
      if (typeof b[key] === 'string') set[key] = b[key].trim().slice(0, max)
    if (set.senderName === '') fail(400, 'VALIDATION_ERROR', 'Le nom d’expéditeur est requis')
    for (const [key, max] of [
      ['dailyEmailLimit', 200],
      ['followUpDays', 60],
    ] as const) {
      if (b[key] === undefined) continue
      if (!Number.isInteger(b[key]) || b[key] < 1 || b[key] > max)
        fail(400, 'VALIDATION_ERROR', `${key} : entier entre 1 et ${max}`)
      set[key] = b[key]
    }
    if (typeof b.sendingPaused === 'boolean') set.sendingPaused = b.sendingPaused
    await getProspectingSettings()
    res.json(
      await ProspectingSettings.findOneAndUpdate({ key: 'default' }, { $set: set }, { returnDocument: 'after' }).lean(),
    )
  }),
)

// ───────────────── Niches ─────────────────

function nichePayload(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {}
  for (const [key, max] of [
    ['name', 120],
    ['area', 200],
    ['criteria', 2000],
    ['offer', 2000],
  ] as const)
    if (typeof body[key] === 'string') out[key] = body[key].trim().slice(0, max)
  if (body.targetCount !== undefined) {
    if (!Number.isInteger(body.targetCount) || Number(body.targetCount) < 1 || Number(body.targetCount) > 200)
      fail(400, 'VALIDATION_ERROR', 'Nombre d’entreprises : entre 1 et 200')
    out.targetCount = body.targetCount
  }
  if (out.name === '') fail(400, 'VALIDATION_ERROR', 'Le nom de la niche est requis')
  return out
}

router.post(
  '/niches',
  wrap(async (req, res) => {
    const data = nichePayload(req.body ?? {})
    if (!data.name) fail(400, 'VALIDATION_ERROR', 'Le nom de la niche est requis')
    res.status(201).json(await ProspectNiche.create({ ...data, createdBy: req.user!.id }))
  }),
)
router.patch(
  '/niches/:id',
  wrap(async (req, res) => {
    const set = nichePayload(req.body ?? {})
    if (typeof req.body?.archived === 'boolean') set.archivedAt = req.body.archived ? new Date() : null
    const niche = await ProspectNiche.findByIdAndUpdate(
      req.params.id,
      { $set: set },
      { returnDocument: 'after' },
    ).lean()
    if (!niche) fail(404, 'NOT_FOUND', 'Niche introuvable')
    res.json(niche)
  }),
)

// ───────────────── Prospects ─────────────────

function prospectFilter(query: Request['query']): Record<string, unknown> {
  const filter: Record<string, unknown> = {}
  if (isId(query.niche)) filter.niche = query.niche
  if (PROSPECT_STAGES.includes(query.stage as never)) filter.stage = query.stage
  else filter.stage = { $ne: 'DISCARDED' }
  if (SITE_VERDICTS.includes(query.verdict as never)) filter.siteVerdict = query.verdict
  if (PROSPECT_CHANNELS.includes(query.channel as never)) filter.preferredChannel = query.channel
  if (query.due === '1') Object.assign(filter, { stage: 'CONTACTED', nextFollowUpAt: { $lte: new Date() } })
  if (typeof query.q === 'string' && query.q.trim()) {
    const regex = new RegExp(
      query.q
        .trim()
        .slice(0, 100)
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      'i',
    )
    filter.$or = [{ company: regex }, { city: regex }, { contactName: regex }, { email: regex }]
  }
  return filter
}

const present = (prospect: IProspect) => ({
  ...prospect,
  mockupToken: undefined,
  mockupUrl: prospect.mockupToken ? mockupUrl(prospect.mockupToken) : null,
})

router.get(
  '/prospects',
  wrap(async (req, res) => {
    const page = Math.max(1, Math.floor(Number(req.query.page)) || 1)
    const pageSize = Math.min(PAGE_MAX, Math.max(1, Math.floor(Number(req.query.pageSize)) || 50))
    const filter = prospectFilter(req.query)
    const [items, total] = await Promise.all([
      Prospect.find(filter)
        .select('-messages.body')
        .populate('niche', 'name')
        .sort({ priority: -1, createdAt: -1, _id: 1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean<IProspect[]>(),
      Prospect.countDocuments(filter),
    ])
    res.json({ items: items.map(present), total, page, pageSize })
  }),
)

const EXPORT: [string, (p: IProspect & { niche: unknown }) => unknown][] = [
  ['Entreprise', (p) => p.company],
  ['Niche', (p) => (p.niche as { name?: string } | null)?.name],
  ['Activité', (p) => p.activity],
  ['Étape', (p) => p.stage],
  ['Avis sur le site', (p) => p.siteVerdict],
  ['Note du site', (p) => p.siteScore],
  ['Site', (p) => p.website],
  ['Contact', (p) => p.contactName],
  ['Fonction', (p) => p.contactRole],
  ['E-mail', (p) => p.email],
  ['Téléphone', (p) => p.phone],
  ['WhatsApp', (p) => p.whatsapp],
  ['Instagram', (p) => p.instagram],
  ['Facebook', (p) => p.facebook],
  ['LinkedIn', (p) => p.linkedin],
  ['Canal conseillé', (p) => p.preferredChannel],
  ['Raison du canal', (p) => p.channelReason],
  ['Accroche', (p) => p.hook],
  ['Adresse', (p) => p.address],
  ['Code postal', (p) => p.postalCode],
  ['Ville', (p) => p.city],
  ['SIRET', (p) => p.siret],
  ['Note Google', (p) => p.googleRating],
  ['Avis Google', (p) => p.googleReviewCount],
  ['Maquette', (p) => (p.mockupToken ? mockupUrl(p.mockupToken) : '')],
  ['Prises de contact', (p) => p.contactCount],
  ['Dernier contact', (p) => p.lastContactAt?.toISOString().slice(0, 10)],
  ['Prochaine relance', (p) => p.nextFollowUpAt?.toISOString().slice(0, 10)],
  ['Sources', (p) => p.sources.join(' | ')],
]

router.get(
  '/prospects/export',
  wrap(async (req, res) => {
    const rows = await Prospect.find(prospectFilter(req.query))
      .populate('niche', 'name')
      .sort({ createdAt: -1 })
      .limit(5000)
      .lean<IProspect[]>()
    await recordAudit({
      action: 'CRM_LEADS_EXPORT',
      actor: buildActorFromReq(req),
      entityType: 'Prospect',
      summary: `Export de ${rows.length} prospect(s)`,
    })
    const lines = [
      EXPORT.map(([label]) => csvCell(label)),
      ...rows.map((p) => EXPORT.map(([, get]) => csvCell(get(p)))),
    ]
    res.setHeader('Content-Disposition', 'attachment; filename="prospects.csv"')
    res.type('text/csv').send(`\uFEFF${lines.map((line) => line.join(';')).join('\r\n')}`)
  }),
)

router.get(
  '/prospects/:id',
  wrap(async (req, res) => {
    const prospect = await Prospect.findById(req.params.id).populate('niche', 'name').lean<IProspect>()
    if (!prospect) fail(404, 'NOT_FOUND', 'Prospect introuvable')
    res.json(present(prospect!))
  }),
)

router.patch(
  '/prospects/:id',
  wrap(async (req, res) => {
    const prospect = await Prospect.findById(req.params.id)
    if (!prospect) return fail(404, 'NOT_FOUND', 'Prospect introuvable')
    const b = req.body ?? {}
    const fields = normalizeProspectFields(b)
    if (fields.company === '') fail(400, 'VALIDATION_ERROR', 'Le nom de l’entreprise est requis')
    prospect.set(fields)
    if (typeof b.notes === 'string') prospect.notes = b.notes.slice(0, 5000)
    if (b.nextFollowUpAt !== undefined) {
      const date = b.nextFollowUpAt ? new Date(b.nextFollowUpAt) : null
      if (date && Number.isNaN(date.getTime())) fail(400, 'VALIDATION_ERROR', 'Date de relance invalide')
      prospect.nextFollowUpAt = date
    }
    if (prospect.preferredChannel && !channelTarget(prospect, prospect.preferredChannel))
      fail(400, 'VALIDATION_ERROR', 'Aucune coordonnée pour ce canal')
    prospect.dedupKey = dedupKeyOf(prospect.company, prospect.city)
    try {
      await prospect.save()
    } catch (err) {
      if ((err as { code?: number }).code === 11000)
        fail(409, 'DUPLICATE_PROSPECT', 'Un prospect du même nom existe déjà dans cette ville')
      throw err
    }
    res.json(present(prospect.toObject()))
  }),
)

const BULK: Record<string, { from: Record<string, unknown>; set: Record<string, unknown> }> = {
  discard: {
    from: { stage: { $nin: ['CONVERTED', 'DISCARDED'] } },
    set: { stage: 'DISCARDED', discardReason: 'Écarté à la main', nextFollowUpAt: null },
  },
  replied: {
    from: { stage: 'CONTACTED' },
    set: { stage: 'REPLIED', nextFollowUpAt: null },
  },
}

router.post(
  '/prospects/bulk',
  wrap(async (req, res) => {
    const ids = Array.isArray(req.body?.ids) ? req.body.ids.filter(isId) : []
    if (ids.length === 0 || ids.length > BULK_MAX) fail(400, 'VALIDATION_ERROR', `De 1 à ${BULK_MAX} prospects`)
    const action = String(req.body?.action)
    if (action === 'restore') {
      // La fiche reprend là où ses données le permettent ; un site jugé bon redevient à traiter par choix humain.
      const rows = await Prospect.find({ _id: { $in: ids }, stage: 'DISCARDED', doNotContact: false })
      for (const row of rows) {
        row.stage = row.mockupToken
          ? 'SITE_READY'
          : row.preferredChannel
            ? 'ENRICHED'
            : row.siteVerdict === 'PENDING'
              ? 'FOUND'
              : 'QUALIFIED'
        row.discardReason = ''
        await row.save()
      }
      return res.json({ updated: rows.length })
    }
    if (action === 'oppose') {
      const { callDefaultRegion } = await CrmSettings.getSettings()
      const rows = await Prospect.find({ _id: { $in: ids } })
      for (const row of rows) {
        if (row.email) await addSuppression(row.email, { reason: 'OPPOSITION', createdBy: req.user!.id })
        for (const phone of [row.phone, row.whatsapp])
          if (phone)
            await addPhoneSuppression(phone, {
              reason: 'OPPOSITION',
              createdBy: req.user!.id,
              leadId: null,
              region: callDefaultRegion || 'FR',
            })
        row.set({ doNotContact: true, stage: 'DISCARDED', discardReason: 'Opposition', nextFollowUpAt: null })
        await row.save()
      }
      return res.json({ updated: rows.length })
    }
    const change = BULK[action]
    if (!change) return fail(400, 'VALIDATION_ERROR', 'Action inconnue')
    const set = action === 'replied' ? { ...change.set, repliedAt: new Date() } : change.set
    const result = await Prospect.updateMany({ _id: { $in: ids }, ...change.from }, { $set: set })
    res.json({ updated: result.modifiedCount })
  }),
)

/** Suppression définitive, données et maquette (demande d'effacement ou erreur de recherche). */
router.delete(
  '/prospects/:id',
  adminOnly,
  wrap(async (req, res) => {
    const prospect = await Prospect.findByIdAndDelete(req.params.id).select('_id').lean()
    if (!prospect) fail(404, 'NOT_FOUND', 'Prospect introuvable')
    await ProspectMockup.deleteOne({ prospect: req.params.id })
    res.json({ ok: true })
  }),
)

router.post(
  '/prospects/:id/convert',
  wrap(async (req, res) => {
    // La réservation évite deux leads sur un double clic ; elle est levée si la création échoue.
    const prospect = await Prospect.findOneAndUpdate(
      { _id: req.params.id, stage: { $nin: ['CONVERTED', 'DISCARDED'] } },
      { $set: { stage: 'CONVERTED', nextFollowUpAt: null } },
      { returnDocument: 'before' },
    ).lean<IProspect>()
    if (!prospect) return fail(409, 'PROSPECT_CLOSED', 'Prospect écarté ou déjà converti')
    try {
      const { lead } = await createLead(
        {
          company: prospect.company,
          contactName: prospect.contactName,
          contactRole: prospect.contactRole,
          contactEmail: prospect.email,
          contactPhone: prospect.phone || prospect.whatsapp,
          website: prospect.website,
          city: prospect.city,
          sector: prospect.activity.slice(0, 80),
          source: 'Prospection',
          sourceDetail: prospect.sources[0]?.slice(0, 300) ?? '',
          project: 'VENIO',
          businessContact: true,
          lastContactAt: prospect.lastContactAt,
          status: prospect.contactCount > 0 ? 'CONTACTED' : 'LEAD',
          notes: [
            prospect.siteSummary && `Site actuel : ${prospect.siteSummary}`,
            prospect.hook,
            prospect.mockupToken && `Maquette : ${mockupUrl(prospect.mockupToken)}`,
            prospect.notes,
          ]
            .filter(Boolean)
            .join('\n\n'),
          createdBy: req.user!.id,
          assignedTo: req.user!.id,
        },
        { actor: req.user!.id, source: 'admin', validateAssignee: false },
      )
      await Prospect.updateOne({ _id: prospect._id }, { $set: { lead: lead._id } })
      res.status(201).json({ leadId: String(lead._id) })
    } catch (err) {
      await Prospect.updateOne(
        { _id: prospect._id },
        { $set: { stage: prospect.stage, nextFollowUpAt: prospect.nextFollowUpAt } },
      )
      throw err
    }
  }),
)

// ───────────────── Lots d'agents ─────────────────

router.get(
  '/jobs',
  wrap(async (_req, res) => {
    const jobs = await ProspectJob.find().sort({ createdAt: -1 }).limit(30).populate('niche', 'name').lean()
    res.json({
      items: jobs.map(({ prospects, done, failures, leaseId: _leaseId, ...job }) => ({
        ...job,
        total: job.type === 'FIND' ? job.limit : prospects.length,
        doneCount: job.type === 'FIND' ? job.foundCount : done.length,
        failedCount: failures.length,
        lastFailure: failures.at(-1)?.error ?? '',
      })),
    })
  }),
)
router.post(
  '/jobs',
  wrap(async (req, res) => {
    const { job, skipped } = await createJob(req.body ?? {}, req.user!.id)
    res.status(201).json({ id: String(job._id), total: job.prospects.length, skipped })
  }),
)
router.post(
  '/jobs/:id/cancel',
  wrap(async (req, res) => {
    await cancelJob(String(req.params.id))
    res.json({ ok: true })
  }),
)

// ───────────────── Messages ─────────────────

router.get(
  '/messages',
  wrap(async (req, res) => {
    const status = MESSAGE_STATUSES.includes(req.query.status as never) ? String(req.query.status) : 'DRAFT'
    const match: Record<string, unknown> = { 'messages.status': status }
    if (PROSPECT_CHANNELS.includes(req.query.channel as never)) match['messages.channel'] = req.query.channel
    const items = await Prospect.aggregate([
      {
        $match: { ...match, ...(status === 'DRAFT' ? { stage: { $nin: ['DISCARDED', 'CONVERTED', 'REPLIED'] } } : {}) },
      },
      { $unwind: '$messages' },
      { $match: match },
      { $sort: { 'messages.createdAt': -1, _id: 1 } },
      { $limit: BULK_MAX },
      {
        $project: {
          _id: 0,
          prospect: '$_id',
          company: 1,
          city: 1,
          email: 1,
          contactName: 1,
          preferredChannel: 1,
          hasMockup: { $ne: ['$mockupToken', null] },
          message: '$messages',
        },
      },
    ])
    res.json({
      items: items.map((item) => ({ ...item, automated: AUTOMATED_CHANNELS.includes(item.message.channel) })),
    })
  }),
)

router.post(
  '/messages/approve',
  adminOnly,
  wrap(async (req, res) => {
    const refs: MessageRef[] = Array.isArray(req.body?.messages)
      ? req.body.messages.filter((ref: Partial<MessageRef>) => isId(ref?.prospect) && isId(ref?.message))
      : []
    if (refs.length === 0 || refs.length > BULK_MAX) fail(400, 'VALIDATION_ERROR', `De 1 à ${BULK_MAX} messages`)
    const result = await approveMessages(refs, req.user!.id)
    if (result.approved.length > 0)
      await recordAudit({
        action: 'PROSPECTING_EMAILS_APPROVE',
        actor: buildActorFromReq(req),
        entityType: 'Prospect',
        summary: `Envoi approuvé pour ${result.approved.length} e-mail(s) de prospection`,
        extra: { prospects: result.approved.map((ref) => ref.prospect) },
      })
    res.json({ approved: result.approved.length, refused: result.refused })
  }),
)

const refOf = (req: Request): MessageRef => ({
  prospect: String(req.params.id),
  message: String(req.params.messageId),
})

router.patch(
  '/prospects/:id/messages/:messageId',
  wrap(async (req, res) => {
    const { prospect, message } = refOf(req)
    const body = typeof req.body?.body === 'string' ? req.body.body.trim().slice(0, 5000) : ''
    if (!body) fail(400, 'VALIDATION_ERROR', 'Le message est vide')
    const subject = String(req.body?.subject ?? '')
      .replace(/[\r\n]+/g, ' ')
      .trim()
      .slice(0, 200)
    const result = await Prospect.updateOne(
      { _id: prospect, messages: { $elemMatch: { _id: message, status: 'DRAFT' } } },
      { $set: { 'messages.$.body': body, 'messages.$.subject': subject } },
    )
    if (!result.matchedCount) fail(409, 'NOT_A_DRAFT', 'Seul un brouillon peut être modifié')
    res.json({ ok: true })
  }),
)
router.post(
  '/prospects/:id/messages/:messageId/withdraw',
  adminOnly,
  wrap(async (req, res) => {
    await unapproveMessage(refOf(req))
    res.json({ ok: true })
  }),
)
router.get(
  '/prospects/:id/messages/:messageId/manual',
  wrap(async (req, res) => res.json(await prepareManual(refOf(req)))),
)
router.post(
  '/prospects/:id/messages/:messageId/sent',
  wrap(async (req, res) => {
    await markSentManually(refOf(req), req.user!.id)
    res.json({ ok: true })
  }),
)

export default router
