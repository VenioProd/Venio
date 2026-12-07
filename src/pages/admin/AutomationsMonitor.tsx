import PageHeader from '../../components/admin/ui/PageHeader'
import './OrganisationSysteme.css'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CustomSelect from '../../components/admin/CustomSelect'
import { apiFetch, ApiError } from '../../lib/api'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDateTime } from '../../i18n/format'
import { useConfirm } from '../../hooks/useConfirm'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'

export type JobStatus = 'RUNNING' | 'SUCCESS' | 'FAILED' | 'SKIPPED' | 'DEAD_LETTER'

export interface AutomationJob {
  key: string
  title: string
  domain: string
  triggerType: string
  schedule: string | null
  enabled: boolean
  canTrigger: boolean
  status: JobStatus | null
  runningSince: string | null
  lastRun: {
    status: JobStatus
    startedAt: string
    finishedAt: string | null
    durationMs: number | null
    triggerSource: string | null
    errorMessage: string | null
  } | null
  nextRunAt: string | null
  stats30d: { runs: number; failed: number }
}

interface Overview {
  generatedAt: string
  jobs: AutomationJob[]
  backup: {
    lastSuccessAt: string | null
    lastFailureAt: string | null
    lastFailureMessage: string | null
    count: number
    running: boolean
  }
}

interface BackupEntry {
  name: string
  date: string
  sizeMB: number
}

const STATUS_KEYS: Record<JobStatus, MessageKey> = {
  RUNNING: 'adminOps.automations.statusRunning',
  SUCCESS: 'adminOps.automations.statusSuccess',
  FAILED: 'adminOps.automations.statusFailed',
  SKIPPED: 'adminOps.automations.statusSkipped',
  DEAD_LETTER: 'adminOps.automations.statusDeadLetter',
}
const STATUS_COLORS: Record<JobStatus, string> = {
  RUNNING: 'var(--primary)',
  SUCCESS: 'var(--good)',
  FAILED: 'var(--critical)',
  SKIPPED: 'var(--text-muted)',
  DEAD_LETTER: 'var(--critical)',
}

type StatusFilter = '' | 'failing' | 'RUNNING' | 'disabled'

const cell = { padding: '10px 12px', verticalAlign: 'top' as const }
const headCell = { ...cell, color: 'var(--text-muted)', fontWeight: 500, textAlign: 'left' as const }

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: 'var(--r-lg)',
        fontSize: '0.8rem',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        color,
        background: `color-mix(in srgb, ${color} 12%, transparent)`,
        border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
      }}
    >
      {children}
    </span>
  )
}

function errorText(err: unknown, fallback: string): string {
  if (err instanceof ApiError) return `${fallback} (${err.status}) : ${err.message}`
  return fallback
}

/**
 * Suivi des tâches planifiées et des sauvegardes (hub Système). Lit
 * /api/admin/automations/overview et /api/admin/backups ; le lancement manuel
 * passe par les routes existantes, et n'est proposé qu'aux rôles qu'elles autorisent.
 */
