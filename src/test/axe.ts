import type { AxeResults } from 'axe-core'
import { expect } from 'vitest'
import { configureAxe } from 'vitest-axe'

/**
 * Tests axe-core (vitest-axe) des primitives et des écrans critiques.
 * - `color-contrast` : jsdom ne calcule pas les couleurs ; les contrastes sont vérifiés à partir
 *   des tokens (src/styles/contrast.test.ts).
 * - `region` : un composant rendu seul n'est pas dans un landmark ; les shells sont testés à part.
 */
expect.extend({
  toHaveNoViolations(results: AxeResults) {
    const violations = results.violations ?? []
    return {
      pass: violations.length === 0,
      message: () =>
        violations
          .map(
            (violation) =>
              `${violation.id} (${violation.impact}) : ${violation.help}\n` +
              violation.nodes.map((node) => `  ${node.html}`).join('\n'),
          )
          .join('\n\n') || 'Aucune violation axe',
    }
  },
})

declare module 'vitest' {
  interface Matchers<T = any> {
    toHaveNoViolations(): T
  }
}

export const axe = configureAxe({
  rules: {
    'color-contrast': { enabled: false },
    region: { enabled: false },
  },
})
