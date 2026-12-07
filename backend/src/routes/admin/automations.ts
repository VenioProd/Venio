import { Router, type Request, type Response } from 'express'
import auth from '../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import AutomationLog from '../../automation/models/AutomationLog.js'
import AutomationLock from '../../automation/models/AutomationLock.js'
import { getRunningAutomations } from '../../automation/engine.js'
import { nextScheduledRun } from '../../automation/nextRun.js'
import { redactMongoUri } from '../../lib/backup.js'
import { getBackupState } from '../../lib/dashboard/systemSignals.js'
import { auditSettingsChange } from '../../lib/audit/settingsAudit.js'
import {
  getAllAutomations,
  getAutomation,
  runAutomation,
  buildContext,
  listAutomationSettings,
  getAutomationSettings,
  updateAutomationSettings,
  getRecentLogs,
  getLogStats,
} from '../../automation/index.js'
import { sendServerError } from '../../lib/observability.js'

const router = Router()

const AUTOMATION_CHANNELS = ['in_app', 'email', 'system_log'] as const

router.use(auth)
router.use(requireAdmin)
// Lecture comme écriture relèvent du hub Système (audit RBAC-05) ; les écritures
// exigent en plus que le rôle figure dans le permissionsScope du job.
router.use(requirePermission(PERMISSIONS.MANAGE_ADMINS))

