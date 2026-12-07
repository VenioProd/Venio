// Arrêt propre : le serveur cesse d'accepter des connexions, laisse finir le
// travail en cours dans le délai imparti, puis ferme les ressources et sort.
import { describe, expect, it, vi } from 'vitest'
import { createServer, request as httpRequest } from 'http'
import type { AddressInfo } from 'net'
import { createShutdown } from '../lib/shutdown.js'

function listen() {
  let releaseSlow!: () => void
  const slowGate = new Promise<void>((r) => (releaseSlow = r))
  const server = createServer((req, res) => {
    if (req.url === '/slow') void slowGate.then(() => res.end('slow-done'))
    else res.end('ok')
  })
  return new Promise<{ server: typeof server; port: number; releaseSlow: () => void }>((resolve) =>
    server.listen(0, '127.0.0.1', () => resolve({ server, port: (server.address() as AddressInfo).port, releaseSlow })),
  )
}

function get(port: number, path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = httpRequest({ host: '127.0.0.1', port, path, agent: false }, (res) => {
      let body = ''
      res.on('data', (c) => (body += c))
      res.on('end', () => resolve(body))
    })
    req.on('error', reject)
    req.end()
  })
}

describe('arrêt propre', () => {
  it('laisse finir une requête en cours, puis ferme les ressources dans l’ordre et sort en 0', async () => {
    const { server, port, releaseSlow } = await listen()
    const order: string[] = []
    const exit = vi.fn()
    const shutdown = createShutdown({
      server,
      timeoutMs: 5000,
      stoppers: [{ name: 'scheduler', stop: () => order.push('stop:scheduler') }],
      waiters: [
        {
          name: 'automations',
          wait: async () => {
            order.push('wait:automations')
            return true
          },
        },
      ],
      onTimeout: async () => order.push('timeout'),
      finalizers: [{ name: 'mongodb', run: async () => order.push('close:mongodb') }],
      exit,
    })

    const inFlight = get(port, '/slow')
    await new Promise((r) => setTimeout(r, 50))
    const done = shutdown('SIGTERM')
    // Un second signal ne relance pas l'arrêt.
    expect(shutdown('SIGINT')).toBe(done)
    // Nouvelles connexions refusées.
    await expect(get(port, '/')).rejects.toThrow()

    releaseSlow()
    expect(await inFlight).toBe('slow-done')
    await done
    expect(order).toEqual(['stop:scheduler', 'wait:automations', 'close:mongodb'])
    expect(exit).toHaveBeenCalledWith(0)
  })

  it('au-delà du délai : coupe, libère les tâches interrompues et sort quand même', async () => {
    const { server, port } = await listen()
    const onTimeout = vi.fn(async () => undefined)
    const finalize = vi.fn(async () => undefined)
    const exit = vi.fn()
    const shutdown = createShutdown({
      server,
      timeoutMs: 100,
      waiters: [{ name: 'automations', wait: (ms) => new Promise((r) => setTimeout(() => r(false), ms)) }],
      onTimeout,
      finalizers: [{ name: 'mongodb', run: finalize }],
      exit,
    })
    const stuck = get(port, '/slow').catch(() => 'coupée')
    await new Promise((r) => setTimeout(r, 50))
    await shutdown('uncaughtException', 1)
    expect(onTimeout).toHaveBeenCalledTimes(1)
    expect(finalize).toHaveBeenCalledTimes(1)
    expect(exit).toHaveBeenCalledWith(1)
    expect(await stuck).toBe('coupée')
  })

  it('une fermeture en échec n’empêche pas les suivantes', async () => {
    const exit = vi.fn()
    const closed = vi.fn(async () => undefined)
    await createShutdown({
      timeoutMs: 100,
      stoppers: [
        {
          name: 'cassé',
          stop: () => {
            throw new Error('boom')
          },
        },
      ],
      finalizers: [{ name: 'mongodb', run: closed }],
      exit,
    })('SIGTERM')
    expect(closed).toHaveBeenCalled()
    expect(exit).toHaveBeenCalledWith(0)
  })
})
