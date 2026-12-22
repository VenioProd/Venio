import { useClientResource } from './useClientResource'
import { useMemo, useState } from 'react'
import LoadError from '../../components/ui/LoadError'
import { Link } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { listChangeRequests } from '../../services/changeRequests'
import type { ClientChangeRequest } from '../../types/changeRequest.types'
import {
  CLIENT_STATUS_CONFIG,
  CLIENT_STATUS_GROUPS,
  PRIORITY_LABELS,
  formatChangeRequestDate,
} from './changeRequestStatus'
import './ClientPortal.css'

const EMPTY_REQUESTS: ClientChangeRequest[] = []
const ClientChangeRequests = () => {
  const { t } = useI18n()
  const [group, setGroup] = useState('all')
  const { status, data, reload } = useClientResource(listChangeRequests)
  const changeRequests = data?.changeRequests ?? EMPTY_REQUESTS
  const loading = status === 'loading'
  const error = status === 'error'
  const counts = useMemo(() => {
    const result: Record<string, number> = {}
    for (const entry of CLIENT_STATUS_GROUPS) {
      result[entry.key] = entry.statuses
        ? changeRequests.filter((request) => entry.statuses!.includes(request.status)).length
        : changeRequests.length
    }
    return result
  }, [changeRequests])

  const visible = useMemo(() => {
    const entry = CLIENT_STATUS_GROUPS.find((candidate) => candidate.key === group)
    if (!entry?.statuses) return changeRequests
    return changeRequests.filter((request) => entry.statuses!.includes(request.status))
  }, [changeRequests, group])

  return (
    <div className="portal-container">
      <header className="client-page-heading">
        <div>
          <h1>{t('client.crList.heading')}</h1>
          <p>{t('client.crList.intro')}</p>
        </div>
        <Link to="/espace-client/demandes/nouvelle" className="portal-button">
          {t('client.crList.newRequest')}
        </Link>
      </header>

      {error && <LoadError message={t('client.crList.loadError')} onRetry={reload} showContact />}
      {loading && <div className="portal-spinner" />}

      {!loading && !error && changeRequests.length === 0 && (
        <div className="client-dashboard-empty" style={{ marginTop: 32 }}>
          <div className="client-dashboard-empty-icon">✳</div>
          <h3>{t('client.crList.emptyTitle')}</h3>
          <p>{t('client.crList.emptyBody')}</p>
        </div>
      )}

      {!loading && !error && changeRequests.length > 0 && (
        <>
          <nav aria-label={t('client.crList.filterAria')} className="client-choices">
            {CLIENT_STATUS_GROUPS.map((entry) => (
              <button
                key={entry.key}
                type="button"
                aria-pressed={group === entry.key}
                onClick={() => setGroup(entry.key)}
              >
                {t(entry.labelKey)} · {counts[entry.key] ?? 0}
              </button>
            ))}
          </nav>

          <div className="portal-list">
            {visible.length === 0 && <p role="status">{t('client.crList.noMatch')}</p>}
            {visible.map((request) => {
              const status = CLIENT_STATUS_CONFIG[request.status]
              return (
                <Link
                  key={request._id}
                  to={`/espace-client/demandes/${request._id}`}
                  className="portal-card client-request-row"
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700 }}>{request.title}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {request.project
                        ? t('client.crList.metaProject', {
                            project: request.project.name,
                            date: formatChangeRequestDate(request.createdAt),
                          })
                        : t('client.crList.metaNoProject', { date: formatChangeRequestDate(request.createdAt) })}
                      {request.replyCount ? ` · ${t('client.crList.messageCount', { count: request.replyCount })}` : ''}
                    </div>
                  </div>
                  <div className="client-meta">
                    <span className="portal-badge">{t(PRIORITY_LABELS[request.priority])}</span>
                    <span className={`client-project-card-badge ${status.className}`}>{t(status.labelKey)}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </>
      )}

      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 32, maxWidth: 720 }}>
        {t('client.crList.footnote')}
      </p>
    </div>
  )
}

export default ClientChangeRequests
