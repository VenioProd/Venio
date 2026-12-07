// ─────────────────────────────────────────────────────────────
// infra.auto_backup
// Sauvegarde automatique quotidienne MongoDB
// ─────────────────────────────────────────────────────────────

import mongoose from 'mongoose'
import { registerAutomation } from '../registry.js'
import { createNotification } from '../../lib/notifications.js'
import { createBackup } from '../../lib/backup.js'
import type { AutomationDefinition, AutomationResult } from '../types.js'
import logger from '../../lib/logger.js'

export const definition: AutomationDefinition = {
  key: 'infra.auto_backup',
  title: 'Sauvegarde automatique MongoDB',
  domain: 'infra',
  triggerType: 'cron',
  schedule: '01:00',
  channels: ['system_log'],
  recipientStrategy: ['super_admins'],
  // Pas de reprise immédiate : relancer un dump quelques secondes après un échec
  // (outil absent, disque plein, base injoignable) ne change rien.
  retryable: false,
  maxRetries: 0,
  // Le dump peut durer jusqu'à BACKUP_TIMEOUT_MS (10 min par défaut).
  runningLeaseMinutes: 45,
  defaultEnabled: true,
  permissionsScope: ['SUPER_ADMIN'],

  buildIdempotencyKey: (ctx) => `infra.backup:${ctx.dateKey}`,

  evaluate: async () => true,

  execute: async (): Promise<AutomationResult> => {
    const User = mongoose.model('User')

    const result = await createBackup()

    if (result.success) {
      return {
        actionsExecuted: [`backup_success:${result.name}`],
        recipientsNotified: [],
        details: { success: true, name: result.name, sizeMB: result.sizeMB, durationMs: result.durationMs },
      }
    }

    // Une sauvegarde manuelle tourne déjà : elle tient lieu de sauvegarde du jour.
    if (result.code === 'ALREADY_RUNNING') {
      return { actionsExecuted: ['backup_already_running'], recipientsNotified: [], details: { success: true } }
    }

    // Échec : prévenir les super admins avec un message fixe (jamais la sortie de
    // mongodump ni l'URI), puis lever pour que l'exécution soit enregistrée en
    // échec et remonte dans /api/admin/health.
    const admins = await User.find({ role: 'SUPER_ADMIN', isActive: { $ne: false } }).select('_id')
    for (const admin of admins) {
      await createNotification({
        recipient: (admin._id as object).toString(),
        type: 'SYSTEM_ALERT' as never,
        title: 'Échec de la sauvegarde automatique',
        message: result.error,
        link: '/admin/systeme/sante',
      })
    }
    logger.error({ code: result.code }, '[INFRA BACKUP] Sauvegarde automatique en échec')
    throw new Error(`BACKUP_FAILED:${result.code}`)
  },
}

export function register() {
  registerAutomation(definition)
}
