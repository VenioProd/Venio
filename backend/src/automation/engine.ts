// ─────────────────────────────────────────────────────────────
// Automation Engine — executes automations with idempotency,
// logging, retries, and settings checks.
// ─────────────────────────────────────────────────────────────

import { getAutomationSettings } from './models/AutomationSettings.js'
import { createExecutionLog } from './models/AutomationLog.js'
import { acquireLock, finishLock, releaseRunningLocks, DEFAULT_RUNNING_LEASE_MINUTES } from './idempotency.js'
import AutomationLock from './models/AutomationLock.js'
import type { AutomationDefinition, AutomationContext, AutomationResult, ExecutionStatus } from './types.js'
import { reportJobFailure } from '../lib/observability.js'
import { parisParts, parisWeekKey } from './jobs/crmParisTime.js'

export interface AutomationRunOutcome {
  status: ExecutionStatus
  result?: AutomationResult
  error?: string
  /** Pour SKIPPED : pourquoi l'automatisation n'a pas tourné. */
  reason?: 'DISABLED' | 'LOCK_RUNNING' | 'ALREADY_DONE' | 'CONDITIONS_NOT_MET'
}

// Exécutions en cours dans ce processus (clé d'idempotence → promesse), pour
// l'arrêt propre : on les laisse finir, puis on libère les verrous restants.
const inFlight = new Map<string, { automationKey: string; promise: Promise<unknown> }>()

/** Exécutions en cours dans ce processus. */
export function getRunningAutomations(): Array<{ idempotencyKey: string; automationKey: string }> {
  return [...inFlight].map(([idempotencyKey, { automationKey }]) => ({ idempotencyKey, automationKey }))
}

/**
 * Attend la fin des exécutions en cours, au plus `timeoutMs`.
 * Renvoie true si toutes sont terminées.
 */
export async function waitForRunningAutomations(timeoutMs: number): Promise<boolean> {
  if (inFlight.size === 0) return true
  let timer: NodeJS.Timeout | undefined
  const timeout = new Promise<false>((resolve) => {
    timer = setTimeout(() => resolve(false), timeoutMs)
  })
  const all = Promise.allSettled([...inFlight.values()].map((r) => r.promise)).then(() => true as const)
  const done = await Promise.race([all, timeout])
  clearTimeout(timer)
  return done && inFlight.size === 0
}

/**
 * Libère les verrous RUNNING des exécutions encore en cours (arrêt forcé) :
 * elles seront reprises au prochain passage du planificateur.
 */
