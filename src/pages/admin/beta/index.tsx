import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import PageHeader from '../../../components/admin/ui/PageHeader'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Plus, Users } from 'lucide-react'
import { listDevProjects, type DevProject } from '../../../services/dev'
import { createCampaign, listCampaigns, type BetaCampaign, type BetaCampaignStatus } from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate, type MessageKey } from '../../../i18n'
import { formatRelative } from './helpers'
import Modal from '../../../components/ui/Modal'
import './Beta.css'
import '../../beta/Recipe.css'
import '../Production.css'

const STATUS_LABEL_KEY = {
  DRAFT: 'beta.admin.statusDraft',
  RUNNING: 'beta.admin.statusRunning',
  CLOSED: 'beta.admin.statusClosed',
} as const satisfies Record<BetaCampaignStatus, MessageKey>

const FILTERS: Array<{ id: 'all' | BetaCampaignStatus; labelKey: MessageKey }> = [
  { id: 'all', labelKey: 'beta.admin.filterAll' },
  { id: 'RUNNING', labelKey: 'beta.admin.filterRunning' },
  { id: 'DRAFT', labelKey: 'beta.admin.filterDraft' },
  { id: 'CLOSED', labelKey: 'beta.admin.filterClosed' },
]

export default function BetaWorkspace() {
  const { t } = useI18n()
  const { user } = useAuth()
  const canCreate = hasPermission(user, PERMISSIONS.MANAGE_BETA) && hasPermission(user, PERMISSIONS.VIEW_DEV)
  const [campaigns, setCampaigns] = useState<BetaCampaign[]>([])
  const [filter, setFilter] = useState<'all' | BetaCampaignStatus>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  const [page, setPage] = useState(1)
  const [hasNext, setHasNext] = useState(false)
  const [asOf, setAsOf] = useState(Date.now)
  const [revision, setRevision] = useState(0)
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
  }, [filter, page, revision])
  function navigatePage(next: number, scope = filter) {
    setHasNext(false)
    setPage(next)
    setFilter(scope)
    setRevision((v) => v + 1)
    setLoading(true)
    setError(null)
  }
  const visible = loading || error ? [] : campaigns

  return (
    <div className="beta-workspace production-page production-list">
      <div className="production-header">
        <PageHeader
          eyebrow={t('shell.navItem.dev')}
          title={t('beta.admin.title')}
          actions={
            canCreate && (
              <button type="button" className="beta-btn beta-btn-primary" onClick={() => setCreating(true)}>
                <Plus size={14} aria-hidden /> {t('beta.admin.newCampaign')}
              </button>
            )
          }
        />
      </div>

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
          return (
            <li key={campaign._id}>
              <Link to={`/admin/beta/campaigns/${campaign._id}`} className="beta-campaign-card">
                <div className="beta-campaign-main">
                  <span className={`beta-status beta-status-${campaign.status.toLowerCase()}`}>
                    {t(STATUS_LABEL_KEY[campaign.status])}
                  </span>
                  {campaign.status === 'RUNNING' && campaign.endsAt && Date.parse(campaign.endsAt) <= asOf && (
                    <span className="beta-chip beta-chip-warn">{t('beta.recipe.expired')}</span>
                  )}
                  <h2>{campaign.name}</h2>
                  {campaign.description && <p className="beta-muted">{campaign.description}</p>}
                </div>
                <div className="beta-campaign-meta">
                  {project && <span className="beta-chip">{project.key}</span>}
                  <span className="beta-muted">
                    <Users size={12} aria-hidden /> {campaign.counts?.testers ?? 0}
                  </span>
                  <span className="beta-muted">
                    {t('beta.admin.scenarioCount', { count: campaign.counts?.scenarios ?? 0 })}
                  </span>
                  {(campaign.counts?.openFindings ?? 0) > 0 && (
                    <span className="beta-chip beta-chip-fail">
                      <AlertTriangle size={12} aria-hidden />{' '}
                      {t('beta.admin.openCount', { count: campaign.counts?.openFindings ?? 0 })}
                    </span>
                  )}
                  <span className="beta-muted">{formatRelative(campaign.updatedAt)}</span>
                </div>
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
