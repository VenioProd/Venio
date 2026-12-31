import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDate, formatPercent } from '../../i18n/format'
import { SkeletonGrid } from '../../components/Skeleton'
import LoadError from '../../components/ui/LoadError'
import GlassColumn, { progressSegments } from '../../components/bento/GlassColumn'
import type { ClientProject } from '../../types/project.types'
import { daysToDelivery, type ProjectList } from './dashboardData'

const statuses: Record<string, MessageKey> = {
  EN_COURS: 'client.projectStatus.inProgress',
  EN_ATTENTE: 'client.projectStatus.pending',
  TERMINE: 'client.projectStatus.done',
  ANNULE: 'client.projectStatus.cancelled',
}

function ProjectCard({ project, now }: { project: ClientProject; now: number }) {
  const { t } = useI18n()
  const url = `/espace-client/projets/${project._id}`
  const progress = project.clientProgress
  const daysLeft = daysToDelivery(project, now)
  const text = project.summary || project.description
  return (
    <article className="bt-tile client-home-project">
      <div className="client-line">
        <h3>
          <Link to={url}>{project.name}</Link>
        </h3>
        <span className="bt-dim">{statuses[project.status] ? t(statuses[project.status]) : project.status}</span>
      </div>
      {daysLeft !== null ? (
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

/** Projets du client, avec recherche, filtre et tri. */
export default function DashboardProjects({ resource }: { resource: ProjectList }) {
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
