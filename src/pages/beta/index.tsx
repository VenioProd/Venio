import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ExternalLink, KeyRound, ListChecks, MessageSquare, Play } from 'lucide-react'
import {
  addComment,
  listComments,
  loadSession,
  type TesterComment,
  type TesterRun,
  type TesterSession,
} from '../../services/betaTester'
import { useI18n } from '../../context/I18nContext'
import { ApiError } from '../../lib/api'
import { formatDateTime } from '../../i18n/format'
import SEO from '../../components/SEO'
import NewTabHint from '../../components/ui/NewTabHint'
import AccountCard from './AccountCard'
import ScenarioCard from './ScenarioCard'
import ScenarioTable from './ScenarioTable'
import { personalProgress, suggestScenario } from './guide'
import { useRecipe } from './useRecipe'
import { readProgress } from './progress'
import './BetaTester.css'

export default function BetaTesterSpace() {
  const { token } = useParams<{ token: string }>()
  const { t } = useI18n()
  return (
    <main className="bt-shell">
      <SEO title={t('beta.tester.seoTitle')} description={t('beta.tester.seoDescription')} noindex />
      {token && <CampaignSession key={token} token={token} />}
    </main>
  )
}

function CampaignSession({ token }: { token: string }) {
  const { t } = useI18n()
  const [session, setSession] = useState<TesterSession>()
  const [error, setError] = useState<'invalid' | 'network'>()
  const [attempt, retry] = useState(0)
  useEffect(() => {
    let active = true
    loadSession(token)
      .then((data) => {
        if (active) setSession(data)
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof ApiError && err.status === 404 ? 'invalid' : 'network')
      })
    return () => {
      active = false
    }
  }, [token, attempt])
  if (error)
    return (
      <div className="bt-gate" role="alert">
        <h1>{t(error === 'invalid' ? 'beta.tester.gateTitle' : 'beta.tester.unavailable')}</h1>
        {error === 'invalid' ? (
          <p>{t('beta.tester.linkInvalid')}</p>
        ) : (
          <button
            className="bt-btn"
            type="button"
            onClick={() => {
              setError(undefined)
              retry(attempt + 1)
            }}
          >
            {t('devA.common.retry')}
          </button>
        )}
      </div>
    )
  if (!session) return <p role="status">{t('beta.shared.loading')}</p>
  return <Workspace token={token} initial={session} />
}

