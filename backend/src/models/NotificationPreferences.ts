import mongoose from 'mongoose'
import type { NotificationType } from '../types/enums.js'
import { CONFIGURABLE_NOTIFICATION_TYPES, type NotificationChannel } from '../lib/notificationRegistry.js'

export type { NotificationChannel }

export interface ChannelPreferences {
  inApp: boolean
  push: boolean
  email: boolean
}

export interface INotificationPreferences {
  user: mongoose.Types.ObjectId
  // Map<NotificationType, ChannelPreferences>
  prefs: Record<NotificationType, ChannelPreferences>
}

const channelSchema = new mongoose.Schema<ChannelPreferences>(
  {
    inApp: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    email: { type: Boolean, default: true },
  },
  { _id: false },
)

const notificationPreferencesSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    prefs: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({}),
    },
  },
  { timestamps: true },
)

export default mongoose.model('NotificationPreferences', notificationPreferencesSchema)

/**
 * Types réglables dans les préférences : ceux du registre qui ont au moins un
 * canal réglable (lib/notificationRegistry.ts). Les autres sont toujours délivrés.
 */
export const NOTIFICATION_TYPES: NotificationType[] = CONFIGURABLE_NOTIFICATION_TYPES

export function defaultChannelPrefs(): ChannelPreferences {
  return { inApp: true, push: true, email: true }
}

export function defaultPreferences(): Record<NotificationType, ChannelPreferences> {
  const result = {} as Record<NotificationType, ChannelPreferences>
  for (const type of NOTIFICATION_TYPES) {
    result[type] = defaultChannelPrefs()
  }
  return result
}
