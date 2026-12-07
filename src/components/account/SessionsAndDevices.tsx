import React, { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../../context/I18nContext'
import { apiFetch } from '../../lib/api'
import { useConfirm } from '../../hooks/useConfirm'

export interface WebSession {
  id: string
  createdAt: string
  expiresAt: string
  userAgent: string
  ip: string
  assisted: boolean
  current: boolean
}

export interface MobileDeviceEntry {
  id: string
  name: string
  platform: string
  model?: string
  osVersion?: string
  createdAt: string
  lastSeenAt?: string
  pushEnabled: boolean
  current: boolean
}

const BROWSERS: Array<[RegExp, string]> = [
  [/Edg\//, 'Edge'],
  [/OPR\/|Opera/, 'Opera'],
  [/Firefox\//, 'Firefox'],
  [/Chrome\//, 'Chrome'],
  [/Safari\//, 'Safari'],
]
const SYSTEMS: Array<[RegExp, string]> = [
  [/iPhone|iPad|iOS/, 'iOS'],
  [/Android/, 'Android'],
  [/Mac OS X|Macintosh/, 'macOS'],
  [/Windows/, 'Windows'],
  [/Linux/, 'Linux'],
]

/** « Chrome », « macOS » : de quoi reconnaître une session sans bibliothèque d'analyse. */
export function describeUserAgent(userAgent: string): { browser: string | null; os: string | null } {
  const browser = BROWSERS.find(([pattern]) => pattern.test(userAgent))?.[1] ?? null
  const os = SYSTEMS.find(([pattern]) => pattern.test(userAgent))?.[1] ?? null
  return { browser, os }
}

const listStyle: React.CSSProperties = { listStyle: 'none', padding: 0, margin: '8px 0 16px' }
const rowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  padding: '10px 0',
  borderBottom: '1px solid var(--border, rgba(127,127,127,0.2))',
}
const metaStyle: React.CSSProperties = { fontSize: 13, color: 'var(--text-muted)' }

/**
 * Bloc « Sessions et appareils » de l'écran Sécurité : sessions navigateur
 * (/api/auth/sessions) et appareils de l'app native (/api/auth/mobile/devices),
 * chacun révocable.
 */
export default function SessionsAndDevices() {
  const { t, locale } = useI18n()
  const { confirm, ConfirmDialog } = useConfirm()
  const [sessions, setSessions] = useState<WebSession[] | null>(null)
  const [devices, setDevices] = useState<MobileDeviceEntry[]>([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  const formatDate = (value?: string) =>
    value
      ? new Date(value).toLocaleString(locale === 'en' ? 'en-GB' : 'fr-FR', {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      : ''

  const load = useCallback(async () => {
    try {
      const [web, mobile] = await Promise.all([
        apiFetch<{ sessions: WebSession[] }>('/api/auth/sessions'),
        apiFetch<{ devices: MobileDeviceEntry[] }>('/api/auth/mobile/devices').catch(() => ({ devices: [] })),
      ])
      setSessions(web.sessions)
      setDevices(mobile.devices)
    } catch {
      setError(t('security.sessions.loadError'))
    }
  }, [t])

  useEffect(() => {
    load()
  }, [load])

  const run = async (action: () => Promise<string>) => {
    setError('')
    setNotice('')
    setBusy(true)
    try {
      setNotice(await action())
      await load()
    } catch (err: unknown) {
      setError((err as Error).message || t('security.sessions.error'))
    } finally {
      setBusy(false)
    }
  }

  const sessionName = (session: WebSession) => {
    const { browser, os } = describeUserAgent(session.userAgent)
    if (!browser) return t('security.sessions.unknownBrowser')
    return os ? t('security.sessions.browserOn', { browser, os }) : browser
  }

  const revokeSession = (session: WebSession) =>
    run(async () => {
      await apiFetch(`/api/auth/sessions/${session.id}`, { method: 'DELETE' })
      return t('security.sessions.revoked')
    })

  const revokeOthers = async () => {
    const ok = await confirm({
      title: t('security.sessions.revokeOthersTitle'),
      message: t('security.sessions.revokeOthersConfirm'),
      confirmLabel: t('security.sessions.revokeOthers'),
      variant: 'warning',
    })
    if (!ok) return
    run(async () => {
      const result = await apiFetch<{ revoked: number }>('/api/auth/sessions/revoke-others', { method: 'POST' })
      return t('security.sessions.revokedOthers', { count: result.revoked })
    })
  }

  const revokeDevice = async (device: MobileDeviceEntry) => {
    const ok = await confirm({
      title: t('security.sessions.revokeDeviceTitle'),
      message: t('security.sessions.revokeDeviceConfirm', { name: device.name }),
      confirmLabel: t('security.sessions.revokeDevice'),
      variant: 'warning',
    })
    if (!ok) return
    run(async () => {
      await apiFetch(`/api/auth/mobile/devices/${device.id}`, { method: 'DELETE' })
      return t('security.sessions.deviceRevoked')
    })
  }

  const others = (sessions || []).filter((session) => !session.current)

  return (
    <>
      <h3 style={{ fontSize: 15, marginBottom: 0 }}>{t('security.sessions.browsers')}</h3>
      {sessions === null && !error && <p style={metaStyle}>{t('security.sessions.loading')}</p>}
      {sessions && (
        <ul style={listStyle} data-testid="web-sessions">
          {sessions.map((session) => {
            const name = sessionName(session)
            return (
              <li key={session.id} style={rowStyle}>
                <div>
                  <strong>{name}</strong>
                  {session.current && <span> · {t('security.sessions.current')}</span>}
                  <div style={metaStyle}>
                    {t('security.sessions.openedAt', { date: formatDate(session.createdAt) })}
                    {session.ip && ` · ${session.ip}`}
                    {` · ${t('security.sessions.expiresAt', { date: formatDate(session.expiresAt) })}`}
                  </div>
                  {session.assisted && <div style={metaStyle}>{t('security.sessions.assisted')}</div>}
                </div>
                {!session.current && (
                  <button
                    type="button"
                    className="portal-button"
                    disabled={busy}
                    aria-label={t('security.sessions.revokeAria', { name })}
                    onClick={() => revokeSession(session)}
                  >
                    {t('security.sessions.revoke')}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}
      {sessions && others.length === 0 && <p style={metaStyle}>{t('security.sessions.noOther')}</p>}
      {others.length > 0 && (
        <button type="button" className="portal-button" disabled={busy} onClick={revokeOthers}>
          {t('security.sessions.revokeOthers')}
        </button>
      )}

      <h3 style={{ fontSize: 15, marginBottom: 0, marginTop: 24 }}>{t('security.sessions.devices')}</h3>
      {devices.length === 0 ? (
        <p style={metaStyle}>{t('security.sessions.noDevice')}</p>
      ) : (
        <ul style={listStyle} data-testid="mobile-devices">
          {devices.map((device) => (
            <li key={device.id} style={rowStyle}>
              <div>
                <strong>{device.name}</strong>
                {device.current && <span> · {t('security.sessions.current')}</span>}
                <div style={metaStyle}>
                  {[device.model, device.osVersion].filter(Boolean).join(' · ')}
                  {device.lastSeenAt &&
                    ` · ${t('security.sessions.lastSeen', { date: formatDate(device.lastSeenAt) })}`}
                  {device.pushEnabled && ` · ${t('security.sessions.push')}`}
                </div>
              </div>
              <button
                type="button"
                className="portal-button"
                disabled={busy}
                aria-label={t('security.sessions.revokeAria', { name: device.name })}
                onClick={() => revokeDevice(device)}
              >
                {t('security.sessions.revoke')}
              </button>
            </li>
          ))}
        </ul>
      )}

      {notice && (
        <p role="status" style={{ color: 'var(--good, #22c55e)' }}>
          {notice}
        </p>
      )}
      {error && (
        <div role="alert" className="admin-error" style={{ marginTop: 12 }}>
          {error}
        </div>
      )}
      {ConfirmDialog}
    </>
  )
}
