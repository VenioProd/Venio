import { Link } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import type { Project, ProjectPhase } from '../../types/project.types'

interface TaskProgress {
  total: number
  percent: number
  byStatus: { TERMINE: number }
}

interface Props {
  project: Project
  phases: ProjectPhase[]
  taskProgress: TaskProgress | null
  canWrite: boolean
  onOpenTab: (tab: 'progress' | 'messages') => void
}

/** Date d'échéance la plus proche, étapes et échéances du projet confondues, hors passé lointain. */
export function nextDeadline(project: Project, phases: ProjectPhase[], now = new Date()): Date | null {
  const dates: Date[] = []
  for (const phase of phases) {
    if (phase.dueAt && phase.status !== 'TERMINEE') dates.push(new Date(phase.dueAt))
  }
  for (const deadline of project.deadlines ?? []) {
    if (deadline.dueAt) dates.push(new Date(deadline.dueAt))
  }
  const upcoming = dates.filter((d) => !Number.isNaN(d.getTime()) && d.getTime() >= now.getTime())
  upcoming.sort((a, b) => a.getTime() - b.getTime())
  return upcoming[0] ?? null
}

export type StepState = 'done' | 'current' | 'waiting' | 'todo'

/**
 * État affiché de chaque étape. En mode manuel, le pourcentage choisi pilote les points
 * (n étapes × % arrondi à l'inférieur) pour que le parcours ne devance pas le chiffre annoncé.
 */
export function stepStates(phases: ProjectPhase[], manualPercent: number | null): StepState[] {
  if (manualPercent !== null) {
    const done = Math.min(phases.length, Math.floor((phases.length * manualPercent) / 100))
    return phases.map((_, i) => (i < done ? 'done' : i === done ? 'current' : 'todo'))
  }
  return phases.map((p) =>
    p.status === 'TERMINEE'
      ? 'done'
      : p.status === 'EN_ATTENTE_VALIDATION' && p.requiresClientValidation
        ? 'waiting'
        : p.status === 'EN_COURS' || p.status === 'EN_ATTENTE_VALIDATION'
          ? 'current'
          : 'todo',
  )
}

const ClientProjectOverview = ({ project, phases, taskProgress, canWrite, onOpenTab }: Props) => {
  const { t } = useI18n()

  const doneSteps = phases.filter((p) => p.status === 'TERMINEE').length
  const hasTasks = !!taskProgress && taskProgress.total > 0
  const percent =
    project.status === 'TERMINE'
      ? 100
      : project.progressMode === 'MANUAL'
        ? (project.progressManualPercent ?? 0)
        : phases.length > 0
          ? Math.round((doneSteps / phases.length) * 100)
          : hasTasks
            ? taskProgress.percent
            : null
  // En mode manuel, le détail réel des étapes ne doit pas contredire le pourcentage choisi.
  const caption =
    project.progressMode === 'MANUAL'
      ? ''
      : phases.length > 0
        ? t('client.overview.stepsDone', { done: doneSteps, total: phases.length })
        : hasTasks
          ? t('client.overview.tasksDone', { done: taskProgress.byStatus.TERMINE, total: taskProgress.total })
          : ''

  const manualPercent =
    project.progressMode === 'MANUAL' && project.status !== 'TERMINE' ? (project.progressManualPercent ?? 0) : null
  const states: StepState[] =
    project.status === 'TERMINE' ? phases.map(() => 'done') : stepStates(phases, manualPercent)

  const waiting = phases.find((p) => p.status === 'EN_ATTENTE_VALIDATION' && p.requiresClientValidation)
  const current = waiting ?? phases.find((p) => p.status === 'EN_COURS')
  const deadline = nextDeadline(project, phases)
  const previewUrl = project.previewUrl && /^https:\/\//i.test(project.previewUrl) ? project.previewUrl : ''

  return (
    <section className="client-overview" aria-labelledby="client-overview-title">
      <h2 id="client-overview-title" className="client-progress-section-title">
        {t('client.overview.title')}
      </h2>

      {waiting && canWrite && (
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

      {phases.length > 0 && (
        <ol className="client-stepper" aria-label={t('client.overview.stepsAria')}>
          {phases.map((phase, i) => (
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
        <div className="client-overview-card">
          <span className="client-progress-info-label">{t('client.overview.currentStep')}</span>
          <span className="client-progress-info-value">{current ? current.title : t('client.overview.noStep')}</span>
        </div>
        {deadline && (
          <div className="client-overview-card">
            <span className="client-progress-info-label">{t('client.overview.nextDeadline')}</span>
            <span className="client-progress-info-value">
              {formatDate(deadline.toISOString(), { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        )}
      </div>

      <div className="client-overview-actions">
        {previewUrl && (
          <a className="portal-button" href={previewUrl} target="_blank" rel="noopener noreferrer">
            {t('client.overview.viewSite')}
          </a>
        )}
        {canWrite && (
          <Link className="portal-button secondary" to={`/espace-client/demandes/nouvelle?projectId=${project._id}`}>
            {t('client.overview.requestChange')}
          </Link>
        )}
        {canWrite && (
          <button type="button" className="portal-button secondary" onClick={() => onOpenTab('messages')}>
            {t('client.overview.contactTeam')}
          </button>
        )}
      </div>
    </section>
  )
}

export default ClientProjectOverview
