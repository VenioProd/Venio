import { describe, it, expect } from 'vitest'
import { evaluatePulseRules, PulseContext, PulseCheck } from './pulseRules.js'

const baseCtx: PulseContext = {
  monthlyCA: 45000,
  caObjective: 60000,
  pipelinePrev30: 100000,
  pipelineCurrent: 128000,
  hotLeadsNeglected: 0,
  adminLoads: [],
  briefsP1Overdue: 0,
  backup: { lastSuccessAt: new Date(), lastFailureAt: null },
  qualiopiOverdue: 0,
}

describe('evaluatePulseRules', () => {
  it('CA on-track = ok quand >= 70% objectif', async () => {
    const r = await evaluatePulseRules({ ...baseCtx, monthlyCA: 42000, caObjective: 60000 })
    expect(r.find((c) => c.id === 'ca-on-track')?.status).toBe('ok')
  })

  it('CA = warn entre 40 et 70%', async () => {
    const r = await evaluatePulseRules({ ...baseCtx, monthlyCA: 30000, caObjective: 60000 })
    expect(r.find((c) => c.id === 'ca-on-track')?.status).toBe('warn')
  })

  it('CA = bad < 40%', async () => {
    const r = await evaluatePulseRules({ ...baseCtx, monthlyCA: 20000, caObjective: 60000 })
    expect(r.find((c) => c.id === 'ca-on-track')?.status).toBe('bad')
  })

  it('Pipeline growing = ok si delta positif', async () => {
    const r = await evaluatePulseRules({ ...baseCtx, pipelinePrev30: 100, pipelineCurrent: 110 })
    expect(r.find((c) => c.id === 'pipeline-growing')?.status).toBe('ok')
  })

  it('hot leads neglected: 0 = ok, 1-3 = warn, 4+ = bad', async () => {
    const a = await evaluatePulseRules({ ...baseCtx, hotLeadsNeglected: 0 })
    const b = await evaluatePulseRules({ ...baseCtx, hotLeadsNeglected: 2 })
    const c = await evaluatePulseRules({ ...baseCtx, hotLeadsNeglected: 5 })
    expect(a.find((x) => x.id === 'hot-leads-followup')?.status).toBe('ok')
    expect(b.find((x) => x.id === 'hot-leads-followup')?.status).toBe('warn')
    expect(c.find((x) => x.id === 'hot-leads-followup')?.status).toBe('bad')
  })

  it('team-balanced: bad si 2+ admins > 10 tâches', async () => {
    const r = await evaluatePulseRules({
      ...baseCtx,
      adminLoads: [
        { name: 'A', total: 12 },
        { name: 'B', total: 14 },
        { name: 'C', total: 5 },
      ],
    })
    expect(r.find((x) => x.id === 'team-balanced')?.status).toBe('bad')
  })

  it('CA : warn « objectif non défini » sans objectif', async () => {
    const r = await evaluatePulseRules({ ...baseCtx, caObjective: null })
    const check = r.find((c) => c.id === 'ca-on-track')
    expect(check?.status).toBe('warn')
    expect(check?.detail).toBe('objectif non défini')
  })

  it('backup-success : ok < 26 h, warn < 50 h, bad au-delà ou sans sauvegarde', async () => {
    const now = new Date('2026-12-07T10:00:00Z')
    const ago = (h: number) => new Date(now.getTime() - h * 3600 * 1000)
    const status = async (lastSuccessAt: Date | null) =>
      (await evaluatePulseRules({ ...baseCtx, now, backup: { lastSuccessAt, lastFailureAt: null } })).find(
        (x) => x.id === 'backup-success',
      )?.status
    expect(await status(ago(9))).toBe('ok')
    expect(await status(ago(30))).toBe('warn')
    expect(await status(ago(72))).toBe('bad')
    expect(await status(null)).toBe('bad')
  })

  it('backup-success : un échec plus récent que la dernière réussite passe au rouge', async () => {
    const now = new Date('2026-12-07T10:00:00Z')
    const r = await evaluatePulseRules({
      ...baseCtx,
      now,
      backup: {
        lastSuccessAt: new Date('2026-12-06T00:05:00Z'),
        lastFailureAt: new Date('2026-12-07T00:05:00Z'),
        lastFailureMessage: 'Sauvegarde impossible',
      },
    })
    const check = r.find((x) => x.id === 'backup-success')
    expect(check?.status).toBe('bad')
    expect(check?.detail).toContain('Sauvegarde impossible')
  })

  it('qualiopi : ok sans retard, warn 1-3, bad au-delà, absent sans référentiel', async () => {
    const at = async (n: number | null) =>
      (await evaluatePulseRules({ ...baseCtx, qualiopiOverdue: n })).find((x) => x.id === 'qualiopi-compliant')
    expect((await at(0))?.status).toBe('ok')
    expect((await at(2))?.status).toBe('warn')
    expect((await at(5))?.status).toBe('bad')
    expect(await at(null)).toBeUndefined()
  })

  it('briefs-p1-on-time: ok=0, warn=1, bad=2+', async () => {
    const r0 = await evaluatePulseRules({ ...baseCtx, briefsP1Overdue: 0 })
    const r1 = await evaluatePulseRules({ ...baseCtx, briefsP1Overdue: 1 })
    const r2 = await evaluatePulseRules({ ...baseCtx, briefsP1Overdue: 3 })
    expect(r0.find((x) => x.id === 'briefs-p1-on-time')?.status).toBe('ok')
    expect(r1.find((x) => x.id === 'briefs-p1-on-time')?.status).toBe('warn')
    expect(r2.find((x) => x.id === 'briefs-p1-on-time')?.status).toBe('bad')
  })

  it('retourne les 7 règles quand Qualiopi est utilisé', async () => {
    const r = await evaluatePulseRules(baseCtx)
    expect(r).toHaveLength(7)
    const ids = r.map((c) => c.id).sort()
    expect(ids).toEqual([
      'backup-success',
      'briefs-p1-on-time',
      'ca-on-track',
      'hot-leads-followup',
      'pipeline-growing',
      'qualiopi-compliant',
      'team-balanced',
    ])
  })
})
