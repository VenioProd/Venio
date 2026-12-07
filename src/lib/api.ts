import type { ApiFetchOptions } from '../types/api.types'
import { translate } from '../i18n'
import { isStepUpRequired, requestStepUp } from './mfaStepUp'
import { loginUrlWithReturnTo } from './returnTo'

// ─── ApiError ───────────────────────────────────────────────────────────────

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly payload: unknown = null,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// ─── Internal helper ────────────────────────────────────────────────────────

function handleAuth401(path: string): void {
  if (path.includes('/auth/login') || path.includes('/auth/mfa/verify')) return
  if (typeof window === 'undefined') return
  const { pathname, search } = window.location
  // Déjà sur une page de connexion : rediriger rechargerait la page en boucle
  // (chaque chargement appelle /auth/me, qui répond 401).
  if (pathname === '/admin/login' || pathname === '/espace-client/login') return
  // Audit parcours P5 : on garde la page en cours (chemin + requête, jamais le
  // fragment, qui peut porter un jeton) pour y revenir après la connexion.
  // L'espace commercial (/commercial) se connecte par /admin/login.
  const target = loginUrlWithReturnTo(pathname, search)
  if (target) window.location.href = target
}

function isJsonResponse(response: Response): boolean {
  return response.headers.get('content-type')?.toLowerCase().includes('application/json') ?? false
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) return null

  try {
    if (isJsonResponse(response)) return await response.json()
    const text = await response.text()
    return text || null
  } catch {
    return null
  }
}

function errorMessage(payload: unknown, fallback: string, status = 0): string {
  if (typeof payload === 'object' && payload !== null) {
    const { error, message } = payload as Record<string, unknown>
    if (typeof message === 'string' && message) return message
    if (typeof error === 'string' && error) return error
  }
  // Passerelle ou serveur tombé : la réponse est une page HTML ou un texte
  // technique, jamais à montrer tel quel (audit UX-17).
  if (typeof payload === 'string' && payload && payload.length <= 200 && !/^\s*</.test(payload)) return payload
  if (status === 408 || status === 504) return translate('shell.network.timeout')
  if (status >= 500) return translate('shell.network.server')
  return fallback
}

/** Code d'erreur porté par une `ApiError` réseau (statut 0). */
export const NETWORK_ERROR = 'NETWORK_ERROR'

/** Vrai pour une requête qui n'a jamais atteint le serveur (hors-ligne, DNS, coupure). */
export function isNetworkError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 0
}

/**
 * `fetch` qui traduit l'échec réseau brut (« Failed to fetch », « Load failed »,
 * « NetworkError when attempting… ») en message français compréhensible.
 * L'annulation volontaire (`AbortError`) passe telle quelle.
 */
async function networkFetch(input: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(input, init)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    if (error instanceof Error && error.name === 'AbortError') throw error
    throw new ApiError(0, translate('shell.network.offline'), { error: NETWORK_ERROR })
  }
}

let mfaSetupRedirecting = false

function handleMfaSetupRequired(response: Response, payload: unknown, path: string): void {
  if (response.status !== 403 || typeof payload !== 'object' || payload === null) return
  if ((payload as Record<string, unknown>).error !== 'MFA_SETUP_REQUIRED') return
  if (path.startsWith('/api/admin/2fa/')) return
  if (typeof window === 'undefined' || mfaSetupRedirecting) return
  if (window.location.pathname === '/admin/mfa-setup') return

  mfaSetupRedirecting = true
  const returnTo = window.location.pathname.startsWith('/admin')
    ? window.location.pathname + window.location.search
    : ''
  const target = `/admin/mfa-setup${returnTo && returnTo !== '/admin/login' ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`
  window.location.replace(target)
}

function throwApiError(response: Response, payload: unknown, fallback: string, path: string): never {
  if (response.status === 401) handleAuth401(path)
  handleMfaSetupRequired(response, payload, path)
  throw new ApiError(response.status, errorMessage(payload, fallback, response.status), payload)
}

// ─── apiFetch ───────────────────────────────────────────────────────────────

export async function apiFetch<T = unknown>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  return apiFetchOnce<T>(path, options, true)
}

