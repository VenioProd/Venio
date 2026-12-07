import PageHeader from '../../components/admin/ui/PageHeader'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  FolderKanban,
  MessageSquare,
  Plus,
  RefreshCw,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react'
import { apiFetch } from '../../lib/api'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import { formatDate as formatLocaleDate, formatNumber, formatTime } from '../../i18n/format'
import { useAuth } from '../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../lib/permissions'
import { SkeletonRow } from '../../components/Skeleton'
import ReceivablesPanel, { type ReceivablesSummary } from '../../components/dashboard/ReceivablesPanel'
import type { Project } from '../../types/project.types'
import type { Task } from '../../types/task.types'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'

interface HotLead {
  _id: string
  company: string
  contactName: string
  status: string
  leadTemperature: string
  budget: number | null
}

interface DashBrief {
  _id: string
  intitule: string
  briefPriority: 'P1' | 'P2' | 'P3'
  statut: string
  deadline: string
  entity: string
  contexte?: string
  livrablesAttendus?: string
  project?: { _id: string; name: string }
}

interface InternalProjectSummary {
  _id: string
  name: string
  entity: string
  status: string
  poles: string[]
}

interface MissionSummary {
  _id: string
  title: string
  description: string
  status: string
  dueDate: string | null
  steps: { _id: string; title: string; done: boolean }[]
  internalProject: { _id: string; name: string; entity: string }
}

interface DashboardData {
  myTasks: (Task & { project?: { _id: string; name: string } })[]
  myBriefs: DashBrief[]
  overdueTasks: (Task & { project?: { _id: string; name: string } })[]
  tasksByStatus: Record<string, number>
  activeProjectCount: number
  /** CA facturé HT du mois en cours ; null sans la permission view_billing. */
  totalRevenue: number | null
  revenue?: { period: string; from: string; to: string; invoicedHt: number; definition: string } | null
  /** Encours et impayés ; null sans la permission view_billing. */
  receivables?: ReceivablesSummary | null
  /** null sans la permission view_crm. */
  pipelineValue: number | null
  pendingDecisionCount: number
  staleProjectCount: number
  hotLeads: HotLead[]
  recentProjects: (Project & { client?: { _id: string; name: string } })[]
  generatedAt: string
  cockpitMeta: {
    source: string
    generatedAt: string
    freshnessSlaMinutes: number
    staleProjectThresholdDays: number
    hotLeadFollowUpHours: number
  }
}

const TASK_STATUS_KEYS: Record<string, MessageKey> = {
  A_FAIRE: 'adminAccess.dashboard.taskTodo',
  EN_COURS: 'adminAccess.dashboard.taskInProgress',
  EN_REVIEW: 'adminAccess.dashboard.taskInReview',
  TERMINE: 'adminAccess.dashboard.done',
}

const PROJECT_STATUS_KEYS: Record<string, MessageKey> = {
  EN_COURS: 'adminAccess.dashboard.taskInProgress',
  EN_ATTENTE: 'adminAccess.dashboard.onHold',
  TERMINE: 'adminAccess.dashboard.done',
}

const PRIORITY_COLORS: Record<string, string> = {
  BASSE: 'var(--text-muted)',
  NORMALE: 'var(--primary)',
  HAUTE: 'var(--warning)',
  URGENTE: 'var(--critical)',
}

const BRIEF_PRIORITY_COLORS: Record<string, string> = {
  P1: 'var(--critical)',
  P2: 'var(--warning)',
  P3: 'var(--text-muted)',
}

const DASHBOARD_PREFS_KEY = 'venio-admin-command-dashboard-prefs-v1'

interface DashboardPrefs {
  density: 'comfortable' | 'compact'
  showContext: boolean
  showShortcuts: boolean
}

