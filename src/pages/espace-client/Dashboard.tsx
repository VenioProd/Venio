import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { apiFetch } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDate, formatMoney, formatPercent } from '../../i18n/format'
import { SkeletonGrid } from '../../components/Skeleton'
import LoadError from '../../components/ui/LoadError'
import { listChangeRequests } from '../../services/changeRequests'
import GlassColumn, { progressSegments } from '../../components/bento/GlassColumn'
import { ACTIVE_CLIENT_STATUSES, CLIENT_STATUS_CONFIG } from './changeRequestStatus'
import type { ClientProject } from '../../types/project.types'
import type { ClientActionItem, ClientActionItemType } from '../../types/clientVault.types'
import { listClientActionItems, listClientDocuments } from '../../services/clientVault'
import { useClientResource } from './useClientResource'
import ClientBlockState from './ClientBlockState'
import './ClientPortal.css'
import '../../components/bento/bento.css'
import './Dashboard.css'

const loadProjects = async () => ({
  ...(await apiFetch<{ projects: ClientProject[] }>('/api/projects')),
  checkedAt: Date.now(),
})

const ACTIONS: Record<ClientActionItemType, MessageKey> = {
  DEVIS_A_SIGNER: 'client.dashboard.reviewQuote',
  FACTURE_A_PAYER: 'client.dashboard.reviewInvoice',
  ETAPE_A_VALIDER: 'client.dashboard.reviewStep',
  DEMANDE_A_CONFIRMER: 'client.dashboard.reviewDelivery',
}

const loadActions = async () => ({ ...(await listClientActionItems()), checkedAt: Date.now() })

type Actions = ReturnType<typeof useClientResource<Awaited<ReturnType<typeof loadActions>>>>