async function apiFetchOnce<T>(path: string, options: ApiFetchOptions, allowStepUp: boolean): Promise<T> {
  const headers = new Headers(options.headers)
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')

  const response = await networkFetch(path, { ...options, headers, credentials: options.credentials ?? 'same-origin' })
  const data = await readResponsePayload(response)

  if (!response.ok) {
    // Action sensible et 2FA active : un code, puis un seul rejeu de la requête.
    if (allowStepUp && isStepUpRequired(response.status, data, path) && (await requestStepUp())) {
      return apiFetchOnce<T>(path, options, false)
    }
    throwApiError(response, data, translate('shared.api.serverError'), path)
  }

  return data as T
}

// ─── apiUpload ──────────────────────────────────────────────────────────────

export interface ApiUploadOptions {
  method?: 'POST' | 'PUT' | 'PATCH'
  headers?: HeadersInit
  signal?: AbortSignal
}

export async function apiUpload<T = unknown>(
  path: string,
  formData: FormData,
  options: ApiUploadOptions = {},
  allowStepUp = true,
): Promise<T> {
  const headers = new Headers(options.headers)
  // NE PAS forcer Content-Type — laisser le browser ajouter le boundary multipart

  const response = await networkFetch(path, {
    method: options.method || 'POST',
    body: formData,
    headers,
    signal: options.signal,
    credentials: 'same-origin',
  })
  const data = await readResponsePayload(response)
  if (!response.ok) {
    if (allowStepUp && isStepUpRequired(response.status, data, path) && (await requestStepUp())) {
      return apiUpload<T>(path, formData, options, false)
    }
    throwApiError(response, data, translate('shared.api.uploadError'), path)
  }
  return data as T
}

// ─── apiDownload ────────────────────────────────────────────────────────────

export interface ApiDownloadOptions {
  method?: 'GET' | 'POST'
  body?: unknown
  headers?: HeadersInit
  signal?: AbortSignal
}

export interface ApiDownloadResult {
  blob: Blob
  filename: string | null
  contentType: string
}

/**
 * Extract a safe suggested download name from Content-Disposition (RFC 6266).
 * This only affects the browser's local download attribute; it never changes
 * the response blob or server-provided content type.
 */
export function filenameFromContentDisposition(contentDisposition: string | null): string | null {
  if (!contentDisposition) return null

  const params: Record<string, string> = {}
  for (const match of contentDisposition.matchAll(/;\s*([^=;\s]+)\s*=\s*(?:"((?:[^"\\]|\\.)*)"|([^;]*))/g)) {
    const key = match[1].toLowerCase()
    const value = (match[2] ?? match[3] ?? '').trim().replace(/\\(.)/g, '$1')
    params[key] = value
  }

  let filename = params['filename*']
  if (filename) {
    const extended = filename.match(/^([^']*)'[^']*'(.*)$/)
    if (extended) {
      const [, charset, encoded] = extended
      try {
        if (!charset || /^utf-?8$/i.test(charset)) {
          filename = decodeURIComponent(encoded)
        } else if (/^(iso-8859-1|latin1)$/i.test(charset)) {
          const bytes = encoded.replace(/%([0-9a-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
          filename = new TextDecoder('iso-8859-1').decode(Uint8Array.from(bytes, (char) => char.charCodeAt(0)))
        } else {
          filename = decodeURIComponent(encoded)
        }
      } catch {
        filename = encoded
      }
    }
  } else {
    filename = params.filename
  }

  if (!filename) return null
  const filenameLeaf = filename
    .replace(/\\/g, '/')
    .split('/')
    .filter((part) => part && part !== '.' && part !== '..')
    .pop()
  const safeFilename = Array.from(filenameLeaf ?? '')
    .filter((character) => {
      const code = character.charCodeAt(0)
      return code >= 32 && code !== 127
    })
    .join('')
    .replace(/[<>:"|?*]/g, '_')
    .trim()
  return safeFilename && !/^\.+$/.test(safeFilename) ? safeFilename : null
}

export async function apiDownload(
  path: string,
  options: ApiDownloadOptions = {},
  allowStepUp = true,
): Promise<ApiDownloadResult> {
  const headers = new Headers(options.headers)
  if (options.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await networkFetch(path, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
    credentials: 'same-origin',
  })

  if (!response.ok) {
    const payload = await readResponsePayload(response)
    if (allowStepUp && isStepUpRequired(response.status, payload, path) && (await requestStepUp())) {
      return apiDownload(path, options, false)
    }
    throwApiError(response, payload, translate('shared.api.downloadError'), path)
  }

  const blob = await response.blob()
  const contentType = response.headers.get('content-type') || 'application/octet-stream'
  const filename = filenameFromContentDisposition(response.headers.get('content-disposition'))

  return { blob, filename, contentType }
}