/** Message d'échec affichable : identifiants masqués, longueur bornée. */
export function safeErrorMessage(message: string | null | undefined): string | null {
  if (!message) return null
  const redacted = redactMongoUri(message).replace(/(\b[a-z][a-z0-9+.-]*:\/\/)[^\s/@"']*@/gi, '$1[REDACTED]@')
  return redacted.length > 240 ? `${redacted.slice(0, 239)}…` : redacted
}

interface LastRunRow {
  _id: string
  status: string
  startedAt: Date
  finishedAt?: Date
  durationMs?: number
  errorMessage?: string
  triggerSource?: string
}

// GET /api/admin/automations/overview — écran de suivi : dernière exécution,
// exécution en cours, prochaine exécution prévue et échecs sur 30 jours.
router.get('/overview', async (req: Request, res: Response) => {
  try {
    const now = new Date()
    const since = new Date(now.getTime() - 30 * 24 * 3600_000)
    const automations = getAllAutomations()
    const [settings, lastRuns, stats, runningLocks, backup] = await Promise.all([
      listAutomationSettings(),
      AutomationLog.aggregate<LastRunRow>([
        { $sort: { startedAt: -1 } },
        {
          $group: {
            _id: '$automationKey',
            status: { $first: '$status' },
            startedAt: { $first: '$startedAt' },
            finishedAt: { $first: '$finishedAt' },
            durationMs: { $first: '$durationMs' },
            errorMessage: { $first: '$errorMessage' },
            triggerSource: { $first: '$triggerSource' },
          },
        },
      ]),
      AutomationLog.aggregate<{ _id: string; total: number; failed: number }>([
        { $match: { startedAt: { $gte: since } } },
        {
          $group: {
            _id: '$automationKey',
            total: { $sum: { $cond: [{ $eq: ['$status', 'SKIPPED'] }, 0, 1] } },
            failed: { $sum: { $cond: [{ $in: ['$status', ['FAILED', 'DEAD_LETTER']] }, 1, 0] } },
          },
        },
      ]),
      AutomationLock.find({ status: 'RUNNING', expiresAt: { $gt: now } })
        .select('automationKey createdAt')
        .lean(),
      getBackupState(),
    ])
    const lastByKey = new Map(lastRuns.map((r) => [r._id, r]))
    const statsByKey = new Map(stats.map((r) => [r._id, r]))
    const runningSince = new Map<string, Date>()
    for (const lock of runningLocks) {
      const prev = runningSince.get(lock.automationKey)
      if (!prev || lock.createdAt < prev) runningSince.set(lock.automationKey, lock.createdAt)
    }
    const inProcess = new Set(getRunningAutomations().map((r) => r.automationKey))

    const jobs = automations.map((a) => {
      const enabled = settings.find((x) => x.key === a.key)?.enabled ?? a.defaultEnabled
      const last = lastByKey.get(a.key)
      const st = statsByKey.get(a.key)
      const running = runningSince.has(a.key) || inProcess.has(a.key)
      return {
        key: a.key,
        title: a.title,
        domain: a.domain,
        triggerType: a.triggerType,
        schedule: a.schedule ?? null,
        enabled,
        // Lancement manuel : POST /:key/trigger ne l'autorise qu'aux rôles du permissionsScope.
        canTrigger: a.permissionsScope.includes(req.user!.role),
        status: running ? 'RUNNING' : (last?.status ?? null),
        runningSince: runningSince.get(a.key)?.toISOString() ?? null,
        lastRun: last
          ? {
              status: last.status,
              startedAt: last.startedAt.toISOString(),
              finishedAt: last.finishedAt ? last.finishedAt.toISOString() : null,
              durationMs: last.durationMs ?? null,
              triggerSource: last.triggerSource ?? null,
              errorMessage: safeErrorMessage(last.errorMessage),
            }
          : null,
        nextRunAt:
          a.triggerType === 'cron' && enabled ? (nextScheduledRun(a.schedule, now)?.toISOString() ?? null) : null,
        stats30d: { runs: st?.total ?? 0, failed: st?.failed ?? 0 },
      }
    })

    res.json({
      generatedAt: now.toISOString(),
      jobs,
      backup: {
        lastSuccessAt: backup.lastSuccessAt?.toISOString() ?? null,
        lastFailureAt: backup.lastFailureAt?.toISOString() ?? null,
        lastFailureMessage: backup.lastFailureMessage,
        count: backup.count,
        running: backup.running,
      },
    })
  } catch (err) {
    sendServerError(req, res, err, {
      error: 'Lecture des automatisations impossible.',
      code: 'AUTOMATIONS_OVERVIEW_FAILED',
    })
  }
})

// GET /api/admin/automations — list all automations with settings
router.get('/', async (req: Request, res: Response) => {
  try {
    const automations = getAllAutomations()
    const settings = await listAutomationSettings()

    const result = automations.map((a) => {
      const s = settings.find((s) => s.key === a.key)
      return {
        key: a.key,
        title: a.title,
        domain: a.domain,
        triggerType: a.triggerType,
        schedule: a.schedule,
        channels: a.channels,
        defaultEnabled: a.defaultEnabled,
        enabled: s?.enabled ?? a.defaultEnabled,
        throttleWindowMinutes: s?.throttleWindowMinutes ?? 0,
        escalationEnabled: s?.escalationEnabled ?? false,
      }
    })

    res.json(result)
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

// GET /api/admin/automations/:key — get automation detail
router.get('/:key', async (req: Request, res: Response) => {
  try {
    const key = req.params.key as string
    const automation = getAutomation(key)
    if (!automation) {
      return res.status(404).json({ error: 'Automation not found' })
    }

    const settings = await getAutomationSettings(key)
    const logs = await getRecentLogs(key, 20)

    res.json({
      key: automation.key,
      title: automation.title,
      domain: automation.domain,
      triggerType: automation.triggerType,
      schedule: automation.schedule,
      channels: automation.channels,
      recipientStrategy: automation.recipientStrategy,
      retryable: automation.retryable,
      maxRetries: automation.maxRetries,
      defaultEnabled: automation.defaultEnabled,
      permissionsScope: automation.permissionsScope,
      settings,
      recentLogs: logs,
    })
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

// PATCH /api/admin/automations/:key/settings — update settings
router.patch('/:key/settings', async (req: Request, res: Response) => {
  try {
    const key = req.params.key as string
    const automation = getAutomation(key)
    if (!automation) {
      return res.status(404).json({ error: 'Automation not found' })
    }
    if (!automation.permissionsScope.includes(req.user!.role)) {
      return res.status(403).json({ error: 'Accès refusé' })
    }

    const body = (req.body || {}) as Record<string, unknown>
    const updates: Record<string, unknown> = {}
    if (body.enabled !== undefined) {
      if (typeof body.enabled !== 'boolean') return res.status(400).json({ error: 'enabled : booléen attendu' })
      updates.enabled = body.enabled
    }
    if (body.channels !== undefined) {
      if (
        !Array.isArray(body.channels) ||
        !body.channels.every((c) => typeof c === 'string' && (AUTOMATION_CHANNELS as readonly string[]).includes(c))
      ) {
        return res.status(400).json({ error: `channels : liste parmi ${AUTOMATION_CHANNELS.join(', ')}` })
      }
      updates.channels = [...new Set(body.channels)]
    }
    if (body.throttleWindowMinutes !== undefined) {
      const minutes = body.throttleWindowMinutes
      if (typeof minutes !== 'number' || !Number.isInteger(minutes) || minutes < 0 || minutes > 7 * 24 * 60) {
        return res.status(400).json({ error: 'throttleWindowMinutes : entier de 0 à 10080 minutes' })
      }
      updates.throttleWindowMinutes = minutes
    }
    if (body.escalationEnabled !== undefined) {
      if (typeof body.escalationEnabled !== 'boolean')
        return res.status(400).json({ error: 'escalationEnabled : booléen attendu' })
      updates.escalationEnabled = body.escalationEnabled
    }
    if (body.config !== undefined) {
      if (!body.config || typeof body.config !== 'object' || Array.isArray(body.config))
        return res.status(400).json({ error: 'config : objet attendu' })
      updates.config = body.config
    }

    const before = await getAutomationSettings(key)
    const settings = await updateAutomationSettings(key, updates)
    await auditSettingsChange(req, {
      action: 'AUTOMATION_SETTINGS_UPDATED',
      entityType: 'AutomationSettings',
      entityId: key,
      before: before.toObject(),
      after: settings?.toObject() ?? null,
    })
    res.json(settings)
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

// POST /api/admin/automations/:key/trigger — manually trigger
router.post('/:key/trigger', async (req: Request, res: Response) => {
  try {
    const key = req.params.key as string
    const automation = getAutomation(key)
    if (!automation) {
      return res.status(404).json({ error: 'Automation not found' })
    }
    // requireAdmin seul laissait n'importe quel rôle admin piloter les automatisations du super-admin.
    if (!automation.permissionsScope.includes(req.user!.role)) {
      return res.status(403).json({ error: 'Accès refusé' })
    }

    const ctx = buildContext()
    if (req.body.meta) {
      ctx.meta = req.body.meta
    }

    const result = await runAutomation(automation, ctx)
    res.json(result)
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

// GET /api/admin/automations/:key/logs — execution logs
router.get('/:key/logs', async (req: Request, res: Response) => {
  try {
    const key = req.params.key as string
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 200)
    const logs = await getRecentLogs(key, limit)
    res.json(logs)
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

// GET /api/admin/automations/:key/stats — execution stats
router.get('/:key/stats', async (req: Request, res: Response) => {
  try {
    const key = req.params.key as string
    const since = new Date(Date.now() - 30 * 24 * 3600_000) // last 30 days
    const stats = await getLogStats(key, since)
    res.json(stats)
  } catch (err) {
    sendServerError(req, res, err, { error: (err as Error).message })
  }
})

export default router
