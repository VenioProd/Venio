import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import CompanySettings from '../models/CompanySettings.js'
import { ensureFiscalYearFor, fiscalYearBounds } from '../lib/accounting/doubleEntry.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('fiscalYearBounds', () => {
  it('reste calendaire avec un début en janvier', () => {
    const b = fiscalYearBounds(new Date('2026-06-15T00:00:00Z'), 1)
    expect(b.code).toBe('FY-2026')
    expect(b.start.toISOString()).toBe('2026-01-01T00:00:00.000Z')
    expect(b.end.toISOString()).toBe('2026-12-31T23:59:59.999Z')
  })

  it('court de juillet à juin avec un début en juillet', () => {
    const before = fiscalYearBounds(new Date('2026-03-10T00:00:00Z'), 7)
    expect(before.code).toBe('FY-2025-2026')
    expect(before.start.toISOString()).toBe('2025-07-01T00:00:00.000Z')
    expect(before.end.toISOString()).toBe('2026-06-30T23:59:59.999Z')
    const after = fiscalYearBounds(new Date('2026-07-01T00:00:00Z'), 7)
    expect(after.code).toBe('FY-2026-2027')
  })

  it('retombe sur janvier pour une valeur hors bornes', () => {
    expect(fiscalYearBounds(new Date('2026-06-15T00:00:00Z'), 13).code).toBe('FY-2026')
  })
})

describe('ensureFiscalYearFor lit le mois de début d’exercice', () => {
  it('crée d’office un exercice qui commence au mois réglé', async () => {
    await CompanySettings.create({ singletonKey: 'MAIN', fiscalYearStartMonth: 4 })
    const fiscal = await ensureFiscalYearFor('2026-02-01T12:00:00Z')
    expect(fiscal.code).toBe('FY-2025-2026')
    expect(fiscal.startDate.toISOString()).toBe('2025-04-01T00:00:00.000Z')
    expect(fiscal.endDate.toISOString()).toBe('2026-03-31T23:59:59.999Z')
  })

  it('reste calendaire sans réglage', async () => {
    const fiscal = await ensureFiscalYearFor('2026-02-01T12:00:00Z')
    expect(fiscal.code).toBe('FY-2026')
  })
})