/** Première action en grand, sur la seule tuile claire de l'écran ; les suivantes en liste dessous. */
function NextActions({ actions }: { actions: Actions }) {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(false)
  const items = actions.data?.items ?? []
  if (actions.status !== 'ready' || !items.length)
    return (
      <section className="bt-tile client-home-action">
        {actions.status === 'ready' ? (
          <p className="bt-huge client-home-clear" role="status">
            {t('client.dashboard.clear')}
          </p>
        ) : (
          <ClientBlockState resource={actions} error="client.dashboard.todoError" />
        )}
      </section>
    )
  const describe = (item: ClientActionItem) => {
    const due = formatDate(item.dueAt, { day: 'numeric', month: 'long' })
    const overdue = !!item.dueAt && Date.parse(item.dueAt) < (actions.data?.checkedAt ?? 0)
    const deadline = due && t(overdue ? 'client.dashboard.overdue' : 'client.dashboard.dueBefore', { date: due })
    return [item.project?.name, item.detail, deadline].filter(Boolean).join('. ')
  }
  const labelOf = (item: ClientActionItem) => t(ACTIONS[item.type] ?? 'client.dashboard.todoView')
  const [first, ...others] = items
  return (
    <section className="bt-tile bt-tile--act client-home-action">
      <h2>
        {t('client.dashboard.todoHeading')} <span className="bt-dim">{items.length}</span>
      </h2>
      <h3 className="bt-huge client-home-title">{first.title}</h3>
      <p className="bt-lead">{describe(first)}</p>
      <div className="bt-actions">
        <Link to={first.link} className="bt-btn bt-btn--main" aria-label={`${labelOf(first)} : ${first.title}`}>
          {labelOf(first)}
        </Link>
      </div>
      {others.length > 0 && (
        <ul className="bt-list client-home-others">
          {(expanded ? others : others.slice(0, 2)).map((item, index) => (
            <li key={item.link + index}>
              <Link to={item.link} aria-label={`${labelOf(item)} : ${item.title}`}>
                <span className="bt-list-t">
                  {item.title}
                  <small>{describe(item)}</small>
                </span>
                <b>{labelOf(item)}</b>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {others.length > 2 && (
        <button
          className="client-inline-link client-home-more"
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

/** Reste à régler sur les factures ouvertes ; absente pour un membre qui ne voit pas la facturation. */
function ToPay({ actions, canViewBilling }: { actions: Actions; canViewBilling: boolean }) {
  const { t } = useI18n()
  const invoices = (actions.data?.items ?? []).filter((item) => item.type === 'FACTURE_A_PAYER')
  if (actions.status !== 'ready' || (!invoices.length && !canViewBilling)) return null
  const total = invoices.reduce((sum, item) => sum + (item.amount ?? 0), 0)
  const next = formatDate(invoices.find((item) => item.dueAt)?.dueAt, { day: 'numeric', month: 'long' })
  return (
    <section className="bt-tile bt-tile--sky" data-state="mini">
      <h2>{t('client.dashboard.toPay')}</h2>
      <p className="bt-huge bt-figure">{formatMoney(total, 'EUR', { maximumFractionDigits: total % 1 ? 2 : 0 })}</p>
      <p className="bt-foot">
        {invoices.length ? next && t('client.dashboard.dueBefore', { date: next }) : t('client.dashboard.nothingToPay')}
      </p>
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
    <section className="bt-tile client-home-requests">
      <h2>{t('client.dashboard.openRequestsTitle')}</h2>
      <ClientBlockState resource={requests} error="client.dashboard.requestsError" />
      {requests.status === 'ready' && !open.length && <p className="bt-lead">{t('client.dashboard.requestsEmpty')}</p>}
      {requests.status === 'ready' && open.length > 0 && (
        <ul className="bt-list">
          {open.slice(0, 3).map((request) => (
            <li key={request._id}>
              <Link to={`/espace-client/demandes/${request._id}`}>
                <span className="bt-list-t">
                  {request.title}
                  <small>
                    {t(CLIENT_STATUS_CONFIG[request.status].labelKey)}
                    {request.project && `, ${request.project.name}`}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="bt-actions">
        <Link to="/espace-client/demandes" className="bt-btn">
          {t('client.dashboard.allRequests')}
        </Link>
      </div>
    </section>
  )
}

const loadDocuments = () => listClientDocuments()

function RecentDocuments() {
  const { t } = useI18n()
  const documents = useClientResource(loadDocuments)
  const list = documents.data?.documents ?? []
  if (documents.status !== 'ready' || !list.length) return null
  return (
    <section className="bt-tile" data-state="mini">
      <h2>{t('client.project.tabDocuments')}</h2>
      <p className="bt-huge bt-figure">{list.length}</p>
      <p className="bt-foot">
        <Link to="/espace-client/documents" className="client-home-doc">
          {t('client.dashboard.lastDocument', { title: list[0].title })}
        </Link>
      </p>
    </section>
  )
}

const statuses: Record<string, MessageKey> = {
  EN_COURS: 'client.projectStatus.inProgress',
  EN_ATTENTE: 'client.projectStatus.pending',
  TERMINE: 'client.projectStatus.done',
  ANNULE: 'client.projectStatus.cancelled',
}

const DAY = 86_400_000

function ProjectCard({ project, now }: { project: ClientProject; now: number }) {
  const { t } = useI18n()
  const url = `/espace-client/projets/${project._id}`
  const progress = project.clientProgress
  // Une date dépassée n'est pas annoncée au client : l'équipe la recale avec lui.
  const daysLeft =
    project.status === 'EN_COURS' && project.endDate ? Math.ceil((Date.parse(project.endDate) - now) / DAY) : -1
  const text = project.summary || project.description
  return (
    <article className="bt-tile client-home-project">
      <div className="client-line">
        <h3>
          <Link to={url}>{project.name}</Link>
        </h3>
        <span className="bt-dim">{statuses[project.status] ? t(statuses[project.status]) : project.status}</span>
      </div>
      {daysLeft >= 0 ? (
        <>
          <p className="bt-huge client-home-days">{t('home.bento.projects.daysLeft', { count: daysLeft })}</p>
          <p className="bt-dim">
            {t('client.dashboard.deliveryOn', {
              date: formatDate(project.endDate, { day: 'numeric', month: 'long' }),
            })}
          </p>
        </>
      ) : (
        progress != null && <p className="bt-huge client-home-days">{formatPercent(progress / 100)}</p>
      )}
      {progress != null && (
        <>
          <GlassColumn flat segments={progressSegments(progress, false)} />
          <p className="bt-dim client-home-progress">
            {t('client.dashboard.progressDone', { percent: formatPercent(progress / 100) })}
          </p>
        </>
      )}
      {text && <p className="bt-lead bt-clamp">{text}</p>}
      <div className="bt-actions">
        <Link to={url + '?tab=messages'} className="bt-btn">
          {t('client.project.tabMessages')}
        </Link>
        <Link to={url + '?tab=documents'} className="bt-btn">
          {t('client.project.tabDocuments')}
        </Link>
        {project.capabilities.canViewBilling && (
          <Link to={url + '/facturation'} className="bt-btn">
            {t('client.dashboard.billingLink')}
          </Link>
        )}
      </div>
    </article>
  )
}

type ProjectList = ReturnType<typeof useClientResource<Awaited<ReturnType<typeof loadProjects>>>>

function Projects({ resource }: { resource: ProjectList }) {
  const { t } = useI18n()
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
    <section className="client-home-projects">
      <div className="client-line">
        <h2>
          {t('client.dashboard.projectsTitle')}{' '}
          {resource.status === 'ready' && filtered.length > 1 && <span className="bt-dim">{filtered.length}</span>}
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
            {Object.entries(statuses).map(([key, label]) => (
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
      {resource.status === 'loading' && <SkeletonGrid count={2} className="client-home-projects-grid" />}
      {resource.status === 'error' && (
        <LoadError message={t('client.dashboard.loadError')} onRetry={resource.reload} showContact />
      )}
      {resource.status === 'ready' &&
        (filtered.length ? (
          <div className="client-home-projects-grid">
            {filtered.map((project) => (
              <ProjectCard key={project._id} project={project} now={resource.data?.checkedAt ?? 0} />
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
  const actions = useClientResource(loadActions)
  const projects = useClientResource(loadProjects)
  const canViewBilling = !!projects.data?.projects?.some((project) => project.capabilities.canViewBilling)
  return (
    <div className="portal-container client-home">
      <header className="client-home-hello">
        <h1 className="bt-huge">
          {t('client.dashboard.greetingFallback')}
          {name && <span className="bt-dim"> {name}</span>}
        </h1>
        <Link to="/espace-client/demandes/nouvelle" className="portal-button">
          {t('client.crList.newRequest')}
        </Link>
      </header>
      <NextActions actions={actions} />
      <Projects resource={projects} />
      <div className="client-home-side">
        <ToPay actions={actions} canViewBilling={canViewBilling} />
        <RecentDocuments />
        <OpenRequests />
      </div>
    </div>
  )
}