export default function AutomationsMonitor() {
  const { t } = useI18n()
  const { confirm, ConfirmDialog } = useConfirm()
  const [searchParams] = useSearchParams()
  const [overview, setOverview] = useState<Overview | null>(null)
  const [backups, setBackups] = useState<BackupEntry[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [backupError, setBackupError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [search, setSearch] = useState(() => searchParams.get('job') ?? '')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('')

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    setBackupError(null)
    const [jobs, files] = await Promise.allSettled([
      apiFetch<Overview>('/api/admin/automations/overview'),
      apiFetch<{ backups: BackupEntry[] }>('/api/admin/backups'),
    ])
    if (jobs.status === 'fulfilled') setOverview(jobs.value)
    else setError(errorText(jobs.reason, t('adminOps.automations.loadError')))
    if (files.status === 'fulfilled') setBackups(files.value.backups || [])
    else setBackupError(errorText(files.reason, t('adminOps.automations.backupsLoadError')))
    setLoading(false)
  }, [t])

  useEffect(() => {
    void load()
  }, [load])

  const statusLabel = (status: JobStatus | null) => (status ? t(STATUS_KEYS[status]) : t('adminOps.automations.never'))

  const jobs = useMemo(() => {
    const needle = search.trim().toLowerCase()
    return (overview?.jobs ?? [])
      .filter((job) => {
        if (statusFilter === 'failing') return job.status === 'FAILED' || job.status === 'DEAD_LETTER'
        if (statusFilter === 'RUNNING') return job.status === 'RUNNING'
        if (statusFilter === 'disabled') return !job.enabled
        return true
      })
      .filter(
        (job) =>
          !needle ||
          job.key.toLowerCase().includes(needle) ||
          job.title.toLowerCase().includes(needle) ||
          job.domain.toLowerCase().includes(needle),
      )
      .sort(
        (a, b) =>
          Number(b.status === 'FAILED' || b.status === 'DEAD_LETTER') -
            Number(a.status === 'FAILED' || a.status === 'DEAD_LETTER') ||
          a.domain.localeCompare(b.domain) ||
          a.key.localeCompare(b.key),
      )
  }, [overview, search, statusFilter])

  const failingCount = overview?.jobs.filter((j) => j.status === 'FAILED' || j.status === 'DEAD_LETTER').length ?? 0

  async function trigger(job: AutomationJob) {
    const ok = await confirm({
      title: t('adminOps.automations.triggerTitle'),
      message: t('adminOps.automations.triggerConfirm', { title: job.title }),
      confirmLabel: t('adminOps.automations.trigger'),
      variant: 'warning',
    })
    if (!ok) return
    setBusy(job.key)
    setNotice(null)
    setError(null)
    try {
      const outcome = await apiFetch<{ status: string; error?: string; reason?: string }>(
        `/api/admin/automations/${encodeURIComponent(job.key)}/trigger`,
        { method: 'POST', body: JSON.stringify({}) },
      )
      setNotice(
        t('adminOps.automations.triggerDone', {
          title: job.title,
          status: outcome.status in STATUS_KEYS ? statusLabel(outcome.status as JobStatus) : outcome.status,
        }),
      )
      await load()
    } catch (err) {
      setError(errorText(err, t('adminOps.automations.triggerError')))
    } finally {
      setBusy(null)
    }
  }

  // Activer ou couper une tâche planifiée : PATCH /:key/settings, réservé aux
  // rôles du permissionsScope (les mêmes que pour le lancement manuel).
  async function toggleEnabled(job: AutomationJob) {
    if (job.enabled) {
      const ok = await confirm({
        title: t('adminOps.automations.disableTitle'),
        message: t('adminOps.automations.disableConfirm', { title: job.title }),
        confirmLabel: t('adminOps.automations.disable'),
        variant: 'warning',
      })
      if (!ok) return
    }
    setBusy(`toggle:${job.key}`)
    setNotice(null)
    setError(null)
    try {
      await apiFetch(`/api/admin/automations/${encodeURIComponent(job.key)}/settings`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled: !job.enabled }),
      })
      setNotice(
        t(job.enabled ? 'adminOps.automations.disabledDone' : 'adminOps.automations.enabledDone', {
          title: job.title,
        }),
      )
      await load()
    } catch (err) {
      setError(errorText(err, t('adminOps.automations.toggleError')))
    } finally {
      setBusy(null)
    }
  }

  async function runBackup() {
    const ok = await confirm({
      title: t('adminOps.automations.backupNow'),
      message: t('adminOps.automations.backupConfirm'),
      confirmLabel: t('adminOps.automations.backupNow'),
      variant: 'warning',
    })
    if (!ok) return
    setBusy('backup')
    setNotice(null)
    setBackupError(null)
    try {
      const result = await apiFetch<{ success: boolean; sizeMB: number }>('/api/admin/backups', {
        method: 'POST',
        body: JSON.stringify({}),
      })
      setNotice(t('adminOps.automations.backupDone', { size: result.sizeMB }))
      await load()
    } catch (err) {
      setBackupError(errorText(err, t('adminOps.automations.backupError')))
    } finally {
      setBusy(null)
    }
  }

  return (
    <section className="lot-c-page automations-page">
      <div className="admin-container">
        <PageHeader
          eyebrow={t('adminOps.zone.system')}
          title={t('adminOps.automations.title')}
          subtitle={t('adminOps.automations.subtitle')}
          actions={
            <>
              {overview && (
                <span className="lot-c-count">
                  {t('adminOps.automations.summary', { count: overview.jobs.length, failing: failingCount })}
                </span>
              )}
              <button className="portal-button secondary" onClick={() => void load()} disabled={loading}>
                {loading ? t('adminOps.common.loading') : t('adminOps.common.refresh')}
              </button>
            </>
          }
        />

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

        <section aria-labelledby="backups-title" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <h2 id="backups-title" style={{ margin: '0 0 12px', fontSize: 16 }}>
              {t('adminOps.automations.backupsTitle')}
            </h2>
            {backups !== null && (
              <button
                className="portal-button secondary"
                onClick={() => void runBackup()}
                disabled={busy !== null || overview?.backup.running}
              >
                {busy === 'backup' ? t('adminOps.automations.backupRunning') : t('adminOps.automations.backupNow')}
              </button>
            )}
          </div>
          {backupError && (
            <div className="admin-error" role="alert" style={{ marginBottom: 12 }}>
              {backupError}
            </div>
          )}
          {overview?.backup.lastFailureAt &&
            (!overview.backup.lastSuccessAt || overview.backup.lastFailureAt > overview.backup.lastSuccessAt) && (
              <div className="admin-error" role="alert" style={{ marginBottom: 12 }}>
                {t('adminOps.automations.backupLastFailure', {
                  date: formatDateTime(overview.backup.lastFailureAt),
                  message: overview.backup.lastFailureMessage ?? '',
                })}
              </div>
            )}
          {backups !== null &&
            (backups.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{t('adminOps.automations.noBackup')}</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <caption className="sr-only">{t('adminOps.automations.backupsTitle')}</caption>
                  <thead>
                    <tr>
                      <th scope="col" style={headCell}>
                        {t('adminOps.automations.colBackup')}
                      </th>
                      <th scope="col" style={headCell}>
                        {t('adminOps.automations.colDate')}
                      </th>
                      <th scope="col" style={headCell}>
                        {t('adminOps.automations.colSize')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {backups.map((backup) => (
                      <tr key={backup.name} style={{ borderTop: '1px solid var(--border-color)' }}>
                        <td style={{ ...cell, fontFamily: 'var(--font-mono)', fontSize: 12 }}>{backup.name}</td>
                        <td style={cell}>{formatDateTime(backup.date)}</td>
                        <td style={cell}>{t('adminOps.automations.sizeMb', { size: backup.sizeMB })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
        </section>

        <section aria-labelledby="jobs-title">
          <h2 id="jobs-title" style={{ margin: '0 0 12px', fontSize: 16 }}>
            {t('adminOps.automations.jobsTitle')}
          </h2>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
            <CustomSelect
              value={statusFilter}
              onChange={(v) => setStatusFilter(v as StatusFilter)}
              options={[
                { value: '', label: t('adminOps.automations.filterAll') },
                { value: 'failing', label: t('adminOps.automations.filterFailing') },
                { value: 'RUNNING', label: t('adminOps.automations.filterRunning') },
                { value: 'disabled', label: t('adminOps.automations.filterDisabled') },
              ]}
            />
            <input
              type="search"
              className="portal-input"
              aria-label={t('adminOps.automations.searchPlaceholder')}
              placeholder={t('adminOps.automations.searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '8px 12px', minWidth: 240 }}
            />
          </div>

          {loading && !overview ? (
            <p style={{ color: 'var(--text-muted)' }}>{t('adminOps.common.loading')}</p>
          ) : jobs.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>{t('adminOps.automations.empty')}</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <caption className="sr-only">{t('adminOps.automations.jobsTitle')}</caption>
                <thead>
                  <tr>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colJob')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colSchedule')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colStatus')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colLastRun')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colNextRun')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colFailures')}
                    </th>
                    <th scope="col" style={headCell}>
                      {t('adminOps.automations.colActions')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.key} style={{ borderTop: '1px solid var(--border-color)' }}>
                      <td style={cell}>
                        <strong style={{ color: 'var(--text-primary)' }}>{job.title}</strong>
                        <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                          {job.key}
                        </div>
                        {job.lastRun?.errorMessage && (job.status === 'FAILED' || job.status === 'DEAD_LETTER') && (
                          <div style={{ color: 'var(--critical)', fontSize: 12, marginTop: 4 }}>
                            {job.lastRun.errorMessage}
                          </div>
                        )}
                      </td>
                      <td style={cell}>
                        {job.triggerType === 'cron' ? job.schedule : t('adminOps.automations.onEvent')}
                        {!job.enabled && (
                          <div>
                            <Badge color="var(--text-muted)">{t('adminOps.automations.disabled')}</Badge>
                          </div>
                        )}
                      </td>
                      <td style={cell}>
                        <Badge color={job.status ? STATUS_COLORS[job.status] : 'var(--text-muted)'}>
                          {statusLabel(job.status)}
                        </Badge>
                        {job.runningSince && (
                          <div style={{ color: 'var(--text-muted)', fontSize: 11, marginTop: 4 }}>
                            {t('adminOps.automations.since', { date: formatDateTime(job.runningSince) })}
                          </div>
                        )}
                      </td>
                      <td style={cell}>
                        {job.lastRun ? (
                          <>
                            {formatDateTime(job.lastRun.startedAt)}
                            {job.lastRun.durationMs !== null && (
                              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                                {t('adminOps.automations.duration', {
                                  seconds: Math.round(job.lastRun.durationMs / 100) / 10,
                                })}
                              </div>
                            )}
                          </>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>{t('adminOps.automations.never')}</span>
                        )}
                      </td>
                      <td style={cell}>
                        {job.nextRunAt ? (
                          formatDateTime(job.nextRunAt)
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        )}
                      </td>
                      <td style={cell}>
                        <span style={{ color: job.stats30d.failed > 0 ? 'var(--critical)' : 'var(--text-secondary)' }}>
                          {t('adminOps.automations.failures', {
                            failed: job.stats30d.failed,
                            runs: job.stats30d.runs,
                          })}
                        </span>
                      </td>
                      <td style={{ ...cell, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {job.canTrigger && (
                          <button
                            className="portal-button secondary"
                            onClick={() => void toggleEnabled(job)}
                            disabled={busy !== null}
                            aria-label={t(
                              job.enabled ? 'adminOps.automations.disableAria' : 'adminOps.automations.enableAria',
                              { title: job.title },
                            )}
                          >
                            {job.enabled ? t('adminOps.automations.disable') : t('adminOps.automations.enable')}
                          </button>
                        )}
                        {job.canTrigger && job.enabled && (
                          <button
                            className="portal-button secondary"
                            onClick={() => void trigger(job)}
                            disabled={busy !== null || job.status === 'RUNNING'}
                            aria-label={t('adminOps.automations.triggerAria', { title: job.title })}
                          >
                            {busy === job.key
                              ? t('adminOps.automations.triggering')
                              : t('adminOps.automations.trigger')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
      {ConfirmDialog}
    </section>
  )
}
