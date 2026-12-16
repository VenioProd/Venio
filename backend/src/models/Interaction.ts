import { syncTombstones } from '../lib/syncTombstones.js'
import mongoose from 'mongoose'
import type { IInteraction } from '../types/models/index.js'
import User from './User.js'
import { isInternalCrmMember } from '../lib/permissions.js'

export const INTERACTION_SUBJECT_TYPES = ['LEAD', 'CLIENT'] as const
export const INTERACTION_KINDS = ['EMAIL', 'CALL', 'MEETING', 'NOTE'] as const
export const INTERACTION_DIRECTIONS = ['OUT', 'IN', 'NONE'] as const

export const INTERACTION_BODY_MAX_LENGTH = 20000
export const INTERACTION_SUBJECT_MAX_LENGTH = 500

const recipientSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    name: { type: String, default: '' },
    status: { type: String, enum: ['SENT', 'FAILED'], required: true },
    error: { type: String, default: '' },
  },
  { _id: false },
)

/**
 * Un échange entre l'équipe et un interlocuteur — appel, rendez-vous, email ou
 * note. Distinct de LeadActivity et ClientActivity, qui consignent ce que le
 * système a fait ; ici on consigne ce que des humains se sont dit.
 */
const interactionSchema = new mongoose.Schema<IInteraction>(
  {
    subjectType: { type: String, enum: INTERACTION_SUBJECT_TYPES, required: true },
    subjectId: { type: mongoose.Schema.Types.ObjectId, required: true },
    kind: { type: String, enum: INTERACTION_KINDS, required: true },
    outcome: { type: String, trim: true, maxlength: 60 },
    scriptTag: { type: String, trim: true, maxlength: 60 },
    durationSec: { type: Number, min: 0 },
    direction: { type: String, enum: INTERACTION_DIRECTIONS, default: 'NONE' },
    // Distinct de createdAt : un appel se consigne souvent après coup, et la
    // timeline doit le classer à sa date réelle.
    occurredAt: { type: Date, required: true, default: () => new Date() },
    endsAt: { type: Date },
    subject: { type: String, default: '', trim: true, maxlength: INTERACTION_SUBJECT_MAX_LENGTH },
    body: { type: String, default: '', maxlength: INTERACTION_BODY_MAX_LENGTH },
    pinned: { type: Boolean, default: false },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    teamCallHidden: { type: Boolean, select: false },
    recipients: { type: [recipientSchema], default: [] },
    deliveryStatus: {
      type: String,
      enum: ['NONE', 'SENT', 'PARTIAL', 'FAILED'],
      default: 'NONE',
    },
    // Pas de valeur par défaut : le champ doit rester ABSENT hors migration,
    // sinon l'index unique ci-dessous voit autant de `null` que de documents.
    migratedFrom: { type: String },
    // Langue du texte détectée sur l'appareil. Le serveur garde l'original et
    // ne traduit jamais : la traduction se fait sur l'appareil qui l'affiche.
    lang: { type: String, enum: ['fr', 'en', null], default: null },
    clientRequestId: { type: String, select: false },
    callUndo: {
      type: new mongoose.Schema(
        {
          leadBefore: { type: mongoose.Schema.Types.Mixed, required: true },
          activityId: { type: mongoose.Schema.Types.ObjectId, default: null },
          // « Mauvais interlocuteur » : les interlocuteurs posés par l'appel ; l'annulation est refusée s'ils ont changé.
          contactsAfter: { type: String, default: null },
        },
        { _id: false },
      ),
      select: false,
    },
    clientRequestHash: { type: String, select: false },
    audio: {
      type: new mongoose.Schema(
        {
          filename: { type: String, required: true },
          originalName: { type: String, required: true },
          mimeType: { type: String, required: true },
          size: { type: Number, required: true },
        },
        { _id: false },
      ),
      default: null,
    },
  },
  { timestamps: true },
)

interactionSchema.index({ subjectType: 1, subjectId: 1, occurredAt: -1 })
interactionSchema.index({ subjectType: 1, subjectId: 1, pinned: -1, occurredAt: -1 })
// Index partiel plutôt que sparse : sparse n'écarte que les documents où le
// champ est absent, et laisserait passer une collision entre deux `null`.
interactionSchema.index(
  { migratedFrom: 1 },
  { unique: true, partialFilterExpression: { migratedFrom: { $type: 'string' } } },
)

interactionSchema.index(
  { author: 1, clientRequestId: 1 },
  {
    unique: true,
    partialFilterExpression: { clientRequestId: { $type: 'string' } },
  },
)

syncTombstones(interactionSchema, 'interactions')

interactionSchema.pre('save', async function () {
  if (!this.isNew || this.kind !== 'CALL' || this.subjectType !== 'LEAD') return
  const author =
    this.author &&
    (await User.findById(this.author)
      .select('role isActive grantedPermissions deniedPermissions')
      .session(this.$session())
      .lean())
  if (!author || !isInternalCrmMember(author)) this.teamCallHidden = true
})

export default mongoose.model<IInteraction>('Interaction', interactionSchema)
