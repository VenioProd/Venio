import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Plus, Users, ListChecks } from 'lucide-react'
import { listDevProjects, type DevProject } from '../../../services/dev'
import { createCampaign, listCampaigns, type BetaCampaign, type BetaCampaignStatus } from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate, type MessageKey } from '../../../i18n'
import { formatRelative, STATUS_LABEL_KEY } from './helpers'
import Modal from '../../../components/ui/Modal'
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

export default function BetaWorkspace() {
  const { t } = useI18n()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_BETA)
  const canCreate = canManage && hasPermission(user, PERMISSIONS.VIEW_DEV)
  const [campaigns, setCampaigns] = useState<BetaCampaign[]>([])
  const location = useLocation()
  const { state } = location
  const navigate = useNavigate()
  const filter = FILTERS.find(({ id }) => id === state?.recipeFilter)?.id ?? 'all'
  const page: number = Number.isSafeInteger(state?.recipePage) && state.recipePage > 0 ? state.recipePage : 1
  const listState = { recipeFilter: filter, recipePage: page }
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  const [hasNext, setHasNext] = useState(false)
  const [asOf, setAsOf] = useState(Date.now)
  useEffect(() => {
    let active = true
    listCampaigns({ status: filter === 'all' ? undefined : filter, page: String(page) })
      .then((result) => {
        if (!active) return
        setAsOf(Date.now())
        setCampaigns(result.campaigns)
        setHasNext(result.hasNext)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : translate('beta.admin.loadFailed'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [filter, page, location.key])
  function navigatePage(next: number, scope = filter) {
    setHasNext(false)
    navigate(location, { replace: true, state: { recipeFilter: scope, recipePage: next } })
    setLoading(true)
    setError(null)
  }
  const visible = loading || error ? [] : campaigns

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
      <nav className="beta-tabs" aria-label={t('beta.admin.filterAria')}>
        {FILTERS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className={`beta-tab${filter === entry.id ? ' active' : ''}`}
            onClick={() => {
              navigatePage(1, entry.id)
            }}
            aria-pressed={filter === entry.id}
          >
            {t(entry.labelKey)}
          </button>
        ))}
      </nav>

      {error && (
        <div role="alert" className="beta-error">
          {error}{' '}
          <button type="button" className="beta-btn" onClick={() => navigatePage(page)}>
            {t('devA.common.retry')}
          </button>
        </div>
      )}
      {loading && <p className="beta-muted">{t('beta.shared.loading')}</p>}

      {!loading && !error && visible.length === 0 && (
        <div className="beta-empty">
          <p>
            {filter === 'all'
              ? t('beta.admin.emptyAll')
              : t('beta.admin.emptyFiltered', { status: t(STATUS_LABEL_KEY[filter]).toLowerCase() })}
          </p>
          <p className="beta-muted">{t('beta.admin.emptyHint')}</p>
        </div>
      )}

      <ul className="beta-campaign-list">
        {visible.map((campaign) => {
          const project = typeof campaign.devProject === 'object' ? campaign.devProject : null
          const expired = campaign.status === 'RUNNING' && !!campaign.endsAt && Date.parse(campaign.endsAt) <= asOf
          const counts = campaign.counts
          const url = `/admin/beta/campaigns/${campaign._id}`
          const action = nextAction(campaign, expired, canManage)
          const label =
            action === 'findings'
              ? t('beta.admin.openCount', { count: counts?.openFindings ?? 0 })
              : t(`beta.next.${action}`)
          return (
            <li key={campaign._id} className="beta-campaign-card">
              <div className="beta-campaign-main">
                <div className="beta-list-meta">
                  {project && <strong>{project.key}</strong>}
                  <span
                    className={
                      expired ? 'beta-chip beta-chip-warn' : `beta-status beta-status-${campaign.status.toLowerCase()}`
                    }
                  >
                    {expired ? t('beta.recipe.expired') : t(STATUS_LABEL_KEY[campaign.status])}
                  </span>
                  <span>{formatRelative(campaign.updatedAt)}</span>
                </div>
                <h3>
                  <Link to={url} state={listState}>
                    {campaign.name}
                  </Link>
                </h3>
                {campaign.description && <p className="beta-muted">{campaign.description}</p>}
              </div>
              <div className="beta-campaign-meta">
                {counts && (
                  <>
                    <span>
                      <ListChecks size={16} aria-hidden />
                      {t('beta.admin.scenarioCount', { count: counts.scenarios })}
                    </span>
                    <span>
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

      {(page > 1 || hasNext) && (
        <div className="recipe-tools">
          <div className="recipe-pages">
            <button type="button" disabled={loading || page === 1} onClick={() => navigatePage(page - 1)}>
              {t('beta.recipe.previous')}
            </button>
            <span>{page}</span>
            <button type="button" disabled={loading || !hasNext} onClick={() => navigatePage(page + 1)}>
              {t('beta.recipe.next')}
            </button>
          </div>
        </div>
      )}
      {creating && canCreate && (
        <CampaignCreateModal
          onClose={() => setCreating(false)}
          onCreated={() => {
            navigatePage(1, 'all')
            setCreating(false)
          }}
        />
      )}
    </div>
  )
}

interface ModalProps {
  onClose: () => void
  onCreated: (campaign: BetaCampaign) => void
}

function CampaignCreateModal({ onClose, onCreated }: ModalProps) {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [projects, setProjects] = useState<DevProject[]>([])
  const [devProject, setDevProject] = useState('')
  const [targetUrl, setTargetUrl] = useState('')
  const [description, setDescription] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    listDevProjects()
      .then(({ projects }) => {
        if (!active) return
        setProjects(projects)
        setDevProject(projects[0]?._id ?? '')
        if (!projects.length) setError(translate('beta.admin.noProjects'))
      })
      .catch(() => {
        if (active) setError(translate('beta.admin.projectsFailed'))
      })
    return () => {
      active = false
    }
  }, [])

  async function submit() {
    setSaving(true)
    setError(null)
    try {
      const { campaign } = await createCampaign({
        devProject,
        name,
        description,
        targetUrl: targetUrl || undefined,
        endsAt: endsAt || undefined,
      })
      onCreated(campaign)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('beta.admin.createFailed'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose()
      }}
      title={t('beta.admin.createTitle')}
      closeOnBackdrop={false}
      bodyClassName="beta-modal-form"
      onSubmit={() => void submit()}
      footer={
        <>
          <button type="button" className="beta-btn" onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="beta-btn beta-btn-primary" disabled={saving || !devProject || !name}>
            {saving ? t('beta.admin.creating') : t('beta.admin.create')}
          </button>
        </>
      }
    >
      <label>
        {t('beta.admin.devProject')}
        <select value={devProject} onChange={(event) => setDevProject(event.target.value)} required>
          <option value="">{t('beta.admin.choose')}</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.key} — {project.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('beta.admin.name')}
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('beta.admin.namePlaceholder')}
          required
        />
      </label>
      <label>
        {t('beta.admin.targetUrl')}
        <input
          value={targetUrl}
          onChange={(event) => setTargetUrl(event.target.value)}
          placeholder={t('beta.admin.targetUrlPlaceholder')}
        />
      </label>
      <label>
        {t('beta.admin.testersShouldKnow')}
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} />
      </label>
      <label>
        {t('beta.admin.endsAt')}
        <input
          type="date"
          value={endsAt}
          onChange={(event) => setEndsAt(event.target.value)}
          aria-describedby="beta-ends-at-hint"
        />
      </label>
      <p id="beta-ends-at-hint" className="beta-muted beta-hint">
        {t('beta.admin.endsAtHint')}
      </p>

      {error && (
        <p className="beta-error" role="alert">
          {error}
        </p>
      )}
    </Modal>
  )
}
