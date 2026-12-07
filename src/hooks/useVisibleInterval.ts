import { useEffect, useRef } from 'react'

/**
 * Appelle `callback` tout de suite puis toutes les `intervalMs`, mais seulement
 * tant que l'onglet est affiché (audit perf F7) : un onglet masqué n'interroge
 * plus le serveur. Au retour sur l'onglet, l'appel part aussitôt puis le
 * rythme reprend. Changer `deps` relance le cycle (nouvel identifiant de
 * projet, par exemple) ; `callback` peut changer librement sans le relancer.
 */
export function useVisibleInterval(
  callback: () => unknown,
  intervalMs: number,
  enabled = true,
  deps: readonly unknown[] = [],
): void {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    if (!enabled) return
    let timer: ReturnType<typeof setInterval> | null = null
    const tick = () => {
      void callbackRef.current()
    }
    const start = () => {
      if (timer) return
      tick()
      timer = setInterval(tick, intervalMs)
    }
    const stop = () => {
      if (timer) clearInterval(timer)
      timer = null
    }
    const onVisibilityChange = () => (document.hidden ? stop() : start())

    if (typeof document === 'undefined' || !document.hidden) start()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps fournis par l'appelant
  }, [enabled, intervalMs, ...deps])
}
