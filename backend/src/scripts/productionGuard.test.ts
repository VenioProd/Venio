import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { ALLOW_PRODUCTION_FLAG, destructiveScriptBlocked } from './productionGuard.js'

const here = path.dirname(fileURLToPath(import.meta.url))

describe('garde-fou des scripts destructifs', () => {
  it('refuse en production sans drapeau explicite', () => {
    expect(destructiveScriptBlocked({ NODE_ENV: 'production' }, ['node', 'seedTickets.js'])).toBe(true)
    expect(
      destructiveScriptBlocked({ NODE_ENV: 'production' }, ['node', 'seedTickets.js', ALLOW_PRODUCTION_FLAG]),
    ).toBe(false)
    expect(destructiveScriptBlocked({ NODE_ENV: 'development' }, ['node', 'seedTickets.js'])).toBe(false)
    expect(destructiveScriptBlocked({}, ['node', 'seedTickets.js'])).toBe(false)
  })

  it('protège chaque script seed avant sa connexion à la base', () => {
    const seeds = fs.readdirSync(here).filter((name) => /^seed.*\.ts$/.test(name) && !name.endsWith('.test.ts'))
    expect(seeds.length).toBeGreaterThan(0)
    for (const name of seeds) {
      const source = fs.readFileSync(path.join(here, name), 'utf8')
      const guard = source.indexOf('refuseInProduction(')
      expect(guard, name).toBeGreaterThan(-1)
      expect(guard, name).toBeLessThan(source.indexOf('mongoose.connect('))
    }
  })

  it('exclut les scripts seed et devPreview de l’image Docker', () => {
    const dockerfile = fs.readFileSync(path.join(here, '../../../Dockerfile'), 'utf8')
    expect(dockerfile).toMatch(/rm -f src\/scripts\/seed\*\.ts src\/scripts\/devPreview\*\.ts && npx tsc/)
  })
})
