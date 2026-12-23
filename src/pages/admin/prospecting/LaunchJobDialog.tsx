import { useState } from 'react'
import Modal from '../../../components/ui/Modal'
import { useI18n } from '../../../context/I18nContext'
import {
  DEFAULT_MODELS,
  JOB_EFFORTS,
  JOB_ENGINES,
  prospecting,
  SELECTION_MAX,
  type JobEffort,
  type JobEngine,
  type JobType,
  type Niche,
  type ProspectingSettings,
} from '../../../services/prospecting'
import { errorText, Field, workerOnline, WorkerStatus, type Notice } from './shared'

const BATCH_TYPES = ['QUALIFY', 'ENRICH', 'SITE', 'DRAFT'] as const satisfies readonly JobType[]

/** Confie un lot aux agents du Mac mini : une recherche pour une niche, ou un travail sur une sélection. */
export default function LaunchJobDialog({
  target,
  initialType,
  settings,
  onClose,
  onLaunched,
}: {
  target: { niche: Niche } | { prospects: string[] }
  initialType: JobType
  settings?: ProspectingSettings
  onClose: () => void
  onLaunched: (notice: Notice) => void
}) {
  const { t } = useI18n()
  const niche = 'niche' in target ? target.niche : null
  const [type, setType] = useState<JobType>(initialType)
  const [engine, setEngine] = useState<JobEngine>('CLAUDE')
  const [model, setModel] = useState(DEFAULT_MODELS.CLAUDE)
  const [effort, setEffort] = useState<JobEffort>('high')
  const [concurrency, setConcurrency] = useState(4)
  const [limit, setLimit] = useState(niche?.targetCount ?? 30)
  const [chain, setChain] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async () => {
    setBusy(true)
    setError('')
    try {
      const base = { type, engine, model: model.trim(), effort, concurrency }
      const result = await prospecting.createJob(
        'niche' in target
          ? { ...base, niche: target.niche._id, limit, chain }
          : { ...base, prospects: target.prospects },
      )
      onLaunched({
        tone: 'green',
        title: t('prospecting.job.launched', { count: result.total }),
        lines: result.skipped ? [t('prospecting.job.skipped', { count: result.skipped })] : [],
      })
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={niche ? t('prospecting.job.findTitle', { niche: niche.name }) : t('prospecting.job.title')}
      description={
        'prospects' in target ? t('prospecting.selected', { count: target.prospects.length }) : niche?.area || undefined
      }
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      footer={
        <>
          <button type="button" className="crm-ui-btn crm-ui-btn--big" onClick={onClose}>
            {t('prospecting.messages.cancel')}
          </button>
          <button type="submit" className="crm-ui-btn crm-ui-btn--primary crm-ui-btn--big" disabled={busy}>
            {t('prospecting.job.launch')}
          </button>
        </>
      }
    >
      <div className="prospecting-form">
        {!niche && (
          <Field label={t('prospecting.job.type')} hint={t(`prospecting.job.help.${type}`)} wide>
            {(id, hintId) => (
              <select
                id={id}
                aria-describedby={hintId}
                value={type}
                onChange={(event) => setType(event.target.value as JobType)}
              >
                {BATCH_TYPES.map((value) => (
                  <option key={value} value={value}>
                    {t(`prospecting.job.type.${value}`)}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
        {niche && (
          <>
            <p className="prospecting-help">{t('prospecting.job.help.FIND')}</p>
            <Field label={t('prospecting.job.limit')} wide>
              {(id) => (
                <input
                  id={id}
                  type="number"
                  min={1}
                  max={SELECTION_MAX}
                  required
                  value={limit}
                  onChange={(event) => setLimit(event.target.valueAsNumber)}
                />
              )}
            </Field>
          </>
        )}
        <Field label={t('prospecting.job.engine')}>
          {(id) => (
            <select
              id={id}
              value={engine}
              onChange={(event) => {
                const next = event.target.value as JobEngine
                setEngine(next)
                setModel(DEFAULT_MODELS[next])
              }}
            >
              {JOB_ENGINES.map((value) => (
                <option key={value} value={value}>
                  {t(`prospecting.job.engine.${value}`)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label={t('prospecting.job.model')}>
          {(id) => (
            <>
              <input
                id={id}
                list={`${id}-models`}
                required
                pattern="[A-Za-z0-9][A-Za-z0-9.\-]{1,60}"
                value={model}
                onChange={(event) => setModel(event.target.value)}
              />
              <datalist id={`${id}-models`}>
                {(engine === 'CLAUDE' ? ['haiku', 'sonnet', 'opus'] : ['gpt-6.2-sol', 'gpt-6.3-astra']).map((value) => (
                  <option key={value} value={value} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field label={t('prospecting.job.effort')}>
          {(id) => (
            <select id={id} value={effort} onChange={(event) => setEffort(event.target.value as JobEffort)}>
              {JOB_EFFORTS.map((value) => (
                <option key={value} value={value}>
                  {t(`prospecting.job.effort.${value}`)}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label={t('prospecting.job.concurrency')}>
          {(id) => (
            <input
              id={id}
              type="number"
              min={1}
              max={12}
              required
              value={concurrency}
              onChange={(event) => setConcurrency(event.target.valueAsNumber)}
            />
          )}
        </Field>
        {niche && (
          <label className="prospecting-check prospecting-field--wide">
            <input type="checkbox" checked={chain} onChange={(event) => setChain(event.target.checked)} />
            {t('prospecting.job.chain')}
          </label>
        )}
        {settings && (
          <div className="prospecting-field--wide prospecting-help">
            <WorkerStatus settings={settings} />
            {!workerOnline(settings) && <p>{t('prospecting.worker.offlineHint')}</p>}
          </div>
        )}
        {error && (
          <p className="prospecting-error prospecting-field--wide" role="alert">
            {error}
          </p>
        )}
      </div>
    </Modal>
  )
}
