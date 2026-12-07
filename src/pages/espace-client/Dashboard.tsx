import React, { useCallback, useEffect, useMemo, useState } from 'react'
import LoadError from '../../components/ui/LoadError'
import { Link } from 'react-router-dom'
import { apiFetch } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import { SkeletonStat, SkeletonGrid } from '../../components/Skeleton'
import { listChangeRequests } from '../../services/changeRequests'
import type { ClientChangeRequest } from '../../types/changeRequest.types'
import { ACTIVE_CLIENT_STATUSES, CLIENT_STATUS_CONFIG, formatChangeRequestDate } from './changeRequestStatus'
import type { Project } from '../../types/project.types'
import { listClientActionItems } from '../../services/clientVault'
import type { ClientActionItem } from '../../types/clientVault.types'
import './ClientPortal.css'

interface TaskProgressMap {
  [projectId: string]: { total: number; done: number; percent: number }
}

const ACTION_ITEM_STYLE: Record<string, { icon: string; className: string }> = {
  DEVIS_A_SIGNER: { icon: '✍️', className: 'client-action-item-primary' },
  FACTURE_A_PAYER: { icon: '💳', className: 'client-action-item-alert' },
}

function formatDueDate(dueAt: string | null): { label: string; overdue: boolean } | null {
  if (!dueAt) return null
  const date = new Date(dueAt)
  const overdue = date.getTime() < Date.now()
  return { label: translate('client.dashboard.dueBefore', { date: formatDate(date) }), overdue }
}

const statusLabelKeys: Record<string, MessageKey> = {
  EN_COURS: 'client.projectStatus.inProgress',
  TERMINE: 'client.projectStatus.done',
  EN_ATTENTE: 'client.projectStatus.pending',
  ANNULE: 'client.projectStatus.cancelled',
}

const statusClass: Record<string, string> = {
  EN_COURS: 'client-status-active',
  TERMINE: 'client-status-done',
  EN_ATTENTE: 'client-status-pending',
  ANNULE: 'client-status-cancelled',
}

