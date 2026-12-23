import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Radar } from 'lucide-react'
import Modal from '../../../components/ui/Modal'
import {
  CrmChip,
  CrmEmpty,
  CrmListRow,
  CrmPageHead,
  CrmSectionHead,
  type CrmTone,
} from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import {
  prospecting,
  SELECTION_MAX,
  type JobStatus,
  type Niche,
  type NicheInput,
  type ProspectingSettings,
  type ProspectJob,
} from '../../../services/prospecting'
import LaunchJobDialog from './LaunchJobDialog'
import NoticeBanner from './NoticeBanner'
import { errorText, Field, formatDate, useOverview, workerOnline, WorkerStatus, type Notice } from './shared'

const JOB_TONES: Record<JobStatus, CrmTone> = {
  QUEUED: 'grey',
  RUNNING: 'blue',
  DONE: 'green',
  FAILED: 'red',
  CANCELLED: 'grey',
}
const EMPTY_NICHE: NicheInput = { name: '', area: '', criteria: '', offer: '', targetCount: 30 }
const REFRESH_MS = 10_000

/** Niches à explorer, lots en cours sur le Mac mini et réglages des messages. */
export default function NichesView() {
  const { t } = useI18n()
  const { overview, error, reload } = useOverview()
  const [jobs, setJobs] = useState<ProspectJob[]>()
  const [notice, setNotice] = useState<Notice | null>(null)
  const [editing, setEditing] = useState<Niche | 'new' | null>(null)
  const [searching, setSearching] = useState<Niche | null>(null)

  const loadJobs = useCallback(
    () =>
      prospecting.jobs().then(
        (data) => setJobs(data.items),
        (err) => setNotice({ tone: 'red', title: errorText(err) }),
      ),
    [],
  )
  useEffect(() => {
    void loadJobs()
  }, [loadJobs])
  const active = jobs?.some((job) => job.status === 'QUEUED' || job.status === 'RUNNING') ?? false
  useEffect(() => {
    if (!active) return
    const timer = setInterval(() => {
      if (document.hidden) return
      void loadJobs()
      void reload()
    }, REFRESH_MS)
    return () => clearInterval(timer)
  }, [active, loadJobs, reload])

  const act = async (action: () => Promise<unknown>) => {
    try {
      await action()
      setNotice(null)
      void loadJobs()
      void reload()
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
    }
  }

  return (
    <div className="prospecting-stack">
      <CrmPageHead
        title={t('prospecting.niches.title')}
        lede={t('prospecting.niches.lede')}
        actions={
          <button type="button" className="crm-ui-btn crm-ui-btn--primary" onClick={() => setEditing('new')}>
            <Plus aria-hidden="true" />
            {t('prospecting.niches.new')}
          </button>
        }
      />
      <NoticeBanner notice={error ? { tone: 'red', title: error } : notice} />
      {!overview && !error && <p role="status">{t('prospecting.loading')}</p>}
      {overview && (
        <section aria-labelledby="prospecting-niches">
          <CrmSectionHead
            id="prospecting-niches"
            title={t('prospecting.niches.section')}
            count={overview.niches.length}
          />
          {overview.niches.length === 0 ? (
            <div className="crm-ui-card">
              <CrmEmpty icon={<Radar size={22} />} title={t('prospecting.niches.empty')}>
                {t('prospecting.niches.emptyHint')}
              </CrmEmpty>
            </div>
          ) : (
            <div className="prospecting-niches">
              {overview.niches.map((niche) => (
                <article key={niche._id} className="crm-ui-card prospecting-niche">
                  <h3>{[niche.name, niche.area].filter(Boolean).join(', ')}</h3>
                  <p>{t('prospecting.niches.stats', { kept: niche.kept, total: niche.total })}</p>
                  {niche.criteria && <p className="prospecting-help">{niche.criteria}</p>}
                  <div className="prospecting-chips">
                    <button
                      type="button"
                      className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--soft"
                      onClick={() => setSearching(niche)}
                    >
                      {t('prospecting.niches.search')}
                    </button>
                    <Link className="crm-ui-btn crm-ui-btn--sm" to={`/admin/crm/prospection?niche=${niche._id}`}>
                      {t('prospecting.niches.see')}
                    </Link>
                    <button
                      type="button"
                      className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--ghost"
                      onClick={() => setEditing(niche)}
                    >
                      {t('prospecting.niches.edit')}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
      <section className="crm-ui-card crm-ui-card--flush" aria-labelledby="prospecting-jobs">
        <CrmSectionHead
          id="prospecting-jobs"
          title={t('prospecting.jobs.section')}
          actions={overview && <WorkerStatus settings={overview.settings} />}
        />
        {overview && active && !workerOnline(overview.settings) && (
          <p className="prospecting-help" style={{ padding: '0 18px 8px' }}>
            {t('prospecting.worker.offlineHint')}
          </p>
        )}
        {jobs?.length === 0 && (
          <p className="prospecting-help" style={{ padding: '0 18px 16px' }}>
            {t('prospecting.jobs.empty')}
          </p>
        )}
        {jobs && jobs.length > 0 && (
          <ul className="crm-ui-list">
            {jobs.map((job) => (
              <CrmListRow
                key={job._id}
                title={<span>{t(`prospecting.job.type.${job.type}`)}</span>}
                meta={[job.niche?.name, formatDate(job.createdAt, true)].filter(Boolean).join(' · ')}
                chips={
                  <>
                    <CrmChip tone={JOB_TONES[job.status]} dot>
                      {t(`prospecting.jobs.status.${job.status}`)}
                    </CrmChip>
                    {job.failedCount > 0 && (
                      <CrmChip tone="red">{t('prospecting.jobs.failures', { count: job.failedCount })}</CrmChip>
                    )}
                  </>
                }
                description={[
                  t('prospecting.jobs.progress', { done: job.doneCount, total: job.total }),
                  t('prospecting.jobs.meta', {
                    model: job.model,
                    effort: t(`prospecting.job.effort.${job.effort}`).toLowerCase(),
                    count: job.concurrency,
                  }),
                  job.error || job.lastFailure,
                ]
                  .filter(Boolean)
                  .join(' · ')}
                actions={
                  (job.status === 'QUEUED' || job.status === 'RUNNING') && (
                    <button
                      type="button"
                      className="crm-ui-btn crm-ui-btn--sm"
                      onClick={() => void act(() => prospecting.cancelJob(job._id))}
                    >
                      {t('prospecting.jobs.cancel')}
                    </button>
                  )
                }
              />
            ))}
          </ul>
        )}
      </section>
      {overview?.canSend && (
        <SettingsForm
          settings={overview.settings}
          onSaved={() => {
            setNotice({ tone: 'green', title: t('prospecting.settings.saved') })
            void reload()
          }}
        />
      )}
      {editing && (
        <NicheDialog
          niche={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            void reload()
          }}
        />
      )}
      {searching && overview && (
        <LaunchJobDialog
          target={{ niche: searching }}
          initialType="FIND"
          settings={overview.settings}
          onClose={() => setSearching(null)}
          onLaunched={(result) => {
            setSearching(null)
            setNotice(result)
            void loadJobs()
          }}
        />
      )}
    </div>
  )
}

function NicheDialog({ niche, onClose, onSaved }: { niche: Niche | null; onClose: () => void; onSaved: () => void }) {
  const { t } = useI18n()
  const [form, setForm] = useState<NicheInput>(() =>
    niche
      ? {
          name: niche.name,
          area: niche.area,
          criteria: niche.criteria,
          offer: niche.offer,
          targetCount: niche.targetCount,
        }
      : EMPTY_NICHE,
  )
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const run = async (action: () => Promise<unknown>) => {
    setBusy(true)
    try {
      await action()
      onSaved()
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }
  return (
    <Modal
      open
      onClose={onClose}
      title={niche ? niche.name : t('prospecting.niches.new')}
      closeOnBackdrop={false}
      onSubmit={(event) => {
        event.preventDefault()
        void run(() => (niche ? prospecting.updateNiche(niche._id, form) : prospecting.createNiche(form)))
      }}
      footer={
        <>
          {niche && (
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--big"
              disabled={busy}
              onClick={() => void run(() => prospecting.updateNiche(niche._id, { archived: true }))}
            >
              {t('prospecting.niches.archive')}
            </button>
          )}
          <button type="submit" className="crm-ui-btn crm-ui-btn--primary crm-ui-btn--big" disabled={busy}>
            {t('prospecting.niches.save')}
          </button>
        </>
      }
    >
      <div className="prospecting-form">
        <Field label={t('prospecting.niches.name')}>
          {(id) => (
            <input
              id={id}
              required
              maxLength={120}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.niches.area')}>
          {(id) => (
            <input
              id={id}
              maxLength={200}
              value={form.area}
              onChange={(event) => setForm({ ...form, area: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.niches.criteria')} hint={t('prospecting.niches.criteriaHint')} wide>
          {(id, hintId) => (
            <textarea
              id={id}
              aria-describedby={hintId}
              maxLength={2000}
              value={form.criteria}
              onChange={(event) => setForm({ ...form, criteria: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.niches.offer')} wide>
          {(id) => (
            <textarea
              id={id}
              maxLength={2000}
              value={form.offer}
              onChange={(event) => setForm({ ...form, offer: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.niches.targetCount')}>
          {(id) => (
            <input
              id={id}
              type="number"
              required
              min={1}
              max={SELECTION_MAX}
              value={form.targetCount}
              onChange={(event) => setForm({ ...form, targetCount: event.target.valueAsNumber })}
            />
          )}
        </Field>
        {error && (
          <p className="prospecting-error prospecting-field--wide" role="alert">
            {error}
          </p>
        )}
      </div>
    </Modal>
  )
}

function SettingsForm({ settings, onSaved }: { settings: ProspectingSettings; onSaved: () => void }) {
  const { t } = useI18n()
  const [form, setForm] = useState(() => ({
    senderName: settings.senderName,
    signature: settings.signature,
    pitch: settings.pitch,
    dailyEmailLimit: settings.dailyEmailLimit,
    followUpDays: settings.followUpDays,
  }))
  const [error, setError] = useState('')
  return (
    <section className="crm-ui-card" aria-labelledby="prospecting-settings">
      <CrmSectionHead id="prospecting-settings" title={t('prospecting.settings.section')} />
      <form
        className="prospecting-form"
        onSubmit={(event) => {
          event.preventDefault()
          prospecting.saveSettings(form).then(
            () => {
              setError('')
              onSaved()
            },
            (err) => setError(errorText(err)),
          )
        }}
      >
        <Field label={t('prospecting.settings.senderName')} wide>
          {(id) => (
            <input
              id={id}
              required
              maxLength={80}
              value={form.senderName}
              onChange={(event) => setForm({ ...form, senderName: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.settings.dailyEmailLimit')} hint={t('prospecting.settings.dailyHint')}>
          {(id, hintId) => (
            <input
              id={id}
              aria-describedby={hintId}
              type="number"
              required
              min={1}
              max={200}
              value={form.dailyEmailLimit}
              onChange={(event) => setForm({ ...form, dailyEmailLimit: event.target.valueAsNumber })}
            />
          )}
        </Field>
        <Field label={t('prospecting.settings.followUpDays')}>
          {(id) => (
            <input
              id={id}
              type="number"
              required
              min={1}
              max={60}
              value={form.followUpDays}
              onChange={(event) => setForm({ ...form, followUpDays: event.target.valueAsNumber })}
            />
          )}
        </Field>
        <Field label={t('prospecting.settings.pitch')} wide>
          {(id) => (
            <textarea
              id={id}
              maxLength={2000}
              value={form.pitch}
              onChange={(event) => setForm({ ...form, pitch: event.target.value })}
            />
          )}
        </Field>
        <Field label={t('prospecting.settings.signature')} wide>
          {(id) => (
            <textarea
              id={id}
              maxLength={1000}
              value={form.signature}
              onChange={(event) => setForm({ ...form, signature: event.target.value })}
            />
          )}
        </Field>
        <div className="prospecting-chips prospecting-field--wide">
          <button type="submit" className="crm-ui-btn crm-ui-btn--primary">
            {t('prospecting.niches.save')}
          </button>
          {error && (
            <span className="prospecting-error" role="alert">
              {error}
            </span>
          )}
        </div>
      </form>
    </section>
  )
}
