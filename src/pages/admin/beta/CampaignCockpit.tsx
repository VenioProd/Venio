import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import { confirmDialog } from '../../../components/ui/dialogs'
import type { RecipeSelection } from '../../beta/useRecipe'
import Readiness from './Readiness'
import Regression from './Regression'
import AccountsPanel from './AccountsPanel'
import Modal from '../../../components/ui/Modal'
import PageHeader from '../../../components/admin/ui/PageHeader'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, FileDown, Play, Square, ExternalLink } from 'lucide-react'
import {
  campaignReportUrl,
  getCampaign,
  listRuns,
  updateCampaign,
  type BetaRun,
  type CampaignDetail,
} from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate, type MessageKey } from '../../../i18n'
import CoverageGrid from './CoverageGrid'
import FindingsQueue from './FindingsQueue'
import ScenarioPanel from './ScenarioPanel'
import TesterPanel from './TesterPanel'
import NewTabHint from '../../../components/ui/NewTabHint'
import { formatDateTime } from '../../../i18n/format'
import { STATUS_LABEL_KEY } from './helpers'
import './Beta.css'
import '../Production.css'

type Tab = 'ready' | 'regression' | 'coverage' | 'findings' | 'scenarios' | 'testers' | 'accounts'

const TABS: Array<{ id: Tab; labelKey: MessageKey }> = [
  { id: 'ready', labelKey: 'beta.recipe.ready' },
  { id: 'findings', labelKey: 'beta.cockpit.tabFindings' },
  { id: 'scenarios', labelKey: 'beta.cockpit.tabScenarios' },
  { id: 'coverage', labelKey: 'beta.cockpit.tabCoverage' },
  { id: 'regression', labelKey: 'beta.recipe.regression' },
  { id: 'accounts', labelKey: 'beta.accounts.title' },
  { id: 'testers', labelKey: 'beta.cockpit.tabTesters' },
]

export default function CampaignCockpit() {
  const { campaignId } = useParams<{ campaignId: string }>()
  return campaignId ? <CampaignView key={campaignId} campaignId={campaignId} /> : null
}