const ClientDashboard = () => {
  const { t } = useI18n()
  const { user } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [taskProgress, setTaskProgress] = useState<TaskProgressMap>({})
  const [changeRequests, setChangeRequests] = useState<ClientChangeRequest[]>([])
  const [actionItems, setActionItems] = useState<ClientActionItem[]>([])
  const [search, setSearch] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [sortBy, setSortBy] = useState<string>('recent')

  const load = useCallback(async () => {
    setError('')
    try {
      const [projectsData, progressData, changeRequestsData, actionItemsData] = await Promise.all([
        apiFetch<{ projects: Project[] }>('/api/projects'),
        apiFetch<{ progress: TaskProgressMap }>('/api/projects/task-progress-all').catch(() => ({ progress: {} })),
        // Silencieux comme task-progress-all : une demande indisponible ne
        // doit jamais empêcher l'affichage des projets.
        listChangeRequests().catch(() => ({ changeRequests: [] })),
        listClientActionItems().catch(() => ({ items: [] })),
      ])
      setProjects(projectsData.projects || [])
      setTaskProgress(progressData.progress || {})
      setChangeRequests(changeRequestsData.changeRequests || [])
      setActionItems(actionItemsData.items || [])
    } catch (err: unknown) {
      setError((err as Error).message || t('client.dashboard.loadError'))
    } finally {
      setLoading(false)
    }
  }, [t])

  useEffect(() => {
    void load()
  }, [load])

  const activeProjects = projects.filter((p) => p.status === 'EN_COURS')
  const completedProjects = projects.filter((p) => p.status === 'TERMINE')
  const pendingProjects = projects.filter((p) => p.status === 'EN_ATTENTE')
  const openChangeRequests = changeRequests.filter((request) => ACTIVE_CLIENT_STATUSES.includes(request.status))

  const filteredProjects = useMemo(() => {
    let result = [...projects]
    if (statusFilter !== 'ALL') {
      result = result.filter((p) => p.status === statusFilter)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          (p.summary || '').toLowerCase().includes(q),
      )
    }
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'status') {
      const order: Record<string, number> = { EN_COURS: 0, EN_ATTENTE: 1, TERMINE: 2, ANNULE: 3 }
      result.sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9))
    }
    return result
  }, [projects, statusFilter, search, sortBy])

  return (
    <div className="portal-container client-dashboard">
      <section className="client-dashboard-hero">
        <div className="client-dashboard-hero-content">
          <h1 className="client-dashboard-title">
            {t('client.dashboard.greeting', {
              name: user?.name?.split(' ')[0] || t('client.dashboard.greetingFallback'),
            })}
          </h1>
          <p className="client-dashboard-subtitle">{t('client.dashboard.subtitle')}</p>
        </div>
        <div className="client-dashboard-hero-decoration">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="currentColor"
              d="M45.3,-58.8C57.5,-48.2,65.4,-32.7,68.9,-16.3C72.4,0.1,71.5,17.4,64.3,31.8C57.1,46.2,43.6,57.7,28.3,63.8C13,69.9,-4.1,70.6,-20.3,66.3C-36.5,62,-51.8,52.7,-61.3,39.3C-70.8,25.9,-74.5,8.4,-72.3,-8.2C-70.1,-24.8,-62,-40.5,-49.8,-51.1C-37.6,-61.7,-21.2,-67.2,-3.8,-62.5C13.6,-57.8,33.1,-69.4,45.3,-58.8Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
      </section>

      {!loading && !error && actionItems.length > 0 && (
        <section className="client-dashboard-todo" style={{ padding: '0 24px', marginBottom: 24 }}>
          <h2 className="client-dashboard-section-title">
            {t('client.dashboard.todoTitle', { count: actionItems.length })}
          </h2>
          <div className="portal-list" style={{ marginTop: 12 }}>
            {actionItems.map((item, index) => {
              const style = ACTION_ITEM_STYLE[item.type] || { icon: '📌', className: 'client-action-item-neutral' }
              const due = formatDueDate(item.dueAt)
              return (
                <div
                  key={`${item.type}-${index}`}
                  className={`portal-card ${style.className}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span aria-hidden style={{ fontSize: 20 }}>
                      {style.icon}
                    </span>
                    <div>
                      <h3 style={{ margin: 0 }}>{item.title}</h3>
                      {item.detail && (
                        <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: 13 }}>{item.detail}</p>
                      )}
                      {due && (
                        <p
                          style={{
                            margin: '4px 0 0',
                            fontSize: 13,
                            color: due.overdue ? '#f87171' : 'var(--text-secondary)',
                          }}
                        >
                          {due.label}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link className="portal-button" to={item.link}>
                    {t('client.dashboard.todoView')}
                  </Link>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {loading && (
        <div style={{ padding: '0 24px' }}>
          <div className="client-dashboard-stats">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonStat key={i} />
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <SkeletonGrid count={3} className="client-dashboard-grid" />
          </div>
        </div>
      )}

      {error && <LoadError message={error} onRetry={load} showContact />}

      {!loading && !error && (
        <>
          <div className="client-dashboard-stats">
            <div className="client-dashboard-stat">
              <div className="client-dashboard-stat-icon">
                <svg
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="client-dashboard-stat-content">
                <span className="client-dashboard-stat-value">{projects.length}</span>
                <span className="client-dashboard-stat-label">
                  {projects.length <= 1 ? t('client.dashboard.statTotalOne') : t('client.dashboard.statTotalMany')}
                </span>
              </div>
            </div>
            <div className="client-dashboard-stat">
              <div className="client-dashboard-stat-icon active">
                <svg
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  stroke="currentColor"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <div className="client-dashboard-stat-content">
                <span className="client-dashboard-stat-value">{activeProjects.length}</span>
                <span className="client-dashboard-stat-label">{t('client.dashboard.statActive')}</span>
              </div>
            </div>
            <div className="client-dashboard-stat">
              <div className="client-dashboard-stat-icon done">
                <svg
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  stroke="currentColor"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="client-dashboard-stat-content">
                <span className="client-dashboard-stat-value">{completedProjects.length}</span>
                <span className="client-dashboard-stat-label">{t('client.dashboard.statDone')}</span>
              </div>
            </div>
            <div className="client-dashboard-stat">
              <div className="client-dashboard-stat-icon pending">
                <svg
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className="client-dashboard-stat-content">
                <span className="client-dashboard-stat-value">{pendingProjects.length}</span>
                <span className="client-dashboard-stat-label">{t('client.dashboard.statPending')}</span>
              </div>
            </div>
          </div>

          {changeRequests.length > 0 && (
            <section className="client-dashboard-projects">
              <div className="client-dashboard-section-header">
                <h2 className="client-dashboard-section-title">{t('client.dashboard.openRequestsTitle')}</h2>
                <p className="client-dashboard-section-subtitle">{t('client.dashboard.openRequestsSubtitle')}</p>
              </div>

              <div className="portal-list">
                {openChangeRequests.slice(0, 3).map((request) => {
                  const status = CLIENT_STATUS_CONFIG[request.status]
                  return (
                    <Link
                      key={request._id}
                      to={`/espace-client/demandes/${request._id}`}
                      className="portal-card"
                      style={{ display: 'flex', gap: 16, alignItems: 'center', textDecoration: 'none' }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700 }}>{request.title}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                          {formatChangeRequestDate(request.createdAt)}
                        </div>
                      </div>
                      <span className={`client-project-card-badge ${status.className}`}>{t(status.labelKey)}</span>
                    </Link>
                  )
                })}
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                <Link to="/espace-client/demandes" className="portal-link">
                  {t('client.dashboard.allRequests')}
                </Link>
                <Link to="/espace-client/demandes/nouvelle" className="portal-badge" style={{ padding: '8px 14px' }}>
                  {t('client.crList.newRequest')}
                </Link>
              </div>
            </section>
          )}

          <section className="client-dashboard-projects">
            <div className="client-dashboard-section-header">
              <h2 className="client-dashboard-section-title">{t('client.dashboard.projectsTitle')}</h2>
              <p className="client-dashboard-section-subtitle">{t('client.dashboard.projectsSubtitle')}</p>
            </div>

            {projects.length > 0 && (
              <div
                className="client-dashboard-filters"
                style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}
              >
                <div style={{ position: 'relative', flex: '1 1 200px', minWidth: '200px' }}>
                  <svg
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '16px',
                      height: '16px',
                      stroke: 'var(--text-secondary)',
                      fill: 'none',
                      strokeWidth: 2,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    }}
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    className="portal-input"
                    type="text"
                    placeholder={t('client.dashboard.searchPlaceholder')}
                    aria-label={t('client.filters.projectSearch')}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ paddingLeft: '36px' }}
                  />
                </div>
                <select
                  className="portal-input"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label={t('client.filters.status')}
                  style={{ flex: '0 0 auto', width: 'auto', minWidth: '140px' }}
                >
                  <option value="ALL">{t('client.dashboard.allStatuses')}</option>
                  <option value="EN_COURS">{t('client.projectStatus.inProgress')}</option>
                  <option value="EN_ATTENTE">{t('client.projectStatus.pending')}</option>
                  <option value="TERMINE">{t('client.projectStatus.done')}</option>
                  <option value="ANNULE">{t('client.projectStatus.cancelled')}</option>
                </select>
                <select
                  className="portal-input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label={t('client.filters.sort')}
                  style={{ flex: '0 0 auto', width: 'auto', minWidth: '140px' }}
                >
                  <option value="recent">{t('client.dashboard.sortRecent')}</option>
                  <option value="name">{t('client.dashboard.sortName')}</option>
                  <option value="status">{t('client.dashboard.sortStatus')}</option>
                </select>
              </div>
            )}

            {projects.length === 0 ? (
              <div className="client-dashboard-empty">
                <div className="client-dashboard-empty-icon">📁</div>
                <h3>{t('client.dashboard.emptyTitle')}</h3>
                <p>{t('client.dashboard.emptyBody')}</p>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="client-dashboard-empty">
                <div className="client-dashboard-empty-icon">🔍</div>
                <h3>{t('client.dashboard.noResultTitle')}</h3>
                <p>{t('client.dashboard.noResultBody')}</p>
              </div>
            ) : (
              <div className="client-dashboard-grid">
                {filteredProjects.map((project) => (
                  <div key={project._id} className="client-project-card-wrapper">
                    <Link to={`/espace-client/projets/${project._id}`} className="client-project-card">
                      <div className="client-project-card-header">
                        <span className="client-project-card-icon">◈</span>
                        <span
                          className={`client-project-card-badge ${statusClass[project.status] || 'client-status-pending'}`}
                        >
                          {statusLabelKeys[project.status] ? t(statusLabelKeys[project.status]) : project.status}
                        </span>
                      </div>
                      <h3 className="client-project-card-title">{project.name}</h3>
                      {project.summary && <p className="client-project-card-summary">{project.summary}</p>}
                      <p className="client-project-card-desc">
                        {project.description || t('client.dashboard.noDescription')}
                      </p>
                      {project.serviceTypes && project.serviceTypes.length > 0 && (
                        <div className="client-project-card-tags">
                          {project.serviceTypes.slice(0, 3).map((service, idx) => (
                            <span key={idx} className="client-project-card-tag">
                              {service}
                            </span>
                          ))}
                          {project.serviceTypes.length > 3 && (
                            <span className="client-project-card-tag-more">+{project.serviceTypes.length - 3}</span>
                          )}
                        </div>
                      )}
                      {taskProgress[project._id] && taskProgress[project._id].total > 0 && (
                        <div className="client-project-card-progress">
                          <div className="client-project-card-progress-header">
                            <span className="client-project-card-progress-label">{t('client.dashboard.progress')}</span>
                            <span className="client-project-card-progress-value">
                              {taskProgress[project._id].percent}%
                            </span>
                          </div>
                          <div className="client-project-card-progress-bar">
                            <div
                              className="client-project-card-progress-fill"
                              style={{ width: `${taskProgress[project._id].percent}%` }}
                            />
                          </div>
                        </div>
                      )}
                      <div className="client-project-card-footer">
                        <span className="client-project-card-cta">
                          {t('client.dashboard.viewDetail')}
                          <span className="client-project-card-cta-arrow">→</span>
                        </span>
                      </div>
                    </Link>
                    {/* Hors de la carte : imbriquer une ancre dans une autre est invalide. */}
                    <Link
                      to={`/espace-client/projets/${project._id}/facturation`}
                      className="client-project-card-billing-link"
                    >
                      {t('client.dashboard.billingLink')}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

export default ClientDashboard
