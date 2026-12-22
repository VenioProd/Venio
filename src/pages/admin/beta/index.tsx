import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, CalendarClock, MessageSquare, Plus, Search, SlidersHorizontal, Users, X } from 'lucide-react'
import { listCampaigns, type CampaignListing, type BetaCampaign, type BetaCampaignStatus } from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate, type MessageKey } from '../../../i18n'
import { formatRelative, STATUS_LABEL_KEY } from './helpers'
import { formatDateTime, formatNumber } from '../../../i18n/format'
import RecipePager from '../../beta/RecipePager'
import CampaignCreateModal from './CampaignCreateModal'
import './Beta.css'
import '../../beta/Recipe.css'
import '../Production.css'

const FILTERS: Array<{ id: 'all' | BetaCampaignStatus; labelKey: MessageKey }> = [
  { id: 'all', labelKey: 'beta.admin.filterAll' },
  { id: 'RUNNING', labelKey: 'beta.admin.filterRunning' },
  { id: 'DRAFT', labelKey: 'beta.admin.filterDraft' },
  { id: 'CLOSED', labelKey: 'beta.admin.filterClosed' },
]

function nextAction(campaign: BetaCampaign, expired: boolean, canManage: boolean) {
  if (campaign.counts?.openFindings) return 'findings'
  if (expired && canManage) return 'deadline'
  if (!canManage || campaign.status === 'CLOSED') return 'review'
  if (campaign.counts?.scenarios === 0) return 'scenarios'
  if (campaign.counts?.testers === 0) return 'testers'
  return 'review'
}

interface Options {
  query: string
  project: string
  sort: 'recent' | 'oldest' | 'name'
  open: boolean
}

const defaults: Options = { query: '', project: '', sort: 'recent', open: false }