export async function releaseInterruptedAutomations(): Promise<number> {
  return releaseRunningLocks([...inFlight.keys()])
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Run a single automation with full lifecycle:
 * 1. Load settings → check if enabled
 * 2. Build idempotency key → acquire lock (RUNNING)
 * 3. Evaluate conditions
 * 4. Execute actions (retried while the lock is held, if retryable)
 * 5. Close the lock (SUCCESS / SKIPPED / FAILED / DEAD_LETTER) and log
 */
export async function runAutomation(
  definition: AutomationDefinition,
  context: AutomationContext,
): Promise<AutomationRunOutcome> {
  const startedAt = new Date()

  // 1. Load settings
  const settings = await getAutomationSettings(definition.key, {
    enabled: definition.defaultEnabled,
    channels: definition.channels,
  })

  if (!settings.enabled) {
    await createExecutionLog({
      automationKey: definition.key,
      executionType: definition.triggerType,
      triggerSource: 'scheduler',
      idempotencyKey: `disabled:${definition.key}:${context.dateKey}`,
      status: 'SKIPPED',
      startedAt,
      finishedAt: new Date(),
      durationMs: 0,
      actionsExecuted: [],
      recipientsNotified: [],
      retryCount: 0,
    })
    return { status: 'SKIPPED', reason: 'DISABLED' }
  }

  // Inject settings into context
  context.settings = settings

  // 2. Build idempotency key & acquire lock
  const idempotencyKey = definition.buildIdempotencyKey(context)
  const leaseMinutes = definition.runningLeaseMinutes ?? DEFAULT_RUNNING_LEASE_MINUTES
  const lock = await acquireLock(idempotencyKey, definition.key, leaseMinutes)

  if (lock !== 'acquired') {
    return { status: 'SKIPPED', reason: lock === 'running' ? 'LOCK_RUNNING' : 'ALREADY_DONE' }
  }

  const run = executeWithLock(definition, context, idempotencyKey, leaseMinutes, startedAt)
  inFlight.set(idempotencyKey, { automationKey: definition.key, promise: run })
  try {
    return await run
  } finally {
    inFlight.delete(idempotencyKey)
  }
}

async function executeWithLock(
  definition: AutomationDefinition,
  context: AutomationContext,
  idempotencyKey: string,
  leaseMinutes: number,
  startedAt: Date,
): Promise<AutomationRunOutcome> {
  const base = {
    automationKey: definition.key,
    executionType: definition.triggerType,
    triggerSource: 'scheduler',
    idempotencyKey,
    startedAt,
  }

  for (let retryCount = 0; ; retryCount++) {
    let result: AutomationResult
    try {
      if (retryCount > 0) {
        // Bail renouvelé à chaque tentative : le verrou reste à nous pendant les reprises.
        await AutomationLock.updateOne(
          { idempotencyKey, status: 'RUNNING' },
          { $set: { expiresAt: new Date(Date.now() + leaseMinutes * 60_000) } },
        )
      }

      // 3. Evaluate conditions
      const shouldRun = await definition.evaluate(context)
      if (!shouldRun) {
        await finishLock(idempotencyKey, 'SKIPPED')
        await createExecutionLog({
          ...base,
          status: 'SKIPPED',
          finishedAt: new Date(),
          durationMs: Date.now() - startedAt.getTime(),
          actionsExecuted: [],
          recipientsNotified: [],
          retryCount,
        })
        return { status: 'SKIPPED', reason: 'CONDITIONS_NOT_MET' }
      }

      // 4. Execute
      result = await definition.execute(context)
    } catch (err) {
      const errorMessage = (err as Error).message || 'Unknown error'

      // Retry while holding the lock — exponential backoff: 1s, 4s, 9s...
      if (definition.retryable && retryCount < definition.maxRetries) {
        await sleep(Math.pow(retryCount + 1, 2) * 1000)
        continue
      }

      const finalStatus: ExecutionStatus = retryCount >= definition.maxRetries ? 'DEAD_LETTER' : 'FAILED'
      const finishedAt = new Date()
      await finishLock(idempotencyKey, finalStatus)
      await createExecutionLog({
        ...base,
        status: finalStatus,
        finishedAt,
        durationMs: finishedAt.getTime() - startedAt.getTime(),
        errorMessage,
        actionsExecuted: [],
        recipientsNotified: [],
        retryCount,
      })

      // Journal + Sentry, étiqueté par le nom de la tâche (aucune donnée de contexte).
      reportJobFailure(definition.key, err)
      return { status: finalStatus, error: errorMessage }
    }

    // 5. Success — hors du try : un échec de journalisation ne doit pas rejouer les actions.
    const finishedAt = new Date()
    await finishLock(idempotencyKey, 'SUCCESS')
    await createExecutionLog({
      ...base,
      status: 'SUCCESS',
      finishedAt,
      durationMs: finishedAt.getTime() - startedAt.getTime(),
      actionsExecuted: result.actionsExecuted,
      recipientsNotified: result.recipientsNotified,
      retryCount,
      payload: result.details,
    })

    return { status: 'SUCCESS', result }
  }
}

/**
 * Build a standard AutomationContext for the current moment.
 */
export function buildContext(meta?: Record<string, unknown>): AutomationContext {
  const now = new Date()
  // Jour, semaine et mois de Paris : le serveur tourne en UTC, mais « aujourd'hui »
  // pour l'équipe change à minuit heure de Paris.
  const paris = parisParts(now)

  return {
    now,
    dateKey: paris.dateKey,
    weekKey: parisWeekKey(now),
    monthKey: paris.dateKey.slice(0, 7),
    settings: null as unknown as AutomationContext['settings'], // filled by engine
    meta,
  }
}
