import { syncTombstones } from '../lib/syncTombstones.js'
import mongoose from 'mongoose'
import type { IProject } from '../types/models/index.js'

const projectSchema = new mongoose.Schema<IProject>(
  {
    writeVersion: { type: Number, default: 0 },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['EN_COURS', 'EN_ATTENTE', 'TERMINE'],
      default: 'EN_COURS',
    },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    serviceTypes: { type: [String], default: [] },
    deliverableTypes: { type: [String], default: [] },
    deadlines: [
      {
        label: { type: String, default: '' },
        dueAt: { type: Date },
      },
    ],
    budget: {
      amount: { type: Number, default: null },
      currency: { type: String, default: 'EUR', uppercase: true },
      note: { type: String, default: '' },
    },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    deliveredAt: { type: Date, default: null },
    projectNumber: { type: String, default: '' },
    // Lien https vers la préproduction ou le site en ligne, montré au client pour visualiser le projet.
    previewUrl: { type: String, default: '' },
    // Avancement montré au client : calculé (AUTO) ou figé à la main (MANUAL) pour ne pas laisser croire que ça va trop vite.
    progressMode: { type: String, enum: ['AUTO', 'MANUAL'], default: 'AUTO' },
    progressManualPercent: { type: Number, min: 0, max: 100, default: 0 },
    priority: {
      type: String,
      enum: ['BASSE', 'NORMALE', 'HAUTE', 'URGENTE'],
      default: 'NORMALE',
    },
    responsible: { type: String, default: '' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    internalNotes: { type: String, default: '' },
    isArchived: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
    // Lead à l'origine du projet, quand il vient du CRM. Sans lui, aucun euro
    // facturé ne peut être remonté jusqu'à l'affaire qui l'a apporté.
    sourceLead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', default: null },
    // Modèle dont le projet est issu : permet de compter l'usage d'un modèle.
    templateId: { type: mongoose.Schema.Types.ObjectId, ref: 'ProjectTemplate', default: null },
    summary: { type: String, default: '' },
    reminderAt: { type: Date, default: null },
    billing: {
      amountInvoiced: { type: Number, default: null },
      billingStatus: {
        type: String,
        enum: ['NON_FACTURE', 'PARTIEL', 'FACTURE'],
        default: 'NON_FACTURE',
      },
      quoteReference: { type: String, default: '' },
    },
  },
  { timestamps: true },
)

projectSchema.index({ sourceLead: 1 }, { partialFilterExpression: { sourceLead: { $type: 'objectId' } } })

// Index des requêtes chaudes (audit perf B5) :
// - projets d'un client, éventuellement par statut : coffre client (routes/client/vault.ts), liste du portail
//   client (routes/projects.ts, branche { client } du $or), périmètre commercial (adminProjectAccess
//   readableProjectIds : client $in), santé client et relances (clientHealthScore, crmScheduler : { client, status }) ;
projectSchema.index({ client: 1, status: 1 })
// - projets confiés à un membre : accessibleProjectIds, évalué à chaque requête projet d'un admin non SUPER_ADMIN ;
projectSchema.index({ assignedTo: 1 })
// - liste admin des projets actifs triée par activité (routes/admin/projects/core.ts : isArchived + tri updatedAt).
projectSchema.index({ isArchived: 1, updatedAt: -1 })

syncTombstones(projectSchema, 'projects')

export default mongoose.model<IProject>('Project', projectSchema)
