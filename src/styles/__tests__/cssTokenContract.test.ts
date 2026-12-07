import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import baselineJson from './css-color-literals-baseline.json'

/**
 * Contrat « pas de régression » sur les jetons, pour toutes les feuilles de src/.
 *
 *  1. z-index : uniquement l'échelle --z-* de src/styles/theme.css
 *     (`var(--z-…)` ou `calc(var(--z-…) ± n)`), `auto`, `inherit`, ou une petite
 *     valeur locale de -1 à 10 (ordre interne d'un composant). Même règle pour
 *     `zIndex` dans les styles inline des composants.
 *  2. Couleurs : les littéraux hex, rgb(a) et hsl(a) hors déclaration de jeton
 *     (`--nom: …`) sont figés fichier par fichier dans
 *     css-color-literals-baseline.json. Un fichier ne peut pas en gagner ; un
 *     nouveau fichier n'en a aucun. Pour en retirer, abaisser le compte dans le
 *     JSON (ou relancer le test avec UPDATE_CSS_BASELINE=1 et recopier la sortie).
 *
 * `rgba(var(--primary-rgb), …)` n'est pas un littéral : la teinte vient d'un jeton.
 */

const root = process.cwd()
const baseline: Record<string, number> = baselineJson

function cssFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : cssFiles(path)
    return name.endsWith('.css') ? [relative(root, path)] : []
  })
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : sourceFiles(path)
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [relative(root, path)] : []
  })
}

const read = (path: string) => readFileSync(join(root, path), 'utf8')
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const stripDataUris = (css: string) => css.replace(/url\((['"]?)data:[^)]*\1\)/gi, 'url()')

const Z_TOKEN = /^(?:var\(--z-[a-z-]+\)|calc\(var\(--z-[a-z-]+\) [+-] \d{1,2}\))$/
const isAllowedZ = (raw: string) => {
  const value = raw.replace(/\s*!important\s*$/, '').trim()
  if (/^(auto|inherit|initial|unset)$/.test(value)) return true
  if (/^-?\d+$/.test(value)) return Number(value) >= -1 && Number(value) <= 10
  return Z_TOKEN.test(value)
}

/** Littéraux de couleur hors déclarations de jetons (`--x: …`). */
export function countColorLiterals(css: string): number {
  const body = stripDataUris(stripComments(css))
  let count = 0
  for (const decl of body.split(/[;{}]/)) {
    const colon = decl.indexOf(':')
    if (colon < 0) continue
    if (decl.slice(0, colon).trim().startsWith('--')) continue
    const value = decl.slice(colon + 1)
    count += (value.match(/#[0-9a-f]{3,8}\b/gi) ?? []).length
    count += (value.match(/\b(?:rgba?|hsla?)\(\s*[\d.]/gi) ?? []).length
  }
  return count
}

const files = cssFiles(join(root, 'src'))

describe('contrat de jetons CSS', () => {
  it('z-index : uniquement l’échelle --z-* ou une valeur locale de -1 à 10', () => {
    const offenders: string[] = []
    for (const path of files) {
      for (const m of stripComments(read(path)).matchAll(/z-index:\s*([^;}]+)/g)) {
        if (!isAllowedZ(m[1])) offenders.push(`${path} → z-index: ${m[1].trim()}`)
      }
    }
    expect(offenders, offenders.join('\n')).toEqual([])
  })

  it('zIndex inline : mêmes règles dans les composants', () => {
    const offenders: string[] = []
    for (const path of sourceFiles(join(root, 'src'))) {
      for (const m of read(path).matchAll(/zIndex:\s*('[^']*'|"[^"]*"|-?\d+)/g)) {
        const value = m[1].replace(/^['"]|['"]$/g, '')
        if (!isAllowedZ(value)) offenders.push(`${path} → zIndex: ${m[1]}`)
      }
    }
    expect(offenders, offenders.join('\n')).toEqual([])
  })

  it('couleurs : aucun fichier ne gagne de littéral hex/rgb/hsl', () => {
    const current = Object.fromEntries(files.map((path) => [path, countColorLiterals(read(path))]))
    if (process.env.UPDATE_CSS_BASELINE === '1') {
      const next = Object.fromEntries(
        Object.entries(current)
          .filter(([, n]) => n > 0)
          .sort(([a], [b]) => a.localeCompare(b)),
      )
      console.log(JSON.stringify(next, null, 2))
    }
    const offenders = Object.entries(current)
      .filter(([path, n]) => n > (baseline[path] ?? 0))
      .map(([path, n]) => `${path} : ${n} littéraux (plafond ${baseline[path] ?? 0}) — utiliser un jeton`)
    expect(offenders, offenders.join('\n')).toEqual([])
  })

  it('la liste de référence ne cite que des feuilles existantes', () => {
    const stale = Object.keys(baseline).filter((path) => !existsSync(join(root, path)))
    expect(stale, `à retirer de css-color-literals-baseline.json : ${stale.join(', ')}`).toEqual([])
  })
})
