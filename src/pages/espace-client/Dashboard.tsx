import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileSignature,
  FolderKanban,
  Inbox,
  MessageCircle,
  PackageCheck,
  Receipt,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react'
import { apiFetch } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import { SkeletonGrid } from '../../components/Skeleton'
import LoadError from '../../components/ui/LoadError'
import { listChangeRequests } from '../../services/changeRequests'
import { ACTIVE_CLIENT_STATUSES, CLIENT_STATUS_CONFIG, formatChangeRequestDate } from './changeRequestStatus'
import type { ClientProject } from '../../types/project.types'
import type { ClientActionItemType } from '../../types/clientVault.types'
import { listClientActionItems } from '../../services/clientVault'
import { useClientResource } from './useClientResource'
import ClientBlockState from './ClientBlockState'
import './ClientPortal.css'

const loadProjects = () => apiFetch<{ projects: ClientProject[] }>('/api/projects')

const ACTIONS: Record<ClientActionItemType, { icon: LucideIcon; label: MessageKey }> = {
  DEVIS_A_SIGNER: { icon: FileSignature, label: 'client.dashboard.reviewQuote' },
  FACTURE_A_PAYER: { icon: Receipt, label: 'client.dashboard.reviewInvoice' },
  ETAPE_A_VALIDER: { icon: ClipboardCheck, label: 'client.dashboard.reviewStep' },
  DEMANDE_A_CONFIRMER: { icon: PackageCheck, label: 'client.dashboard.reviewDelivery' },
}

const loadActions = async () => ({ ...(await listClientActionItems()), checkedAt: Date.now() })

function NextActions() {
  const { t } = useI18n()
  const actions = useClientResource(loadActions)
  const [expanded, setExpanded] = useState(false)
  const items = actions.data?.items ?? []
  if (actions.status !== 'ready') return <ClientBlockState resource={actions} error="client.dashboard.todoError" />
  if (!items.length)
    return (
      <p className="client-clear" role="status">
        <CheckCircle2 size={18} aria-hidden />
        {t('client.dashboard.clear')}
      </p>
    )
  return (
    <section>
      <h2>
        {t('client.dashboard.todoHeading')} <span className="client-count">{items.length}</span>
      </h2>
      <div className="client-actions">
        {(expanded ? items : items.slice(0, 3)).map((item, index) => {
          const action = ACTIONS[item.type]
          const Icon = action?.icon ?? Inbox
          const due = formatDate(item.dueAt)
          const overdue = item.dueAt && Date.parse(item.dueAt) < (actions.data?.checkedAt ?? 0)
          return (
            <div
              key={item.link + index}
              className={`portal-card client-task ${action ? 'client-action-item-primary' : 'client-action-item-neutral'}`}
            >
              <span className="client-task-icon">
                <Icon size={20} aria-hidden />
              </span>
              <div>
                <h3>{item.title}</h3>
                {item.detail && <p>{item.detail}</p>}
                <div className="client-meta">
                  {item.project?.name && <span>{item.project.name}</span>}
                  {due && (
                    <time dateTime={item.dueAt ?? undefined} className={overdue ? 'client-late' : undefined}>
                      {t(overdue ? 'client.dashboard.overdue' : 'client.dashboard.dueBefore', { date: due })}
                    </time>
                  )}
                </div>
              </div>
              <Link
                to={item.link}
                className="client-inline-link"
                aria-label={`${t(action?.label ?? 'client.dashboard.todoView')} · ${item.title}`}
              >
                {t(action?.label ?? 'client.dashboard.todoView')} <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          )
        })}
      </div>
      {items.length > 3 && (
        <button
          className="client-inline-link"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {t(expanded ? 'client.dashboard.less' : 'client.dashboard.more', { count: items.length })}
        </button>
      )}
    </section>
  )
}

function OpenRequests() {
  const { t } = useI18n()
  const requests = useClientResource(listChangeRequests)
  const open = (requests.data?.changeRequests ?? []).filter((request) =>
    ACTIVE_CLIENT_STATUSES.includes(request.status),
  )
  return (
    <section>
      <h2>{t('client.dashboard.openRequestsTitle')}</h2>
      <div className="client-request-preview">
        <ClientBlockState resource={requests} error="client.dashboard.requestsError" />
        {requests.status === 'ready' && !open.length && <p>{t('client.dashboard.requestsEmpty')}</p>}
        {requests.status === 'ready' &&
          open.slice(0, 3).map((request) => {
            const status = CLIENT_STATUS_CONFIG[request.status]
            return (
              <Link
                key={request._id}
                to={`/espace-client/demandes/${request._id}`}
                className="client-request-preview-item"
              >
                <h3>{request.title}</h3>
                {request.project && <p>{request.project.name}</p>}
                <div className="client-meta">
                  <span className={`client-project-card-badge ${status.className}`}>{t(status.labelKey)}</span>
                  {formatChangeRequestDate(request.createdAt)}
                </div>
              </Link>
            )
          })}
        <Link to="/espace-client/demandes" className="client-inline-link">
          {t('client.dashboard.allRequests')}
        </Link>
      </div>
    </section>
  )
}

const statuses: Record<string, { label: MessageKey; style: string }> = {
  EN_COURS: { label: 'client.projectStatus.inProgress', style: 'client-status-active' },
  EN_ATTENTE: { label: 'client.projectStatus.pending', style: 'client-status-pending' },
  TERMINE: { label: 'client.projectStatus.done', style: 'client-status-done' },
  ANNULE: { label: 'client.projectStatus.cancelled', style: 'client-status-cancelled' },
}

