import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useVisibleInterval } from './useVisibleInterval'

function setHidden(hidden: boolean) {
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
  document.dispatchEvent(new Event('visibilitychange'))
}

describe('useVisibleInterval', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setHidden(false)
  })
  afterEach(() => {
    setHidden(false)
    vi.useRealTimers()
  })

  it('appelle tout de suite puis à intervalle régulier', () => {
    const callback = vi.fn()
    renderHook(() => useVisibleInterval(callback, 1000))
    expect(callback).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(3000)
    expect(callback).toHaveBeenCalledTimes(4)
  })

  it('s’arrête onglet masqué et reprend aussitôt à son retour', () => {
    const callback = vi.fn()
    renderHook(() => useVisibleInterval(callback, 1000))
    setHidden(true)
    vi.advanceTimersByTime(10_000)
    expect(callback).toHaveBeenCalledTimes(1)
    setHidden(false)
    expect(callback).toHaveBeenCalledTimes(2)
    vi.advanceTimersByTime(1000)
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it('ne démarre pas dans un onglet ouvert en arrière-plan', () => {
    setHidden(true)
    const callback = vi.fn()
    renderHook(() => useVisibleInterval(callback, 1000))
    vi.advanceTimersByTime(5000)
    expect(callback).not.toHaveBeenCalled()
  })

  it('ne fait rien quand il est désactivé, et s’arrête au démontage', () => {
    const disabled = vi.fn()
    renderHook(() => useVisibleInterval(disabled, 1000, false))
    const callback = vi.fn()
    const { unmount } = renderHook(() => useVisibleInterval(callback, 1000))
    unmount()
    vi.advanceTimersByTime(5000)
    expect(disabled).not.toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })
})
