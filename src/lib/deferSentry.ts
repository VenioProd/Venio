type IdleWindow = Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number }

/**
 * Initialise Sentry après le premier rendu (audit perf F1) : le SDK (~ plusieurs dizaines de ko) sort du chunk
 * d'entrée et n'est téléchargé que si un DSN est configuré, quand le navigateur est inoccupé (2 s au plus tard).
 * Les erreurs survenues avant restent visibles en console ; c'est le compromis accepté.
 */
export function scheduleSentryInit(
  dsn: string | undefined = import.meta.env.VITE_SENTRY_DSN as string | undefined,
  load: () => Promise<{ initSentry: () => void }> = () => import('./sentry'),
  win: IdleWindow = window,
): boolean {
  if (!dsn) return false
  const start = () => {
    load()
      .then((module) => module.initSentry())
      .catch(() => {})
  }
  if (typeof win.requestIdleCallback === 'function') win.requestIdleCallback(start, { timeout: 2000 })
  else win.setTimeout(start, 1)
  return true
}
