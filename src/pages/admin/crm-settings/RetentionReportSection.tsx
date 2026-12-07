import { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { formatDate, formatDateTime, formatNumber } from '../../../i18n/format'
import { apiFetch } from '../../../lib/api'
import './retentionReport.css'

/**
 * Rapport de conservation (RGPD, constat R-02) : simulation de la purge, par
 * traitement, et état de la purge réelle EN LECTURE SEULE. Aucun contrôle ici
 * n'active la purge ni n'en lance une : cette décision appartient au
 * propriétaire (réglage `retentionPurgeEnabled`, modifiable par le seul
 * SUPER_ADMIN). Source : GET /api/admin/crm/retention/report (toujours une
 * simulation côté serveur).
 */

type CategoryKey = 'leads' | 'calls' | 'recordings' | 'transcripts' | 'auditLogs'

interface RetentionCategory {
  key: CategoryKey | string
  label: string
  retention: string
  action: string
  due: number
  processed: number
  automatic: boolean
}

export interface RetentionReport {
  dryRun: boolean
  mode: 'SIMULATION' | 'REEL'
  retentionMonths: number
  callRetentionMonths: number
  cutoff: string
  eligible: number
  anonymized: number
  failed: number
  categories: RetentionCategory[]
  summary: string[]
}

interface ReportResponse {
  purgeEnabled: boolean
  report: RetentionReport
}

const KNOWN: readonly string[] = ['leads', 'calls', 'recordings', 'transcripts', 'auditLogs']

interface Props {
  /** Administrateur du CRM (miroir de `administersCrm`) : seul lecteur du rapport. */
  canManage: boolean
}

export default function RetentionReportSection({ canManage }: Props) {
  const { t } = useI18n()
  const [data, setData] = useState<ReportResponse | null>(null)
  const [computedAt, setComputedAt] = useState<Date | null>(null)
  const [failed, setFailed] = useState(false)
  // Incrémenté pour recalculer ; le calcul est en cours tant que la dernière réponse ne correspond pas.
  const [version, setVersion] = useState(0)
  const [settledVersion, setSettledVersion] = useState(-1)
  const loading = canManage && settledVersion !== version
  const refresh = useCallback(() => setVersion((v) => v + 1), [])

  useEffect(() => {
    if (!canManage) return
    let alive = true
    apiFetch<ReportResponse>('/api/admin/crm/retention/report')
      .then((next) => {
        if (!alive) return
        setData(next)
        setComputedAt(new Date())
        setFailed(false)
      })
      .catch(() => {
        if (alive) setFailed(true)
      })
      .finally(() => {
        if (alive) setSettledVersion(version)
      })
    return () => {
      alive = false
    }
  }, [canManage, version])

  const label = (c: RetentionCategory) =>
    KNOWN.includes(c.key) ? t(`rgpdAdmin.retention.cat.${c.key}` as MessageKey) : c.label
  const action = (c: RetentionCategory) =>
    KNOWN.includes(c.key) ? t(`rgpdAdmin.retention.act.${c.key}` as MessageKey) : c.action
  // Durées connues côté client : traduites ; les autres restent telles que le serveur les décrit.
  const retention = (c: RetentionCategory, report: RetentionReport) => {
    if (c.key === 'leads') return t('rgpdAdmin.retention.monthsInactive', { count: report.retentionMonths })
    if (c.key === 'calls') return t('rgpdAdmin.retention.months', { count: report.callRetentionMonths })
    if (c.key === 'recordings') return t('rgpdAdmin.retention.monthsAtMost', { count: report.callRetentionMonths })
    return c.retention
  }

  return (
    <section className="crm-settings-section retention-report" aria-labelledby="crm-settings-retention-report">
      <div className="crm-settings-section-header">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
        </svg>
        <h2 id="crm-settings-retention-report">{t('rgpdAdmin.retention.title')}</h2>
      </div>

      {!canManage ? (
        <p className="retention-report__note" role="note">
          {t('rgpdAdmin.retention.adminOnly')}
        </p>
      ) : (
        <>
          <p className="retention-report__intro">{t('rgpdAdmin.retention.intro')}</p>

          {data && (
            <div
              className={`retention-report__state retention-report__state--${data.purgeEnabled ? 'on' : 'off'}`}
              role="group"
              aria-label={t('rgpdAdmin.retention.state.title')}
            >
              <div className="retention-report__state-head">
                <h3>{t('rgpdAdmin.retention.state.title')}</h3>
                <span className="retention-report__badge">
                  {data.purgeEnabled ? t('rgpdAdmin.retention.state.enabled') : t('rgpdAdmin.retention.state.disabled')}
                </span>
              </div>
              <p>
                {data.purgeEnabled
                  ? t('rgpdAdmin.retention.state.enabledDesc')
                  : t('rgpdAdmin.retention.state.disabledDesc')}
              </p>
              <p className="retention-report__owner">{t('rgpdAdmin.retention.state.owner')}</p>
            </div>
          )}

          {failed && (
            <p className="retention-report__error" role="alert">
              {t('rgpdAdmin.retention.loadError')}
            </p>
          )}
          {loading && !data && <p className="retention-report__note">{t('rgpdAdmin.retention.loading')}</p>}

          {data && (
            <>
              <div className="admin-table-wrapper">
                <table className="admin-table retention-report__table">
                  <thead>
                    <tr>
                      <th scope="col">{t('rgpdAdmin.retention.col.category')}</th>
                      <th scope="col">{t('rgpdAdmin.retention.col.retention')}</th>
                      <th scope="col">{t('rgpdAdmin.retention.col.action')}</th>
                      <th scope="col" className="retention-report__num">
                        {t('rgpdAdmin.retention.col.due')}
                      </th>
                      <th scope="col">{t('rgpdAdmin.retention.col.mode')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.report.categories.map((c) => (
                      <tr key={c.key}>
                        <th scope="row">{label(c)}</th>
                        <td>{retention(c, data.report)}</td>
                        <td>{action(c)}</td>
                        <td className="retention-report__num">{formatNumber(c.due)}</td>
                        <td>
                          {c.automatic ? t('rgpdAdmin.retention.mode.automatic') : t('rgpdAdmin.retention.mode.purge')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="retention-report__note">{t('rgpdAdmin.retention.automaticNote')}</p>
              <ul className="retention-report__meta">
                {computedAt && <li>{t('rgpdAdmin.retention.computedAt', { date: formatDateTime(computedAt) })}</li>}
                <li>
                  {t('rgpdAdmin.retention.cutoff', {
                    date: formatDate(data.report.cutoff, { day: 'numeric', month: 'long', year: 'numeric' }),
                  })}
                </li>
                <li>{t('rgpdAdmin.retention.nextPass', { count: data.report.eligible })}</li>
              </ul>
            </>
          )}

          <button type="button" className="portal-button secondary" onClick={refresh} disabled={loading}>
            {t('rgpdAdmin.retention.refresh')}
          </button>
        </>
      )}
    </section>
  )
}
