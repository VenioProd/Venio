import { describe, expect, it, vi } from 'vitest'
import { scheduleSentryInit } from './deferSentry'

describe('scheduleSentryInit', () => {
  it('sans DSN : ne télécharge pas le SDK', () => {
    const load = vi.fn()
    expect(scheduleSentryInit(undefined, load, window)).toBe(false)
    expect(load).not.toHaveBeenCalled()
  })

  it('avec DSN : charge et initialise une fois le navigateur inoccupé, pas avant', async () => {
    const initSentry = vi.fn()
    const load = vi.fn().mockResolvedValue({ initSentry })
    let idle: (() => void) | undefined
    const win = { requestIdleCallback: (cb: () => void) => ((idle = cb), 1) } as never
    expect(scheduleSentryInit('https://k@sentry.example/1', load, win)).toBe(true)
    expect(load).not.toHaveBeenCalled()
    idle!()
    await vi.waitFor(() => expect(initSentry).toHaveBeenCalledTimes(1))
  })

  it('sans requestIdleCallback : repli sur setTimeout', async () => {
    vi.useFakeTimers()
    const initSentry = vi.fn()
    const load = vi.fn().mockResolvedValue({ initSentry })
    const win = { setTimeout: (cb: () => void, ms: number) => setTimeout(cb, ms) } as never
    scheduleSentryInit('dsn', load, win)
    expect(load).not.toHaveBeenCalled()
    await vi.runAllTimersAsync()
    vi.useRealTimers()
    expect(initSentry).toHaveBeenCalledTimes(1)
  })
})
