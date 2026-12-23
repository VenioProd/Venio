import mongoose, { Schema, type Types } from 'mongoose'

/** Niche de prospection : quel métier, dans quelle zone, avec quels critères. */
export interface IProspectNiche {
  _id: Types.ObjectId
  name: string
  area: string
  /** Consignes libres pour l'agent (taille, spécialité, exclusions). */
  criteria: string
  /** Ce que l'on propose à cette niche ; repris dans les messages. */
  offer: string
  targetCount: number
  archivedAt: Date | null
  createdBy: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const schema = new Schema<IProspectNiche>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    area: { type: String, default: '', trim: true, maxlength: 200 },
    criteria: { type: String, default: '', maxlength: 2000 },
    offer: { type: String, default: '', maxlength: 2000 },
    targetCount: { type: Number, default: 30, min: 1, max: 200 },
    archivedAt: { type: Date, default: null },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true },
)
schema.index({ archivedAt: 1, createdAt: -1 })

export default mongoose.model<IProspectNiche>('ProspectNiche', schema)