function CampaignView({ campaignId }: { campaignId: string }) {
  const { t } = useI18n()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_BETA)
  const [detail, setDetail] = useState<CampaignDetail | null>(null)
  const [runs, setRuns] = useState<BetaRun[]>([])
  const [selection, setSelection] = useState<RecipeSelection>()
  const panel = useRef<HTMLDivElement>(null)
  function inspect(label: string, ids: string[]) {
    setSelection({ label, ids: new Set(ids) })
    setTab('scenarios')
  }
  const { state } = useLocation()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>(() => {
    const action = state?.recipeAction
    return action === 'findings' || action === 'testers' || action === 'scenarios' ? action : 'ready'
  })
  useEffect(() => {
    if (!selection || tab !== 'scenarios') return
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView?.({ block: 'start' })
  }, [selection, tab])
  const drafts = useRef(new Set<string>())
  const trackDraft = useCallback((id: string, dirty: boolean) => {
    if (dirty) drafts.current.add(id)
    else drafts.current.delete(id)
  }, [])
  function confirmDiscard() {
    return confirmDialog({
      title: t('shell.unsaved.title'),
      message: t('shell.unsaved.message'),
      confirmLabel: t('shell.unsaved.leave'),
      cancelLabel: t('shell.unsaved.stay'),
      variant: 'warning',
    })
  }
  function leaveDraft(proceed: () => void) {
    if (!drafts.current.size) return proceed()
    void confirmDiscard().then((ok) => {
      if (ok) proceed()
    })
  }
  function switchTab(next: Tab) {
    if (tab === next && !selection) return
    leaveDraft(() => {
      setSelection(undefined)
      setTab(next)
    })
  }
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [renewing, setRenewing] = useState(state?.recipeAction === 'deadline')
  const [end, setEnd] = useState('')
  const [saving, setSaving] = useState(false)
  const [statusError, setStatusError] = useState('')
  // Garder les panneaux montés pendant les actualisations, notamment le lien d’invitation.
  const load = useCallback(
    () =>
      Promise.all([getCampaign(campaignId), listRuns(campaignId)]).then(
        ([result, feedback]) => {
          setError(null)
          setDetail(result)
          setRuns(feedback.runs)
          setLoading(false)
        },
        (err: unknown) => {
          setError(err instanceof Error ? err.message : translate('beta.admin.loadFailed'))
          setLoading(false)
        },
      ),
    [campaignId],
  )

  useEffect(() => {
    void load()
  }, [load])

  const [now, setNow] = useState(Date.now)
  const deadline = detail?.campaign.endsAt ? Date.parse(detail.campaign.endsAt) : null
  const expired = deadline !== null && deadline <= now
  useEffect(() => {
    if (deadline === null || expired) return
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(deadline - Date.now(), 2_147_483_647))
    return () => window.clearTimeout(timer)
  }, [deadline, expired, now])

  async function changeStatus(status: 'RUNNING' | 'CLOSED', endsAt?: string | null) {
    if (!detail || saving || !canManage) return
    if (
      status === 'CLOSED' &&
      !(await confirmDialog({
        title: t('beta.cockpit.close'),
        message: t('beta.cockpit.confirmClose'),
        confirmLabel: t('beta.cockpit.close'),
        cancelLabel: t('common.cancel'),
        variant: 'warning',
      }))
    )
      return
    setStatusError('')
    if (endsAt && !(Date.parse(endsAt) > Date.now())) {
      setStatusError(t('beta.cockpit.futureEnd'))
      return
    }
    setSaving(true)
    try {
      const { campaign } = await updateCampaign(detail.campaign._id, {
        status,
        ...(endsAt === undefined ? {} : { endsAt }),
      })
      setDetail((current) => (current ? { ...current, campaign } : current))
      setRenewing(false)
      setEnd('')
    } catch {
      setStatusError(t('beta.cockpit.statusFailed'))
    } finally {
      setSaving(false)
    }
  }

  const backState = {
    recipeFilter: state?.recipeFilter,
    recipePage: state?.recipePage,
    recipeOptions: state?.recipeOptions,
  }
  const back = (
    <Link
      to="/admin/dev/recette"
      state={backState}
      className="beta-back"
      aria-label={t('beta.cockpit.backAria')}
      onClick={(event) => {
        if (!drafts.current.size || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        leaveDraft(() => navigate('/admin/dev/recette', { state: backState }))
      }}
    >
      <ArrowLeft size={16} aria-hidden />
      {t('beta.admin.title')}
    </Link>
  )
  if (loading) return <p className="beta-muted beta-workspace">{t('beta.shared.loading')}</p>
  const failure = error && (
    <div role="alert" className="beta-error">
      {error}{' '}
      <button type="button" className="beta-btn" onClick={() => void load()}>
        {t('devA.common.retry')}
      </button>
    </div>
  )
  if (error && !detail)
    return (
      <div className="beta-workspace">
        {back}
        {failure}
      </div>
    )
  if (!detail) return null

  const { campaign, scenarios, testers, coverage } = detail
  const openFindings = runs.filter(
    (run) => run.verdict !== 'WORKS' && (run.status === 'OPEN' || run.status === 'ACKNOWLEDGED'),
  ).length

  return (
    <div className="beta-workspace production-page production-beta-detail">
      <PageHeader
        eyebrow={
          <>
            {back}
            {typeof campaign.devProject === 'object' && campaign.devProject && (
              <strong>{campaign.devProject.key}</strong>
            )}
            {expired && campaign.status === 'RUNNING' ? (
              <span className="beta-chip beta-chip-warn">{t('beta.recipe.expired')}</span>
            ) : (
              <span className={`beta-status beta-status-${campaign.status.toLowerCase()}`}>
                {t(STATUS_LABEL_KEY[campaign.status])}
              </span>
            )}
            {campaign.endsAt && campaign.status !== 'CLOSED' && (
              <time dateTime={campaign.endsAt}>
                {t('beta.admin.deadline', { date: formatDateTime(campaign.endsAt) })}
              </time>
            )}
          </>
        }
        title={campaign.name}
        subtitle={
          campaign.targetUrl && (
            <a className="beta-muted" href={campaign.targetUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={13} aria-hidden /> {campaign.targetUrl}
              <NewTabHint />
            </a>
          )
        }
        actions={
          <div className="beta-header-actions">
            <a className="beta-btn" href={campaignReportUrl(campaign._id)}>
              <FileDown size={14} aria-hidden /> {t('beta.cockpit.report')}
            </a>
            {canManage && expired && (
              <button
                type="button"
                className="beta-btn beta-btn-primary"
                disabled={saving}
                onClick={() => {
                  setStatusError('')
                  setRenewing(true)
                }}
              >
                {t('beta.cockpit.renew')}
              </button>
            )}
            {canManage && (!expired || campaign.status === 'RUNNING') && (
              <button
                type="button"
                className={campaign.status === 'RUNNING' ? 'beta-btn beta-btn-ghost' : 'beta-btn beta-btn-primary'}
                disabled={saving}
                onClick={() => void changeStatus(campaign.status === 'RUNNING' ? 'CLOSED' : 'RUNNING')}
              >
                {campaign.status === 'RUNNING' ? (
                  <>
                    <Square size={14} aria-hidden /> {t('beta.cockpit.close')}
                  </>
                ) : (
                  <>
                    <Play size={14} aria-hidden /> {t('beta.cockpit.open')}
                  </>
                )}
              </button>
            )}
          </div>
        }
      />

      {failure}
      {campaign.description && (
        <details className="beta-instructions">
          <summary>{t('beta.admin.testersShouldKnow')}</summary>
          <p>{campaign.description}</p>
        </details>
      )}

      {renewing && expired && canManage && (
        <Modal
          open
          title={t('beta.cockpit.renew')}
          bodyClassName="beta-modal-form"
          onClose={() => {
            if (!saving) {
              setRenewing(false)
              setStatusError('')
            }
          }}
          onSubmit={() => void changeStatus('RUNNING', end ? new Date(end).toISOString() : null)}
          footer={
            <>
              <button
                type="button"
                className="beta-btn"
                disabled={saving}
                onClick={() => {
                  setRenewing(false)
                  setStatusError('')
                }}
              >
                {t('common.cancel')}
              </button>
              <button type="submit" className="beta-btn beta-btn-primary" disabled={saving}>
                {t('beta.cockpit.open')}
              </button>
            </>
          }
        >
          <label>
            {t('beta.admin.endsAt')}
            <input type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
          <p>{t('beta.cockpit.expiryHint')}</p>
          {statusError && (
            <p role="alert" className="beta-error">
              {statusError}
            </p>
          )}
        </Modal>
      )}
      {(!renewing || !expired) && statusError && (
        <p role="alert" className="beta-error">
          {statusError}
        </p>
      )}
      {expired && <p className="beta-banner">{t('beta.cockpit.expired')}</p>}
      {!expired && campaign.status !== 'RUNNING' && (
        <p className="beta-banner">
          {campaign.status === 'DRAFT' ? t('beta.cockpit.draftBanner') : t('beta.cockpit.closedBanner')}
        </p>
      )}

      <nav className="beta-tabs" aria-label={t('beta.cockpit.sectionsAria')}>
        {TABS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className={`beta-tab${tab === entry.id ? ' active' : ''}`}
            onClick={() => void switchTab(entry.id)}
            aria-label={
              entry.id === 'findings' && openFindings > 0 ? t(entry.labelKey) + ' ' + openFindings : undefined
            }
            aria-pressed={tab === entry.id}
          >
            {t(entry.labelKey)}
            {entry.id === 'findings' && openFindings > 0 && <span className="beta-tab-count">{openFindings}</span>}
          </button>
        ))}
        <select
          aria-label={t('beta.cockpit.sectionsAria')}
          value={TABS.slice(3).some((entry) => entry.id === tab) ? tab : ''}
          onChange={(event) => void switchTab(event.target.value as Tab)}
        >
          <option value="" disabled>
            {t('beta.cockpit.more')}
          </option>
          {TABS.slice(3).map((entry) => (
            <option key={entry.id} value={entry.id}>
              {t(entry.labelKey)}
            </option>
          ))}
        </select>
      </nav>

      <div className="beta-panel" ref={panel} tabIndex={-1}>
        {tab === 'ready' && (
          <Readiness
            onInspect={inspect}
            scenarios={scenarios}
            runs={runs}
            openFindings={openFindings}
            onFindings={() => void switchTab('findings')}
            onScenarios={canManage || scenarios.length ? () => void switchTab('scenarios') : undefined}
          />
        )}
        {tab === 'regression' && <Regression key={campaign._id} campaign={campaign} scenarios={scenarios} />}
        {tab === 'coverage' && <CoverageGrid scenarios={scenarios} testers={testers} coverage={coverage} />}
        {tab === 'findings' && (
          <FindingsQueue
            trackDraft={trackDraft}
            leaveDraft={leaveDraft}
            canManage={canManage}
            runs={runs}
            onChanged={load}
          />
        )}
        {tab === 'scenarios' && (
          <ScenarioPanel
            canManage={canManage}
            key={selection ? 'selected' : 'all'}
            initialSelection={selection}
            trackDraft={trackDraft}
            campaignId={campaign._id}
            scenarios={scenarios}
            onChanged={load}
          />
        )}
        {tab === 'accounts' && <AccountsPanel key={campaign._id} campaign={campaign} />}
        {tab === 'testers' && (
          <TesterPanel canManage={canManage} campaignId={campaign._id} testers={testers} onChanged={load} />
        )}
      </div>
    </div>
  )
}
