import mongoose, { type Types } from 'mongoose'

/**
 * Demande de changement d'adresse e-mail en attente de confirmation (audit
 * options-réglages C-09). L'adresse du compte ne change qu'au clic sur le lien
 * envoyé à la nouvelle adresse. Seule l'empreinte SHA-256 du jeton est stockée.
 * Logique : lib/auth/emailChange.ts.
 */
export interface IEmailChangeToken {
  userId: Types.ObjectId
  newEmail: string
  tokenHash: string
  expiresAt: Date
  usedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

const emailChangeTokenSchema = new mongoose.Schema<IEmailChangeToken>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    newEmail: { type: String, required: true, lowercase: true, trim: true },
    tokenHash: { type: String, required: true, unique: true },
    // Index TTL : la demande disparaît d'elle-même à l'échéance (purge différée
    // d'au plus une minute ; l'expiration est aussi contrôlée à la consommation).
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true },
)

export default mongoose.model<IEmailChangeToken>('EmailChangeToken', emailChangeTokenSchema)
