import mongoose, { Schema, type Types } from 'mongoose'

/** Page HTML de la maquette, hors du prospect pour ne pas alourdir les listes. */
export interface IProspectMockup {
  _id: Types.ObjectId
  prospect: Types.ObjectId
  html: string
  createdAt: Date
  updatedAt: Date
}

const schema = new Schema<IProspectMockup>(
  {
    prospect: { type: Schema.Types.ObjectId, ref: 'Prospect', required: true, unique: true },
    html: { type: String, required: true },
  },
  { timestamps: true },
)

export default mongoose.model<IProspectMockup>('ProspectMockup', schema)
