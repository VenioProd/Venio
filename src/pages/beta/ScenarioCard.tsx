import { useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircleCheck,
  CircleX,
  ImagePlus,
  Info,
  Lightbulb,
  LockKeyhole,
  ThumbsUp,
  X,
} from 'lucide-react'
import {
  confirmRun,
  screenshotUrl,
  submitVerdict,
  uploadScreenshot,
  type TesterRun,
  type TesterScenario,
} from '../../services/betaTester'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import type { BetaReproducibility, BetaSeverity, BetaVerdict } from '../../services/beta'
import { splitPreconditions, toReadableStep } from './steps'
import { type DraftFeedback, clearScenarioProgress, readProgress, writeChecked, writeDraft } from './progress'

const SEVERITIES: Array<{ id: BetaSeverity; labelKey: MessageKey; hintKey: MessageKey }> = [
  { id: 'BLOCKER', labelKey: 'beta.severity.blocker', hintKey: 'beta.card.severityBlockerHint' },
  { id: 'MAJOR', labelKey: 'beta.card.severityMajor', hintKey: 'beta.card.severityMajorHint' },
  { id: 'MINOR', labelKey: 'beta.severity.minor', hintKey: 'beta.card.severityMinorHint' },
  { id: 'COSMETIC', labelKey: 'beta.severity.cosmetic', hintKey: 'beta.card.severityCosmeticHint' },
]

const REPRODUCIBILITIES: Array<{ id: BetaReproducibility; labelKey: MessageKey }> = [
  { id: 'ALWAYS', labelKey: 'beta.card.reproAlways' },
  { id: 'SOMETIMES', labelKey: 'beta.card.reproSometimes' },
  { id: 'ONCE', labelKey: 'beta.card.reproOnce' },
]

interface Props {
  token: string
  /** Identifie le testeur pour sa progression locale. */
  testerKey: string
  /** URL du site testé, rapportée avec le verdict. */
  testedUrl: string | null
  scenario: TesterScenario
  myRun: TesterRun | undefined
  othersRuns: TesterRun[]
  rank: number
  total: number
  onSubmitted: (run: TesterRun) => void
  onRecorded: (run: TesterRun) => void
  onSkip?: () => void
  busy: boolean
  setBusy: (busy: boolean) => void
  files: File[]
  setFiles: (files: File[]) => void
  retryRun?: TesterRun
  setRetryRun: (run: TesterRun | undefined) => void
  /** Remonte l'avancement des coches pour la vue d'ensemble. */
  onProgress?: (scenarioId: string, checked: number[]) => void
}

/**
 * Une démarche vue par le testeur : les étapes à suivre, les quatre verdicts,
 * et le formulaire minimal qui s'ouvre seulement si quelque chose cloche.
 */
