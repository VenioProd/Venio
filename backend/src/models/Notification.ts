import mongoose from 'mongoose'
import type { INotification } from '../types/models/index.js'
import { NOTIFICATION_TYPE_VALUES } from '../types/notificationTypes.js'

const notificationSchema = new mongoose.Schema<INotification>(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      // Liste unique partagée avec le type NotificationType : un type émis par
      // le code est toujours accepté en base (types/notificationTypes.ts).
      enum: [...NOTIFICATION_TYPE_VALUES],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, default: '' },
    link: { type: String, default: '' },
    isRead: { type: Boolean, default: false },
    archivedAt: { type: Date, default: null },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
)

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 })
notificationSchema.index({ recipient: 1, archivedAt: 1, createdAt: -1 })
notificationSchema.index(
  { recipient: 1, 'metadata.dedupeKey': 1 },
  {
    unique: true,
    partialFilterExpression: {
      isRead: false,
      'metadata.dedupeKey': { $type: 'string' },
    },
  },
)

export default mongoose.model<INotification>('Notification', notificationSchema)
