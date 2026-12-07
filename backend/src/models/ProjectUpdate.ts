import { syncTombstones } from '../lib/syncTombstones.js'
import mongoose from 'mongoose'
import type { IProjectUpdate } from '../types/models/index.js'

const projectUpdateSchema = new mongoose.Schema<IProjectUpdate>(
  {
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

// Fil d'actualité d'un projet, du plus récent au plus ancien : fiche projet admin et client
// (routes/admin/projects/core.ts, routes/projects.ts), API agent, dernière activité du portefeuille
// (projectPortfolio : project $in). Audit perf B5.
projectUpdateSchema.index({ project: 1, createdAt: -1 })

syncTombstones(projectUpdateSchema, 'projectUpdates')

export default mongoose.model<IProjectUpdate>('ProjectUpdate', projectUpdateSchema)
