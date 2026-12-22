import { useEffect, useState, useCallback, useRef, type KeyboardEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import { useTabState } from '../../hooks/useTabState'
import { apiDownload, apiFetch } from '../../lib/api'
import type {
  ClientProject,
  ProjectSection,
  ProjectItem,
  ProjectPhase,
  ProjectUpdate,
  ProjectDocument,
} from '../../types/project.types'
import ItemCard from '../../components/ItemCard'
import ClientProjectPhases from './ClientProjectPhases'
import ClientProjectOverview from './ClientProjectOverview'
import ClientProjectChat from '../../components/ClientProjectChat'
import ProjectCollaborators from '../../components/ProjectCollaborators'
import ProjectInvitations from '../../components/ProjectInvitations'
import LoadError from '../../components/ui/LoadError'
import { useClientResource } from './useClientResource'
import ClientBlockState from './ClientBlockState'
import './ClientPortal.css'

interface TaskProgress {
  total: number
  byStatus: { A_FAIRE: number; EN_COURS: number; EN_REVIEW: number; TERMINE: number }
}

interface ActivityEntry {
  _id: string
  action: string
  actor?: { name: string }
  createdAt: string
}

const statusClass: Record<string, string> = {
  EN_COURS: 'client-status-active',
  TERMINE: 'client-status-done',
  EN_ATTENTE: 'client-status-pending',
  ANNULE: 'client-status-cancelled',
}

const PROJECT_TABS = [
  {
    id: 'content',
    label: 'client.project.tabContent',
    icon: (
      <>
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
        <polyline points="13 2 13 9 20 9" />
      </>
    ),
  },
  {
    id: 'updates',
    label: 'client.project.tabUpdates',
    icon: (
      <>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </>
    ),
  },
  {
    id: 'progress',
    label: 'client.project.tabProgress',
    icon: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
  },
  {
    id: 'documents',
    label: 'client.project.tabDocuments',
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </>
    ),
  },
  {
    id: 'messages',
    label: 'client.project.tabMessages',
    icon: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    ),
  },
  {
    id: 'collaborators',
    label: 'client.project.tabCollaborators',
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
] as const

const ClientProjectDetail = () => {
  const { id } = useParams()
  return id ? <ProjectDetail key={id} id={id} /> : null
}

