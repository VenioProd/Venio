import PageHeader from '../../components/admin/ui/PageHeader'
import './OrganisationSysteme.css'
import { useEffect, useMemo, useState, useCallback } from 'react'
import { apiDownload, apiFetch, ApiError } from '../../lib/api'
import { useI18n } from '../../context/I18nContext'
import { formatDateTime } from '../../i18n/format'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'

interface AuditEntry {
  _id: string
  userId?: { _id: string; name: string; email: string; role: string } | null
  email: string
  action: string
  ip: string
  userAgent: string
  metadata?: Record<string, unknown>
  createdAt: string
}

/** Action journalisée, dérivée du modèle AuditLog côté serveur (libellé français et famille). */
export interface AuditActionOption {
  value: string
  label: string
  family: string
  familyLabel: string
}

interface Filters {
  family: string
  action: string
  from: string
  to: string
  actor: string
}

const EMPTY_FILTERS: Filters = { family: '', action: '', from: '', to: '', actor: '' }
const PAGE_SIZES = [25, 50, 100, 200]

const FAMILY_COLORS: Record<string, string> = {
  auth: 'var(--primary)',
  security: 'var(--critical)',
  tools: 'var(--warning)',
  accounting: 'var(--good)',
  agent: 'var(--primary)',
  crm: 'var(--warning)',
  commercial: 'var(--good)',
  projects: 'var(--text-secondary)',
  webhooks: 'var(--text-secondary)',
  system: 'var(--critical)',
}

function shortenUA(ua: string): string {
  if (!ua) return '—'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Safari')) return 'Safari'
  return ua.substring(0, 30)
}

function toParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.action) params.set('action', filters.action)
  else if (filters.family) params.set('family', filters.family)
  if (filters.from) params.set('from', filters.from)
  if (filters.to) params.set('to', filters.to)
  if (filters.actor.trim()) params.set('actor', filters.actor.trim())
  return params
}

const cellStyle = { padding: '10px 12px' }
const headStyle = { ...cellStyle, color: 'var(--text-muted)', fontWeight: 500 }

