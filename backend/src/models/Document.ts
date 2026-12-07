import mongoose from 'mongoose'
import type { IDocument } from '../types/models/index.js'

const documentSchema = new mongoose.Schema<IDocument>(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    type: {
      type: String,
      enum: ['DEVIS', 'FACTURE', 'FICHIER_PROJET'],
      required: true,
    },
    originalName: { type: String, required: true },
    storagePath: { type: String, required: true },
    mimeType: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    uploadedAt: { type: Date, default: Date.now },
    downloadedAt: { type: Date, default: null },
  },
  { timestamps: false },
)

// Documents d'un projet, du plus récent au plus ancien : fiche projet admin et client (routes/admin/projects/core.ts,
// routes/projects.ts), coffre client (project $in), API agent (filtre project + tri uploadedAt). Audit perf B5.
documentSchema.index({ project: 1, uploadedAt: -1 })

export default mongoose.model<IDocument>('Document', documentSchema)
