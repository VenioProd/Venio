import mongoose, { Schema } from 'mongoose'

// Collection séparée des campagnes pour exclure les accès des exports, rapports et listes.
const schema = new Schema(
  {
    campaign: { type: Schema.Types.ObjectId, ref: 'BetaCampaign', required: true, index: true },
    profile: { type: String, required: true, maxlength: 120 },
    url: { type: String, required: true, maxlength: 500 },
    login: { type: String, required: true, maxlength: 320 },
    sealedPassword: { type: String, required: true, select: false },
  },
  { timestamps: true },
)

export default mongoose.model('BetaTestAccount', schema)
