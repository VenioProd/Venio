import { Link } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import type { ClientProject, Project, ProjectPhase } from '../../types/project.types'

interface TaskProgress {
  total: number
  byStatus: { TERMINE: number }
}

interface Props {
  project: ClientProject
  phases?: ProjectPhase[]
  taskProgress?: TaskProgress
  onOpenTab: (tab: 'progress' | 'messages') => void
}

export function projectDeadlines(project: Project, phases: ProjectPhase[], now = new Date()) {
  const cutoff = new Date(now).setHours(0, 0, 0, 0)
  const deadlines = [
    ...(project.deadlines ?? []).map(({ label, dueAt }) => ({ label, dueAt })),
    ...phases
      .filter((phase) => phase.status !== 'TERMINEE')
      .map((phase) => ({ label: phase.title, dueAt: phase.dueAt })),
  ]
    .flatMap(({ label, dueAt }) => (dueAt ? [{ label, date: new Date(dueAt) }] : []))
    .filter(({ date }) => Number.isFinite(date.getTime()))
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  return {
    upcoming: deadlines.filter(({ date }) => date.getTime() >= cutoff),
    overdue: deadlines.filter(({ date }) => date.getTime() < cutoff),
  }
}

const awaitsApproval = (phase: ProjectPhase) =>
  phase.status === 'EN_ATTENTE_VALIDATION' && phase.requiresClientValidation

export type StepState = 'done' | 'current' | 'waiting' | 'todo'

export function stepStates(phases: ProjectPhase[], manualPercent: number | null): StepState[] {
  const manualDone = manualPercent === null ? null : Math.floor((phases.length * manualPercent) / 100)
  return phases.map((phase, index) => {
    if (awaitsApproval(phase)) return 'waiting'
    if (manualDone !== null) return index < manualDone ? 'done' : index === manualDone ? 'current' : 'todo'
    if (phase.status === 'TERMINEE') return 'done'
    return phase.status === 'EN_COURS' || phase.status === 'EN_ATTENTE_VALIDATION' ? 'current' : 'todo'
  })
}

const ClientProjectOverview = ({ project, phases, taskProgress, onOpenTab }: Props) => {
  const { t } = useI18n()
  const { clientProgress: percent, capabilities } = project
  const steps = phases ?? []
  const manual = project.progressMode === 'MANUAL'
  const doneSteps = steps.filter((phase) => phase.status === 'TERMINEE').length
  const caption =
    manual || !phases || project.status === 'TERMINE'
      ? ''
      : steps.length > 0
        ? t('client.overview.stepsDone', { done: doneSteps, total: steps.length })
        : taskProgress?.total
          ? t('client.overview.tasksDone', { done: taskProgress.byStatus.TERMINE, total: taskProgress.total })
          : ''

  const states: StepState[] =
    project.status === 'TERMINE' ? steps.map(() => 'done') : stepStates(steps, manual ? percent : null)
  const waiting = steps.find(awaitsApproval)
  const current = waiting ?? steps.find((phase) => phase.status === 'EN_COURS')
  const { upcoming, overdue } = projectDeadlines(project, steps)
  const deadlineGroups = [
    {
      label: t(upcoming.length === 1 ? 'client.overview.nextDeadline' : 'client.overview.upcomingDeadlines'),
      dates: upcoming,
    },
    { label: t('client.overview.overdueDeadlines'), dates: overdue },
  ]
  const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' } as const
  const previewUrl = project.previewUrl && /^https:\/\//i.test(project.previewUrl) ? project.previewUrl : ''

  return (
    <section className="client-overview" aria-labelledby="client-overview-title">
      <h2 id="client-overview-title" className="client-progress-section-title">
        {t('client.overview.title')}
      </h2>

      {waiting && capabilities.canApprovePhase && (
        <div className="client-overview-action" role="status">
          <div>
            <strong>{t('client.overview.actionTitle')}</strong>
            <p>{t('client.overview.actionBody', { title: waiting.title })}</p>
          </div>
          <button type="button" className="portal-button" onClick={() => onOpenTab('progress')}>
            {t('client.overview.actionCta')}
          </button>
        </div>
      )}

      {steps.length > 0 && (
        <ol className="client-stepper" aria-label={t('client.overview.stepsAria')}>
          {steps.map((phase, i) => (
            <li
              key={phase._id}
              className={`client-step client-step--${states[i]}`}
              aria-current={states[i] === 'current' || states[i] === 'waiting' ? 'step' : undefined}
            >
              <span className="client-step-dot" aria-hidden="true">
                {states[i] === 'done' ? '✓' : states[i] === 'waiting' ? '!' : i + 1}
              </span>
              <span className="client-step-label">{phase.title}</span>
              <span className="client-step-state">{t(`client.overview.step.${states[i]}` as MessageKey)}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="client-overview-grid">
        {percent !== null && (
          <div className="client-overview-card">
            <span className="client-progress-info-label">{t('client.overview.progress')}</span>
            <span className="client-overview-percent">{percent}%</span>
            <div
              className="client-overview-bar"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t('client.overview.progress')}
            >
              <div className="client-overview-bar-fill" style={{ width: `${percent}%` }} />
            </div>
            {caption && <span className="client-overview-caption">{caption}</span>}
          </div>
        )}
        {phases && (
          <div className="client-overview-card">
            <span className="client-progress-info-label">{t('client.overview.currentStep')}</span>
            <span className="client-progress-info-value">{current ? current.title : t('client.overview.noStep')}</span>
          </div>
        )}
        {deadlineGroups
          .filter(({ dates }) => dates.length > 0)
          .map(({ label, dates }) => (
            <div className="client-overview-card" key={label}>
              <span className="client-progress-info-label">{label}</span>
              <ul className="client-overview-deadlines">
                {dates.map(({ label: deadline, date }, index) => (
                  <li key={index}>
                    {deadline} — {formatDate(date, dateOptions)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>

      <div className="client-overview-actions">
        {previewUrl && (
          <a className="portal-button" href={previewUrl} target="_blank" rel="noopener noreferrer">
            {t('client.overview.viewSite')}
          </a>
        )}
        {capabilities.canRequestRevision && (
          <Link className="portal-button secondary" to={`/espace-client/demandes/nouvelle?projectId=${project._id}`}>
            {t('client.overview.requestChange')}
          </Link>
        )}
        {capabilities.canSendMessage && (
          <button type="button" className="portal-button secondary" onClick={() => onOpenTab('messages')}>
            {t('client.overview.contactTeam')}
          </button>
        )}
      </div>
    </section>
  )
}

export default ClientProjectOverview
