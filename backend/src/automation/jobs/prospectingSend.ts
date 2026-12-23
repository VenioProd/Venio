// ─────────────────────────────────────────────────────────────
// prospecting.send
// Envoie par petits paquets les e-mails de prospection approuvés par un humain.
// Plage horaire, plafond quotidien et oppositions : lib/prospecting/sending.ts.
// ─────────────────────────────────────────────────────────────

import { registerAutomation } from '../registry.js'
import type { AutomationContext, AutomationDefinition, AutomationResult } from '../types.js'
import { parisParts } from './crmParisTime.js'

const pad = (n: number) => String(n).padStart(2, '0')

export const definition: AutomationDefinition = {
  key: 'prospecting.send',
  title: 'Envoi des e-mails de prospection approuvés',
  domain: 'crm',
  triggerType: 'cron',
  schedule: '*/5 * * * *',
  channels: ['email', 'system_log'],
  recipientStrategy: [],
  retryable: false,
  maxRetries: 0,
  defaultEnabled: true,
  permissionsScope: ['SUPER_ADMIN'],

  buildIdempotencyKey: (ctx) => {
    const p = parisParts(ctx.now)
    return `prospecting.send:${ctx.dateKey}:${pad(p.hour)}:${pad(Math.floor(p.minute / 5) * 5)}`
  },

  evaluate: async () => true,

  execute: async (ctx: AutomationContext): Promise<AutomationResult> => {
    const { runSendTick } = await import('../../lib/prospecting/sending.js')
    const summary = await runSendTick(ctx.now)
    return {
      actionsExecuted: summary.sent ? [`prospecting:sent:${summary.sent}`] : [],
      recipientsNotified: [],
      details: { ...summary },
    }
  },
}

export function register() {
  registerAutomation(definition)
}
