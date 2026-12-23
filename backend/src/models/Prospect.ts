import mongoose, { Schema, type Types } from 'mongoose'
import {
  MESSAGE_KINDS,
  MESSAGE_STATUSES,
  PROSPECT_CHANNELS,
  PROSPECT_STAGES,
  SITE_VERDICTS,
  type MessageKind,
  type MessageStatus,
  type ProspectChannel,
  type ProspectStage,
  type SiteVerdict,
} from '../lib/prospecting/constants.js'

export interface IProspectMessage {
  _id: Types.ObjectId
  channel: ProspectChannel
  kind: MessageKind
  subject: string
  body: string
  status: MessageStatus
  error: string
  approvedBy: Types.ObjectId | null
  approvedAt: Date | null
  /** Posé avant l'appel SMTP : un envoi interrompu n'est jamais rejoué tout seul. */
  sendingAt: Date | null
  sentAt: Date | null
  createdAt: Date
}

export interface IProspect {
  _id: Types.ObjectId
  niche: Types.ObjectId
  company: string
  /** Nom et ville normalisés ; le SIRET et le domaine du site servent aussi au dédoublonnage. */
  dedupKey: string
  stage: ProspectStage
  discardReason: string
  activity: string
  address: string
  postalCode: string
  city: string
  siret: string
  employeeRange: string
  googleRating: number | null
  googleReviewCount: number | null
  googleMapsUrl: string
  website: string
  websiteHost: string
  siteVerdict: SiteVerdict
  siteScore: number | null
  siteSummary: string
  siteIssues: string[]
  siteCheckedAt: Date | null
  contactName: string
  contactRole: string
  email: string
  phone: string
  whatsapp: string
  instagram: string
  facebook: string
  linkedin: string
  contactFormUrl: string
  preferredChannel: ProspectChannel | null
  channelReason: string
  /** Fait précis et vérifiable qui personnalise le premier message. */
  hook: string
  services: string[]
  openingHours: string
  brandNotes: string
  /** Pages d'où viennent les coordonnées : exigé pour informer la personne (RGPD, art. 14). */
  sources: string[]
  priority: number | null
  notes: string
  mockupToken: string | null
  mockupAt: Date | null
  mockupViews: number
  mockupLastViewAt: Date | null
  messages: Types.DocumentArray<IProspectMessage>
  contactCount: number
  lastContactAt: Date | null
  nextFollowUpAt: Date | null
  repliedAt: Date | null
  doNotContact: boolean
  /** Lead issu de la conversion, ou lead du CRM déjà existant pour cette entreprise. */
  lead: Types.ObjectId | null
  createdAt: Date
  updatedAt: Date
}

const text = (maxlength: number) => ({ type: String, default: '', trim: true, maxlength })

const messageSchema = new Schema<IProspectMessage>({
  channel: { type: String, enum: PROSPECT_CHANNELS, required: true },
  kind: { type: String, enum: MESSAGE_KINDS, default: 'FIRST' },
  subject: text(200),
  body: { type: String, required: true, maxlength: 5000 },
  status: { type: String, enum: MESSAGE_STATUSES, default: 'DRAFT' },
  error: text(500),
  approvedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
  approvedAt: { type: Date, default: null },
  sendingAt: { type: Date, default: null },
  sentAt: { type: Date, default: null },
  createdAt: { type: Date, default: () => new Date() },
})

const schema = new Schema<IProspect>(
  {
    niche: { type: Schema.Types.ObjectId, ref: 'ProspectNiche', required: true },
    company: { type: String, required: true, trim: true, maxlength: 200 },
    dedupKey: { type: String, required: true, maxlength: 400 },
    stage: { type: String, enum: PROSPECT_STAGES, default: 'FOUND' },
    discardReason: text(300),
    activity: text(200),
    address: text(300),
    postalCode: text(20),
    city: text(120),
    siret: text(20),
    employeeRange: text(60),
    googleRating: { type: Number, default: null, min: 0, max: 5 },
    googleReviewCount: { type: Number, default: null, min: 0 },
    googleMapsUrl: text(1000),
    website: text(500),
    websiteHost: text(255),
    siteVerdict: { type: String, enum: SITE_VERDICTS, default: 'PENDING' },
    siteScore: { type: Number, default: null, min: 0, max: 100 },
    siteSummary: text(1000),
    siteIssues: { type: [{ type: String, maxlength: 300 }], default: [] },
    siteCheckedAt: { type: Date, default: null },
    contactName: text(120),
    contactRole: text(120),
    email: { type: String, default: '', trim: true, lowercase: true, maxlength: 200 },
    phone: text(40),
    whatsapp: text(40),
    instagram: text(500),
    facebook: text(500),
    linkedin: text(500),
    contactFormUrl: text(500),
    preferredChannel: { type: String, enum: [...PROSPECT_CHANNELS, null], default: null },
    channelReason: text(300),
    hook: text(600),
    services: { type: [{ type: String, maxlength: 200 }], default: [] },
    openingHours: text(600),
    brandNotes: text(1000),
    sources: { type: [{ type: String, maxlength: 1000 }], default: [] },
    priority: { type: Number, default: null, min: 0, max: 100 },
    notes: { type: String, default: '', maxlength: 5000 },
    mockupToken: { type: String, default: null },
    mockupAt: { type: Date, default: null },
    mockupViews: { type: Number, default: 0 },
    mockupLastViewAt: { type: Date, default: null },
    messages: { type: [messageSchema], default: [] },
    contactCount: { type: Number, default: 0 },
    lastContactAt: { type: Date, default: null },
    nextFollowUpAt: { type: Date, default: null },
    repliedAt: { type: Date, default: null },
    doNotContact: { type: Boolean, default: false },
    lead: { type: Schema.Types.ObjectId, ref: 'Lead', default: null },
  },
  { timestamps: true },
)

schema.index({ dedupKey: 1 }, { unique: true })
schema.index({ stage: 1, updatedAt: -1 })
schema.index({ niche: 1, stage: 1 })
schema.index({ email: 1 })
schema.index({ siret: 1 })
schema.index({ websiteHost: 1 })
schema.index({ 'messages.status': 1 })
schema.index({ mockupToken: 1 }, { unique: true, partialFilterExpression: { mockupToken: { $type: 'string' } } })

export default mongoose.model<IProspect>('Prospect', schema)
