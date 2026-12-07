import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import { APP_PATHS } from '../../../backend/src/lib/appPaths'
import { declaredAppRoutes, findRoute } from '../../test/appRoutes'

/**
 * Les emails et les notifications du serveur envoient vers des pages du front.
 * Ces liens ont longtemps visé des routes inexistantes (`/login`,
 * `/projects/:id`, `/admin/profile`…) sans qu'aucun test ne le voie
 * (audit parcours du 7 décembre 2026, C1, C2, P5, A3, A7).
 *
 * Ici, chaque chemin produit par `backend/src/lib/appPaths.ts` et chaque lien
 * littéral du serveur sont confrontés aux routes de `src/App.tsx`.
 */
const routes = declaredAppRoutes()

describe('routes déclarées dans App.tsx', () => {
  it('trouve les routes clés', () => {
    for (const path of ['/espace-client/login', '/espace-client/projets/:id', '/admin/profil', '/payer/:token']) {
      expect(routes).toContain(path)
    }
    expect(routes).not.toContain('/login')
  })
})

describe('APP_PATHS', () => {
  const entries = Object.entries(APP_PATHS) as [string, (...args: string[]) => string][]

  it.each(entries)('%s mène à une route existante', (_name, build) => {
    const args = Array.from({ length: build.length }, (_, k) => `id${k}abc`)
    const path = build(...args)
    expect(path.startsWith('/')).toBe(true)
    expect(findRoute(path, routes), `${path} ne correspond à aucune route de src/App.tsx`).toBeDefined()
  })
})

// Fichiers tenus par d'autres chantiers : leurs liens sont vérifiés là-bas.
const SCAN_EXCLUDED = new Set(['routes/admin/dashboard.ts', 'routes/admin/internalProjects.ts'])

function backendSources(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      if (entry === '__tests__' || entry === 'scripts') continue
      backendSources(full, out)
    } else if (entry.endsWith('.ts') && !entry.endsWith('.test.ts')) {
      out.push(full)
    }
  }
  return out
}

describe('liens littéraux du serveur', () => {
  const root = join(process.cwd(), 'backend/src')
  const literal = /(['`])(\/(?:admin|espace-client|client|commercial|login|projects)(?:[/?#][^'`\s]*)?)\1/g
  const found: { file: string; line: number; path: string }[] = []
  for (const file of backendSources(root)) {
    const rel = relative(root, file)
    if (SCAN_EXCLUDED.has(rel)) continue
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((text, index) => {
        // Seuls les liens de notification et d'écran (`link:`, `href:`) : les
        // chaînes `/projects/:id` des routeurs Express ne sont pas des pages.
        if (!/\b(link|href)\s*[:=]/.test(text) || /^\s*(\/\/|\/\*|\*)/.test(text)) return
        for (const match of text.matchAll(literal)) {
          found.push({ file: rel, line: index + 1, path: match[2].replace(/\$\{[^}]*\}/g, 'x1') })
        }
      })
  }

  it('en trouve', () => {
    expect(found.length).toBeGreaterThan(20)
  })

  it('pointent tous vers une route existante', () => {
    const broken = found.filter(({ path }) => !findRoute(path, routes)).map((f) => `${f.file}:${f.line} ${f.path}`)
    expect(broken).toEqual([])
  })
})
