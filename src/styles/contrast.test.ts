import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Contrastes des tokens de couleur (audit accessibilité 2026-12-07, A11Y-13 et A11Y-14).
 * Les valeurs sont lues dans les feuilles de style : modifier un token sous le seuil casse ce test.
 * Formule WCAG 2.x ; les couleurs translucides sont composées sur le fond réel.
 */
type Rgb = [number, number, number]

const css = (file: string) => readFileSync(resolve(__dirname, file), 'utf8')

/** Valeur brute d'un token dans le premier bloc dont le sélecteur est `selector`. */
function token(source: string, selector: string, name: string): string {
  const start = source.indexOf(`${selector} {`)
  if (start < 0) throw new Error(`Sélecteur introuvable : ${selector}`)
  let depth = 0
  let end = start
  for (let i = source.indexOf('{', start); i < source.length; i += 1) {
    if (source[i] === '{') depth += 1
    if (source[i] === '}' && --depth === 0) {
      end = i
      break
    }
  }
  const block = source.slice(start, end)
  const match = block.match(new RegExp(`\\n\\s*${name}:\\s*([^;]+);`))
  if (!match) throw new Error(`Token ${name} introuvable dans ${selector}`)
  return match[1].trim()
}

function hex(value: string): Rgb {
  const h = value.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb
}

function triplet(value: string): Rgb {
  return value.split(',').map((part) => Number(part.trim())) as Rgb
}

/** `rgba(r, g, b, a)` ou `rgba(var(--primary-rgb), a)` → [couleur, alpha]. */
function rgba(value: string, vars: Record<string, string> = {}): [Rgb, number] {
  const inner = value.replace(/^rgba\(/, '').replace(/\)$/, '')
  const resolved = inner.replace(/var\((--[a-z-]+)\)/g, (_, name: string) => vars[name] ?? '')
  const parts = resolved.split(',').map((part) => Number(part.trim()))
  return [[parts[0], parts[1], parts[2]], parts[3]]
}

const over = ([color, alpha]: [Rgb, number], bg: Rgb): Rgb =>
  color.map((channel, i) => channel * alpha + bg[i] * (1 - alpha)) as Rgb

const channel = (c: number) => {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}
const luminance = ([r, g, b]: Rgb) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const assemblage = css('assemblage/base.css').replace('html.theme-assemblage {\n  & {', 'html.theme-assemblage {')
const portail = css('portail.css')
const PUBLIC = 'html.theme-assemblage'
const DARK = 'html.theme-portail,\nhtml.theme-portail[data-theme]'
const LIGHT = "html.theme-portail[data-theme='light']"
const STYLES = ["html.theme-portail[data-style='platine']", "html.theme-portail[data-style='aurore']"]