function readDashboardPrefs(): DashboardPrefs {
  try {
    const stored = JSON.parse(localStorage.getItem(DASHBOARD_PREFS_KEY) || '{}') as Partial<DashboardPrefs>
    return {
      density: stored.density === 'compact' ? 'compact' : 'comfortable',
      showContext: stored.showContext !== false,
      showShortcuts: stored.showShortcuts !== false,
    }
  } catch {
    return { density: 'comfortable', showContext: true, showShortcuts: true }
  }
}

function formatDate(d: string | null | undefined) {
  if (!d) return ''
  return formatLocaleDate(d, { day: '2-digit', month: 'short' })
}

function formatMoney(value: number) {
  return `${formatNumber(Math.round(value || 0))} EUR`
}

function formatFreshness(date: string | undefined) {
  if (!date) return translate('adminAccess.dashboard.refreshing')
  return translate('adminAccess.dashboard.updatedAt', {
    time: formatTime(date, { hour: '2-digit', minute: '2-digit' }),
  })
}

function isPast(date: string | null | undefined) {
  return Boolean(date && new Date(date) < new Date())
}

function Section({
  title,
  icon,
  action,
  children,
}: {
  title: string
  icon: ReactNode
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="admin-command-section">
      <div className="admin-command-section__header">
        <h2>
          {icon}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function Signal({
  label,
  count,
  to,
  tone = 'neutral',
  source,
  owner,
  state,
  action,
  generatedAt,
}: {
  label: string
  count: number
  to: string
  tone?: 'danger' | 'warning' | 'neutral'
  source: string
  owner: string
  state: string
  action: string
  generatedAt?: string
}) {
  const { t } = useI18n()
  return (
    <Link
      to={to}
      className={`admin-attention-signal ${tone}`}
      aria-label={t('adminAccess.dashboard.signalAria', { label, count, state, action })}
    >
      <span className="admin-attention-signal__body">
        <span>{label}</span>
        <small>
          {source} · {owner} · {formatFreshness(generatedAt)}
        </small>
        <em>{state}</em>
      </span>
      <strong>{count}</strong>
      <span className="admin-attention-signal__action">{action} →</span>
    </Link>
  )
}

function Kpi({
  label,
  value,
  to,
  tone = 'blue',
  source,
  owner,
  generatedAt,
}: {
  label: string
  value: string | number
  to?: string
  tone?: 'blue' | 'green' | 'orange' | 'pink'
  source: string
  owner: string
  generatedAt?: string
}) {
  const { t } = useI18n()
  const content = (
    <>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>
        {source} · {owner} · {formatFreshness(generatedAt)}
      </small>
      <em>{t('adminAccess.dashboard.upToDate')}</em>
    </>
  )
  return to ? (
    <Link to={to} className={`admin-exec-kpi ${tone}`}>
      {content}
    </Link>
  ) : (
    <div className={`admin-exec-kpi ${tone}`}>{content}</div>
  )
}

function TaskLine({ task }: { task: Task & { project?: { _id: string; name: string } } }) {
  const { t } = useI18n()
  const statusKey = TASK_STATUS_KEYS[task.status]
  const color = PRIORITY_COLORS[task.priority] || 'var(--primary)'
  return (
    <Link to={`/admin/projets/${task.project?._id || task.project}?tab=tasks`} className="admin-command-line">
      <span className="admin-command-dot" style={{ background: color }} />
      <span className="admin-command-line__main">
        <strong>{task.title}</strong>
        <small>{task.project?.name || t('adminAccess.dashboard.projectMissing')}</small>
      </span>
      <span className="admin-command-pill">{statusKey ? t(statusKey) : task.status}</span>
      {task.dueDate && <time className={isPast(task.dueDate) ? 'danger' : ''}>{formatDate(task.dueDate)}</time>}
    </Link>
  )
}

function BriefLine({ brief }: { brief: DashBrief }) {
  const color = BRIEF_PRIORITY_COLORS[brief.briefPriority] || 'var(--text-muted)'
  return (
    <Link to="/admin/projets/clients?view=briefs" className="admin-command-line">
      <span className="admin-command-dot" style={{ background: color }} />
      <span className="admin-command-line__main">
        <strong>{brief.intitule}</strong>
        <small>
          {brief.project?.name || brief.entity}
          {brief.entity !== 'VENIO' ? ` - ${brief.entity}` : ''}
        </small>
      </span>
      <span className="admin-command-pill">{brief.briefPriority}</span>
      <time className={isPast(brief.deadline) ? 'danger' : ''}>{formatDate(brief.deadline)}</time>
    </Link>
  )
}

function ProjectLine({ project }: { project: Project & { client?: { _id: string; name: string } } }) {
  const { t } = useI18n()
  const statusKey = PROJECT_STATUS_KEYS[project.status]
  const color = PRIORITY_COLORS[project.priority || 'NORMALE'] || 'var(--primary)'
  return (
    <Link to={`/admin/projets/${project._id}`} className="admin-command-line">
      <span className="admin-command-dot" style={{ background: color }} />
      <span className="admin-command-line__main">
        <strong>{project.name}</strong>
        <small>{project.client?.name || project.responsible || 'Venio'}</small>
      </span>
      <span className="admin-command-pill">{statusKey ? t(statusKey) : project.status}</span>
    </Link>
  )
}

function InternalProjectLine({ project }: { project: InternalProjectSummary }) {
  const { t } = useI18n()
  const statusKey = PROJECT_STATUS_KEYS[project.status]
  const tone =
    project.status === 'EN_COURS'
      ? 'var(--good)'
      : project.status === 'EN_ATTENTE'
        ? 'var(--warning)'
        : 'var(--text-muted)'
  return (
    <Link to={`/admin/projets-internes/${project._id}`} className="admin-command-line">
      <span className="admin-command-dot" style={{ background: tone }} />
      <span className="admin-command-line__main">
        <strong>{project.name}</strong>
        <small>
          {project.entity}
          {project.poles.length > 0 ? ` - ${project.poles.join(', ')}` : ''}
        </small>
      </span>
      <span className="admin-command-pill">{statusKey ? t(statusKey) : project.status}</span>
    </Link>
  )
}

function MissionLine({ mission }: { mission: MissionSummary }) {
  const { t } = useI18n()
  const done = mission.steps?.filter((step) => step.done).length || 0
  const total = mission.steps?.length || 0
  return (
    <Link to="/admin/projets/clients?view=missions" className="admin-command-line">
      <span
        className="admin-command-dot"
        style={{ background: mission.status === 'EN_COURS' ? 'var(--primary)' : 'var(--warning)' }}
      />
      <span className="admin-command-line__main">
        <strong>{mission.title}</strong>
        <small>
          {mission.internalProject?.name || t('adminAccess.dashboard.missionFallback')}
          {total > 0 ? ` - ${t('adminAccess.dashboard.stepsProgress', { done, total })}` : ''}
        </small>
      </span>
      {mission.dueDate && (
        <time className={isPast(mission.dueDate) ? 'danger' : ''}>{formatDate(mission.dueDate)}</time>
      )}
    </Link>
  )
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const { t } = useI18n()
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refresh, setRefresh] = useState(0)
  const [myInternalProjects, setMyInternalProjects] = useState<InternalProjectSummary[]>([])
  const [myMissions, setMyMissions] = useState<MissionSummary[]>([])
  const [customizeOpen, setCustomizeOpen] = useState(false)
  const [prefs, setPrefs] = useState<DashboardPrefs>(() => readDashboardPrefs())

  const canManageClients = hasPermission(user, PERMISSIONS.MANAGE_CLIENTS)
  const canViewProjects = hasPermission(user, PERMISSIONS.VIEW_PROJECTS)
  const canEditProjects = hasPermission(user, PERMISSIONS.EDIT_PROJECTS)
  const canViewMessaging = hasPermission(user, PERMISSIONS.VIEW_MESSAGING)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    apiFetch<DashboardData>('/api/admin/dashboard')
      .then((result) => {
        if (!cancelled) setData(result)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [refresh])

  // Rafraîchit au retour sur l'onglet quand les chiffres ont dépassé le délai de fraîcheur annoncé.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== 'visible' || !data) return
      const sla = (data.cockpitMeta?.freshnessSlaMinutes || 5) * 60_000
      if (Date.now() - new Date(data.generatedAt).getTime() > sla) setRefresh((r) => r + 1)
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [data])

  useEffect(() => {
    const userId = user?._id || ''
    apiFetch<{
      projects: (InternalProjectSummary & { members?: ({ _id: string } | string)[] })[]
    }>('/api/admin/internal-projects')
      .then((d) => {
        const mine = (d.projects || []).filter((p) =>
          p.members?.some((m) => (typeof m === 'string' ? m : m._id) === userId),
        )
        setMyInternalProjects(mine)
      })
      .catch(() => {})
    apiFetch<{ missions: MissionSummary[] }>('/api/admin/internal-projects/missions')
      .then((d) => setMyMissions(d.missions || []))
      .catch(() => {})
  }, [user?._id, refresh])

  useEffect(() => {
    try {
      localStorage.setItem(DASHBOARD_PREFS_KEY, JSON.stringify(prefs))
    } catch {
      /* ignore quota/private mode */
    }
  }, [prefs])

  const attention = useMemo(() => {
    if (!data) return null
    const p1Briefs = data.myBriefs.filter((brief) => brief.briefPriority === 'P1').length
    const total =
      data.overdueTasks.length + p1Briefs + data.pendingDecisionCount + data.hotLeads.length + data.staleProjectCount
    return { p1Briefs, total }
  }, [data])

  const nextMilestones = useMemo(() => {
    const tasks = data?.myTasks.filter((task) => task.dueDate).slice(0, 3) || []
    const missions = myMissions.filter((mission) => mission.dueDate && mission.status !== 'TERMINE').slice(0, 2)
    return { tasks, missions }
  }, [data?.myTasks, myMissions])

  const exceptionSignals = useMemo(() => {
    if (!data) return []
    const p1Briefs = data.myBriefs.filter((brief) => brief.briefPriority === 'P1').length
    const freshness = data.cockpitMeta?.generatedAt || data.generatedAt
    return [
      data.overdueTasks.length > 0 && {
        label: t('adminAccess.dashboard.overdueTasks'),
        count: data.overdueTasks.length,
        to: '/admin/projets/clients',
        tone: 'danger' as const,
        source: t('adminAccess.dashboard.sourceTasks'),
        owner: t('adminAccess.dashboard.ownerTeam'),
        state: t('adminAccess.dashboard.slaExceeded'),
        action: t('adminAccess.dashboard.actionReassign'),
        generatedAt: freshness,
      },
      p1Briefs > 0 && {
        label: t('adminAccess.dashboard.p1Briefs'),
        count: p1Briefs,
        to: '/admin/projets/clients?view=briefs',
        tone: 'danger' as const,
        source: t('adminAccess.dashboard.sourceBriefs'),
        owner: t('adminAccess.dashboard.ownerTeam'),
        state: t('adminAccess.dashboard.slaExceeded'),
        action: t('adminAccess.dashboard.actionHandleBrief'),
        generatedAt: freshness,
      },
      data.pendingDecisionCount > 0 && {
        label: t('adminAccess.dashboard.decisions'),
        count: data.pendingDecisionCount,
        to: '/admin/decisions',
        tone: 'warning' as const,
        source: t('adminAccess.dashboard.decisions'),
        owner: t('adminAccess.dashboard.ownerManagement'),
        state: t('adminAccess.dashboard.awaitingDecision'),
        action: t('adminAccess.dashboard.actionDecide'),
        generatedAt: freshness,
      },
      data.hotLeads.length > 0 && {
        label: t('adminAccess.dashboard.crmFollowUps'),
        count: data.hotLeads.length,
        to: '/admin/crm/suivre/pipeline',
        tone: 'warning' as const,
        source: 'CRM',
        owner: t('adminAccess.dashboard.ownerSales'),
        state: t('adminAccess.dashboard.followUpWithin', { hours: data.cockpitMeta?.hotLeadFollowUpHours || 48 }),
        action: t('adminAccess.dashboard.actionPlanFollowUp'),
        generatedAt: freshness,
      },
      data.staleProjectCount > 0 && {
        label: t('adminAccess.dashboard.staleProjects'),
        count: data.staleProjectCount,
        to: '/admin/projets',
        tone: 'neutral' as const,
        source: t('adminAccess.dashboard.sourceProjects'),
        owner: t('adminAccess.dashboard.ownerProjectTeam'),
        state: t('adminAccess.dashboard.noActivityFor', { days: data.cockpitMeta?.staleProjectThresholdDays || 14 }),
        action: t('adminAccess.dashboard.actionReview'),
        generatedAt: freshness,
      },
    ].filter(Boolean) as Array<Parameters<typeof Signal>[0]>
  }, [data, t])

  return (
    <div
      className={`portal-container pilotage-page admin-command-dashboard ${prefs.density === 'compact' ? 'compact' : ''}`}
    >
      <PageHeader
        eyebrow={t('adminAccess.dashboard.eyebrow')}
        title={t('adminAccess.dashboard.title')}
        subtitle={t('adminAccess.dashboard.headerMeta', {
          name: user?.name || user?.email || t('adminAccess.dashboard.adminFallback'),
          source: data?.cockpitMeta?.source || 'api/admin/dashboard',
          freshness: formatFreshness(data?.cockpitMeta?.generatedAt || data?.generatedAt),
        })}
        actions={
          <div className="admin-command-actions">
            <button className="portal-button secondary" onClick={() => setRefresh((r) => r + 1)} disabled={loading}>
              <RefreshCw size={14} />
              {t('adminAccess.dashboard.refresh')}
            </button>
            <button className="portal-button secondary" onClick={() => setCustomizeOpen(true)}>
              <Settings2 size={14} />
              {t('adminAccess.dashboard.customize')}
            </button>
            {canEditProjects && (
              <Link className="portal-button" to="/admin/projets/nouveau">
                <Plus size={14} />
                {t('adminAccess.dashboard.newProject')}
              </Link>
            )}
          </div>
        }
      />

      {loading && !data ? (
        <div className="admin-command-loading">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      ) : data ? (
        <>
          <div className={`admin-attention ${attention?.total ? 'active' : 'calm'}`}>
            <div>
              <span className="admin-attention__label">
                {attention?.total ? t('adminAccess.dashboard.attentionRequired') : t('adminAccess.dashboard.calmMode')}
              </span>
              <strong>
                {attention?.total
                  ? t('adminAccess.dashboard.signalsToHandle', { count: attention.total })
                  : t('adminAccess.dashboard.noCriticalSignal')}
              </strong>
            </div>
            {exceptionSignals.length > 0 && (
              <div className="admin-attention__signals">
                {exceptionSignals.map((signal) => (
                  <Signal key={signal.label} {...signal} />
                ))}
              </div>
            )}
          </div>

          <div className="admin-exec-grid">
            {data.totalRevenue !== null && (
              <Kpi
                label={t('adminAccess.dashboard.kpiRevenue')}
                value={formatMoney(data.totalRevenue)}
                to="/admin/comptabilite"
                tone="green"
                source={t('adminAccess.dashboard.sourceBilling')}
                owner={t('adminAccess.dashboard.ownerFinance')}
                generatedAt={data.generatedAt}
              />
            )}
            {data.receivables && (
              <Kpi
                label={t('adminAccess.dashboard.kpiOverdue')}
                value={formatMoney(data.receivables.overdueTtc)}
                to="/admin/comptabilite"
                tone={data.receivables.overdueCount > 0 ? 'orange' : 'green'}
                source={t('adminAccess.dashboard.sourceBilling')}
                owner={t('adminAccess.dashboard.ownerFinance')}
                generatedAt={data.receivables.generatedAt}
              />
            )}
            {data.pipelineValue !== null && (
              <Kpi
                label={t('adminAccess.dashboard.kpiPipeline')}
                value={formatMoney(data.pipelineValue)}
                to="/admin/crm/suivre/pipeline"
                tone="orange"
                source="CRM"
                owner={t('adminAccess.dashboard.ownerSales')}
                generatedAt={data.generatedAt}
              />
            )}
            {canViewProjects && (
              <Kpi
                label={t('adminAccess.dashboard.kpiActiveProjects')}
                value={data.activeProjectCount}
                to="/admin/projets"
                tone="blue"
                source={t('adminAccess.dashboard.sourceProjects')}
                owner={t('adminAccess.dashboard.ownerProjectTeam')}
                generatedAt={data.generatedAt}
              />
            )}
            <Kpi
              label={t('adminAccess.dashboard.kpiOpenTasks')}
              value={data.myTasks.length}
              to="/admin/projets/clients"
              tone="pink"
              source={t('adminAccess.dashboard.sourceTasks')}
              owner={t('adminAccess.dashboard.ownerMe')}
              generatedAt={data.generatedAt}
            />
          </div>

          <div className="admin-command-layout">
            <div className="admin-command-main">
              <Section title={t('adminAccess.dashboard.sectionPersonal')} icon={<CheckCircle2 size={16} />}>
                <div className="admin-command-stack">
                  {data.myTasks.slice(0, 6).map((task) => (
                    <TaskLine key={task._id} task={task} />
                  ))}
                  {data.myBriefs.slice(0, 4).map((brief) => (
                    <BriefLine key={brief._id} brief={brief} />
                  ))}
                  {myMissions
                    .filter((mission) => mission.status !== 'TERMINE')
                    .slice(0, 4)
                    .map((mission) => (
                      <MissionLine key={mission._id} mission={mission} />
                    ))}
                  {data.myTasks.length === 0 && data.myBriefs.length === 0 && myMissions.length === 0 && (
                    <p className="admin-command-empty">{t('adminAccess.dashboard.nothingAssigned')}</p>
                  )}
                </div>
              </Section>

              {data.receivables && data.receivables.outstandingCount > 0 && (
                <Section title={t('shared.receivables.title')} icon={<CircleDollarSign size={16} />}>
                  <ReceivablesPanel data={data.receivables} />
                </Section>
              )}

              <Section
                title={t('adminAccess.dashboard.sectionPortfolio')}
                icon={<FolderKanban size={16} />}
                action={
                  <Link to="/admin/projets" className="admin-command-link">
                    {t('adminAccess.dashboard.allProjects')}
                  </Link>
                }
              >
                <div className="admin-command-stack">
                  {myInternalProjects.slice(0, 5).map((project) => (
                    <InternalProjectLine key={project._id} project={project} />
                  ))}
                  {data.recentProjects.slice(0, 5).map((project) => (
                    <ProjectLine key={project._id} project={project} />
                  ))}
                  {myInternalProjects.length === 0 && data.recentProjects.length === 0 && (
                    <p className="admin-command-empty">{t('adminAccess.dashboard.noRecentProject')}</p>
                  )}
                </div>
              </Section>
            </div>

            {(prefs.showContext || prefs.showShortcuts) && (
              <aside className="admin-command-context">
                {prefs.showContext && (
                  <Section title={t('adminAccess.dashboard.sectionToday')} icon={<Clock3 size={16} />}>
                    <div className="admin-day-card">
                      <strong>
                        {formatLocaleDate(new Date(), {
                          weekday: 'long',
                          day: '2-digit',
                          month: 'long',
                        })}
                      </strong>
                      <span>{formatTime(new Date(), { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="admin-command-mini-list">
                      {nextMilestones.tasks.map((task) => (
                        <TaskLine key={task._id} task={task} />
                      ))}
                      {nextMilestones.missions.map((mission) => (
                        <MissionLine key={mission._id} mission={mission} />
                      ))}
                      {nextMilestones.tasks.length === 0 && nextMilestones.missions.length === 0 && (
                        <p className="admin-command-empty">{t('adminAccess.dashboard.noMilestone')}</p>
                      )}
                    </div>
                  </Section>
                )}

                {prefs.showShortcuts && (
                  <Section title={t('adminAccess.dashboard.sectionShortcuts')} icon={<Sparkles size={16} />}>
                    <div className="admin-shortcut-grid">
                      {canManageClients && (
                        <Link to="/admin/comptes-clients/nouveau">
                          <BriefcaseBusiness size={15} />
                          {t('adminAccess.dashboard.shortcutClient')}
                        </Link>
                      )}
                      {canViewMessaging && (
                        <Link to="/admin/inbox/conversations">
                          <MessageSquare size={15} />
                          {t('adminAccess.dashboard.shortcutMessages')}
                        </Link>
                      )}
                      <Link to="/admin/crm/aujourdhui">
                        <CircleDollarSign size={15} />
                        CRM
                      </Link>
                      <Link to="/admin/dev/workspace">
                        <AlertTriangle size={15} />
                        Dev
                      </Link>
                    </div>
                  </Section>
                )}
              </aside>
            )}
          </div>

          {customizeOpen && (
            <div className="admin-customize-overlay" onClick={() => setCustomizeOpen(false)}>
              <aside className="admin-customize-panel" onClick={(e) => e.stopPropagation()}>
                <div className="admin-customize-panel__header">
                  <div>
                    <span className="admin-command-eyebrow">{t('adminAccess.dashboard.customizeEyebrow')}</span>
                    <h2>{t('adminAccess.dashboard.customizeTitle')}</h2>
                  </div>
                  <button onClick={() => setCustomizeOpen(false)} aria-label={t('adminAccess.dashboard.close')}>
                    <X size={16} />
                  </button>
                </div>
                <div className="admin-customize-group">
                  <span className="admin-customize-label">{t('adminAccess.dashboard.density')}</span>
                  <div className="admin-segmented-control">
                    <button
                      className={prefs.density === 'comfortable' ? 'active' : ''}
                      onClick={() => setPrefs((p) => ({ ...p, density: 'comfortable' }))}
                    >
                      {t('adminAccess.dashboard.densityComfortable')}
                    </button>
                    <button
                      className={prefs.density === 'compact' ? 'active' : ''}
                      onClick={() => setPrefs((p) => ({ ...p, density: 'compact' }))}
                    >
                      {t('adminAccess.dashboard.densityCompact')}
                    </button>
                  </div>
                </div>
                <label className="admin-toggle-row">
                  <input
                    type="checkbox"
                    checked={prefs.showContext}
                    onChange={(e) => setPrefs((p) => ({ ...p, showContext: e.target.checked }))}
                  />
                  <span>{t('adminAccess.dashboard.sectionToday')}</span>
                </label>
                <label className="admin-toggle-row">
                  <input
                    type="checkbox"
                    checked={prefs.showShortcuts}
                    onChange={(e) => setPrefs((p) => ({ ...p, showShortcuts: e.target.checked }))}
                  />
                  <span>{t('adminAccess.dashboard.sectionShortcuts')}</span>
                </label>
              </aside>
            </div>
          )}
        </>
      ) : (
        <div className="admin-command-error">
          <AlertTriangle size={32} />
          <p>{t('adminAccess.dashboard.loadError')}</p>
        </div>
      )}
    </div>
  )
}
