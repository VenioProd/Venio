// ─────────────────────────────────────────────────────────────
// Arrêt propre du processus et filets globaux.
//
// À SIGTERM (docker compose up --force-recreate, docker stop) ou SIGINT :
//   1. on cesse d'accepter des connexions HTTP et on arrête les planificateurs ;
//   2. on ferme socket.io et les flux de transcription ;
//   3. on laisse finir les requêtes et tâches en cours, au plus
//      SHUTDOWN_TIMEOUT_MS (30 s par défaut, sous le stop_grace_period du compose) ;
//   4. au-delà, on coupe les connexions restantes et on libère les verrous des
//      automatisations interrompues pour qu'elles soient reprises ;
//   5. on ferme MongoDB, on vide Sentry, puis on sort.
//
// unhandledRejection est journalisé et remonté à Sentry (le processus continue) ;
// uncaughtException l'est aussi, puis déclenche un arrêt propre (code 1) : l'état
// du processus n'est plus fiable, Docker le relance (restart: unless-stopped).
// ─────────────────────────────────────────────────────────────

import type { Server as HttpServer } from 'http'
import logger from './logger.js'

export interface ShutdownDeps {
  server?: HttpServer | null
  /** Fermetures immédiates : planificateurs, socket.io, websockets… */
  stoppers?: Array<{ name: string; stop: () => unknown }>
  /** Attentes bornées : résolvent true quand le travail en cours est fini. */
  waiters?: Array<{ name: string; wait: (timeoutMs: number) => Promise<boolean> }>
  /** Appelé si le délai est dépassé (libérer les verrous des tâches interrompues). */
  onTimeout?: () => Promise<unknown>
  /** Fermetures finales : MongoDB, Sentry. */
  finalizers?: Array<{ name: string; run: () => Promise<unknown> }>
  timeoutMs?: number
  exit?: (code: number) => void
}

const DEFAULT_TIMEOUT_MS = 30_000

export function shutdownTimeoutMs(): number {
  const v = parseInt(process.env.SHUTDOWN_TIMEOUT_MS || '', 10)
  return Number.isFinite(v) && v > 0 ? v : DEFAULT_TIMEOUT_MS
}

function closeServer(server: HttpServer, timeoutMs: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (!server.listening) return resolve(true)
    const timer = setTimeout(() => resolve(false), timeoutMs)
    server.close(() => {
      clearTimeout(timer)
      resolve(true)
    })
    // Les connexions keep-alive inactives empêcheraient close() d'aboutir.
    server.closeIdleConnections?.()
  })
}

/**
 * Construit la fonction d'arrêt. Idempotente : un second signal pendant l'arrêt
 * est ignoré (l'arrêt en cours reste borné par son délai).
 */
export function createShutdown(deps: ShutdownDeps): (reason: string, exitCode?: number) => Promise<void> {
  let running: Promise<void> | null = null
  const timeoutMs = deps.timeoutMs ?? shutdownTimeoutMs()
  const exit = deps.exit ?? ((code: number) => process.exit(code))

  return (reason: string, exitCode = 0) => {
    if (running) return running
    running = (async () => {
      const startedAt = Date.now()
      logger.info({ reason, timeoutMs }, 'Arrêt du serveur demandé')

      const serverClosed = deps.server ? closeServer(deps.server, timeoutMs) : Promise.resolve(true)

      for (const { name, stop } of deps.stoppers ?? []) {
        try {
          await stop()
        } catch (err) {
          logger.error({ err, name }, 'Arrêt : fermeture en échec')
        }
      }

      const remaining = () => Math.max(0, timeoutMs - (Date.now() - startedAt))
      const results = await Promise.all([
        serverClosed.then((ok) => ({ name: 'http', ok })),
        ...(deps.waiters ?? []).map(({ name, wait }) =>
          wait(remaining())
            .then((ok) => ({ name, ok }))
            .catch(() => ({ name, ok: false })),
        ),
      ])
      const unfinished = results.filter((r) => !r.ok).map((r) => r.name)

      if (unfinished.length > 0) {
        logger.warn({ unfinished }, 'Arrêt : délai dépassé, travail en cours interrompu')
        deps.server?.closeAllConnections?.()
        try {
          await deps.onTimeout?.()
        } catch (err) {
          logger.error({ err }, 'Arrêt : libération des tâches interrompues impossible')
        }
      }

      for (const { name, run } of deps.finalizers ?? []) {
        try {
          await run()
        } catch (err) {
          logger.error({ err, name }, 'Arrêt : fermeture finale en échec')
        }
      }

      logger.info({ durationMs: Date.now() - startedAt, exitCode }, 'Serveur arrêté')
      exit(exitCode)
    })()
    return running
  }
}

export interface ProcessHandlerOptions {
  /** Remontée d'erreur (Sentry.captureException). */
  report?: (err: unknown) => void
  /** Arrêt propre ; branché après le démarrage du serveur. */
  getShutdown?: () => ((reason: string, exitCode?: number) => Promise<void>) | null
  exit?: (code: number) => void
}

let installed = false

/**
 * Installe les gestionnaires SIGTERM / SIGINT / unhandledRejection /
 * uncaughtException. Avant que le serveur soit prêt, un signal fait sortir
 * immédiatement (rien à drainer).
 */
export function installProcessHandlers(options: ProcessHandlerOptions): void {
  if (installed) return
  installed = true
  const exit = options.exit ?? ((code: number) => process.exit(code))
  const report = (err: unknown) => {
    try {
      options.report?.(err)
    } catch {
      // la remontée ne doit jamais faire échouer le filet
    }
  }

  const onSignal = (signal: NodeJS.Signals) => {
    const shutdown = options.getShutdown?.()
    if (shutdown) void shutdown(signal, 0)
    else exit(0)
  }
  process.on('SIGTERM', onSignal)
  process.on('SIGINT', onSignal)

  process.on('unhandledRejection', (reason) => {
    logger.error({ err: reason }, 'Promesse rejetée non gérée')
    report(reason)
  })

  process.on('uncaughtException', (err, origin) => {
    logger.fatal({ err, origin }, 'Exception non interceptée : arrêt du processus')
    report(err)
    const shutdown = options.getShutdown?.()
    if (shutdown) void shutdown('uncaughtException', 1)
    else exit(1)
  })
}