const AuditLog = () => {
  const { t } = useI18n()
  const [logs, setLogs] = useState<AuditEntry[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [limit, setLimit] = useState(50)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [actions, setActions] = useState<AuditActionOption[]>([])
  const [families, setFamilies] = useState<Array<{ value: string; label: string }>>([])
  // Brouillon édité dans le formulaire, filtres appliqués à la requête.
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS)
  const [applied, setApplied] = useState<Filters>(EMPTY_FILTERS)

  const describe = useCallback(
    (err: unknown, fallback: string) =>
      err instanceof ApiError
        ? t('adminOps.audit.errorDetail', { label: fallback, status: err.status, message: err.message })
        : fallback,
    [t],
  )

  useEffect(() => {
    apiFetch<{ actions: AuditActionOption[]; families: Array<{ value: string; label: string }> }>(
      '/api/admin/audit/actions',
    )
      .then((data) => {
        setActions(data.actions || [])
        setFamilies(data.families || [])
      })
      .catch((err) => setError(describe(err, t('adminOps.audit.actionsError'))))
  }, [describe, t])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = toParams(applied)
      params.set('page', String(page))
      params.set('limit', String(limit))
      const data = await apiFetch<{ logs: AuditEntry[]; total: number; page: number; pages: number }>(
        `/api/admin/audit?${params}`,
      )
      setLogs(data.logs || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch (err) {
      setLogs([])
      setError(describe(err, t('adminOps.audit.loadError')))
    } finally {
      setLoading(false)
    }
  }, [applied, page, limit, describe, t])

  useEffect(() => {
    void load()
  }, [load])

  const actionByValue = useMemo(() => new Map(actions.map((a) => [a.value, a])), [actions])
  const actionGroups = useMemo(() => {
    const groups = new Map<string, { label: string; options: AuditActionOption[] }>()
    for (const action of actions) {
      if (draft.family && action.family !== draft.family) continue
      const group = groups.get(action.family) ?? { label: action.familyLabel, options: [] }
      group.options.push(action)
      groups.set(action.family, group)
    }
    return [...groups.values()].map((g) => ({
      ...g,
      options: g.options.sort((a, b) => a.label.localeCompare(b.label)),
    }))
  }, [actions, draft.family])

  const apply = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    setApplied({ ...draft })
  }

  const reset = () => {
    setDraft(EMPTY_FILTERS)
    setApplied(EMPTY_FILTERS)
    setPage(1)
  }

  const exportCsv = async () => {
    setExporting(true)
    setError(null)
    setNotice(null)
    try {
      const { blob, filename } = await apiDownload(`/api/admin/audit/export?${toParams(applied)}`)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename || 'journal-audit.csv'
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
      setNotice(t('adminOps.audit.exportDone'))
    } catch (err) {
      setError(describe(err, t('adminOps.audit.exportError')))
    } finally {
      setExporting(false)
    }
  }

  return (
    <section className="lot-c-page audit-page">
      <div className="admin-container">
        <PageHeader
          eyebrow={t('adminOps.zone.system')}
          title={t('adminOps.audit.title')}
          actions={
            <>
              <span className="lot-c-count">{t('adminOps.audit.entryCount', { count: total })}</span>
              <button
                type="button"
                className="portal-button secondary"
                onClick={() => void exportCsv()}
                disabled={exporting || total === 0}
              >
                {exporting ? t('adminOps.audit.exporting') : t('adminOps.audit.export')}
              </button>
            </>
          }
        />

        <form
          onSubmit={apply}
          aria-label={t('adminOps.audit.filtersLabel')}
          style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap', alignItems: 'flex-end' }}
        >
          <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
            {t('adminOps.audit.family')}
            <select
              className="portal-input"
              value={draft.family}
              onChange={(e) => setDraft((d) => ({ ...d, family: e.target.value, action: '' }))}
              style={{ padding: '8px 12px' }}
            >
              <option value="">{t('adminOps.audit.allFamilies')}</option>
              {families.map((family) => (
                <option key={family.value} value={family.value}>
                  {family.label}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
            {t('adminOps.audit.colAction')}
            <select
              className="portal-input"
              value={draft.action}
              onChange={(e) => setDraft((d) => ({ ...d, action: e.target.value }))}
              style={{ padding: '8px 12px', maxWidth: 320 }}
            >
              <option value="">{t('adminOps.audit.filterAll')}</option>
              {actionGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((action) => (
                    <option key={action.value} value={action.value}>
                      {action.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
            {t('adminOps.audit.from')}
            <input
              type="date"
              className="portal-input"
              value={draft.from}
              max={draft.to || undefined}
              onChange={(e) => setDraft((d) => ({ ...d, from: e.target.value }))}
              style={{ padding: '8px 12px' }}
            />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
            {t('adminOps.audit.to')}
            <input
              type="date"
              className="portal-input"
              value={draft.to}
              min={draft.from || undefined}
              onChange={(e) => setDraft((d) => ({ ...d, to: e.target.value }))}
              style={{ padding: '8px 12px' }}
            />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
            {t('adminOps.audit.actor')}
            <input
              type="text"
              placeholder={t('adminOps.audit.actorPlaceholder')}
              value={draft.actor}
              onChange={(e) => setDraft((d) => ({ ...d, actor: e.target.value }))}
              className="portal-input"
              style={{ padding: '8px 12px', minWidth: '200px' }}
            />
          </label>
          <button type="submit" className="btn-primary" style={{ padding: '8px 16px' }}>
            {t('adminOps.audit.filter')}
          </button>
          <button type="button" className="btn-secondary" style={{ padding: '8px 16px' }} onClick={reset}>
            {t('adminOps.audit.reset')}
          </button>
        </form>

        {notice && (
          <div className="admin-success" role="status" style={{ marginBottom: 12 }}>
            {notice}
          </div>
        )}
        {error && (
          <div className="admin-error" role="alert" style={{ marginBottom: 12 }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>{t('common.loading')}</div>
        ) : logs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            {t('adminOps.audit.empty')}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <caption className="sr-only">{t('adminOps.audit.title')}</caption>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color, #333)', textAlign: 'left' }}>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colDate')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colAction')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colUser')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colEmail')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colDetail')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colIp')}
                  </th>
                  <th scope="col" style={headStyle}>
                    {t('adminOps.audit.colBrowser')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => {
                  const meta = actionByValue.get(log.action)
                  const color = (meta && FAMILY_COLORS[meta.family]) || 'var(--text-muted)'
                  const summary = typeof log.metadata?.summary === 'string' ? log.metadata.summary : ''
                  return (
                    <tr key={log._id} style={{ borderBottom: '1px solid var(--border-color, #222)' }}>
                      <td style={{ ...cellStyle, whiteSpace: 'nowrap', color: 'var(--text-primary)' }}>
                        {formatDateTime(log.createdAt)}
                      </td>
                      <td style={cellStyle}>
                        <span
                          title={log.action}
                          style={{
                            display: 'inline-block',
                            padding: '2px 10px',
                            borderRadius: 'var(--r-lg)',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color,
                            background: `color-mix(in srgb, ${color} 12%, transparent)`,
                            border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
                          }}
                        >
                          {meta?.label ?? log.action}
                        </span>
                      </td>
                      <td style={{ ...cellStyle, color: 'var(--text-primary)' }}>{log.userId?.name || '—'}</td>
                      <td style={{ ...cellStyle, color: 'var(--text-secondary)' }}>{log.email || '—'}</td>
                      <td style={{ ...cellStyle, color: 'var(--text-secondary)', maxWidth: 280 }}>{summary || '—'}</td>
                      <td
                        style={{
                          ...cellStyle,
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                        }}
                      >
                        {log.ip || '—'}
                      </td>
                      <td style={{ ...cellStyle, color: 'var(--text-secondary)' }}>{shortenUA(log.userAgent)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            marginTop: '20px',
            flexWrap: 'wrap',
          }}
        >
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="btn-secondary"
            style={{ padding: '6px 14px', opacity: page <= 1 ? 0.4 : 1 }}
          >
            {t('common.previous')}
          </button>
          <span style={{ padding: '6px 14px', color: 'var(--text-muted)' }}>
            {t('adminOps.audit.pageOf', { page, pages })}
          </span>
          <button
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
            className="btn-secondary"
            style={{ padding: '6px 14px', opacity: page >= pages ? 0.4 : 1 }}
          >
            {t('common.next')}
          </button>
          <label style={{ display: 'flex', gap: 6, alignItems: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            {t('adminOps.audit.pageSize')}
            <select
              className="portal-input"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value))
                setPage(1)
              }}
              style={{ padding: '4px 8px' }}
            >
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </section>
  )
}

export default AuditLog
