// Le moteur d'automatisations raisonne en heure de Paris, comme le CRM :
// le serveur tourne en UTC, mais « 08:00 », « lundi » et « aujourd'hui »
// s'entendent pour l'équipe à Paris (heure d'été comprise).
import { afterEach, describe, expect, it, vi } from 'vitest'
import { shouldRunNow } from '../automation/scheduler.js'
import { buildContext } from '../automation/engine.js'
import { getAutomation } from '../automation/registry.js'
import { register as registerWeekly } from '../automation/jobs/weeklyManagerReport.js'

afterEach(() => {
  vi.useRealTimers()
})

describe('planificateur : heure de Paris', () => {
  it('« 08:00 » part à 08:00 heure de Paris, hiver comme été', () => {
    // Hiver : UTC+1.
    expect(shouldRunNow('08:00', new Date('2026-01-15T07:00:00Z'))).toBe(true)
    expect(shouldRunNow('08:00', new Date('2026-01-15T06:59:00Z'))).toBe(false)
    // Été : UTC+2. À 08:00 UTC il est 10:00 à Paris : toujours dans la fenêtre de rattrapage.
    expect(shouldRunNow('08:00', new Date('2026-07-15T06:00:00Z'))).toBe(true)
    expect(shouldRunNow('08:00', new Date('2026-07-15T05:59:00Z'))).toBe(false)
    expect(shouldRunNow('08:00', new Date('2026-07-15T08:01:00Z'))).toBe(false)
  })

  it('le jour de la semaine est celui de Paris', () => {
    // Dimanche 23:30 UTC (hiver) = lundi 00:30 à Paris.
    expect(shouldRunNow('monday:00:30', new Date('2026-11-08T23:30:00Z'))).toBe(true)
    expect(shouldRunNow('sunday:23:30', new Date('2026-11-08T23:30:00Z'))).toBe(false)
  })
})

describe('buildContext : jour, semaine et mois de Paris', () => {
  it('passe au jour suivant à minuit heure de Paris, pas à minuit UTC', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    // 31 décembre 23:30 UTC = 1er janvier 00:30 à Paris.
    vi.setSystemTime(new Date('2026-12-31T23:30:00Z'))
    const ctx = buildContext()
    expect(ctx.dateKey).toBe('2027-01-01')
    expect(ctx.monthKey).toBe('2027-01')
    expect(ctx.weekKey).toBe('2026-W53')
  })

  it('garde le jour de Paris en fin de soirée d’été', () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    // 21:59 UTC le 14 juillet = 23:59 à Paris : toujours le 14.
    vi.setSystemTime(new Date('2026-07-14T21:59:00Z'))
    expect(buildContext().dateKey).toBe('2026-07-14')
    vi.setSystemTime(new Date('2026-07-14T22:00:00Z'))
    expect(buildContext().dateKey).toBe('2026-07-15')
  })
})

describe('jobs hebdomadaires : lundi de Paris', () => {
  it('report.weekly_manager_summary ne tourne que le lundi à Paris', async () => {
    registerWeekly()
    const def = getAutomation('report.weekly_manager_summary')
    expect(def).toBeDefined()
    const at = (iso: string) => ({ ...buildContext(), now: new Date(iso) })
    // Dimanche 23:30 UTC = lundi 00:30 à Paris.
    expect(await def!.evaluate(at('2026-11-08T23:30:00Z'))).toBe(true)
    // Lundi 23:30 UTC = mardi 00:30 à Paris.
    expect(await def!.evaluate(at('2026-11-09T23:30:00Z'))).toBe(false)
  })
})
