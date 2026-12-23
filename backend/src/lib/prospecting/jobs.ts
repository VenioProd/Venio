import crypto from 'node:crypto'
import mongoose, { type Types } from 'mongoose'
import Prospect from '../../models/Prospect.js'
import ProspectJob, { type IProspectJob } from '../../models/ProspectJob.js'
import ProspectNiche from '../../models/ProspectNiche.js'
import ProspectingSettings, { getProspectingSettings } from '../../models/ProspectingSettings.js'
import {
  DEFAULT_MODELS,
  JOB_EFFORTS,
  JOB_ENGINES,
  JOB_LEASE_MS,
  JOB_MAX_CONCURRENCY,
  JOB_MAX_PROSPECTS,
  JOB_TYPES,
  MOCKUP_PLACEHOLDER,
  type ProspectJobEngine,
  type ProspectJobType,
  type ProspectStage,
} from './constants.js'
import {
  applyEnrichment,
  applyVerdict,
  importProspects,
  ProspectingError,
  saveDrafts,
  saveMockup,
} from './prospects.js'

/**
 * Lots confiés au poste d'agents. Le poste vient les chercher (aucun port à ouvrir sur le Mac mini) et rend
 * ses résultats un par un : un lot interrompu reprend là où il s'est arrêté.
 */

/** Étapes auxquelles chaque type de lot s'applique. */
const ELIGIBLE: Record<Exclude<ProspectJobType, 'FIND'>, ProspectStage[]> = {
  QUALIFY: ['FOUND'],
  ENRICH: ['QUALIFIED', 'ENRICHED', 'SITE_READY', 'DRAFTED'],
  SITE: ['ENRICHED', 'SITE_READY', 'DRAFTED', 'CONTACTED'],
  DRAFT: ['ENRICHED', 'SITE_READY', 'DRAFTED', 'CONTACTED'],
}

export interface JobInput {
  type?: unknown
  engine?: unknown
  model?: unknown
  effort?: unknown
  concurrency?: unknown
  niche?: unknown
  prospects?: unknown
  limit?: unknown
  chain?: unknown
}

const integer = (value: unknown, fallback: number, max: number): number =>
  Number.isInteger(value) ? Math.min(max, Math.max(1, value as number)) : fallback

export async function createJob(
  input: JobInput,
  requestedBy: string | Types.ObjectId | null,
): Promise<{ job: IProspectJob; skipped: number }> {
  const type = input.type as ProspectJobType
  if (!JOB_TYPES.includes(type)) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Type de lot inconnu')
  const engine = (input.engine ?? 'CLAUDE') as ProspectJobEngine
  if (!JOB_ENGINES.includes(engine)) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Moteur inconnu')
  const model = typeof input.model === 'string' && input.model.trim() ? input.model.trim() : DEFAULT_MODELS[engine]
  // Le modèle devient un argument de ligne de commande sur le poste d'agents.
  if (!/^[a-z0-9][a-z0-9.-]{1,60}$/i.test(model))
    throw new ProspectingError(400, 'VALIDATION_ERROR', 'Nom de modèle invalide')
  const effort = (input.effort ?? 'high') as (typeof JOB_EFFORTS)[number]
  if (!JOB_EFFORTS.includes(effort)) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Effort inconnu')
  const base = {
    type,
    engine,
    model,
    effort,
    concurrency: integer(input.concurrency, 4, JOB_MAX_CONCURRENCY),
    chain: input.chain === true,
    requestedBy,
  }

  if (type === 'FIND') {
    const niche = mongoose.isValidObjectId(input.niche)
      ? await ProspectNiche.findOne({ _id: input.niche as string, archivedAt: null })
      : null
    if (!niche) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Niche introuvable')
    if (await ProspectJob.exists({ type, niche: niche._id, status: { $in: ['QUEUED', 'RUNNING'] } }))
      throw new ProspectingError(409, 'JOB_ALREADY_ACTIVE', 'Une recherche est déjà en cours pour cette niche')
    const job = await ProspectJob.create({
      ...base,
      niche: niche._id,
      limit: integer(input.limit, niche.targetCount, JOB_MAX_PROSPECTS),
    })
    return { job: job.toObject(), skipped: 0 }
  }

  const ids = Array.isArray(input.prospects)
    ? [...new Set(input.prospects.map(String))].filter((id) => mongoose.isValidObjectId(id))
    : []
  if (ids.length === 0) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Aucun prospect sélectionné')
  if (ids.length > JOB_MAX_PROSPECTS)
    throw new ProspectingError(400, 'VALIDATION_ERROR', `${JOB_MAX_PROSPECTS} prospects au plus par lot`)
  const busy = await ProspectJob.distinct('prospects', { type, status: { $in: ['QUEUED', 'RUNNING'] } })
  const eligible = await Prospect.find({
    _id: { $in: ids, $nin: busy },
    stage: { $in: ELIGIBLE[type] },
    ...(type === 'DRAFT' ? { doNotContact: false } : {}),
  }).distinct('_id')
  if (eligible.length === 0)
    throw new ProspectingError(409, 'NOTHING_ELIGIBLE', 'Aucun prospect sélectionné n’est prêt pour cette étape')
  const job = await ProspectJob.create({ ...base, prospects: eligible })
  return { job: job.toObject(), skipped: ids.length - eligible.length }
}

