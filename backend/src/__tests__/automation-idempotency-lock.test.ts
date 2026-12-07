// Verrou d'idempotence des automatisations : RUNNING pendant l'exécution,
// SUCCESS / FAILED à la fin, reprise d'une exécution interrompue.
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import AutomationLock from '../automation/models/AutomationLock.js'
import AutomationLog from '../automation/models/AutomationLog.js'
import { acquireLock } from '../automation/idempotency.js'
import {
  buildContext,
  getRunningAutomations,
  releaseInterruptedAutomations,
  runAutomation,
  waitForRunningAutomations,
} from '../automation/engine.js'
import type { AutomationDefinition, AutomationResult } from '../automation/types.js'
import * as observability from '../lib/observability.js'

beforeAll(async () => {
  await setupMongo()
  await AutomationLock.init()
})
afterAll(teardownMongo)
beforeEach(clearDb)

function definition(execute: () => Promise<AutomationResult>, extra: Partial<AutomationDefinition> = {}) {
  return {
    key: 'test.lock',
    title: 'Test',
    domain: 'infra',
    triggerType: 'cron',
    schedule: '08:00',
    channels: [],
    recipientStrategy: [],
    retryable: false,
    maxRetries: 0,
    defaultEnabled: true,
    permissionsScope: [],
    buildIdempotencyKey: (c) => `test.lock:${c.dateKey}`,
    evaluate: async () => true,
    execute,
    ...extra,
  } as AutomationDefinition
}

const ok = async (): Promise<AutomationResult> => ({ actionsExecuted: ['done'], recipientsNotified: [] })
const lockOf = () => AutomationLock.findOne({ automationKey: 'test.lock' }).lean()

describe("verrou d'idempotence", () => {
  it('est RUNNING pendant l’exécution, puis SUCCESS', async () => {
    let seen: string | undefined
    const def = definition(async () => {
      seen = (await lockOf())?.status
      return ok()
    })
    const out = await runAutomation(def, buildContext())
    expect(out.status).toBe('SUCCESS')
    expect(seen).toBe('RUNNING')
    const lock = await lockOf()
    expect(lock?.status).toBe('SUCCESS')
    // Conservé environ 25 h pour bloquer une seconde exécution du jour.
    expect(lock!.expiresAt.getTime() - Date.now()).toBeGreaterThan(24 * 3600_000)
    expect(await runAutomation(def, buildContext())).toMatchObject({ status: 'SKIPPED', reason: 'ALREADY_DONE' })
  })

  it('passe en DEAD_LETTER après les reprises, et un échec peut être relancé', async () => {
    const execute = vi.fn(async (): Promise<AutomationResult> => {
      throw new Error('boom')
    })
    const def = definition(execute)
    expect(await runAutomation(def, buildContext())).toMatchObject({ status: 'DEAD_LETTER', error: 'boom' })
    expect((await lockOf())?.status).toBe('DEAD_LETTER')
    expect(await AutomationLog.countDocuments({ automationKey: 'test.lock', status: 'DEAD_LETTER' })).toBe(1)

    // Relance (manuelle ou après redémarrage) : l'échec ne bloque pas la journée.
    execute.mockImplementationOnce(ok)
    expect((await runAutomation(def, buildContext())).status).toBe('SUCCESS')
    expect((await lockOf())?.status).toBe('SUCCESS')
  })

  it('garde le verrou pendant les reprises et ne rejoue pas après un succès', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] })
    try {
      let calls = 0
      const def = definition(
        async () => {
          calls += 1
          if (calls === 1) throw new Error('transitoire')
          return ok()
        },
        { retryable: true, maxRetries: 2 },
      )
      const pending = runAutomation(def, buildContext())
      await vi.waitFor(() => expect(calls).toBe(1))
      // Pendant l'attente avant reprise, une autre instance voit une exécution en cours.
      expect(await acquireLock('test.lock:' + buildContext().dateKey, 'test.lock')).toBe('running')
      await vi.advanceTimersByTimeAsync(1000)
      expect(await pending).toMatchObject({ status: 'SUCCESS' })
      expect(calls).toBe(2)
    } finally {
      vi.useRealTimers()
    }
  })

  it('une exécution en cours bloque une exécution concurrente', async () => {
    let release!: () => void
    const gate = new Promise<void>((r) => (release = r))
    const def = definition(async () => {
      await gate
      return ok()
    })
    const first = runAutomation(def, buildContext())
    await vi.waitFor(async () => expect((await lockOf())?.status).toBe('RUNNING'))
    expect(await runAutomation(def, buildContext())).toMatchObject({ status: 'SKIPPED', reason: 'LOCK_RUNNING' })
    release()
    expect((await first).status).toBe('SUCCESS')
  })

  it('reprend une exécution interrompue dont le bail a expiré', async () => {
    const key = `test.lock:${buildContext().dateKey}`
    // Processus tué en pleine tâche : le verrou est resté RUNNING, bail échu.
    await AutomationLock.create({
      idempotencyKey: key,
      automationKey: 'test.lock',
      status: 'RUNNING',
      createdAt: new Date(Date.now() - 3600_000),
      expiresAt: new Date(Date.now() - 1000),
    })
    const execute = vi.fn(ok)
    expect((await runAutomation(definition(execute), buildContext())).status).toBe('SUCCESS')
    expect(execute).toHaveBeenCalledTimes(1)
  })

  it('ne reprend pas une exécution dont le bail court encore', async () => {
    const key = `test.lock:${buildContext().dateKey}`
    await AutomationLock.create({
      idempotencyKey: key,
      automationKey: 'test.lock',
      status: 'RUNNING',
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 600_000),
    })
    const execute = vi.fn(ok)
    expect(await runAutomation(definition(execute), buildContext())).toMatchObject({ reason: 'LOCK_RUNNING' })
    expect(execute).not.toHaveBeenCalled()
  })

  it('arrêt du processus : attend les exécutions en cours, puis libère les verrous restants', async () => {
    let release!: () => void
    const gate = new Promise<void>((r) => (release = r))
    const def = definition(async () => {
      await gate
      return ok()
    })
    const run = runAutomation(def, buildContext())
    await vi.waitFor(() => expect(getRunningAutomations()).toHaveLength(1))
    expect(await waitForRunningAutomations(20)).toBe(false)
    expect(await releaseInterruptedAutomations()).toBe(1)
    expect(await lockOf()).toBeNull()
    release()
    await run
    expect(getRunningAutomations()).toHaveLength(0)
    expect(await waitForRunningAutomations(20)).toBe(true)
  })
})

describe('échec d’une tâche', () => {
  it('est remonté à Sentry avec le nom de la tâche seulement', async () => {
    const reported = vi.spyOn(observability, 'reportJobFailure').mockImplementation(() => {})
    const out = await runAutomation(
      definition(async () => {
        throw new Error('SMTP indisponible pour alice@example.test')
      }),
      buildContext(),
    )
    expect(out.status).toBe('DEAD_LETTER')
    expect(reported).toHaveBeenCalledTimes(1)
    expect(reported.mock.calls[0]![0]).toBe('test.lock')
    expect((reported.mock.calls[0]![1] as Error).message).toContain('SMTP indisponible')
    reported.mockRestore()
  })
})
