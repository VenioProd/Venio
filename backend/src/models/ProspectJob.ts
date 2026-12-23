import mongoose, { Schema, type Types } from 'mongoose'
import {
  JOB_EFFORTS,
  JOB_ENGINES,
  JOB_MAX_CONCURRENCY,
  JOB_STATUSES,
  JOB_TYPES,
  type ProspectJobEngine,
  type ProspectJobStatus,
  type ProspectJobType,
} from '../lib/prospecting/constants.js'

/** Lot de travail que le poste d'agents (Mac mini) vient chercher par l'API agent. */
export interface IProspectJob {
  _id: Types.ObjectId
  type: ProspectJobType
  status: ProspectJobStatus
  engine: ProspectJobEngine
  model: string
  effort: (typeof JOB_EFFORTS)[number]
  concurrency: number
  niche: Types.ObjectId | null
  /** Prospects à traiter ; vide pour une recherche. */
  prospects: Types.ObjectId[]
  /** Nombre d'entreprises voulues, pour une recherche. */
  limit: number
  /** Enchaîne recherche, tri du site et enrichissement sans nouvelle demande. */
  chain: boolean
  done: Types.ObjectId[]
  failures: { prospect: Types.ObjectId | null; error: string }[]
  foundCount: number
  error: string
  worker: string
  /** Change à chaque prise en charge : un poste évincé ne peut plus écrire sur le lot. */
  leaseId: string | null
  heartbeatAt: Date | null
  startedAt: Date | null
  finishedAt: Date | null
  requestedBy: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const schema = new Schema<IProspectJob>(
  {
    type: { type: String, enum: JOB_TYPES, required: true },
    status: { type: String, enum: JOB_STATUSES, default: 'QUEUED' },
    engine: { type: String, enum: JOB_ENGINES, default: 'CLAUDE' },
    model: { type: String, required: true, maxlength: 80 },
    effort: { type: String, enum: JOB_EFFORTS, default: 'high' },
    concurrency: { type: Number, default: 4, min: 1, max: JOB_MAX_CONCURRENCY },
    niche: { type: Schema.Types.ObjectId, ref: 'ProspectNiche', default: null },
    prospects: { type: [{ type: Schema.Types.ObjectId, ref: 'Prospect' }], default: [] },
    limit: { type: Number, default: 0 },
    chain: { type: Boolean, default: false },
    done: { type: [Schema.Types.ObjectId], default: [] },
    failures: {
      type: [
        new Schema(
          { prospect: { type: Schema.Types.ObjectId, default: null }, error: { type: String, maxlength: 500 } },
          { _id: false },
        ),
      ],
      default: [],
    },
    foundCount: { type: Number, default: 0 },
    error: { type: String, default: '', maxlength: 500 },
    worker: { type: String, default: '', maxlength: 120 },
    leaseId: { type: String, default: null },
    heartbeatAt: { type: Date, default: null },
    startedAt: { type: Date, default: null },
    finishedAt: { type: Date, default: null },
    requestedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true },
)
schema.index({ status: 1, createdAt: 1 })
schema.index({ createdAt: -1 })

export default mongoose.model<IProspectJob>('ProspectJob', schema)