type View = 'guide' | 'list' | 'feedback'
function Workspace({ token, initial }: { token: string; initial: TesterSession }) {
  const { t } = useI18n()
  const { tester, campaign, scenarios, accounts } = initial
  const [runs, setRuns] = useState(initial.runs)
  const [saved] = useState(() => scenarios.map((s) => ({ id: s._id, ...readProgress(tester.name, s._id) })))
  const [checked, setChecked] = useState<Record<string, number[]>>(() =>
    Object.fromEntries(saved.map((s) => [s.id, s.checked])),
  )
  const myRuns = useMemo(() => Object.fromEntries(runs.filter((r) => r.mine).map((r) => [r.scenario, r])), [runs])
  const byId = useMemo(() => new Map(scenarios.map((s, i) => [s._id, { scenario: s, rank: i + 1 }])), [scenarios])
  const pending = useMemo(() => suggestScenario(scenarios, myRuns, checked), [scenarios, myRuns, checked])
  const [currentId, setCurrentId] = useState<string | undefined>(() => {
    const draft = saved.find(({ id, draft }) => {
      const run = myRuns[id]
      const context = run ? [run._id, run.status, run.verdict].join(':') : undefined
      return draft?.verdict && draft.runContext === context
    })
    return draft?.id ?? pending?._id
  })
  const current = currentId ? byId.get(currentId) : undefined
  const [view, setView] = useState<View>('guide')
  const [lastSent, setLastSent] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [retryRun, setRetryRun] = useState<TesterRun>()
  const [queue, setQueue] = useState<Record<string, File[]>>({})
  const [selection, setSelection] = useState<TesterSession['scenarios']>()
  const { controls, rows, filtered, footer, reset, isFiltered } = useRecipe(scenarios, {
    personal: (s) => myRuns[s._id],
    focusId: currentId,
  })
  // Figer la sélection au départ pour préserver le parcours si les filtres changent.
  const next = suggestScenario(selection ?? scenarios, myRuns, {}, currentId)
  const findings = runs.filter((r) => r.mine && r.verdict !== 'WORKS')
  const { executed, blocked } = personalProgress(scenarios, myRuns)
  const total = scenarios.length
  const toRecheck = scenarios.filter((s) => myRuns[s._id]?.status === 'FIXED').length
  const panel = useRef<HTMLDivElement>(null)
  const shouldFocus = useRef(false)
  useEffect(() => {
    if (!shouldFocus.current) return
    shouldFocus.current = false
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView?.({ block: 'start' })
  }, [view, currentId, lastSent])
  function show(target: View) {
    shouldFocus.current = true
    setView(target)
  }
  function open(id: string, scope?: TesterSession['scenarios']) {
    setSelection(scope)
    setCurrentId(id)
    setLastSent(undefined)
    show('guide')
  }
  function record(run: TesterRun) {
    setRuns((previous) => [...previous.filter((r) => r._id !== run._id), run])
  }
  function finish(run: TesterRun) {
    record(run)
    setChecked((c) => ({ ...c, [run.scenario]: [] }))
    setLastSent(run.scenario)
    setCurrentId(next?._id)
    show('guide')
  }
  return (
    <div className="bt-workspace">
      <header className="bt-header">
        <div className="bt-intro">
          <p className="bt-hello">{t('beta.tester.hello', { name: tester.name })}</p>
          <h1>{campaign.name}</h1>
          {campaign.endsAt && (
            <p className="bt-hint">{t('beta.tester.endsOn', { date: formatDateTime(campaign.endsAt) })}</p>
          )}
        </div>
        {total > 0 && (
          <div className="bt-progress" role="status">
            <span className="bt-progress-count">
              {executed} / {total}
            </span>
            <span>{t('beta.tester.testedLabel', { count: total })}</span>
            <progress value={executed} max={total} aria-label={t('beta.tester.testedLabel', { count: total })} />
            {toRecheck > 0 && <span>{t('beta.tester.recheckCount', { count: toRecheck })}</span>}
            {blocked > 0 && <span>{t('beta.tester.blockedCount', { count: blocked })}</span>}
          </div>
        )}
        <div className="bt-resources">
          {total > 0 && executed + blocked === 0 && <p className="bt-hint bt-start">{t('beta.tester.start')}</p>}
          {campaign.targetUrl && (
            <a className="bt-btn bt-btn-primary" href={campaign.targetUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={16} aria-hidden />
              {t('beta.tester.openSite')}
              <NewTabHint />
            </a>
          )}
          {!!accounts?.length && (
            <details className="bt-accounts">
              <summary>
                <KeyRound size={16} aria-hidden />
                {t('beta.accounts.title')} ({accounts.length})
              </summary>
              {accounts.map((account, index) => (
                <AccountCard key={index} account={account} />
              ))}
            </details>
          )}
          {campaign.description && (
            <details className="bt-instructions">
              <summary>{t('beta.tester.instructions')}</summary>
              <p className="bt-desc">{campaign.description}</p>
            </details>
          )}
        </div>
      </header>
      <div className="bt-main">
        {total > 0 && (
          <nav aria-label={t('beta.tester.navigation')} className="bt-nav">
            {(
              [
                ['guide', Play],
                ['list', ListChecks],
                ['feedback', MessageSquare],
              ] as const
            ).map(([id, Icon]) => (
              <button
                type="button"
                key={id}
                disabled={busy || !!retryRun}
                aria-pressed={view === id}
                onClick={() => {
                  if (view !== id) show(id)
                }}
              >
                <Icon size={16} aria-hidden />
                {t(`beta.tester.${id}`)}
                {id === 'feedback' && findings.length > 0 && <span>{findings.length}</span>}
              </button>
            ))}
          </nav>
        )}
        <div className="bt-panel" ref={panel} tabIndex={-1}>
          {view === 'guide' && (
            <>
              {lastSent && (
                <div className="bt-confirmation" role="status">
                  <CheckCircle2 size={18} aria-hidden />
                  <span>{t('beta.tester.sent', { title: byId.get(lastSent)?.scenario.title ?? '' })}</span>
                  <button type="button" disabled={busy || !!retryRun} onClick={() => open(lastSent, selection)}>
                    {t('beta.tester.edit')}
                  </button>
                </div>
              )}
              {current ? (
                <>
                  {selection && (
                    <div className="bt-scope">
                      {t('beta.tester.filtered')}
                      <button
                        type="button"
                        className="bt-btn bt-btn-small"
                        disabled={busy || !!retryRun}
                        onClick={() => {
                          reset()
                          setSelection(undefined)
                        }}
                      >
                        {t('beta.recipe.clear')}
                      </button>
                    </div>
                  )}
                  <ScenarioCard
                    key={current.scenario._id}
                    scenario={current.scenario}
                    rank={current.rank}
                    total={total}
                    token={token}
                    testerKey={tester.name}
                    testedUrl={campaign.targetUrl}
                    myRun={myRuns[current.scenario._id]}
                    othersRuns={runs.filter((r) => r.scenario === current.scenario._id && !r.mine)}
                    onSubmitted={finish}
                    onRecorded={record}
                    busy={busy}
                    setBusy={setBusy}
                    retryRun={retryRun}
                    setRetryRun={setRetryRun}
                    files={queue[current.scenario._id] ?? []}
                    setFiles={(files) => setQueue((q) => ({ ...q, [current.scenario._id]: files }))}
                    onSkip={next ? () => open(next._id, selection) : undefined}
                    onProgress={(id, values) => setChecked((c) => ({ ...c, [id]: values }))}
                  />
                  {myRuns[current.scenario._id] && (
                    <section className="bt-card">
                      <Thread
                        key={current.scenario._id}
                        token={token}
                        run={myRuns[current.scenario._id]!}
                        fallbackTitle={current.scenario.title}
                      />
                    </section>
                  )}
                </>
              ) : (
                <section className="bt-card bt-finish">
                  <h2>
                    {t(
                      !total
                        ? 'beta.tester.nothingToTest'
                        : pending
                          ? 'beta.tester.selectionDone'
                          : blocked
                            ? 'beta.tester.blockedDone'
                            : 'beta.tester.complete',
                    )}
                  </h2>
                  {pending ? (
                    <button
                      className="bt-btn bt-btn-primary"
                      type="button"
                      onClick={() => {
                        reset()
                        open(pending._id)
                      }}
                    >
                      {t('beta.tester.resume')} <ArrowRight size={16} aria-hidden />
                    </button>
                  ) : (
                    total > 0 && (
                      <>
                        <p>{t('beta.tester.reviewHint')}</p>
                        <button
                          className="bt-btn"
                          type="button"
                          onClick={() => {
                            reset()
                            show('list')
                          }}
                        >
                          {t('beta.tester.review')}
                        </button>
                      </>
                    )
                  )}
                </section>
              )}
            </>
          )}
          {view === 'list' && (
            <section className="bt-card bt-library">
              <h2>{t('beta.tester.all')}</h2>
              {controls}
              {rows.length ? (
                <ScenarioTable
                  scenarios={rows}
                  ranks={Object.fromEntries(rows.map((s) => [s._id, byId.get(s._id)!.rank]))}
                  myRuns={myRuns}
                  checkedByScenario={checked}
                  openId={currentId ?? null}
                  onToggle={(id) => open(id, isFiltered ? filtered : undefined)}
                />
              ) : (
                <p>{t('beta.tester.noMatch')}</p>
              )}
              {footer}
            </section>
          )}
          {view === 'feedback' && (
            <section className="bt-card">
              <h2>{t('beta.tester.findingsHeading')}</h2>
              {!findings.length && <p>{t('beta.tester.noFeedback')}</p>}
              {findings.map((run) => (
                <div key={run._id}>
                  {byId.has(run.scenario) && (
                    <button className="bt-thread-link" type="button" onClick={() => open(run.scenario)}>
                      {byId.get(run.scenario)?.scenario.title} <ArrowRight size={15} aria-hidden />
                    </button>
                  )}
                  <Thread token={token} run={run} />
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
function Thread({ token, run, fallbackTitle }: { token: string; run: TesterRun; fallbackTitle?: string }) {
  const { t } = useI18n()
  const [comments, setComments] = useState<TesterComment[] | null>(null)
  const [draft, setDraft] = useState('')

  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  async function load() {
    setPending(true)
    setFailed(false)
    try {
      const data = await listComments(token, run._id)
      setComments(data.comments)
    } catch {
      setFailed(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <article className="bt-thread">
      <header>
        <strong>{run.title || fallbackTitle || t('beta.tester.untitledFinding')}</strong>
        {run.status === 'FIXED' && <span className="bt-badge bt-badge-ok">{t('beta.shared.toRecheck')}</span>}
        {run.status === 'ACKNOWLEDGED' && <span className="bt-badge">{t('beta.shared.acknowledged')}</span>}
        {run.status === 'REJECTED' && <span className="bt-badge">{t('beta.tester.dismissed')}</span>}
      </header>

      {failed && (
        <p role="alert" className="bt-error">
          {t(comments === null ? 'beta.tester.unavailable' : 'beta.shared.sendFailed')}
        </p>
      )}
      {comments === null ? (
        <button type="button" className="bt-btn bt-btn-small" disabled={pending} onClick={() => void load()}>
          <MessageSquare size={12} aria-hidden /> {t('beta.tester.seeThread')}
        </button>
      ) : (
        <>
          {comments.length === 0 && <p className="bt-hint">{t('beta.tester.noMessages')}</p>}
          {comments.map((comment) => (
            <p key={comment._id} className={`bt-message bt-message-${comment.author}`}>
              <span className="bt-message-author">
                {comment.author === 'me' ? t('beta.tester.authorMe') : t('beta.tester.authorTeam')}
              </span>
              {comment.body}
            </p>
          ))}
          <form
            onSubmit={async (event) => {
              event.preventDefault()
              if (!draft.trim()) return
              setPending(true)
              setFailed(false)
              try {
                const { comment } = await addComment(token, run._id, draft)
                setComments([...comments, comment])
                setDraft('')
              } catch {
                setFailed(true)
              } finally {
                setPending(false)
              }
            }}
          >
            <textarea
              value={draft}
              maxLength={10000}
              disabled={pending}
              onChange={(event) => setDraft(event.target.value)}
              rows={2}
              placeholder={t('beta.tester.addDetailPlaceholder')}
              aria-label={t('beta.tester.messageAria')}
            />
            <button type="submit" className="bt-btn bt-btn-small" disabled={pending || !draft.trim()}>
              {t('beta.shared.send')}
            </button>
          </form>
        </>
      )}
    </article>
  )
}
