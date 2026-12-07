/**
 * URL publique de l'application et construction des liens absolus (emails).
 *
 * Une seule variable fait foi : `PUBLIC_APP_URL` (ex. `https://venio.paris`),
 * obligatoire en production. Pendant la transition, les anciennes variables
 * (`APP_URL`, `FRONTEND_URL`, `CLIENT_URL`, `ADMIN_LOGIN_URL`, `CRM_URL`,
 * `CORS_ORIGIN`) restent lues en repli, avec un avertissement au démarrage.
 *
 * Aucun repli `localhost` en production : sans URL configurée, la construction
 * d'un lien lève une erreur plutôt que d'envoyer un lien inutilisable.
 */
import { APP_PATHS } from './appPaths.js'

export { APP_PATHS }

const DEV_FALLBACK = 'http://localhost:5501'

/** Anciennes variables, dans l'ordre de préférence, avec le suffixe de chemin à retirer. */
const LEGACY_VARIABLES: readonly { name: string; strip: RegExp }[] = [
  { name: 'APP_URL', strip: /\/+$/ },
  { name: 'FRONTEND_URL', strip: /\/+$/ },
  { name: 'CLIENT_URL', strip: /\/espace-client\/?$/ },
  { name: 'ADMIN_LOGIN_URL', strip: /\/admin(\/login)?\/?$|\/login\/?$/ },
  { name: 'CRM_URL', strip: /\/admin\/crm\/?$/ },
  { name: 'CORS_ORIGIN', strip: /\/+$/ },
]

export type AppUrlSource = { value: string; variable: string; legacy: boolean } | null

function normalizeBase(raw: string, strip: RegExp): string | null {
  // CORS_ORIGIN peut lister plusieurs origines : seule la première sert aux liens.
  const first = raw.split(',')[0]?.trim() ?? ''
  if (!first) return null
  try {
    const url = new URL(first)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    const path = url.pathname.replace(strip, '').replace(/\/+$/, '')
    return `${url.origin}${path}`
  } catch {
    return null
  }
}

export function resolveAppUrl(env: NodeJS.ProcessEnv = process.env): AppUrlSource {
  const primary = env.PUBLIC_APP_URL?.trim()
  if (primary) {
    const value = normalizeBase(primary, /\/+$/)
    if (value) return { value, variable: 'PUBLIC_APP_URL', legacy: false }
  }
  for (const { name, strip } of LEGACY_VARIABLES) {
    const raw = env[name]?.trim()
    if (!raw) continue
    const value = normalizeBase(raw, strip)
    if (value) return { value, variable: name, legacy: true }
  }
  return null
}

/** URL publique sans barre finale. Lève en production si rien n'est configuré. */
export function getPublicAppUrl(env: NodeJS.ProcessEnv = process.env): string {
  const resolved = resolveAppUrl(env)
  if (resolved) return resolved.value
  if (env.NODE_ENV === 'production') {
    throw new Error('PUBLIC_APP_URL manquante : impossible de construire un lien vers l’application.')
  }
  return DEV_FALLBACK
}

/** Lien absolu vers un chemin du front (`/espace-client/...`, `/admin/...`). */
export function appUrl(path: string, env: NodeJS.ProcessEnv = process.env): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${getPublicAppUrl(env)}${normalized}`
}

/**
 * Contrôle de démarrage : erreur en production si aucune URL n'est configurée,
 * avertissement si l'URL vient encore d'une ancienne variable.
 */
export function checkAppUrlConfig(
  env: NodeJS.ProcessEnv = process.env,
  warn: (message: string) => void = (m) => console.warn(m),
): void {
  const resolved = resolveAppUrl(env)
  if (!resolved) {
    if (env.NODE_ENV === 'production') {
      throw new Error(
        'PUBLIC_APP_URL est obligatoire en production (ex. https://venio.paris) : les liens des emails en dépendent.',
      )
    }
    return
  }
  if (resolved.legacy) {
    warn(
      `[config] PUBLIC_APP_URL absente : les liens utilisent ${resolved.variable} (${resolved.value}). ` +
        'Définir PUBLIC_APP_URL ; les anciennes variables (APP_URL, FRONTEND_URL, CLIENT_URL, ADMIN_LOGIN_URL, CRM_URL, CORS_ORIGIN) ne seront plus lues pour les liens.',
    )
  }
}
