import mongoose from 'mongoose'
import type { IUser } from '../types/models/index.js'
import { GROUP_ENTITIES } from '../lib/groupEntities.js'
import { isInternalCrmMember } from '../lib/permissions.js'

const userAddressSchema = new mongoose.Schema(
  {
    line1: { type: String, default: '' },
    line2: { type: String, default: '' },
    city: { type: String, default: '' },
    postalCode: { type: String, default: '' },
    country: { type: String, default: '' },
  },
  { _id: false },
)

const userSchema = new mongoose.Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: [
        'CLIENT',
        'SUPER_ADMIN',
        'ADMIN',
        'MANAGER',
        'RH',
        'COMMERCIAL',
        'COMPTABLE',
        'VIEWER',
        'STAGIAIRE',
        'COMMERCIAL_EXTERNE',
        'AGENT',
      ],
      required: true,
    },
    name: { type: String, required: true },
    title: { type: String, default: '' },
    companyName: { type: String, default: '' },
    serviceType: { type: String, default: '' }, // Service pour lequel le client paie (ex. Communication, Développement web)
    phone: { type: String, default: '' },
    website: { type: String, default: '' },
    address: { type: userAddressSchema, default: () => ({}) },
    tags: { type: [String], default: [] },
    source: {
      type: String,
      enum: ['REFERRAL', 'INBOUND', 'OUTBOUND', 'PARTNER', 'AUTRE'],
      default: 'AUTRE',
    },
    ownerAdminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    // Capacité hebdomadaire (heures) pour la charge d'équipe de la page Projets.
    weeklyCapacityHours: { type: Number, default: 35, min: 0, max: 80 },
    // Lead dont la conversion a créé ce compte client. Posé à la création
    // seulement : un lead rattaché après coup (doublon, même email) n'en hérite pas.
    originLead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', default: null },
    status: {
      type: String,
      enum: ['PROSPECT', 'ACTIF', 'EN_PAUSE', 'CLOS', 'ARCHIVE'],
      default: 'ACTIF',
    },
    onboardingStatus: {
      type: String,
      enum: ['A_FAIRE', 'EN_COURS', 'TERMINE'],
      default: 'A_FAIRE',
    },
    healthStatus: {
      type: String,
      enum: ['BON', 'ATTENTION', 'CRITIQUE'],
      default: 'BON',
    },
    lastContactAt: { type: Date, default: null },
    archivedAt: { type: Date, default: null },
    anonymizedAt: { type: Date, default: null },
    // 2FA fields : jamais lus par défaut, une liste d'administrateurs ne doit pas exposer le second facteur.
    twoFactorSecret: { type: String, default: null, select: false },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorRecoveryCodeHashes: { type: [String], default: [], select: false },
    // Dernier pas TOTP accepté : un code déjà utilisé ne passe plus (anti-rejeu, VENIO-117).
    twoFactorLastUsedStep: { type: Number, default: null, select: false },
    // Set lazily at the first privileged login after rollout: existing admins
    // retain access long enough to enroll without a deployment lock-out.
    mfaGraceUntil: { type: Date, default: null },
    jobTitle: { type: String, default: '' },
    isAssociate: { type: Boolean, default: false },
    // Fine-grained permission overrides
    grantedPermissions: { type: [String], default: [] },
    deniedPermissions: { type: [String], default: [] },
    // Périmètre CRM par entité du groupe (lib/groupEntities). Vide : aucune restriction.
    crmEntities: { type: [{ type: String, enum: [...GROUP_ENTITIES] }], default: [] },
    // Security tracking
    passwordChangedAt: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
    lastLoginIp: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
    // Incremented when credentials or authorizations change to revoke issued JWTs.
    sessionVersion: { type: Number, default: 0 },
    appTheme: {
      type: new mongoose.Schema(
        {
          theme: { type: String, required: true, enum: ['glass', 'neon'] },
          background: { type: String, required: true },
          accent: { type: String, required: true },
        },
        { _id: false },
      ),
      default: undefined,
    },
    // Langue choisie dans l'app native ; `locale` reste celle de l'interface web.
    appLocale: { type: String, enum: ['system', 'fr', 'en'], default: 'system' },
    locale: { type: String, enum: ['fr', 'en'], default: null },
    colorTheme: {
      type: String,
      enum: [
        'sky',
        'violet',
        'emerald',
        'amber',
        'rose',
        'coral',
        'yellow',
        'indigo',
        'teal',
        'fuchsia',
        'lime',
        'slate',
      ],
      default: null,
    },
    agentTokenId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AgentToken',
      default: null,
      index: true,
    },
    avatarUrl: { type: String, default: '' },
  },
  { timestamps: true },
)

userSchema.index({ role: 1, status: 1 })
userSchema.index({ ownerAdminId: 1, updatedAt: -1 })
userSchema.index({ originLead: 1 }, { partialFilterExpression: { originLead: { $type: 'objectId' } } })
userSchema.index({ name: 'text', companyName: 'text', email: 'text' })

userSchema.pre('save', async function () {
  if (this.isNew || !this.isModified(['role', 'isActive', 'grantedPermissions', 'deniedPermissions'])) return
  const previous = await mongoose
    .model<IUser>('User')
    .findById(this._id)
    .select('role isActive grantedPermissions deniedPermissions')
    .session(this.$session())
    .lean()
  if (previous && isInternalCrmMember(previous) && isInternalCrmMember(this)) return
  const { default: Interaction } = await import('./Interaction.js')
  await Interaction.updateMany(
    { author: this._id, subjectType: 'LEAD', kind: 'CALL', teamCallHidden: { $ne: true } },
    { $set: { teamCallHidden: true } },
    { session: this.$session() ?? undefined, timestamps: false },
  )
})

export default mongoose.model<IUser>('User', userSchema)
