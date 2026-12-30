import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import BentoList from '../../../../components/bento/BentoList'
import GlassColumn, { progressSegments, type Segment } from '../../../../components/bento/GlassColumn'
import TileStatus from '../../../../components/bento/TileStatus'
import type { TileState } from '../../../../components/bento/layout'
import { useI18n } from '../../../../context/I18nContext'
import { formatDate } from '../../../../i18n/format'
import { apiFetch } from '../../../../lib/api'
import type { ProjectPhase } from '../../../../types/project.types'
import type { PortfolioItem, PortfolioOverview } from '../../projects-portfolio/portfolio'
import { useLoad } from '../hooks'

const COLUMNS = 5
/** Seules les étapes les plus proches tiennent côte à côte. */
const MAX_PHASES = 6

const phaseSegment = (phase: ProjectPhase): Segment =>
  phase.status === 'TERMINEE' ? 'full' : phase.status === 'A_VENIR' ? 'empty' : 'current'

/** Garde visibles les étapes autour de celle en cours. */
function nearbyPhases(phases: ProjectPhase[]): ProjectPhase[] {
  const sorted = [...phases].sort((a, b) => a.order - b.order)
  const current = sorted.findIndex((phase) => phase.status !== 'TERMINEE')
  const from = Math.max(0, Math.min(sorted.length - MAX_PHASES, current < 0 ? sorted.length : current - 2))
  return sorted.slice(from, from + MAX_PHASES)
}

function useDueText() {
  const { t } = useI18n()
  return (item: PortfolioItem) => {
    if (item.overdueDays > 0) return t('home.bento.projects.late', { count: item.overdueDays })
    if (item.daysToDue === null) return t('home.bento.projects.noDate')
    return t('home.bento.projects.daysLeft', { count: item.daysToDue })
  }
}

function ProjectDetail({ project }: { project: PortfolioItem }) {
  const { t } = useI18n()
  const dueText = useDueText()
  const load = useCallback(
    () => apiFetch<{ phases: ProjectPhase[] }>(`/api/admin/projects/${project._id}/phases`),
    [project._id],
  )
  const { data, loading, error, reload } = useLoad(load)
  const phases = nearbyPhases(data?.phases ?? [])
  const late = project.overdueDays > 0

  return (
    <>
      <p className="bt-huge bt-days" data-late={late || undefined}>
        {dueText(project)}
      </p>
      <p className="bt-lead">
        {[
          project.client?.name,
          project.endDate &&
            t('home.bento.projects.delivery', {
              date: formatDate(project.endDate, { day: 'numeric', month: 'long' }),
            }),
          t('home.bento.projects.tasks', { done: project.tasks.done, total: project.tasks.total }),
        ]
          .filter(Boolean)
          .join('. ')}
      </p>
      {error || (loading && !data) ? (
        <TileStatus error={error} onRetry={reload} />
      ) : phases.length ? (
        <>
          <GlassColumn flat segments={phases.map(phaseSegment)} />
          <ol className="bt-phases" style={{ gridTemplateColumns: `repeat(${phases.length}, minmax(0, 1fr))` }}>
            {phases.map((phase) => (
              <li key={phase._id}>
                {phase.title}
                <small>
                  {phase.status === 'A_VENIR' && phase.dueAt
                    ? formatDate(phase.dueAt, { day: 'numeric', month: 'short' })
                    : t(`home.bento.projects.phase.${phase.status}`)}
                </small>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <GlassColumn flat segments={progressSegments(project.progress, late, 10)} />
      )}
      <div className="bt-actions">
        <Link className="bt-btn bt-btn--main" to={`/admin/projets/${project._id}`}>
          {t('home.bento.projects.openOne')}
        </Link>
        <Link className="bt-btn" to="/admin/projets/clients">
          {t('home.bento.projects.all')}
        </Link>
      </div>
    </>
  )
}

/** Projets en cours : une colonne de verre par projet, remplie à son avancement. */
export default function ProjectsTile({ state, data }: { state: TileState; data: PortfolioOverview }) {
  const { t } = useI18n()
  const dueText = useDueText()
  const [picked, setPicked] = useState<string | null>(null)
  const active = data.items.filter((item) => item.status !== 'TERMINE').sort((a, b) => b.urgency - a.urgency)
  const project = active.find((item) => item._id === picked) ?? active[0]
  const { late } = data.pulse
  const note = late ? t('home.bento.projects.lateCount', { count: late }) : t('home.bento.projects.onTrack')

  if (!project)
    return (
      <>
        <h2>{t('home.bento.projects.title')}</h2>
        <p className="bt-foot">{t('home.bento.projects.empty')}</p>
      </>
    )
  if (state === 'mini')
    return (
      <>
        <h2>{t('home.bento.projects.title')}</h2>
        <p className="bt-huge bt-figure">{active.length}</p>
        <div className="bt-foot">
          <GlassColumn
            flat
            segments={active.slice(0, MAX_PHASES).map((item) => (item.overdueDays > 0 ? 'late' : 'full'))}
          />
          <p>{note}</p>
        </div>
      </>
    )
  if (state === 'base')
    return (
      <>
        <h2>{t('home.bento.projects.title')}</h2>
        <ul className="bt-columns">
          {active.slice(0, COLUMNS).map((item) => (
            <li key={item._id}>
              <Link
                to={`/admin/projets/${item._id}`}
                title={item.name}
                aria-label={`${item.name}, ${t('home.watch.progress', { pct: item.progress })}, ${dueText(item)}`}
              >
                <GlassColumn segments={progressSegments(item.progress, item.overdueDays > 0)} />
                <span data-late={item.overdueDays > 0 || undefined}>{item.progress} %</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="bt-dim bt-under">{note}</p>
      </>
    )

  return (
    <>
      <h2>{project.name}</h2>
      <ProjectDetail key={project._id} project={project} />
      <div className="bt-scroll">
        <BentoList
          label={t('home.bento.projects.title')}
          rows={active.map((item) => ({
            id: item._id,
            title: item.name,
            detail: item.client?.name,
            value: dueText(item),
            tone: item.overdueDays > 0 ? 'alert' : 'quiet',
            onSelect: () => setPicked(item._id),
            selected: item._id === project._id,
          }))}
        />
      </div>
    </>
  )
}