describe('contrastes des tokens (WCAG 1.4.3 et 1.4.11)', () => {
  describe('site public', () => {
    const jeton = (name: string) => hex(token(assemblage, PUBLIC, name))

    it('les textes atteignent 4,5:1 sur le blanc et sur les surfaces claires', () => {
      for (const texte of ['--encre', '--gris', '--g10', '--bleu', '--bleu-fonce']) {
        for (const fond of ['--blanc', '--fond']) {
          expect(contrast(jeton(texte), jeton(fond)), `${texte} sur ${fond}`).toBeGreaterThanOrEqual(4.5)
        }
      }
    })

    it('le blanc reste lisible sur le bleu des boutons', () => {
      expect(contrast(jeton('--blanc'), jeton('--bleu'))).toBeGreaterThanOrEqual(4.5)
    })

    it('les textes secondaires atteignent 4,5:1 sur noir', () => {
      for (const texte of ['--gris-clair', '--bleu-nuit']) {
        expect(contrast(jeton(texte), jeton('--noir')), texte).toBeGreaterThanOrEqual(4.5)
      }
    })

    it('l’anneau de focus atteint 3:1 sur clair et sur noir', () => {
      expect(contrast(jeton('--bleu'), jeton('--fond'))).toBeGreaterThanOrEqual(3)
      expect(contrast(jeton('--bleu-nuit'), jeton('--noir'))).toBeGreaterThanOrEqual(3)
    })
  })

  describe('portail clair', () => {
    const bg = hex(token(portail, LIGHT, '--bg-primary'))
    const surface = hex(token(portail, LIGHT, '--bg-secondary'))
    const primary = triplet(token(portail, LIGHT, '--primary-rgb'))
    const vars = { '--primary-rgb': token(portail, LIGHT, '--primary-rgb') }

    it('--primary atteint 4,5:1 sur le fond, sur blanc et sous texte blanc', () => {
      expect(contrast(primary, bg)).toBeGreaterThanOrEqual(4.5)
      expect(contrast(primary, surface)).toBeGreaterThanOrEqual(4.5)
      expect(contrast(primary, hex(token(portail, LIGHT, '--primary-fg')))).toBeGreaterThanOrEqual(4.5)
    })

    it('--primary reste lisible sur sa surface d’accent (puces, onglets actifs)', () => {
      const accent = over(rgba(token(portail, DARK, '--accent-surface'), vars), bg)
      expect(contrast(primary, accent)).toBeGreaterThanOrEqual(4.5)
    })

    it('la bordure de champ atteint 3:1 sur le fond et sur l’intérieur du champ', () => {
      const border = rgba(token(portail, LIGHT, '--field-border'))
      const inside = over(rgba(token(portail, LIGHT, '--bg-card')), bg)
      expect(contrast(over(border, bg), bg)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(border, bg), inside)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(border, surface), surface)).toBeGreaterThanOrEqual(3)
    })

    it('l’anneau de focus atteint 3:1', () => {
      const ring = rgba(token(portail, LIGHT, '--accent-ring'), vars)
      expect(contrast(over(ring, bg), bg)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(ring, surface), surface)).toBeGreaterThanOrEqual(3)
    })
  })

  describe.each(STYLES)('%s', (style) => {
    const jeton = (name: string) => hex(token(portail, style, name))
    const fonds = ['--bg-primary', '--bg-secondary', '--tuile-creux']

    it('textes, statuts et liens atteignent 4,5:1 sur toutes les surfaces', () => {
      const primary = triplet(token(portail, style, '--primary-rgb'))
      for (const fond of fonds) {
        for (const texte of [
          '--text-primary',
          '--text-secondary',
          '--text-muted',
          '--warning',
          '--critical',
          '--cat-2',
        ])
          expect(contrast(jeton(texte), jeton(fond)), `${texte} sur ${fond}`).toBeGreaterThanOrEqual(4.5)
        expect(contrast(primary, jeton(fond)), `--primary sur ${fond}`).toBeGreaterThanOrEqual(4.5)
      }
      expect(contrast(primary, jeton('--primary-fg'))).toBeGreaterThanOrEqual(4.5)
    })

    it('les textes posés sur un aplat restent lisibles', () => {
      for (const aplat of ['--pill', '--tuile-act', '--tuile-ciel']) {
        const fond = aplat === '--pill' ? '--pill-bg' : aplat
        expect(contrast(jeton(`${aplat}-tx`), jeton(fond)), aplat).toBeGreaterThanOrEqual(4.5)
      }
    })

    it('la bordure de champ atteint 3:1', () => {
      const border = rgba(token(portail, style, '--field-border'))
      for (const fond of fonds) expect(contrast(over(border, jeton(fond)), jeton(fond)), fond).toBeGreaterThanOrEqual(3)
    })
  })

  describe('portail sombre', () => {
    const bg = hex(token(portail, DARK, '--bg-primary'))
    const surface = hex(token(portail, DARK, '--bg-secondary'))
    const vars = { '--primary-rgb': token(portail, DARK, '--primary-rgb') }

    it('la bordure de champ atteint 3:1 sur le fond et sur l’intérieur du champ', () => {
      const border = rgba(token(portail, DARK, '--field-border'))
      const inside = over(rgba(token(portail, DARK, '--bg-card')), bg)
      expect(contrast(over(border, bg), bg)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(border, bg), inside)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(border, surface), surface)).toBeGreaterThanOrEqual(3)
    })

    it('l’anneau de focus atteint 3:1', () => {
      const ring = rgba(token(portail, DARK, '--accent-ring'), vars)
      expect(contrast(over(ring, bg), bg)).toBeGreaterThanOrEqual(3)
      expect(contrast(over(ring, surface), surface)).toBeGreaterThanOrEqual(3)
    })

    it('les textes secondaires restent au-dessus de 4,5:1', () => {
      for (const name of ['--text-secondary', '--text-muted']) {
        expect(contrast(hex(token(portail, DARK, name)), bg), name).toBeGreaterThanOrEqual(4.5)
      }
    })
  })
})