export default function BetaWorkspace() {
  const { t } = useI18n()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_BETA)
  const canCreate = canManage && hasPermission(user, PERMISSIONS.VIEW_DEV)
  const location = useLocation()
  const { state } = location
  const navigate = useNavigate()
  // L'état local suit immédiatement les saisies, y compris si une navigation
  // précédente est encore en cours de rendu.
  const [listState, setListState] = useState(() => ({
    recipeFilter: FILTERS.find(({ id }) => id === state?.recipeFilter)?.id ?? 'all',
    recipePage: Number.isSafeInteger(state?.recipePage) && state.recipePage > 0 ? Number(state.recipePage) : 1,
    recipeOptions: (state?.recipeOptions ?? defaults) as Options,
  }))
  const { recipeFilter: filter, recipePage: page, recipeOptions: options } = listState
  const { query, project, sort, open } = options
  const [input, setInput] = useState(query)
  const [expanded, setExpanded] = useState(false)
  const [listing, setListing] = useState<CampaignListing>({ campaigns: [], hasNext: false })
  const [completed, setCompleted] = useState<{ request: typeof listState; error?: string }>()
  const [creating, setCreating] = useState(false)
  const [asOf, setAsOf] = useState(Date.now)
  const controls = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    listCampaigns({
      status: filter === 'all' ? undefined : filter,
      page: String(page),
      q: query || undefined,
      devProject: project || undefined,
      sort: sort === 'recent' ? undefined : sort,
      open: open ? '1' : undefined,
    })
      .then((result) => {
        if (!active) return
        setAsOf(Date.now())
        setListing(result)
        setCompleted({ request: listState })
      })
      .catch((err) => {
        if (active)
          setCompleted({
            request: listState,
            error: err instanceof Error ? err.message : translate('beta.admin.loadFailed'),
          })
      })
    return () => {
      active = false
    }
  }, [filter, page, listState, query, project, sort, open])

  // Conserver les filtres dans l'historique, sans mettre les termes saisis dans les liens.
  const navigatePage = useCallback(
    (next: number, scope = filter, changes: Partial<Options> = {}) => {
      const nextOptions = { ...options, query: input.trim(), ...changes }
      const view = { recipeFilter: scope, recipePage: next, recipeOptions: nextOptions }
      if (changes.query !== undefined) setInput(changes.query)
      setListState(view)
      navigate(location, { replace: true, state: view })
    },
    [filter, input, options, navigate, location],
  )
  useEffect(() => {
    if (input.trim() === query) return
    const timer = window.setTimeout(() => navigatePage(1), 250)
    return () => window.clearTimeout(timer)
  }, [input, query, navigatePage])

  const { totals, pageSize, projects = [] } = listing
  const pages = totals && pageSize ? Math.ceil(totals[filter] / pageSize) : page + Number(listing.hasNext)
  const busy = completed?.request !== listState || input.trim() !== query
  const error = !busy && completed?.error
  const visible = busy || error ? [] : listing.campaigns
  const selectedProject = projects.find((entry) => entry._id === project)
  const activeFilters = [
    project && (selectedProject?.key || t('beta.admin.project')),
    open && t('beta.admin.withFindings'),
    sort !== 'recent' && t(sort === 'oldest' ? 'beta.admin.oldest' : 'beta.admin.byName'),
  ].filter(Boolean)
  const filtered = !!input || filter !== 'all' || activeFilters.length > 0
  function goToPage(index: number) {
    navigatePage(index + 1)
    controls.current?.scrollIntoView?.({ block: 'start' })
  }
  return (
    <div className="beta-workspace production-page production-list">
      <header className="beta-list-heading">
        <h2>{t('beta.admin.title')}</h2>
        {canCreate && (
          <button type="button" className="beta-btn beta-btn-primary" onClick={() => setCreating(true)}>
            <Plus size={16} aria-hidden /> {t('beta.admin.newCampaign')}
          </button>
        )}
      </header>
      <div className="beta-controls recipe-tools" ref={controls}>
        <div className="beta-list-nav">
          <nav className="beta-tabs" aria-label={t('beta.admin.filterAria')}>
            {FILTERS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`beta-tab${filter === entry.id ? ' active' : ''}`}
                onClick={() => navigatePage(1, entry.id)}
                aria-label={!error && totals ? t(entry.labelKey) + ' ' + formatNumber(totals[entry.id]) : undefined}
                aria-pressed={filter === entry.id}
              >
                {t(entry.labelKey)}
                {!error && totals && <span className="beta-tab-count">{formatNumber(totals[entry.id])}</span>}
              </button>
            ))}
          </nav>
          {!expanded && activeFilters.length > 0 && (
            <span className="beta-active-filters">{activeFilters.join(' · ')}</span>
          )}
          {filtered && (
            <button type="button" className="beta-reset" onClick={() => navigatePage(1, 'all', defaults)}>
              <X size={14} aria-hidden /> {t('beta.recipe.clear')}
            </button>
          )}
          <RecipePager
            current={page - 1}
            pages={Math.max(page, pages)}
            disabled={busy || !!error}
            onChange={goToPage}
          />
        </div>
        <div className="beta-search-row">
          <label className="beta-search">
            <Search size={16} aria-hidden />
            <input
              type="search"
              aria-label={t('beta.admin.search')}
              placeholder={t('beta.admin.search')}
              maxLength={120}
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
          </label>
          <button
            type="button"
            className="beta-toggle-filters"
            aria-expanded={expanded}
            aria-controls="beta-filters"
            onClick={() => setExpanded(!expanded)}
          >
            <SlidersHorizontal size={15} aria-hidden /> {t('beta.admin.filters')}
            {activeFilters.length > 0 && ' · ' + activeFilters.length}
          </button>
          <div className="beta-filters" id="beta-filters" data-expanded={expanded}>
            <select
              aria-label={t('beta.admin.project')}
              value={project}
              onChange={(event) => navigatePage(1, filter, { project: event.target.value })}
            >
              <option value="">{t('beta.admin.allProjects')}</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.key} · {p.name}
                </option>
              ))}
            </select>
            <select
              aria-label={t('beta.admin.sort')}
              value={sort}
              onChange={(event) => navigatePage(1, filter, { sort: event.target.value as Options['sort'] })}
            >
              <option value="recent">{t('beta.admin.recent')}</option>
              <option value="oldest">{t('beta.admin.oldest')}</option>
              <option value="name">{t('beta.admin.byName')}</option>
            </select>
            <button type="button" aria-pressed={open} onClick={() => navigatePage(1, filter, { open: !open })}>
              <MessageSquare size={15} aria-hidden /> {t('beta.admin.withFindings')}
            </button>
          </div>
        </div>
      </div>
      {error && (
        <div role="alert" className="beta-error">
          {error}{' '}
          <button type="button" className="beta-btn" onClick={() => navigatePage(page)}>
            {t('devA.common.retry')}
          </button>
        </div>
      )}
      <div role="status" className={busy ? 'beta-muted' : 'sr-only'}>
        {busy
          ? t('beta.shared.loading')
          : !error && totals
            ? t('beta.admin.resultCount', { count: totals[filter] })
            : ''}
      </div>
      {!busy && !error && visible.length === 0 && (
        <div className="beta-empty">
          <p>{filtered || page > 1 ? t('beta.admin.noMatch') : t('beta.admin.emptyAll')}</p>
          {filtered || page > 1 ? (
            <button type="button" className="beta-btn" onClick={() => navigatePage(1, 'all', defaults)}>
              {t('beta.admin.showAll')}
            </button>
          ) : (
            <p className="beta-muted">{t('beta.admin.emptyHint')}</p>
          )}
        </div>
      )}
      {visible.length > 0 && (
        <div className="beta-campaign-list">
          <div className="beta-list-columns" aria-hidden="true">
            <span>{t('beta.admin.campaignColumn')}</span>
            <span>{t('beta.admin.statusColumn')}</span>
            <span>{t('beta.admin.progressColumn')}</span>
            <span>{t('beta.admin.actionColumn')}</span>
          </div>
          <ul>
            {visible.map((campaign) => {
              const linked = typeof campaign.devProject === 'object' ? campaign.devProject : null
              const expired = campaign.status === 'RUNNING' && !!campaign.endsAt && Date.parse(campaign.endsAt) <= asOf
              const counts = campaign.counts
              const url = `/admin/beta/campaigns/${campaign._id}`
              const action = nextAction(campaign, expired, canManage)
              const label =
                action === 'findings'
                  ? t('beta.ready.triage', { count: counts?.openFindings ?? 0 })
                  : t(`beta.next.${action}`)
              return (
                <li key={campaign._id} className="beta-campaign-card">
                  <div className="beta-campaign-main">
                    <h3>
                      <Link to={url} state={listState}>
                        {campaign.name}
                      </Link>
                    </h3>
                    <div className="beta-list-meta">
                      {linked && <strong title={linked.key}>{linked.name || linked.key}</strong>}
                      <time dateTime={campaign.updatedAt} title={formatDateTime(campaign.updatedAt)}>
                        {t('beta.admin.updated', { date: formatRelative(campaign.updatedAt) })}
                      </time>
                    </div>
                    {campaign.description && <p className="beta-muted">{campaign.description}</p>}
                  </div>
                  <div className="beta-list-status">
                    <span
                      className={
                        expired
                          ? 'beta-chip beta-chip-warn'
                          : `beta-status beta-status-${campaign.status.toLowerCase()}`
                      }
                    >
                      {expired ? t('beta.recipe.expired') : t(STATUS_LABEL_KEY[campaign.status])}
                    </span>
                    {campaign.endsAt && campaign.status !== 'CLOSED' && (
                      <time className="beta-list-deadline" dateTime={campaign.endsAt}>
                        <CalendarClock size={13} aria-hidden />
                        {t('beta.admin.deadline', { date: formatDateTime(campaign.endsAt) })}
                      </time>
                    )}
                  </div>
                  <div className="beta-campaign-meta">
                    {counts && (
                      <>
                        <div className="beta-list-progress">
                          {counts.scenarios > 0 && counts.validated !== undefined ? (
                            <>
                              <span>
                                {t('beta.ready.progress', {
                                  validated: formatNumber(counts.validated),
                                  total: counts.scenarios,
                                })}
                              </span>
                              <progress
                                value={counts.validated}
                                max={counts.scenarios}
                                aria-label={t('beta.ready.validated') + ' · ' + campaign.name}
                              />
                            </>
                          ) : (
                            t('beta.admin.scenarioCount', { count: counts.scenarios })
                          )}
                        </div>
                        <span className="beta-tester-count">
                          <Users size={15} aria-hidden />
                          {t('beta.admin.testerCount', { count: counts.testers })}
                        </span>
                      </>
                    )}
                  </div>
                  <Link
                    className={`beta-next beta-next-${action}`}
                    to={url}
                    state={{ ...listState, recipeAction: action }}
                    aria-label={label + ' · ' + campaign.name}
                  >
                    {label}
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
      {visible.length > 0 && pages > 1 && (
        <div className="recipe-tools recipe-footer">
          <RecipePager
            footer
            current={page - 1}
            pages={pages}
            onChange={(index) => {
              goToPage(index)
              controls.current?.querySelector<HTMLSelectElement>('.recipe-pager select')?.focus({ preventScroll: true })
            }}
          />
        </div>
      )}
      {creating && canCreate && (
        <CampaignCreateModal
          initialProject={project}
          onClose={() => setCreating(false)}
          onCreated={(campaign) =>
            navigate(`/admin/beta/campaigns/${campaign._id}`, { state: { ...listState, recipeAction: 'scenarios' } })
          }
        />
      )}
    </div>
  )
}