function ProjectCard({ project }: { project: ClientProject }) {
  const { t } = useI18n()
  const url = `/espace-client/projets/${project._id}`
  const status = statuses[project.status]
  return (
    <article className="client-project-card">
      <Link to={url} className="client-project-open">
        <div className="client-line">
          <h3>{project.name}</h3>
          <span className={`client-project-card-badge ${status?.style ?? ''}`}>
            {status ? t(status.label) : project.status}
          </span>
          <ChevronRight className="client-arrow" size={18} aria-hidden />
        </div>
        {(project.summary || project.description) && <p>{project.summary || project.description}</p>}
        {!!project.serviceTypes?.length && <div className="client-meta">{project.serviceTypes.join(' · ')}</div>}
        {project.clientProgress != null && (
          <div className="client-progress-line">
            <span>{t('client.dashboard.progress')}</span>
            <div className="client-project-card-progress-bar">
              <div className="client-project-card-progress-fill" style={{ width: `${project.clientProgress}%` }} />
            </div>
            <strong>{project.clientProgress}%</strong>
          </div>
        )}
      </Link>
      <div className="client-shortcuts">
        <Link to={url + '?tab=messages'} className="client-inline-link">
          <MessageCircle size={16} aria-hidden />
          {t('client.project.tabMessages')}
        </Link>
        <Link to={url + '?tab=documents'} className="client-inline-link">
          <FolderKanban size={16} aria-hidden />
          {t('client.project.tabDocuments')}
        </Link>
        {project.capabilities.canViewBilling && (
          <Link to={url + '/facturation'} className="client-inline-link">
            <Receipt size={16} aria-hidden />
            {t('client.dashboard.billingLink')}
          </Link>
        )}
      </div>
    </article>
  )
}

function Projects() {
  const { t } = useI18n()
  const resource = useClientResource(loadProjects)
  const projects = resource.data?.projects ?? []
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [sortBy, setSortBy] = useState('recent')
  const [showFilters, setShowFilters] = useState(false)
  const query = search.trim().toLowerCase()
  const filtered = projects.filter(
    (p) =>
      (statusFilter === 'ALL' || p.status === statusFilter) &&
      [p.name, p.summary, p.description].some((value) => value?.toLowerCase().includes(query)),
  )
  if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'status') {
    const order = Object.keys(statuses)
    filtered.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status))
  }
  const reset = () => {
    setSearch('')
    setStatusFilter('ALL')
    setSortBy('recent')
  }
  return (
    <section>
      <div className="client-line">
        <h2>
          {t('client.dashboard.projectsTitle')}{' '}
          {resource.status === 'ready' && <span className="client-count">{filtered.length}</span>}
        </h2>
        {projects.length > 1 && (
          <button
            type="button"
            className="client-inline-link"
            aria-expanded={showFilters}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} aria-hidden />
            {t('client.dashboard.filters')}
          </button>
        )}
      </div>
      {showFilters && (
        <div className="client-filters">
          <input
            className="portal-input"
            type="search"
            placeholder={t('client.dashboard.searchPlaceholder')}
            aria-label={t('client.filters.projectSearch')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="portal-input"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label={t('client.filters.status')}
          >
            <option value="ALL">
              {t('client.dashboard.allStatuses')} ({projects.length})
            </option>
            {Object.entries(statuses).map(([key, { label }]) => (
              <option key={key} value={key}>
                {t(label)} ({projects.filter((p) => p.status === key).length})
              </option>
            ))}
          </select>
          <select
            className="portal-input"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label={t('client.filters.sort')}
          >
            <option value="recent">{t('client.dashboard.sortRecent')}</option>
            <option value="name">{t('client.dashboard.sortName')}</option>
            <option value="status">{t('client.dashboard.sortStatus')}</option>
          </select>
        </div>
      )}
      {(query || statusFilter !== 'ALL' || sortBy !== 'recent') && (
        <button type="button" className="client-inline-link" onClick={reset}>
          {t('client.dashboard.reset')}
        </button>
      )}
      {resource.status === 'loading' && <SkeletonGrid count={2} className="client-dashboard-grid" />}
      {resource.status === 'error' && (
        <LoadError message={t('client.dashboard.loadError')} onRetry={resource.reload} showContact />
      )}
      {resource.status === 'ready' &&
        (filtered.length ? (
          <div className="portal-list">
            {filtered.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div className="client-dashboard-empty" role="status">
            <h3>{t(projects.length ? 'client.dashboard.noResultTitle' : 'client.dashboard.emptyTitle')}</h3>
            <p>{t(projects.length ? 'client.dashboard.noResultBody' : 'client.dashboard.emptyBody')}</p>
            {!projects.length && (
              <Link to="/espace-client/guide" className="client-inline-link">
                {t('shell.client.guide')}
              </Link>
            )}
          </div>
        ))}
    </section>
  )
}

export default function ClientDashboard() {
  const { t } = useI18n()
  const { user } = useAuth()
  const name = user?.name?.trim().split(/\s+/)[0]
  return (
    <div className="portal-container client-dashboard">
      <header className="client-page-heading">
        <h1>{name ? t('client.dashboard.greeting', { name }) : t('client.dashboard.greetingFallback')}</h1>
        <Link to="/espace-client/demandes/nouvelle" className="portal-button">
          {t('client.crList.newRequest')}
        </Link>
      </header>
      <NextActions />
      <div className="client-dashboard-columns">
        <Projects />
        <OpenRequests />
      </div>
    </div>
  )
}
