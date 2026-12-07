// Garde anti-chevauchement : une même tâche planifiée ne tourne jamais deux
// fois en parallèle dans le processus, et les tâches « toutes les N minutes »
// sont bien relancées à chaque passage dû (et pas une fois par jour).
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import AutomationLock from '../automation/models/AutomationLock.js'
import type { AutomationDefinition, AutomationResult } from '../automation/types.js'

const jobs: AutomationDefinition[] = []
vi.mock('../automation/registry.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../automation/registry.js')>()),
  getCronAutomations: () => jobs,
}))

import { getRunningScheduledJobs, runSchedulerTick } from '../automation/scheduler.js'
import { runScheduledJobsOnce, waitForCrmSchedulerIdle } from '../lib/crmScheduler.js'

beforeAll(async () => {
  await setupMongo()
  await AutomationLock.init()
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  jobs.length = 0
})

const ok: AutomationResult = { actionsExecuted: [], recipientsNotified: [] }

function job(key: string, schedule: string, execute: () => Promise<AutomationResult>): AutomationDefinition {
  return {
    key,
    title: key,
    domain: 'infra',
    triggerType: 'cron',
    schedule,
    channels: [],
    recipientStrategy: [],
    retryable: false,
    maxRetries: 0,
    defaultEnabled: true,
    permissionsScope: [],
    // Clé par appel : seule la garde du planificateur peut empêcher le doublon.
    buildIdempotencyKey: () => `${key}:${Math.random()}`,
    evaluate: async () => true,
    execute,
  }
}

describe('planificateur d’automatisations', () => {
  it('ne relance pas une tâche encore en cours au passage suivant', async () => {
    let release!: () => void
    const gate = new Promise<void>((r) => (release = r))
    const execute = vi.fn(async () => {
      await gate
      return ok
    })
    jobs.push(job('test.slow', '* * * * *', execute))

    const first = runSchedulerTick(new Date('2026-12-07T10:00:00Z'))
    await vi.waitFor(() => expect(execute).toHaveBeenCalledTimes(1))
    expect(getRunningScheduledJobs()).toEqual(['test.slow'])

    // Passage suivant pendant que la première exécution tourne encore.
    await runSchedulerTick(new Date('2026-12-07T10:01:00Z'))
    expect(execute).toHaveBeenCalledTimes(1)

    release()
    await first
    expect(getRunningScheduledJobs()).toEqual([])
  })

  it('relance une tâche « toutes les minutes » à chaque passage une fois la précédente finie', async () => {
    const execute = vi.fn(async () => ok)
    jobs.push(job('test.every_minute', '* * * * *', execute))
    await runSchedulerTick(new Date('2026-12-07T10:00:00Z'))
    await runSchedulerTick(new Date('2026-12-07T10:01:00Z'))
    await runSchedulerTick(new Date('2026-12-07T10:02:00Z'))
    expect(execute).toHaveBeenCalledTimes(3)
  })

  it('ne tente une tâche à heure fixe qu’une fois par jour dans le processus', async () => {
    const execute = vi.fn(async () => ok)
    jobs.push(job('test.daily', '11:00', execute))
    // 11:00 et 11:05 à Paris (UTC+1).
    await runSchedulerTick(new Date('2026-12-07T10:00:00Z'))
    await runSchedulerTick(new Date('2026-12-07T10:05:00Z'))
    expect(execute).toHaveBeenCalledTimes(1)
  })
})

describe('planificateur CRM', () => {
  it('saute un passage tant que le précédent n’est pas terminé', async () => {
    const first = runScheduledJobsOnce(new Date('2026-12-07T03:00:00Z'))
    expect(first).not.toBeNull()
    expect(runScheduledJobsOnce(new Date('2026-12-07T03:01:00Z'))).toBeNull()
    await first
    expect(await waitForCrmSchedulerIdle(10)).toBe(true)
  })
})
