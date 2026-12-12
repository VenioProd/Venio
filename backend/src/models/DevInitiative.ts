import { DEV_AI_MODELS, DEV_REASONING_EFFORTS } from '../lib/dev/aiCatalog.js'
import mongoose, { Schema } from 'mongoose'

export const HORIZONS = ['NEXT', 'LATER', 'EXPLORE'] as const
const schema = new Schema(
  {
    project: { type: Schema.Types.ObjectId, ref: 'DevProject', required: true },
    title: { type: String, trim: true, required: true, maxlength: 160 },
    description: { type: String, trim: true, default: '', maxlength: 4000 },
    horizon: { type: String, enum: HORIZONS, default: 'LATER', required: true },
    recommendedModel: { type: String, enum: DEV_AI_MODELS, default: null },
    reasoningEffort: { type: String, enum: DEV_REASONING_EFFORTS, default: null },
    archived: { type: Boolean, default: false },
  },
  { timestamps: true, optimisticConcurrency: true },
)
schema.index({ project: 1, archived: 1, updatedAt: -1 })
export default mongoose.model('DevInitiative', schema)
