import { normalizeSearch } from '../../beta/recipe'
import RecipePager from '../../beta/RecipePager'
import '../../beta/Recipe.css'
import { useEffect, useMemo, useState } from 'react'
import { CheckCheck, ExternalLink, MessageSquare, Ticket, X } from 'lucide-react'
import {
  addRunComment,
  listRunComments,
  promoteRun,
  runAttachmentUrl,
  updateRunStatus,
  type BetaComment,
  type BetaRun,
} from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import {
  REPRODUCIBILITY_LABEL_KEY,
  RUN_STATUS_LABEL_KEY,
  SEVERITY_LABEL_KEY,
  VERDICT_LABEL_KEY,
  describeContext,
  formatRelative,
  verdictTone,
} from './helpers'
import NewTabHint from '../../../components/ui/NewTabHint'

interface Props {
  trackDraft: (id: string, dirty: boolean) => void
  leaveDraft: (proceed: () => void) => void
  canManage: boolean
  runs: BetaRun[]
  onChanged: () => void
}

/**
 * File de tri des retours. L'ordre vient du serveur (gravité, puis nombre de
 * confirmations) : on ne le rejoue pas ici, on l'affiche.
 */
export default function FindingsQueue({ trackDraft, leaveDraft, canManage, runs, onChanged }: Props) {
  const { t } = useI18n()
  const [openId, setOpenId] = useState<string | null>(null)
  const [filters, setFilters] = useState({ query: '', verdict: '', severity: '' })
  const { query, verdict, severity } = filters
  const findings = useMemo(() => runs.filter((run) => run.verdict !== 'WORKS'), [runs])
  const index = useMemo(
    () =>
      new Map(
        findings.map((run) => {
          const scenario = typeof run.scenario === 'object' ? run.scenario : null
          return [
            run._id,
            normalizeSearch(
              [
                run.title,
                run.body,
                scenario?.identifier,
                scenario?.title,
                run.devIssue?.identifier,
                run.devIssue?.title,
              ].join(' '),
            ),
          ]
        }),
      ),
    [findings],
  )

  const open = findings.filter((run) => run.status === 'OPEN' || run.status === 'ACKNOWLEDGED')
  const [onlyOpen, setOnlyOpen] = useState(open.length > 0)
  const [page, setPage] = useState(0)
  const showOpen = onlyOpen && open.length > 0
  const scope = showOpen ? open : findings
  const terms = normalizeSearch(query).split(/\s+/)
  const filtered = scope.filter(
    (run) =>
      (!verdict || run.verdict === verdict) &&
      (!severity || run.severity === severity) &&
      terms.every((term) => index.get(run._id)!.includes(term)),
  )
  function changeFilters(changes: Partial<typeof filters>) {
    leaveDraft(() => {
      setOpenId(null)
      setFilters({ ...filters, ...changes })
      setPage(0)
    })
  }
  const pages = Math.max(1, Math.ceil(filtered.length / 25))
  const current = Math.min(page, pages - 1)
  const rows = filtered.slice(current * 25, current * 25 + 25)
  function changePage(next: number, scope = onlyOpen) {
    leaveDraft(() => {
      setOpenId(null)
      setOnlyOpen(scope)
      setPage(next)
    })
  }
  if (findings.length === 0) {
    return <p className="beta-muted">{t('beta.findings.empty')}</p>
  }

  return (
    <>
      <div className="recipe-tools beta-finding-tools">
        <div className="recipe-fields">
          <input
            type="search"
            aria-label={t('beta.findings.search')}
            placeholder={t('beta.findings.search')}
            value={query}
            onChange={(event) => changeFilters({ query: event.target.value })}
          />
          <select
            aria-label={t('beta.recipe.verdict')}
            value={verdict}
            onChange={(event) => changeFilters({ verdict: event.target.value })}
          >
            <option value="">{t('beta.recipe.verdict')}</option>
            {(['BROKEN', 'BLOCKED', 'TO_OPTIMIZE'] as const).map((value) => (
              <option key={value} value={value}>
                {t(VERDICT_LABEL_KEY[value])}
              </option>
            ))}
          </select>
          <select
            aria-label={t('beta.findings.severity')}
            value={severity}
            onChange={(event) => changeFilters({ severity: event.target.value })}
          >
            <option value="">{t('beta.findings.severity')}</option>
            {(['BLOCKER', 'MAJOR', 'MINOR', 'COSMETIC'] as const).map((value) => (
              <option key={value} value={value}>
                {t(SEVERITY_LABEL_KEY[value])}
              </option>
            ))}
          </select>
          {(query || severity || verdict) && (
            <button type="button" onClick={() => changeFilters({ query: '', verdict: '', severity: '' })}>
              {t('beta.recipe.clear')}
            </button>
          )}
        </div>
        <div className="recipe-pages">
          <span role="status">{t('beta.findings.results', { count: filtered.length, total: scope.length })}</span>
          <button type="button" disabled={!open.length} aria-pressed={showOpen} onClick={() => changePage(0, true)}>
            {t('beta.admin.openCount', { count: open.length })}
          </button>
          <button type="button" aria-pressed={!showOpen} onClick={() => changePage(0, false)}>
            {t('beta.findings.all')} · {findings.length}
          </button>
          <RecipePager current={current} pages={pages} onChange={changePage} />
        </div>
      </div>
      {!filtered.length && <p className="beta-empty">{t('beta.findings.none')}</p>}
      <ul className="beta-findings">
        {rows.map((run) => (
          <li key={run._id} className={`beta-finding beta-finding-${verdictTone(run.verdict)}`}>
            <button
              type="button"
              className="beta-finding-head"
              onClick={() => leaveDraft(() => setOpenId(openId === run._id ? null : run._id))}
              aria-expanded={openId === run._id}
            >
              <span className="beta-finding-title">
                {typeof run.scenario === 'object' && run.scenario && (
                  <span className="beta-scenario-id">{run.scenario.identifier} · </span>
                )}
                {run.title || t(VERDICT_LABEL_KEY[run.verdict])}
              </span>
              <span className="beta-finding-tags">
                {run.title && (
                  <span className={`beta-chip beta-chip-${verdictTone(run.verdict)}`}>
                    {t(VERDICT_LABEL_KEY[run.verdict])}
                  </span>
                )}
                {run.severity && <span className="beta-chip">{t(SEVERITY_LABEL_KEY[run.severity])}</span>}
                <span className={`beta-chip beta-chip-${run.status === 'OPEN' ? 'warn' : 'neutral'}`}>
                  {t(RUN_STATUS_LABEL_KEY[run.status])}
                </span>
                {run.confirmationCount > 0 && (
                  <span className="beta-chip">{t('beta.findings.confirmedBy', { count: run.confirmationCount })}</span>
                )}
                {run.devIssue && <span className="beta-chip beta-chip-link">{run.devIssue.identifier}</span>}
              </span>
            </button>

            {openId === run._id && (
              <FindingDetail trackDraft={trackDraft} canManage={canManage} run={run} onChanged={onChanged} />
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

function FindingDetail({
  trackDraft,
  canManage,
  run,
  onChanged,
}: Omit<Props, 'runs' | 'leaveDraft'> & { run: BetaRun }) {
  const { t } = useI18n()
  const [comments, setComments] = useState<BetaComment[] | null>(null)
  const [draft, setDraft] = useState('')
  const [internal, setInternal] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const dirty = draft.trim().length > 0
  useEffect(() => {
    if (!dirty) return
    trackDraft(run._id, true)
    return () => trackDraft(run._id, false)
  }, [trackDraft, run._id, dirty])

  async function loadComments() {
    setBusy(true)
    setError(null)
    try {
      const { comments: loaded } = await listRunComments(run._id)
      setComments(loaded)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('beta.admin.loadFailed'))
    } finally {
      setBusy(false)
    }
  }

  async function act(action: () => Promise<unknown>) {
    setBusy(true)
    setError(null)
    try {
      await action()
      onChanged()
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('beta.findings.actionFailed'))
    } finally {
      setBusy(false)
    }
  }

  const scenario = typeof run.scenario === 'object' ? run.scenario : null

  return (
    <div className="beta-finding-detail">
      <dl className="beta-finding-facts">
        {scenario && (
          <>
            <dt>{t('beta.shared.scenario')}</dt>
            <dd>
              {scenario.identifier} — {scenario.title}
              {run.failedStep && (
                <span className="beta-muted">{t('beta.findings.failedStep', { step: run.failedStep })}</span>
              )}
            </dd>
          </>
        )}
        <dt>{t('beta.findings.reportedBy')}</dt>
        <dd>
          {run.tester?.name ?? run.user?.name ?? t('beta.shared.team')} · {formatRelative(run.createdAt)}
        </dd>
        {run.reproducibility && (
          <>
            <dt>{t('beta.findings.reproducibility')}</dt>
            <dd>{t(REPRODUCIBILITY_LABEL_KEY[run.reproducibility as keyof typeof REPRODUCIBILITY_LABEL_KEY])}</dd>
          </>
        )}
        {run.context && (
          <>
            <dt>{t('beta.findings.context')}</dt>
            <dd>
              {describeContext(run)}
              {run.context.url && (
                <a href={run.context.url} target="_blank" rel="noreferrer" className="beta-muted">
                  {' '}
                  <ExternalLink size={11} aria-hidden /> {run.context.url}
                  <NewTabHint />
                </a>
              )}
              {run.context.userAgent && <div className="beta-muted beta-ua">{run.context.userAgent}</div>}
            </dd>
          </>
        )}
      </dl>

      {run.body && <p className="beta-finding-body">{run.body}</p>}

      {run.attachments.length > 0 && (
        <div className="beta-shots">
          {run.attachments.map((attachment) => (
            <a key={attachment._id} href={runAttachmentUrl(run._id, attachment._id)} target="_blank" rel="noreferrer">
              <img src={runAttachmentUrl(run._id, attachment._id)} alt={attachment.originalName} loading="lazy" />
              <NewTabHint />
            </a>
          ))}
        </div>
      )}

      {error && (
        <p role="alert" className="beta-error">
          {error}
        </p>
      )}

      <div className="beta-finding-actions">
        {canManage && !run.devIssue && (
          <button
            type="button"
            className="beta-btn beta-btn-primary"
            disabled={busy}
            onClick={() => act(() => promoteRun(run._id))}
          >
            <Ticket size={14} aria-hidden /> {t('beta.findings.openIssue')}
          </button>
        )}
        {canManage && run.status !== 'ACKNOWLEDGED' && (
          <button
            type="button"
            className="beta-btn"
            disabled={busy}
            onClick={() => act(() => updateRunStatus(run._id, 'ACKNOWLEDGED'))}
          >
            <CheckCheck size={14} aria-hidden /> {t('beta.findings.acknowledge')}
          </button>
        )}
        {canManage && run.status !== 'REJECTED' && (
          <button
            type="button"
            className="beta-btn"
            disabled={busy}
            onClick={() => act(() => updateRunStatus(run._id, 'REJECTED'))}
          >
            <X size={14} aria-hidden /> {t('beta.findings.dismiss')}
          </button>
        )}
        {comments === null && (
          <button type="button" className="beta-btn" disabled={busy} onClick={() => void loadComments()}>
            <MessageSquare size={14} aria-hidden /> {t('beta.findings.seeThread')}
          </button>
        )}
      </div>

      {comments !== null && (
        <div className="beta-thread">
          {comments.length === 0 && <p className="beta-muted">{t('beta.findings.nobodyWrote')}</p>}
          {comments.map((comment) => (
            <article key={comment._id} className="beta-message">
              <header>
                <strong>{comment.authorTester?.name ?? comment.authorUser?.name ?? t('beta.shared.team')}</strong>
                <span className="beta-muted">{formatRelative(comment.createdAt)}</span>
                {!comment.visibleToTester && <span className="beta-chip">{t('beta.findings.internalNote')}</span>}
              </header>
              <p>{comment.body}</p>
            </article>
          ))}

          {canManage && (
            <form
              onSubmit={async (event) => {
                event.preventDefault()
                if (busy || !draft.trim()) return
                setBusy(true)
                setError(null)
                try {
                  const { comment } = await addRunComment(run._id, draft, !internal)
                  setComments([...comments, comment])
                  setDraft('')
                  await loadComments()
                } catch (err) {
                  setError(err instanceof Error ? err.message : t('beta.shared.sendFailed'))
                } finally {
                  setBusy(false)
                }
              }}
            >
              <textarea
                aria-label={t('beta.findings.replyPlaceholder')}
                disabled={busy}
                maxLength={10000}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                rows={2}
                placeholder={t('beta.findings.replyPlaceholder')}
              />
              <label className="beta-checkbox">
                <input
                  type="checkbox"
                  disabled={busy}
                  checked={internal}
                  onChange={(event) => setInternal(event.target.checked)}
                />
                {t('beta.findings.internalCheckbox')}
              </label>
              <button type="submit" className="beta-btn beta-btn-primary" disabled={busy || !draft.trim()}>
                {busy ? t('beta.shared.sending') : t('beta.shared.send')}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