export default function ScenarioCard({
  token,
  testerKey,
  testedUrl,
  scenario,
  myRun,
  othersRuns,
  rank,
  total,
  onSubmitted,
  onRecorded,
  onSkip,
  busy,
  setBusy,
  files,
  setFiles,
  retryRun,
  setRetryRun,
  onProgress,
}: Props) {
  const { t } = useI18n()
  // La saisie en cours survit à un rechargement : une campagne longue se
  // déroule en plusieurs sessions, et repartir de zéro décourage.
  const [saved] = useState(() => readProgress(testerKey, scenario._id))
  const runContext = myRun ? [myRun._id, myRun.status, myRun.verdict].join(':') : undefined
  const draft = saved.draft?.runContext === runContext ? saved.draft : null
  const previous = myRun?.status === 'REJECTED' || myRun?.status === 'FIXED' ? undefined : myRun
  const [checked, setChecked] = useState<Set<number>>(new Set(saved.checked))
  const [verdict, setVerdict] = useState<BetaVerdict | null>(draft ? draft.verdict : (previous?.verdict ?? null))
  const [severity, setSeverity] = useState<BetaSeverity | null>((draft ? draft.severity : previous?.severity) ?? null)
  const [reproducibility, setReproducibility] = useState<BetaReproducibility | null>(
    (draft ? draft.reproducibility : previous?.reproducibility) ?? null,
  )
  const [failedStep, setFailedStep] = useState<number | null>((draft ? draft.failedStep : previous?.failedStep) ?? null)
  const [title, setTitle] = useState(draft?.title ?? previous?.title ?? '')
  const [body, setBody] = useState(draft?.body ?? previous?.body ?? '')
  const shots = myRun?.attachments ?? []
  const [error, setError] = useState<string | null>(null)

  const fileInput = useRef<HTMLInputElement>(null)

  function toggleStep(order: number) {
    const next = new Set(checked)
    if (next.has(order)) next.delete(order)
    else next.add(order)
    setChecked(next)
    writeChecked(testerKey, scenario._id, [...next])
    onProgress?.(scenario._id, [...next])
  }

  /** Mémorise la saisie à chaque frappe, sans rien envoyer au serveur. */
  function rememberDraft(patch: Partial<DraftFeedback>) {
    writeDraft(testerKey, scenario._id, {
      runContext,
      verdict,
      title,
      body,
      severity,
      reproducibility,
      failedStep,
      ...patch,
    })
  }

  function attach(incoming: FileList | File[] | null) {
    if (!incoming?.length || busy || retryRun) return
    const additions = Array.from(incoming)
    if (
      files.length + shots.length + additions.length > 6 ||
      additions.some(
        (f) => !['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(f.type) || f.size > 8 * 1024 * 1024,
      )
    ) {
      setError(t('beta.card.limits'))
      return
    }
    setError(null)
    setFiles([...files, ...additions])
  }

  async function upload(run: TesterRun, remaining: File[]) {
    let updated = run
    for (const [index, file] of remaining.entries()) {
      try {
        updated = { ...updated, attachments: await uploadScreenshot(token, run._id, file) }
      } catch {
        setFiles(remaining.slice(index))
        setRetryRun(updated)
        onRecorded(updated)
        return
      }
    }
    setFiles([])
    setRetryRun(undefined)
    onSubmitted(updated)
  }

  async function send() {
    if (!verdict) return
    setBusy(true)
    setError(null)
    try {
      if (retryRun) return await upload(retryRun, files)
      const { run } = await submitVerdict(
        token,
        scenario._id,
        {
          verdict,
          severity: verdict === 'WORKS' || isBlocked ? null : severity,
          reproducibility: verdict === 'WORKS' || isBlocked ? null : reproducibility,
          failedStep: needsDetail && !isBlocked ? failedStep : null,
          title: needsDetail ? title : (myRun?.title ?? ''),
          body: needsDetail ? body : (myRun?.body ?? ''),
        },
        testedUrl,
      )
      setChecked(new Set())
      clearScenarioProgress(testerKey, scenario._id)
      onProgress?.(scenario._id, [])
      await upload(run, needsDetail ? files : [])
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('beta.shared.sendFailed'))
    } finally {
      setBusy(false)
    }
  }

  const isBlocked = verdict === 'BLOCKED'
  const needsDetail = verdict !== null && verdict !== 'WORKS'

  return (
    <section className="bt-card bt-task">
      <header className="bt-card-head">
        <div>
          <span className="bt-card-id">
            {t('beta.tester.rank', { rank, total })} · {scenario.identifier}
          </span>
          <h2>{scenario.title}</h2>
        </div>
        {previous && !retryRun && <span className="bt-badge">{t('beta.card.alreadyAnswered')}</span>}
        {myRun?.status === 'FIXED' && <span className="bt-badge bt-badge-ok">{t('beta.shared.toRecheck')}</span>}
      </header>

      <fieldset className="bt-inputs" disabled={busy || !!retryRun}>
        {(() => {
          const { intro, conditions } = splitPreconditions(scenario.description ?? '')
          return (
            <>
              {intro && <p className="bt-desc">{intro}</p>}
              {conditions.length > 0 && (
                <ul className="bt-preconditions">
                  {conditions.map((condition) => (
                    <li key={condition}>
                      <Info size={13} aria-hidden />
                      <span>{condition}</span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )
        })()}

        {scenario.steps.length > 0 && (
          <>
            <div className="bt-steps-heading">
              <h3>{t('beta.tester.steps')}</h3>
              <span>{t('beta.tester.checked', { count: checked.size, total: scenario.steps.length })}</span>
            </div>
            <ol className="bt-steps">
              {scenario.steps.map(toReadableStep).map((step) => (
                <li key={step.order}>
                  <label>
                    <input type="checkbox" checked={checked.has(step.order)} onChange={() => toggleStep(step.order)} />
                    <span className="bt-step-text">
                      <strong>{step.instruction}</strong>
                      {step.expected && (
                        <span className="bt-step-expected">
                          <span className="bt-step-label">{t('beta.card.expected')}</span> {step.expected}
                        </span>
                      )}
                      {step.watchOut && (
                        <span className="bt-step-trap">
                          <AlertTriangle size={12} aria-hidden />
                          <span>
                            <span className="bt-step-label">{t('beta.card.trap')}</span> {step.watchOut}
                          </span>
                        </span>
                      )}
                    </span>
                  </label>
                </li>
              ))}
            </ol>
          </>
        )}

        <h3>{t('beta.card.verdictGroup')}</h3>
        <div className="bt-verdicts" role="group" aria-label={t('beta.card.verdictGroup')}>
          <button
            type="button"
            className={`bt-verdict bt-verdict-ok${verdict === 'WORKS' ? ' active' : ''}`}
            onClick={() => {
              setVerdict('WORKS')
              rememberDraft({ verdict: 'WORKS' })
            }}
            aria-pressed={verdict === 'WORKS'}
          >
            <CircleCheck size={18} aria-hidden />
            {t('beta.card.works')}
          </button>
          <button
            type="button"
            className={`bt-verdict bt-verdict-fail${verdict === 'BROKEN' ? ' active' : ''}`}
            onClick={() => {
              setVerdict('BROKEN')
              rememberDraft({ verdict: 'BROKEN' })
            }}
            aria-pressed={verdict === 'BROKEN'}
          >
            <CircleX size={18} aria-hidden />
            {t('beta.card.broken')}
          </button>
          <button
            type="button"
            className={`bt-verdict bt-verdict-warn${verdict === 'TO_OPTIMIZE' ? ' active' : ''}`}
            onClick={() => {
              setVerdict('TO_OPTIMIZE')
              rememberDraft({ verdict: 'TO_OPTIMIZE' })
            }}
            aria-pressed={verdict === 'TO_OPTIMIZE'}
          >
            <Lightbulb size={18} aria-hidden />
            {t('beta.card.toOptimize')}
          </button>
          <button
            type="button"
            className={`bt-verdict bt-verdict-blocked${verdict === 'BLOCKED' ? ' active' : ''}`}
            onClick={() => {
              setVerdict('BLOCKED')
              rememberDraft({ verdict: 'BLOCKED' })
            }}
            aria-pressed={verdict === 'BLOCKED'}
          >
            <LockKeyhole size={18} aria-hidden />
            {t('beta.card.blocked')}
          </button>
        </div>

        {needsDetail && (
          <div className="bt-detail">
            <label>
              {isBlocked
                ? t('beta.card.blockedQuestion')
                : t(verdict === 'TO_OPTIMIZE' ? 'beta.card.suggestion' : 'beta.card.brokenQuestion')}
              <input
                value={title}
                maxLength={200}
                onChange={(event) => {
                  setTitle(event.target.value)
                  rememberDraft({ title: event.target.value })
                }}
                placeholder={
                  isBlocked
                    ? t('beta.card.blockedPlaceholder')
                    : t(verdict === 'TO_OPTIMIZE' ? 'beta.card.suggestionExample' : 'beta.card.brokenPlaceholder')
                }
              />
            </label>

            <label>
              {isBlocked ? t('beta.card.blockedDetail') : t('beta.card.brokenDetail')}
              <textarea
                value={body}
                maxLength={10000}
                onChange={(event) => {
                  setBody(event.target.value)
                  rememberDraft({ body: event.target.value })
                }}
                rows={3}
                placeholder={verdict === 'BROKEN' ? t('beta.card.detailPlaceholder') : undefined}
                onPaste={(event) => {
                  // Coller une capture est le geste naturel juste après l'avoir
                  // prise : on l'accepte au même titre qu'un choix de fichier.
                  const files = Array.from(event.clipboardData.files)
                  if (files.length) {
                    event.preventDefault()
                    attach(files)
                  }
                }}
              />
            </label>

            <div
              className="bt-dropzone"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                attach(event.dataTransfer.files)
              }}
            >
              <button
                type="button"
                className="bt-btn"
                onClick={() => fileInput.current?.click()}
                disabled={files.length + shots.length >= 6}
              >
                <ImagePlus size={14} aria-hidden /> {t('beta.card.addScreenshot')}
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/gif,image/webp"
                hidden
                multiple
                onChange={(event) => {
                  attach(event.target.files)
                  event.target.value = ''
                }}
              />
              <p className="bt-hint">{t('beta.card.dropHint')}</p>
              {files.map((file, i) => (
                <div key={i} className="bt-file">
                  <span>{file.name}</span>
                  <button
                    type="button"
                    className="bt-btn bt-btn-small"
                    aria-label={t('beta.card.remove', { name: file.name })}
                    onClick={() => setFiles(files.filter((_, index) => index !== i))}
                  >
                    <X size={16} aria-hidden />
                  </button>
                </div>
              ))}
            </div>
            {!isBlocked && (
              <details
                className="bt-extra"
                open={
                  verdict === 'BROKEN' ||
                  !!(
                    draft?.severity ||
                    draft?.reproducibility ||
                    draft?.failedStep ||
                    previous?.severity ||
                    previous?.reproducibility ||
                    previous?.failedStep
                  )
                }
              >
                <summary>{t('beta.card.optional')}</summary>
                {!isBlocked && scenario.steps.length > 0 && (
                  <label>
                    {t('beta.card.whichStep')}
                    <select
                      value={failedStep ?? ''}
                      onChange={(event) => {
                        const step = event.target.value ? Number(event.target.value) : null
                        setFailedStep(step)
                        rememberDraft({ failedStep: step })
                      }}
                    >
                      <option value="">{t('beta.card.noParticularStep')}</option>
                      {scenario.steps.map((step) => (
                        <option key={step.order} value={step.order}>
                          {step.order}.{' '}
                          {step.instruction.length > 60 ? `${step.instruction.slice(0, 58)}…` : step.instruction}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {!isBlocked && (
                  <fieldset>
                    <legend>{t('beta.card.howBad')}</legend>
                    <div className="bt-choices">
                      {SEVERITIES.map((entry) => (
                        <button
                          key={entry.id}
                          type="button"
                          className={`bt-choice${severity === entry.id ? ' active' : ''}`}
                          onClick={() => {
                            setSeverity(entry.id)
                            rememberDraft({ severity: entry.id })
                          }}
                          aria-pressed={severity === entry.id}
                        >
                          <strong>{t(entry.labelKey)}</strong>
                          <span>{t(entry.hintKey)}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}

                {!isBlocked && (
                  <fieldset>
                    <legend>{t('beta.card.happens')}</legend>
                    <div className="bt-choices bt-choices-inline">
                      {REPRODUCIBILITIES.map((entry) => (
                        <button
                          key={entry.id}
                          type="button"
                          className={`bt-choice${reproducibility === entry.id ? ' active' : ''}`}
                          onClick={() => {
                            setReproducibility(entry.id)
                            rememberDraft({ reproducibility: entry.id })
                          }}
                          aria-pressed={reproducibility === entry.id}
                        >
                          <strong>{t(entry.labelKey)}</strong>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
              </details>
            )}
          </div>
        )}
      </fieldset>
      {shots.length > 0 && (
        <div className="bt-shots">
          {shots.map((shot) => (
            <img key={shot._id} src={myRun ? screenshotUrl(token, myRun._id, shot._id) : ''} alt={shot.originalName} />
          ))}
        </div>
      )}
      {error && (
        <p className="bt-error" role="alert">
          {error}
        </p>
      )}
      {retryRun ? (
        <div>
          <p className="bt-error" role="alert">
            {t('beta.card.partial')}
          </p>
          <button type="button" className="bt-btn bt-btn-primary" disabled={busy} onClick={send}>
            {t('beta.card.retryFiles')}
          </button>
          <button
            type="button"
            className="bt-btn"
            disabled={busy}
            onClick={() => {
              setFiles([])
              setRetryRun(undefined)
              onSubmitted(retryRun)
            }}
          >
            {t('beta.card.skipFiles')}
          </button>
        </div>
      ) : (
        <>
          {files.length > 0 && !needsDetail && <p className="bt-hint">{t('beta.card.excluded')}</p>}
          <div className="bt-actions">
            {onSkip && (
              <button type="button" className="bt-btn" disabled={busy} onClick={onSkip}>
                {t('beta.tester.skip')}
              </button>
            )}
            <button type="button" className="bt-btn bt-btn-primary bt-send" onClick={send} disabled={!verdict || busy}>
              {busy
                ? t('beta.shared.sending')
                : previous
                  ? t('beta.card.update')
                  : onSkip
                    ? t('beta.tester.sendNext')
                    : t('beta.card.submit')}
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </>
      )}
      {othersRuns.length > 0 && (
        <div className="bt-others">
          <h3>{t('beta.card.alreadyReported')}</h3>
          <ul>
            {othersRuns.map((run) => (
              <li key={run._id}>
                <span className="bt-others-title">{run.title || t('beta.card.reportedFallback')}</span>
                <button
                  type="button"
                  className="bt-btn bt-btn-small"
                  disabled={run.confirmedByMe || busy}
                  onClick={async () => {
                    setBusy(true)
                    setError(null)
                    try {
                      onRecorded((await confirmRun(token, run._id)).run)
                    } catch {
                      setError(t('beta.shared.sendFailed'))
                    } finally {
                      setBusy(false)
                    }
                  }}
                >
                  {run.confirmedByMe ? (
                    <>
                      <Check size={12} aria-hidden /> {t('beta.card.confirmed')}
                    </>
                  ) : (
                    <>
                      <ThumbsUp size={12} aria-hidden /> {t('beta.card.sameIssue')}
                    </>
                  )}
                </button>
                {run.confirmationCount > 0 && (
                  <span className="bt-hint">{t('beta.card.confirmations', { count: run.confirmationCount })}</span>
                )}
                {run.status === 'FIXED' && <span className="bt-badge bt-badge-ok">{t('beta.shared.toRecheck')}</span>}
                {run.status === 'REJECTED' && (
                  <span className="bt-badge">
                    <X size={11} aria-hidden /> {t('beta.tester.dismissed')}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