const claimable = (now: Date) => ({
  $or: [
    { status: 'QUEUED' as const },
    { status: 'RUNNING' as const, heartbeatAt: { $lt: new Date(now.getTime() - JOB_LEASE_MS) } },
  ],
})

/** Le poste signale sa présence et apprend s'il a du travail. Lecture : ni journal ni clé d'idempotence. */
export async function peekJob(worker: string, now = new Date()): Promise<string | null> {
  await getProspectingSettings()
  await ProspectingSettings.updateOne(
    { key: 'default' },
    { $set: { workerName: worker.slice(0, 120), workerSeenAt: now } },
  )
  const job = await ProspectJob.findOne(claimable(now)).sort({ createdAt: 1 }).select('_id').lean()
  return job ? String(job._id) : null
}

export async function claimJob(id: string, worker: string, now = new Date()) {
  const job = await ProspectJob.findOneAndUpdate(
    { _id: id, ...claimable(now) },
    {
      $set: {
        status: 'RUNNING',
        worker: worker.slice(0, 120),
        leaseId: crypto.randomUUID(),
        heartbeatAt: now,
        startedAt: now,
      },
    },
    { returnDocument: 'after' },
  ).lean<IProspectJob>()
  if (!job) throw new ProspectingError(409, 'JOB_NOT_AVAILABLE', 'Ce lot n’est plus disponible')

  const settings = await getProspectingSettings()
  const handled = new Set([...job.done, ...job.failures.map((failure) => failure.prospect)].map(String))
  const prospects = await Prospect.find({ _id: { $in: job.prospects.filter((p) => !handled.has(String(p))) } })
    .select('-dedupKey -mockupToken -notes -doNotContact -lead -__v')
    .lean()
  const niches = await ProspectNiche.find({ _id: { $in: job.niche ? [job.niche] : prospects.map((p) => p.niche) } })
    .select('name area criteria offer')
    .lean()
  const known = job.niche ? await Prospect.find({ niche: job.niche }).select('company city').limit(500).lean() : []
  return {
    job: {
      id: String(job._id),
      leaseId: job.leaseId,
      type: job.type,
      engine: job.engine,
      model: job.model,
      effort: job.effort,
      concurrency: job.concurrency,
      limit: Math.max(0, job.limit - job.foundCount),
    },
    niches,
    prospects,
    known: known.map((p) => [p.company, p.city].filter(Boolean).join(', ')),
    sender: { name: settings.senderName, pitch: settings.pitch, mockupPlaceholder: MOCKUP_PLACEHOLDER },
  }
}

async function leased(id: string, leaseId: unknown, now = new Date()): Promise<IProspectJob> {
  const job =
    typeof leaseId === 'string'
      ? await ProspectJob.findOneAndUpdate(
          { _id: id, leaseId, status: 'RUNNING' },
          { $set: { heartbeatAt: now } },
          { returnDocument: 'after' },
        ).lean<IProspectJob>()
      : null
  if (!job) throw new ProspectingError(409, 'LEASE_LOST', 'Lot annulé ou repris par un autre poste')
  return job
}

