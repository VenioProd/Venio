import { automaticEmailsEnabled } from '../lib/email/automatic.js'
import { Router } from 'express'
import requireAuth from '../middleware/auth.js'
import { getPreferences, setPreferences, type ChannelPreferences } from '../lib/notificationPreferences.js'
import { NOTIFICATION_REGISTRY, configurableTypesForRole, isChannelConfigurable } from '../lib/notificationRegistry.js'
import type { NotificationType } from '../types/enums.js'
import logger from '../lib/logger.js'
import { auditSettingsChange } from '../lib/audit/settingsAudit.js'

const router = Router()

// GET /api/notification-preferences
router.get('/', requireAuth, async (req, res) => {
  try {
    const all = await getPreferences(req.user!.id)
    // Seuls les types qui concernent le rôle sont proposés : un client ne voit
    // ni le CRM ni les webhooks.
    const types = configurableTypesForRole(req.user!.role)
    const preferences = Object.fromEntries(types.map((type) => [type, all[type]]))
    const catalog = types.map((type) => ({
      type,
      label: NOTIFICATION_REGISTRY[type].label,
      labelEn: NOTIFICATION_REGISTRY[type].labelEn,
      channels: NOTIFICATION_REGISTRY[type].channels,
    }))
    return res.json({ automaticEmailEnabled: automaticEmailsEnabled(), preferences, types, catalog })
  } catch (err) {
    logger.error({ data: err }, '[notif-prefs] get error')
    return res.status(500).json({ error: 'Erreur lecture préférences' })
  }
})

// PATCH /api/notification-preferences
// Body: { preferences: Partial<Record<NotificationType, Partial<ChannelPreferences>>> }
router.patch('/', requireAuth, async (req, res) => {
  try {
    const payload = req.body?.preferences
    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ error: 'Payload invalide' })
    }

    // Filtrage : on ne garde que les types connus et les champs valides
    // Filtrage : types proposés au rôle, canaux réglables pour ce type.
    const types = configurableTypesForRole(req.user!.role)
    const next: Partial<Record<NotificationType, Partial<ChannelPreferences>>> = {}
    for (const type of types) {
      const entry = payload[type]
      if (!entry || typeof entry !== 'object') continue
      const filtered: Partial<ChannelPreferences> = {}
      for (const channel of ['inApp', 'push', 'email'] as const) {
        if (typeof entry[channel] === 'boolean' && isChannelConfigurable(type, channel))
          filtered[channel] = entry[channel]
      }
      if (Object.keys(filtered).length > 0) next[type] = filtered
    }

    const before = await getPreferences(req.user!.id)
    const merged = await setPreferences(req.user!.id, next)
    await auditSettingsChange(req, {
      action: 'NOTIFICATION_PREFERENCES_UPDATED',
      entityType: 'NotificationPreferences',
      entityId: req.user!.id,
      before,
      after: merged,
    })
    const preferences = Object.fromEntries(types.map((type) => [type, merged[type]]))
    return res.json({ automaticEmailEnabled: automaticEmailsEnabled(), preferences, types })
  } catch (err) {
    logger.error({ data: err }, '[notif-prefs] patch error')
    return res.status(500).json({ error: 'Erreur écriture préférences' })
  }
})

export default router
