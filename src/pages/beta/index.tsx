import AccountCard from './AccountCard'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ExternalLink, MessageSquare } from 'lucide-react'
import {
  addComment,
  listComments,
  loadSession,
  type TesterComment,
  type TesterRun,
  type TesterSession,
} from '../../services/betaTester'
import { useI18n } from '../../context/I18nContext'
import { translate } from '../../i18n'
import { formatDate } from '../../i18n/format'
import SEO from '../../components/SEO'
import ScenarioCard from './ScenarioCard'
import ScenarioTable from './ScenarioTable'
import { personalProgress, suggestScenario } from './guide'
import { useRecipe } from './useRecipe'
import { readProgress } from './progress'
import './BetaTester.css'
import NewTabHint from '../../components/ui/NewTabHint'

export default function BetaTesterSpace() {
  const { token } = useParams<{ token: string }>()
  return <CampaignSession key={token} token={token} />
}

function CampaignSession({ token }: { token?: string }) {
  const { t } = useI18n()
  const [session, setSession] = useState<TesterSession | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const [checkedByScenario, setCheckedByScenario] = useState<Record<string, number[]>>({})

  const submitted = useRef<string | null>(null)
  const reload = useCallback(
    (scenarioId?: string) => {
      if (!token) return
      return loadSession(token)
        .then((loaded) => {
          submitted.current = scenarioId ?? null
          if (!scenarioId) {
            const checked = Object.fromEntries(
              loaded.scenarios.map((s) => [s._id, readProgress(loaded.tester.name, s._id).checked]),
            )
            const mine = Object.fromEntries(loaded.runs.filter((run) => run.mine).map((run) => [run.scenario, run]))
            setCheckedByScenario(checked)
            setOpenId(suggestScenario(loaded.scenarios, mine, checked)?._id ?? null)
          } else {
            const checked = readProgress(loaded.tester.name, scenarioId).checked
            setCheckedByScenario((previous) => ({ ...previous, [scenarioId]: checked }))
          }
          setSession(loaded)
          setError(null)
        })
        .catch(() => {
          // Le serveur répond la même chose pour un lien inconnu, révoqué ou
          // périmé : on reprend ce message unique, sans en dire plus.
          setError(translate('beta.tester.linkInvalid'))
        })
    },
    [token],
  )

  useEffect(() => {
    void reload()
  }, [reload])

  const runsByScenario = useMemo(() => {
    const map = new Map<string, { mine?: TesterRun; others: TesterRun[] }>()
    for (const run of session?.runs ?? []) {
      const entry = map.get(run.scenario) ?? { others: [] }
      if (run.mine) entry.mine = run
      else entry.others.push(run)
      map.set(run.scenario, entry)
    }
    return map
  }, [session])

  const myRuns = useMemo(
    () => Object.fromEntries(Array.from(runsByScenario, ([id, entry]) => [id, entry.mine])),
    [runsByScenario],
  )
  const ranks = useMemo(
    () => Object.fromEntries((session?.scenarios ?? []).map((s, index) => [s._id, index + 1])),
    [session],
  )
  const { controls, rows, filtered } = useRecipe(session?.scenarios ?? [], {
    personal: (s) => runsByScenario.get(s._id)?.mine,
    focusId: openId,
  })

  const guidePanel = useRef<HTMLElement>(null)
  const focusRequest = useRef<string | null>(null)
  // Laisser useRecipe rejoindre la page demandée à l’ouverture. Ensuite,
  // une ligne masquée par la navigation redevient éligible au guide.
  const [lastOpen, setLastOpen] = useState<string | null>(null)
  if (lastOpen !== openId) setLastOpen(openId)
  else if (openId && !rows.some((s) => s._id === openId)) setOpenId(null)

  useEffect(() => {
    if (submitted.current && !openId && !rows.some((s) => s._id === submitted.current)) {
      guidePanel.current?.focus()
    }
    submitted.current = null
  }, [session, rows, openId])

  useEffect(() => {
    const requested = focusRequest.current
    if (!requested || !rows.some((s) => s._id === requested)) return
    const button = document.getElementById('bt-toggle-' + requested)
    button?.focus({ preventScroll: true })
    button?.scrollIntoView?.({ block: 'center' })
    focusRequest.current = null
  }, [rows])

  // La page est atteignable sans compte : on la tient hors des moteurs de
  // recherche, quel que soit l'état de chargement.
  const seo = <SEO title={t('beta.tester.seoTitle')} description={t('beta.tester.seoDescription')} noindex />

  if (!session && !error && token)
    return (
      <main className="bt-shell">
        {seo}
        <p>{t('beta.shared.loading')}</p>
      </main>
    )
  if (error) {
    return (
      <main className="bt-shell">
        {seo}
        <div className="bt-gate">
          <h1>{t('beta.tester.gateTitle')}</h1>
          <p>{error}</p>
        </div>
      </main>
    )
  }
  if (!session || !token) return null

  const { executed: tested, blocked } = personalProgress(session.scenarios, myRuns)
  const next = suggestScenario(filtered, myRuns, checkedByScenario, openId)
  const guide = next ? (
    <button
      className="bt-btn"
      type="button"
      onClick={() => {
        setOpenId(next._id)
        focusRequest.current = next._id
      }}
    >
      {t('beta.tester.next', { title: next.title })}
    </button>
  ) : (
    <span className="bt-hint">{t('beta.tester.noNext')}</span>
  )
  const total = session.scenarios.length
  const myFindings = session.runs.filter((run) => run.mine && run.verdict !== 'WORKS')

  return (
    <main className="bt-shell">
      {seo}
      <header className="bt-header">
        <p className="bt-hello">{t('beta.tester.hello', { name: session.tester.name })}</p>
        <h1>{session.campaign.name}</h1>
        {session.campaign.description && <p className="bt-desc">{session.campaign.description}</p>}

        <div className="bt-header-row">
          {session.campaign.targetUrl && (
            <a className="bt-btn bt-btn-primary" href={session.campaign.targetUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={14} aria-hidden /> {t('beta.tester.openSite')}
              <NewTabHint />
            </a>
          )}
          <div className="bt-progress" role="status">
            <span className="bt-progress-count">
              {tested} / {total}
            </span>
            <span className="bt-hint">{t('beta.tester.testedLabel')}</span>
            <span className="bt-hint">{t('beta.tester.blockedCount', { count: blocked })}</span>
            <div className="bt-progress-bar" aria-hidden>
              <span style={{ width: total === 0 ? '0%' : `${Math.round((tested / total) * 100)}%` }} />
            </div>
          </div>
        </div>

        {session.campaign.endsAt && (
          <p className="bt-hint">
            {t('beta.tester.endsOn', {
              date: formatDate(session.campaign.endsAt, { day: 'numeric', month: 'long' }),
            })}
          </p>
        )}
      </header>

      {!!session.accounts?.length && (
        <section>
          <h2>{t('beta.accounts.title')}</h2>
          {session.accounts.map((account, index) => (
            <AccountCard key={index} account={account} />
          ))}
        </section>
      )}
      {session.scenarios.length === 0 && <p className="bt-desc">{t('beta.tester.nothingToTest')}</p>}

      {total > 0 && controls}
      {total > 0 && (
        <section ref={guidePanel} tabIndex={-1} className="bt-card" aria-live="polite">
          <h2>{t('beta.tester.guide')}</h2>
          {guide}
        </section>
      )}
      {rows.length > 0 && (
        <ScenarioTable
          scenarios={rows}
          ranks={ranks}
          myRuns={myRuns}
          checkedByScenario={checkedByScenario}
          openId={openId}
          onToggle={(id) => setOpenId((current) => (current === id ? null : id))}
          renderDetail={(scenario) => {
            const entry = runsByScenario.get(scenario._id)
            return (
              <>
                <ScenarioCard
                  token={token}
                  testerKey={session.tester.name}
                  testedUrl={session.campaign.targetUrl}
                  scenario={scenario}
                  myRun={entry?.mine}
                  othersRuns={entry?.others ?? []}
                  onSubmitted={() => void reload(scenario._id)}
                  onProgress={(id, checked) => setCheckedByScenario((c) => ({ ...c, [id]: checked }))}
                />
                {entry?.mine && guide}
                {/* Après une revalidation réussie, le fil quitte la liste des signalements. */}
                {entry?.mine?.verdict === 'WORKS' && (
                  <Thread token={token} run={entry.mine} fallbackTitle={scenario.title} />
                )}
              </>
            )
          }}
        />
      )}

      {myFindings.length > 0 && (
        <section className="bt-card">
          <h2>{t('beta.tester.findingsHeading')}</h2>
          {myFindings.map((run) => (
            <Thread key={run._id} token={token} run={run} />
          ))}
        </section>
      )}
    </main>
  )
}

function Thread({ token, run, fallbackTitle }: { token: string; run: TesterRun; fallbackTitle?: string }) {
  const { t } = useI18n()
  const [comments, setComments] = useState<TesterComment[] | null>(null)
  const [draft, setDraft] = useState('')

  const load = useCallback(async () => {
    const { comments: loaded } = await listComments(token, run._id)
    setComments(loaded)
  }, [token, run._id])

  return (
    <article className="bt-thread">
      <header>
        <strong>{run.title || fallbackTitle || t('beta.tester.untitledFinding')}</strong>
        {run.status === 'FIXED' && <span className="bt-badge bt-badge-ok">{t('beta.shared.toRecheck')}</span>}
        {run.status === 'ACKNOWLEDGED' && <span className="bt-badge">{t('beta.shared.acknowledged')}</span>}
        {run.status === 'REJECTED' && <span className="bt-badge">{t('beta.tester.dismissed')}</span>}
      </header>

      {comments === null ? (
        <button type="button" className="bt-btn bt-btn-small" onClick={() => void load()}>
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
              await addComment(token, run._id, draft)
              setDraft('')
              await load()
            }}
          >
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={2}
              placeholder={t('beta.tester.addDetailPlaceholder')}
              aria-label={t('beta.tester.messageAria')}
            />
            <button type="submit" className="bt-btn bt-btn-small" disabled={!draft.trim()}>
              {t('beta.shared.send')}
            </button>
          </form>
        </>
      )}
    </article>
  )
}