export async function heartbeatJob(id: string, leaseId: unknown): Promise<void> {
  await leased(id, leaseId)
  // Pendant un lot, le poste n'interroge plus la file : ce signe de vie le garde affiché comme présent.
  await ProspectingSettings.updateOne({ key: 'default' }, { $set: { workerSeenAt: new Date() } })
}

/** Résultat d'un prospect (ou d'une recherche). Un échec est noté sans arrêter le lot. */
export async function recordResult(
  id: string,
  body: { leaseId?: unknown; prospect?: unknown; error?: unknown; data?: unknown },
) {
  const job = await leased(id, body.leaseId)
  const data = (body.data && typeof body.data === 'object' ? body.data : {}) as Record<string, unknown>

  if (job.type === 'FIND') {
    if (typeof body.error === 'string') {
      await ProspectJob.updateOne(
        { _id: id },
        { $push: { failures: { prospect: null, error: body.error.slice(0, 500) } } },
      )
      return { recorded: false }
    }
    const rows = (Array.isArray(data.companies) ? data.companies : []).slice(0, job.limit - job.foundCount)
    const result = await importProspects(job.niche!, rows)
    await ProspectJob.updateOne(
      { _id: id },
      { $inc: { foundCount: result.created.length }, $push: { prospects: { $each: result.created } } },
    )
    return { recorded: true, ...result, created: result.created.length }
  }

  const target = job.prospects.find((p) => String(p) === String(body.prospect))
  if (!target) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Ce prospect ne fait pas partie du lot')
  let error = typeof body.error === 'string' ? body.error || 'Échec de l’agent' : ''
  if (!error) {
    try {
      if (job.type === 'QUALIFY') await applyVerdict(target, data)
      else if (job.type === 'ENRICH') await applyEnrichment(target, data)
      else if (job.type === 'SITE') await saveMockup(target, data.html)
      else await saveDrafts(target, data.messages)
    } catch (err) {
      if (!(err instanceof ProspectingError)) throw err
      error = err.message
    }
  }
  await ProspectJob.updateOne(
    { _id: id, done: { $ne: target }, 'failures.prospect': { $ne: target } },
    error ? { $push: { failures: { prospect: target, error: error.slice(0, 500) } } } : { $addToSet: { done: target } },
  )
  return { recorded: !error, ...(error ? { error } : {}) }
}

const NEXT: Partial<Record<ProspectJobType, ProspectJobType>> = { FIND: 'QUALIFY', QUALIFY: 'ENRICH' }

export async function finishJob(id: string, body: { leaseId?: unknown; error?: unknown }) {
  const job = await leased(id, body.leaseId)
  const error = typeof body.error === 'string' ? body.error.slice(0, 500) : ''
  const produced = job.type === 'FIND' ? job.foundCount : job.done.length
  const failed = Boolean(error) || (produced === 0 && job.failures.length > 0)
  const closed = await ProspectJob.findOneAndUpdate(
    { _id: id, leaseId: job.leaseId, status: 'RUNNING' },
    { $set: { status: failed ? 'FAILED' : 'DONE', error, finishedAt: new Date(), leaseId: null } },
    { returnDocument: 'after' },
  ).lean<IProspectJob>()
  if (!closed) throw new ProspectingError(409, 'LEASE_LOST', 'Lot annulé ou repris par un autre poste')

  const next = NEXT[job.type]
  const batch = job.type === 'FIND' ? job.prospects : job.done
  if (job.chain && next && batch.length > 0) {
    try {
      await createJob(
        {
          type: next,
          engine: job.engine,
          model: job.model,
          effort: job.effort,
          concurrency: job.concurrency,
          prospects: batch,
          chain: true,
        },
        job.requestedBy,
      )
    } catch (err) {
      // Tous les prospects ont été écartés : il n'y a pas de suite, le lot reste réussi.
      if (!(err instanceof ProspectingError)) throw err
    }
  }
  return { status: closed.status }
}

export async function cancelJob(id: string): Promise<void> {
  const result = await ProspectJob.updateOne(
    { _id: id, status: { $in: ['QUEUED', 'RUNNING'] } },
    { $set: { status: 'CANCELLED', leaseId: null, finishedAt: new Date() } },
  )
  if (result.modifiedCount === 0) throw new ProspectingError(409, 'JOB_CLOSED', 'Ce lot est déjà terminé')
}
