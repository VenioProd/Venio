/**
 * Retour après connexion (audit parcours P5) : une session expirée renvoie vers
 * la page de connexion avec `?returnTo=` (chemin + requête, jamais le fragment,
 * qui peut porter un jeton), puis la page de connexion y ramène l'utilisateur.
 *
 * Seuls des chemins internes à un espace connu sont acceptés : pas d'URL
 * absolue, pas de `//hote`, pas de `/\hote`, pas de schéma (`javascript:`),
 * pas de caractère de contrôle. Sinon : redirection ouverte.
 */

export type ReturnToSpace = '/admin' | '/commercial' | '/espace-client'

const LOGIN_PAGES = new Set(['/admin/login', '/espace-client/login', '/admin/mfa-setup'])

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/

function inSpace(pathname: string, space: ReturnToSpace): boolean {
  return pathname === space || pathname.startsWith(`${space}/`)
}

/**
 * Rend un chemin interne sûr (`/espace…?…`) ou null. `spaces` restreint les
 * espaces acceptés (par défaut : les trois).
 */
export function safeReturnTo(
  raw: string | null | undefined,
  spaces: readonly ReturnToSpace[] = ['/admin', '/commercial', '/espace-client'],
): string | null {
  if (!raw || raw.length > 2048) return null
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) return null
  if (raw.includes('\\') || CONTROL_CHARS.test(raw)) return null

  const base = 'https://venio.invalid'
  let url: URL
  try {
    url = new URL(raw, base)
  } catch {
    return null
  }
  if (url.origin !== base) return null
  if (LOGIN_PAGES.has(url.pathname)) return null
  if (!spaces.some((space) => inSpace(url.pathname, space))) return null
  return `${url.pathname}${url.search}`
}

/** Page de connexion de l'espace qui contient `pathname`, ou null hors espace connecté. */
export function loginPathFor(pathname: string): string | null {
  if (inSpace(pathname, '/admin') || inSpace(pathname, '/commercial')) return '/admin/login'
  if (inSpace(pathname, '/espace-client')) return '/espace-client/login'
  return null
}

/** URL de connexion avec retour vers `pathname + search` quand ce chemin est sûr. */
export function loginUrlWithReturnTo(pathname: string, search = ''): string | null {
  const login = loginPathFor(pathname)
  if (!login) return null
  const returnTo = safeReturnTo(`${pathname}${search}`)
  return returnTo ? `${login}?returnTo=${encodeURIComponent(returnTo)}` : login
}
