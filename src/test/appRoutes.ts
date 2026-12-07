import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ADMIN_HUBS } from '../lib/adminHubs'
import { LEGACY_ADMIN_LIST_ROUTES } from '../lib/adminHubRoutes'
import { CRM_LEGACY_ROUTES, CRM_MOMENTS, CRM_PLAN_PATH } from '../lib/crmNavigation'

/**
 * Routes déclarées dans `src/App.tsx`, lues dans le source (les composants de
 * page ne sont pas chargés). Les `path="…"` littéraux sont résolus avec leur
 * imbrication ; les `path={…}` calculés viennent des mêmes constantes que
 * `App.tsx` (hubs admin, anciennes adresses, moments du CRM).
 */
export function declaredAppRoutes(): string[] {
  const source = readFileSync(join(process.cwd(), 'src/App.tsx'), 'utf8')
  const routes = new Set<string>()
  const stack: string[] = []
  let dynamicCount = 0

  const join2 = (parent: string, child: string) => {
    if (child.startsWith('/')) return child
    return `${parent.replace(/\/$/, '')}/${child}`
  }

  let i = 0
  while (i < source.length) {
    if (source.startsWith('</Route>', i)) {
      stack.pop()
      i += '</Route>'.length
      continue
    }
    if (source.startsWith('<Route', i) && /[\s>]/.test(source[i + '<Route'.length] ?? '')) {
      // Fin de la balise ouvrante : premier `>` hors accolades JSX.
      let depth = 0
      let j = i + '<Route'.length
      let selfClosing = false
      for (; j < source.length; j++) {
        const c = source[j]
        if (c === '{') depth++
        else if (c === '}') depth--
        else if (depth === 0 && c === '/' && source[j + 1] === '>') {
          selfClosing = true
          j += 1
          break
        } else if (depth === 0 && c === '>') break
      }
      const tag = source.slice(i, j + 1)
      const parent = stack[stack.length - 1] ?? ''
      const literal = /\spath="([^"]*)"/.exec(tag)
      const isIndex = /\sindex[\s/>]/.test(tag)
      let full = parent
      if (literal) {
        full = join2(parent, literal[1])
        if (literal[1] !== '*') routes.add(full)
      } else if (/\spath=\{/.test(tag)) {
        dynamicCount++
      } else if (isIndex) {
        routes.add(parent || '/')
      }
      if (!selfClosing) stack.push(full)
      i = j + 1
      continue
    }
    i++
  }

  if (dynamicCount === 0) throw new Error('Aucune route calculée trouvée : le format de App.tsx a changé')

  const dynamic: string[] = [
    ...Object.keys(LEGACY_ADMIN_LIST_ROUTES),
    ...Object.keys(CRM_LEGACY_ROUTES),
    ...CRM_MOMENTS.map((moment) => moment.to),
    CRM_PLAN_PATH,
  ]
  for (const hub of Object.values(ADMIN_HUBS)) {
    for (const tab of hub.tabs) dynamic.push(tab.to)
  }
  for (const tab of ADMIN_HUBS.crm.tabs) dynamic.push(`${tab.to}/*`)
  for (const route of dynamic) routes.add(route)

  return [...routes]
}

/** Un chemin (`/a/b?x=1#y`) correspond-il à une route (`/a/:id`, `/a/*`) ? */
export function matchesRoute(pathWithQuery: string, route: string): boolean {
  const path = pathWithQuery.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  const pathSegments = path.split('/').filter(Boolean)
  const routeSegments = route.replace(/\/+$/, '').split('/').filter(Boolean)
  for (let k = 0; k < routeSegments.length; k++) {
    const expected = routeSegments[k]
    if (expected === '*') return true
    const actual = pathSegments[k]
    if (actual === undefined) return false
    if (expected.startsWith(':')) continue
    if (expected !== actual) return false
  }
  return pathSegments.length === routeSegments.length
}

export function findRoute(path: string, routes: readonly string[]): string | undefined {
  return routes.find((route) => matchesRoute(path, route))
}
