import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, it } from 'vitest'

const DOSSIER = join(dirname(fileURLToPath(import.meta.url)), 'assemblage')
const COMMUNES = ['base.css', 'chrome.css']

// Une feuille reste chargée après la navigation : sans sa page en tête, elle déforme les suivantes.
it.each(readdirSync(DOSSIER).filter((f) => !COMMUNES.includes(f)))('%s ne s’applique qu’à sa page', (feuille) => {
  const css = readFileSync(join(DOSSIER, feuille), 'utf8')
  const racines = css.match(/^[^\s@/}].*\{$/gm) ?? []
  expect(racines).toHaveLength(1)
  expect(racines[0]).toMatch(/^html\[data-page~='[a-z]+'\] \{$/)
})