const ProjectDetail = ({ id }: { id: string }) => {
  const { t } = useI18n()
  const { hash } = useLocation()
  const navigate = useNavigate()
  const url = `/api/projects/${id}`
  const projectResource = useClientResource(
    useCallback(() => apiFetch<{ project: ClientProject }>(`${url}?summary=1`), [url]),
  )
  const documentsResource = useClientResource(
    useCallback(() => apiFetch<{ documents: ProjectDocument[] }>(`${url}/documents`), [url]),
  )
  const updatesResource = useClientResource(
    useCallback(() => apiFetch<{ updates: ProjectUpdate[] }>(`${url}/updates`), [url]),
  )
  const sectionsResource = useClientResource(
    useCallback(() => apiFetch<{ sections: ProjectSection[] }>(`${url}/sections`), [url]),
  )
  const itemsResource = useClientResource(useCallback(() => apiFetch<{ items: ProjectItem[] }>(`${url}/items`), [url]))
  const phasesResource = useClientResource(
    useCallback(() => apiFetch<{ phases: ProjectPhase[] }>(`${url}/phases`), [url]),
  )
  const tasksResource = useClientResource(useCallback(() => apiFetch<TaskProgress>(`${url}/task-progress`), [url]))
  const activityResource = useClientResource(
    useCallback(() => apiFetch<{ activities: ActivityEntry[] }>(`${url}/activity?limit=15`), [url]),
  )
  const project = projectResource.data?.project
  const documents = documentsResource.data?.documents ?? []
  const updates = updatesResource.data?.updates ?? []
  const sections = sectionsResource.data?.sections ?? []
  const items = itemsResource.data?.items ?? []
  const phases = phasesResource.data?.phases
  const taskProgress = tasksResource.data
  const activities = activityResource.data?.activities
  const [loadingMore, setLoadingMore] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState(false)
  const [lastPage, setLastPage] = useState(false)
  const [error, setError] = useState('')
  const [requestedTab, setActiveTab] = useTabState('content')
  const tabList = useRef<HTMLDivElement>(null)
  const tabs = PROJECT_TABS.filter(({ id: tab }) => tab !== 'collaborators' || project?.capabilities.canManageMembers)
  const activeTab = tabs.some(({ id: tab }) => tab === requestedTab) ? requestedTab : 'content'
  const projectLoaded = Boolean(project)
  const phasesLoaded = Boolean(phases)

  const tabPanel = (tab: string) => ({
    id: `client-panel-${tab}`,
    role: 'tabpanel',
    'aria-labelledby': `client-tab-${tab}`,
    tabIndex: 0,
  })

  useEffect(() => {
    const list = tabList.current
    const selected = document.getElementById(`client-tab-${activeTab}`)
    if (!list || !selected) return
    const bounds = list.getBoundingClientRect()
    const tabBounds = selected.getBoundingClientRect()
    if (tabBounds.right > bounds.right) list.scrollLeft += tabBounds.right - bounds.right
    else if (tabBounds.left < bounds.left) list.scrollLeft += tabBounds.left - bounds.left
  }, [activeTab, projectLoaded])

  useEffect(() => {
    if (projectLoaded && phasesLoaded && activeTab === 'progress' && hash.startsWith('#phase-')) {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView?.({ block: 'start' })
    }
  }, [activeTab, hash, phasesLoaded, projectLoaded])

  const handleTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex(({ id: tab }) => event.target === document.getElementById(`client-tab-${tab}`))
    if (index < 0) return
    const length = tabs.length
    const indexByKey: Record<string, number> = {
      ArrowLeft: (index - 1 + length) % length,
      ArrowRight: (index + 1) % length,
      Home: 0,
      End: length - 1,
    }
    const next = Object.prototype.hasOwnProperty.call(indexByKey, event.key) ? indexByKey[event.key] : undefined
    if (next === undefined) return
    event.preventDefault()
    const tab = tabs[next].id
    document.getElementById(`client-tab-${tab}`)?.focus({ preventScroll: true })
    setActiveTab(tab)
  }

  const loadMoreActivities = async () => {
    const last = activities?.[activities.length - 1]
    if (!last || loadingMore) return
    setLoadingMore(true)
    setLoadMoreError(false)
    try {
      const params = new URLSearchParams({ limit: '15', before: last.createdAt, beforeId: last._id })
      const data = await apiFetch<{ activities: ActivityEntry[] }>(`${url}/activity?${params}`)
      activityResource.setData((current) => ({ activities: [...(current?.activities ?? []), ...data.activities] }))
      setLastPage(data.activities.length < 15)
    } catch {
      setLoadMoreError(true)
    } finally {
      setLoadingMore(false)
    }
  }

  const downloadDocument = async (doc: ProjectDocument) => {
    try {
      const { blob, filename } = await apiDownload(`/api/documents/${doc._id}/download`)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename ?? doc.originalName
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err: unknown) {
      setError((err as Error).message || t('client.project.downloadDocError'))
    }
  }

  const downloadItem = async (itemId: string, fileName: string) => {
    try {
      const { blob, filename } = await apiDownload(`/api/projects/${id}/items/${itemId}/download`)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename ?? fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err: unknown) {
      setError((err as Error).message || t('client.project.downloadItemError'))
    }
  }

  const updatePhase = async (phaseId: string, comment: string, action: 'validate' | 'revisions') => {
    const { phase } = await apiFetch<{ phase: ProjectPhase }>(`${url}/phases/${phaseId}/${action}`, {
      method: 'POST',
      body: JSON.stringify({ comment }),
    })
    phasesResource.setData((current) => ({
      phases: current?.phases.map((previous) => (previous._id === phase._id ? phase : previous)) ?? [],
    }))
    void projectResource.reload()
    void activityResource.reload()
    setLastPage(false)
    setLoadMoreError(false)
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'EN_COURS':
        return t('client.projectStatus.inProgress')
      case 'EN_ATTENTE':
        return t('client.projectStatus.pending')
      case 'ANNULE':
        return t('client.projectStatus.cancelled')
      case 'TERMINE':
        return t('client.projectStatus.done')
      default:
        return status
    }
  }

  const getItemsBySection = (sectionId: string) => {
    return items.filter((item) => {
      const sec = item.section
      if (!sec) return false
      if (typeof sec === 'string') return sec === sectionId
      return sec._id === sectionId
    })
  }

  const getItemsWithoutSection = () => {
    return items.filter((item) => !item.section)
  }

  const getActivityLabel = (action: string) => {
    const labels: Record<string, MessageKey> = {
      STATUS_CHANGED: 'client.project.actionStatusChanged',
      UPDATE_POSTED: 'client.project.actionUpdatePosted',
      DOCUMENT_UPLOADED: 'client.project.actionDocumentUploaded',
      ITEM_CREATED: 'client.project.actionItemCreated',
      PHASE_STATUS_CHANGED: 'client.project.actionPhaseUpdated',
      PHASE_VALIDATED: 'client.project.actionPhaseValidated',
      PHASE_REVISION_REQUESTED: 'client.project.actionRevisionRequested',
    }
    return labels[action] ? t(labels[action]) : action
  }

  const getActivityIcon = (action: string) => {
    const icons: Record<string, string> = {
      STATUS_CHANGED: '🔄',
      UPDATE_POSTED: '📢',
      DOCUMENT_UPLOADED: '📎',
      ITEM_CREATED: '➕',
      PHASE_STATUS_CHANGED: '🚩',
      PHASE_VALIDATED: '✔️',
      PHASE_REVISION_REQUESTED: '✍️',
    }
    return icons[action] || '📌'
  }

  const formatRelativeTime = (dateStr: string) => {
    const now = new Date()
    const date = new Date(dateStr)
    const diffMs = now.getTime() - date.getTime()
    const diffMin = Math.floor(diffMs / 60000)
    if (diffMin < 1) return t('client.project.justNow')
    if (diffMin < 60) return t('client.project.minutesAgo', { count: diffMin })
    const diffH = Math.floor(diffMin / 60)
    if (diffH < 24) return t('client.project.hoursAgo', { count: diffH })
    const diffD = Math.floor(diffH / 24)
    if (diffD < 7) return t('client.project.daysAgo', { count: diffD })
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  }

  const priorityLabelKeys: Record<string, MessageKey> = {
    BASSE: 'client.crPriority.low',
    NORMALE: 'client.crPriority.normal',
    HAUTE: 'client.crPriority.high',
    URGENTE: 'client.crPriority.urgent',
  }

  const statusTaskLabelKeys: Record<string, MessageKey> = {
    A_FAIRE: 'client.project.taskTodo',
    EN_COURS: 'client.projectStatus.inProgress',
    EN_REVIEW: 'client.project.taskReview',
    TERMINE: 'client.projectStatus.done',
  }

  const statusTaskColors: Record<string, string> = {
    A_FAIRE: 'rgba(255, 255, 255, 0.4)',
    EN_COURS: 'var(--primary-light)',
    EN_REVIEW: '#fbbf24',
    TERMINE: '#4ade80',
  }

  return (
    <div className="portal-container client-project-detail">
      <div className="client-line client-project-breadcrumb">
        <Link to="/espace-client" className="client-project-back">
          <svg
            viewBox="0 0 24 24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            stroke="currentColor"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>{t('client.dashboard.projectsTitle')}</span>
        </Link>
        {project?.capabilities.canViewBilling && (
          <Link className="client-inline-link" to={`/espace-client/projets/${id}/facturation`}>
            {t('client.dashboard.billingLink')}
          </Link>
        )}
      </div>
      {(!project || projectResource.status === 'error') && (
        <ClientBlockState resource={projectResource} error="client.project.loadError" />
      )}

      {error && (
        <div className="client-dashboard-error">
          <span className="client-dashboard-error-icon">!</span>
          <p>{error}</p>
        </div>
      )}

      {project && (
        <>
          <header className="client-page-heading">
            <h1>{project.name}</h1>
            <span className={`client-project-card-badge ${statusClass[project.status] || 'client-status-pending'}`}>
              {getStatusLabel(project.status)}
            </span>
          </header>

          <div
            className="client-project-tabs"
            role="tablist"
            aria-label={t('client.project.tabsLabel')}
            ref={tabList}
            onKeyDown={handleTabKey}
          >
            {tabs.map(({ id: tab, label, icon }) => (
              <button
                key={tab}
                type="button"
                id={`client-tab-${tab}`}
                role="tab"
                aria-selected={activeTab === tab}
                aria-controls={`client-panel-${tab}`}
                tabIndex={activeTab === tab ? 0 : -1}
                className={`client-project-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                <svg
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
                <span>{t(label)}</span>
              </button>
            ))}
          </div>
          {tabs
            .filter(({ id: tab }) => tab !== activeTab)
            .map(({ id: tab }) => (
              <div key={tab} {...tabPanel(tab)} hidden />
            ))}
        </>
      )}

      {project && activeTab === 'content' && (
        <div className="client-project-content" {...tabPanel('content')}>
          {project.description && <p className="client-project-description">{project.description}</p>}
          <ClientProjectOverview
            project={project}
            phases={phases}
            taskProgress={taskProgress}
            onOpenTab={(tab) => {
              const waiting = phases?.find(
                (phase) => phase.requiresClientValidation && phase.status === 'EN_ATTENTE_VALIDATION',
              )
              if (tab === 'progress' && waiting) {
                navigate({ search: '?tab=progress', hash: '#phase-' + waiting._id }, { replace: true })
              } else {
                setActiveTab(tab)
                document.getElementById('client-tab-' + tab)?.focus()
              }
            }}
          />
          <ClientBlockState resource={phasesResource} error="client.project.phasesError" />
          <ClientBlockState resource={sectionsResource} error="client.project.sectionsError" />
          <ClientBlockState resource={itemsResource} error="client.project.itemsError" />
          {getItemsWithoutSection().length > 0 && (
            <div className="client-project-section">
              <div className="client-project-items">
                {getItemsWithoutSection().map((item) => (
                  <ItemCard key={item._id} item={item} onDownload={downloadItem} />
                ))}
              </div>
            </div>
          )}

          {/* Sections avec leurs items */}
          {sections.map((section) => (
            <div key={section._id} className="client-project-section">
              <div className="client-project-section-header">
                <h2 className="client-project-section-title">{section.title}</h2>
                {section.description && <p className="client-project-section-description">{section.description}</p>}
              </div>
              {itemsResource.status !== 'ready' ? null : getItemsBySection(section._id).length === 0 ? (
                <div className="client-project-empty">
                  <span className="client-project-empty-icon">📭</span>
                  <p>{t('client.project.sectionEmpty')}</p>
                </div>
              ) : (
                <div className="client-project-items">
                  {getItemsBySection(section._id).map((item) => (
                    <ItemCard key={item._id} item={item} onDownload={downloadItem} />
                  ))}
                </div>
              )}
            </div>
          ))}

          {sectionsResource.status === 'ready' &&
            itemsResource.status === 'ready' &&
            sections.length === 0 &&
            items.length === 0 && (
              <div className="client-project-empty-state">
                <div className="client-project-empty-state-icon">📁</div>
                <h3>{t('client.project.contentEmptyTitle')}</h3>
                <p>{t('client.project.contentEmptyBody')}</p>
              </div>
            )}
        </div>
      )}

      {project && activeTab === 'updates' && (
        <div className="client-project-content" {...tabPanel('updates')}>
          {updatesResource.status !== 'ready' ? (
            <ClientBlockState resource={updatesResource} error="client.project.updatesError" />
          ) : updates.length === 0 ? (
            <div className="client-project-empty-state">
              <div className="client-project-empty-state-icon">📢</div>
              <h3>{t('client.project.updatesEmptyTitle')}</h3>
              <p>{t('client.project.updatesEmptyBody')}</p>
            </div>
          ) : (
            <div className="client-project-updates">
              {updates.map((update) => (
                <div key={update._id} className="client-project-update">
                  <div className="client-project-update-date">
                    {formatDate(update.createdAt, {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <div className="client-project-update-content">
                    <h3 className="client-project-update-title">{update.title}</h3>
                    <p className="client-project-update-description">{update.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {project && activeTab === 'progress' && (
        <div className="client-project-content" {...tabPanel('progress')}>
          {project.clientProgress != null && (
            <div className="client-progress-line">
              <span>{t('client.dashboard.progress')}</span>
              <div className="client-project-card-progress-bar">
                <div className="client-project-card-progress-fill" style={{ width: `${project.clientProgress}%` }} />
              </div>
              <strong>{project.clientProgress}%</strong>
            </div>
          )}

          {phasesResource.status === 'ready' && phases ? (
            <ClientProjectPhases
              phases={phases}
              capabilities={project.capabilities}
              onDownloadItem={downloadItem}
              onValidate={(phaseId, comment) => updatePhase(phaseId, comment, 'validate')}
              onRequestRevision={(phaseId, comment) => updatePhase(phaseId, comment, 'revisions')}
            />
          ) : (
            <ClientBlockState resource={phasesResource} error="client.project.phasesError" />
          )}

          {/* Project Info */}
          {(project.priority || project.startDate || project.endDate || project.deliveredAt) && (
            <div className="client-progress-info">
              <h2 className="client-progress-section-title">{t('client.project.infoTitle')}</h2>
              <div className="client-progress-info-grid">
                {project.priority && (
                  <div className="client-progress-info-item">
                    <span className="client-progress-info-label">{t('client.project.infoPriority')}</span>
                    <span className="client-progress-info-value">
                      {priorityLabelKeys[project.priority] ? t(priorityLabelKeys[project.priority]) : project.priority}
                    </span>
                  </div>
                )}
                {project.startDate && (
                  <div className="client-progress-info-item">
                    <span className="client-progress-info-label">{t('client.project.infoStart')}</span>
                    <span className="client-progress-info-value">
                      {formatDate(project.startDate, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                )}
                {project.endDate && (
                  <div className="client-progress-info-item">
                    <span className="client-progress-info-label">{t('client.project.infoEnd')}</span>
                    <span className="client-progress-info-value">
                      {formatDate(project.endDate, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                )}
                {project.deliveredAt && (
                  <div className="client-progress-info-item">
                    <span className="client-progress-info-label">{t('client.project.infoDelivered')}</span>
                    <span className="client-progress-info-value">
                      {formatDate(project.deliveredAt, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {tasksResource.status !== 'ready' ? (
            <ClientBlockState resource={tasksResource} error="client.project.tasksError" />
          ) : taskProgress && taskProgress.total > 0 ? (
            <div className="client-progress-tasks">
              <h2 className="client-progress-section-title">{t('client.project.tasksTitle')}</h2>
              <div className="client-progress-status-grid">
                {(['A_FAIRE', 'EN_COURS', 'EN_REVIEW', 'TERMINE'] as const).map((status) => (
                  <div key={status} className="client-progress-status-item">
                    <div className="client-progress-status-dot" style={{ background: statusTaskColors[status] }} />
                    <span className="client-progress-status-label">{t(statusTaskLabelKeys[status])}</span>
                    <span className="client-progress-status-count">{taskProgress.byStatus[status]}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="client-project-empty-state">
              <div className="client-project-empty-state-icon">📊</div>
              <h3>{t('client.project.tasksEmptyTitle')}</h3>
              <p>{t('client.project.tasksEmptyBody')}</p>
            </div>
          )}

          <div className="client-progress-activity">
            <h2 className="client-progress-section-title">{t('client.project.activityTitle')}</h2>
            <ClientBlockState resource={activityResource} error="client.project.activityError" />
            {activityResource.status === 'ready' && activities?.length === 0 && (
              <p>{t('client.project.activityEmpty')}</p>
            )}
            {activityResource.status === 'ready' && activities && activities.length > 0 && (
              <>
                <div className="client-activity-list">
                  {activities.map((a) => (
                    <div key={a._id} className="client-activity-item">
                      <span className="client-activity-icon">{getActivityIcon(a.action)}</span>
                      <div className="client-activity-content">
                        <span className="client-activity-label">{getActivityLabel(a.action)}</span>
                      </div>
                      <div className="client-activity-meta">
                        {a.actor?.name && <span className="client-activity-actor">{a.actor.name}</span>}
                        <span className="client-activity-time">{formatRelativeTime(a.createdAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {loadMoreError ? (
                  <LoadError message={t('client.project.activityError')} onRetry={loadMoreActivities} />
                ) : (
                  activities.length >= 15 &&
                  !lastPage && (
                    <button
                      type="button"
                      className="client-activity-load-more"
                      onClick={loadMoreActivities}
                      disabled={loadingMore}
                    >
                      {loadingMore ? t('client.project.loadingMore') : t('client.project.loadMore')}
                    </button>
                  )
                )}
              </>
            )}
          </div>
        </div>
      )}

      {project && activeTab === 'documents' && (
        <div className="client-project-content" {...tabPanel('documents')}>
          <div className="client-line">
            <Link className="client-inline-link" to={`/espace-client/documents?projectId=${id}`}>
              {t('client.documents.projectVault')}
            </Link>
            <Link className="portal-button secondary" to={`/espace-client/fichiers?projectId=${id}`}>
              {t('client.nav.sendFiles')}
            </Link>
          </div>

          {documentsResource.status !== 'ready' ? (
            <ClientBlockState resource={documentsResource} error="client.project.documentsError" />
          ) : documents.length === 0 ? (
            <div className="client-project-empty-state">
              <div className="client-project-empty-state-icon">📄</div>
              <h3>{t('client.project.docsEmptyTitle')}</h3>
              <p>{t('client.project.docsEmptyBody')}</p>
            </div>
          ) : (
            <div className="client-project-documents">
              {documents.map((doc) => (
                <div key={doc._id} className="client-project-document">
                  <div className="client-project-document-icon">
                    <svg
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <div className="client-project-document-info">
                    <h3 className="client-project-document-name">{doc.originalName}</h3>
                    <span className="client-project-document-type">{doc.type}</span>
                  </div>
                  <button
                    className="client-project-document-button"
                    aria-label={t('client.billing.download') + ' · ' + doc.originalName}
                    type="button"
                    onClick={() => downloadDocument(doc)}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {t('client.billing.download')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {project && activeTab === 'messages' && (
        <div className="client-project-content" {...tabPanel('messages')}>
          <ClientProjectChat projectId={id} canComment={project.capabilities.canSendMessage === true} />
        </div>
      )}

      {project && activeTab === 'collaborators' && project.capabilities.canManageMembers && (
        <div className="client-project-content" {...tabPanel('collaborators')}>
          <ProjectCollaborators projectId={id} canManage={project.capabilities.canManageMembers} />
          <ProjectInvitations projectId={id} canManage={project.capabilities.canManageMembers} />
        </div>
      )}
    </div>
  )
}

export default ClientProjectDetail
