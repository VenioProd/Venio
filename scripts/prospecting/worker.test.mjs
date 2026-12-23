import { describe, expect, it } from 'vitest'
import { agentEnv, claudeArgs, isPublicUrl, pool } from './worker.mjs'

describe('poste de prospection', () => {
  it('ne transmet aucun secret de Venio aux agents', () => {
    expect(agentEnv({ PATH: '/bin', VENIO_AGENT_TOKEN: 'x', PROSPECTION_WORKER_NAME: 'y' })).toEqual({ PATH: '/bin' })
  })

  it('lance Claude sans permission implicite et avec les seuls outils prévus', () => {
    const args = claudeArgs({ model: 'haiku', effort: 'high', tools: ['WebSearch'] })
    expect(args).toEqual(expect.arrayContaining(['--restricted', '--strict-mcp-config', 'dontAsk']))
    expect(args[args.indexOf('--tools') + 1]).toBe('WebSearch')
    expect(args.join(' ')).not.toMatch(/bypass|dangerously/i)
  })

  it('refuse de capturer une adresse privée, même derrière un nom de domaine', async () => {
    const to =
      (address, family = 4) =>
      async () => [{ address, family }]
    expect(await isPublicUrl('https://site.test', to('93.184.216.34'))).toBe(true)
    for (const address of ['127.0.0.1', '10.0.0.4', '192.168.1.1', '169.254.169.254', '100.64.0.1'])
      expect(await isPublicUrl('https://site.test', to(address)), address).toBe(false)
    expect(await isPublicUrl('https://site.test', to('::1', 6))).toBe(false)
    expect(await isPublicUrl('http://[::ffff:127.0.0.1]/')).toBe(false)
    expect(await isPublicUrl('file:///etc/passwd')).toBe(false)
  })

  it('traite tout sans dépasser le nombre d’agents demandé', async () => {
    let running = 0
    let peak = 0
    const done = []
    await pool([1, 2, 3, 4, 5], 2, async (n) => {
      peak = Math.max(peak, (running += 1))
      await new Promise((resolve) => setTimeout(resolve, 2))
      running -= 1
      done.push(n)
    })
    expect(done.sort()).toEqual([1, 2, 3, 4, 5])
    expect(peak).toBe(2)
  })
})
