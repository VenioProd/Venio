import { Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { ChartLine, ChevronDown, Phone, Radar, SquareKanban, Sun } from 'lucide-react'
import { lazyWithRetry as lazy } from '../../../lib/lazyWithRetry'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import {
  CRM_HOME_PATH,
  CRM_MOMENTS,
  CRM_PLAN_PATH,
  crmTabsOf,
  resolveCrmMoment,
  resolveCrmTab,
  visibleCrmTabs,
  type CrmMomentId,
  type CrmTabId,
} from '../../../lib/crmNavigation'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { apiFetch } from '../../../lib/api'
import type { WorklistGroupKey, WorklistResponse } from '../../../types/crm.types'
import { CrmMomentNav, CrmPageHead, CrmProjectSwitch, CrmSubtabs } from '../../../components/admin/crm-ui'
import {
  CRM_PROJECT_PARAM,
  storedCrmProject,
  storeCrmProject,
  useCrmProject,
  withCrmProject,
  worklistUrl,
} from '../../../lib/crmProject'
import { CRM_PROJECTS } from '../crm-board/constants'
import { CrmTitleSlot } from '../../../components/admin/crm-ui/crmTitleSlot'
import '../../../components/admin/ui/AdminHub.css'
import '../crm-board/crm.css'
import '../crm-board/suivre.css'
import { fetchRuns } from '../crm-board/automations/api'
import CrmCallProvider from '../crm-board/call-dock/CrmCallProvider'
import { TEAM_CALL_DESK_PREFIX } from '../crm-board/teamDeskApi'

const CrmBoard = lazy(() => import('../CrmBoard'))
const ClientAccountList = lazy(() => import('../ClientAccountList'))
const ExternalSales = lazy(() => import('../ExternalSales'))
const TeamCallDesk = lazy(() => import('../crm-board/TeamCallDesk'))
const ScriptReportsView = lazy(() => import('../../../components/callScriptReport/ScriptReportsView'))
const CrmAutomations = lazy(() => import('../crm-board/automations'))
const CrmSettings = lazy(() => import('../crm-settings'))
const PilotageSection = lazy(() => import('../analytics/crm'))
const ForecastSection = lazy(() => import('../analytics/crm/ForecastSection'))
const ProspectsView = lazy(() => import('../prospecting/ProspectsView'))
const ProspectMessagesView = lazy(() => import('../prospecting/MessagesView'))
const ProspectNichesView = lazy(() => import('../prospecting/NichesView'))
const CrmPlan = lazy(() => import('../crm-plan/CrmPlan'))

const MOMENT_ICONS: Record<CrmMomentId, ReactNode> = {
  aujourdhui: <Sun size={16} />,
  prospection: <Radar size={16} />,
  prospecter: <Phone size={16} />,
  suivre: <SquareKanban size={16} />,
  piloter: <ChartLine size={16} />,
}

/** Groupes de la file de travail montrés par chaque sous-onglet d'« Aujourd'hui ». */
const QUEUE_GROUPS: Partial<Record<CrmTabId, WorklistGroupKey[]>> = {
  jour: ['overdue', 'today'],
  semaine: ['upcoming'],
  filer: ['drifting'],
}

const SEARCH_TABS: readonly CrmTabId[] = ['pipeline', 'signes', 'comptes']
const NAV_KEY = 'crm.navOpen'
function readNavChoice(): boolean | undefined {
  try {
    const raw = localStorage.getItem(NAV_KEY)
    return raw === null ? undefined : raw === '1'
  } catch {
    return undefined
  }
}

/** Le softphone de l'équipe enveloppe toute la coque : un appel survit au changement d'écran du CRM. */
export default function CrmHub() {
  return (
    <CrmCallProvider>
      <CrmHubScreen />
    </CrmCallProvider>
  )
}

function CrmHubScreen() {
  const { user, loading } = useAuth()
  const { t } = useI18n()
  const location = useLocation()
  const [project, setProject] = useCrmProject()
  // Accordéon de navigation : replié par défaut sur les tableaux de fiches, pour laisser la place aux leads.
  const [navChoice, setNavChoice] = useState<boolean | undefined>(readNavChoice)
  const [counts, setCounts] = useState<WorklistResponse['counts']>()
  const [pending, setPending] = useState<number>()
  // Analyses d'appel à valider : « Aujourd'hui » les compte dans ce qui est à traiter.
  const [analyses, setAnalyses] = useState<number>()
  // Nombre de `CrmPageHead` posés par l'écran courant (voir crmTitleSlot).
  const [screenTitles, setScreenTitles] = useState(0)
  const titleSlot = useMemo(
    () => ({
      register: () => {
        setScreenTitles((count) => count + 1)
        return () => setScreenTitles((count) => count - 1)
      },
    }),
    [],
  )
  const canView = hasPermission(user, PERMISSIONS.VIEW_CRM)
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_CRM)
  // Référence stable : CrmBoard la met dans les dépendances de son chargement. L'écran « Aujourd'hui »
  // y joint le nombre d'analyses à valider.
  const onWorklistCounts = useCallback((next: WorklistResponse['counts'], nextAnalyses?: number) => {
    setCounts(next)
    if (nextAnalyses !== undefined) setAnalyses(nextAnalyses)
  }, [])
  useEffect(() => {
    if (!canManage) return
    let active = true
    apiFetch<{ analysesTotal?: number }>(`${TEAM_CALL_DESK_PREFIX}/pending`)
      .then((data) => {
        if (active && typeof data.analysesTotal === 'number') setAnalyses(data.analysesTotal)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [canManage])
  useEffect(() => {
    if (!canView) return
    let active = true
    apiFetch<WorklistResponse>(worklistUrl(project))
      .then((data) => {
        if (active && data.counts) setCounts(data.counts)
      })
      .catch(() => {})
    fetchRuns({ status: 'PENDING', pageSize: 1 })
      .then((data) => {
        if (active) setPending(data.total)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [canView, project])
  // Un projet ouvert par lien (`?project=`) devient le projet retenu.
  useEffect(() => {
    if (project) storeCrmProject(project)
  }, [project])

  if (loading) return null
  // Projet retenu d'une visite précédente : l'adresse le reprend, pour que chaque écran filtre pareil.
  const remembered = storedCrmProject()
  if (remembered && !new URLSearchParams(location.search).has(CRM_PROJECT_PARAM)) {
    const params = new URLSearchParams(location.search)
    params.set(CRM_PROJECT_PARAM, remembered)
    return <Navigate to={`${location.pathname}?${params}${location.hash}`} replace />
  }
  const visible = visibleCrmTabs(user)
  if (visible.length === 0) return <Navigate to="/admin/mon-espace" replace />

  const path = location.pathname.replace(/\/$/, '')
  const suffix = `${location.search}${location.hash}`
  const isPlan = path === CRM_PLAN_PATH
  const isLead = path.startsWith('/admin/crm/leads/')
  const tab = isPlan ? null : resolveCrmTab(path, location.search)
  if (!isPlan) {
    const moment = tab?.moment ?? resolveCrmMoment(path)
    // Racine d'un moment, ou onglet interdit : premier onglet permis du moment, sinon du CRM.
    if (!tab || (!isLead && !visible.includes(tab))) {
      const target = (moment && crmTabsOf(moment as CrmMomentId, visible)[0]) || visible[0]
      return <Navigate to={withCrmProject(`${target.to}${suffix}`, project)} replace />
    }
  }

  const todayCount = counts ? counts.overdue + counts.today + (canManage ? (analyses ?? 0) : 0) : undefined
  const tabCount = (id: CrmTabId): number | undefined => {
    if (!counts && id !== 'automatisations') return undefined
    switch (id) {
      case 'jour':
        return todayCount
      case 'semaine':
        return counts?.upcoming
      case 'filer':
        return counts?.drifting
      case 'automatisations':
        return pending
      default:
        return undefined
    }
  }
  const currentMoment = tab?.moment as CrmMomentId | undefined
  const moments = CRM_MOMENTS.flatMap((moment) => {
    const first = crmTabsOf(moment.id, visible)[0]
    if (!first) return []
    return [
      {
        id: moment.id,
        label: t(moment.labelKey),
        to: withCrmProject(first.to, project),
        icon: MOMENT_ICONS[moment.id],
        hint:
          moment.id === 'aujourdhui' && todayCount !== undefined
            ? t('shell.crm.hint.toDo', { count: todayCount })
            : undefined,
        current: moment.id === currentMoment,
      },
    ]
  })

  const panel = (id: CrmTabId): ReactNode => {
    switch (id) {
      case 'jour':
      case 'semaine':
      case 'filer':
        return <CrmBoard queue worklistGroups={QUEUE_GROUPS[id]} onWorklistCounts={onWorklistCounts} />
      case 'prospects':
        return <ProspectsView />
      case 'messages':
        return <ProspectMessagesView />
      case 'niches':
        return <ProspectNichesView />
      case 'poste':
        return <TeamCallDesk />
      case 'scripts':
        return <ScriptReportsView base="/api/admin/crm/script-reports" team />
      case 'pipeline':
        return <CrmBoard key="pipeline" onWorklistCounts={onWorklistCounts} />
      case 'signes':
        return <CrmBoard key="signes" signed />
      case 'comptes':
        return <ClientAccountList />
      case 'partenaires':
        return <ExternalSales />
      case 'previsions':
        return (
          <>
            <ForecastSection head project={project} />
            <PilotageSection crmEntities={user?.crmEntities} head={false} project={project} />
          </>
        )
      case 'automatisations':
        return <CrmAutomations onPendingCount={setPending} />
      case 'reglages':
        return <CrmSettings />
    }
  }

  const isTable = tab && SEARCH_TABS.includes(tab.id)
  const navOpen = navChoice ?? !isTable
  const toggleNav = () => {
    const next = !navOpen
    setNavChoice(next)
    try {
      localStorage.setItem(NAV_KEY, next ? '1' : '0')
    } catch {
      /* préférence non conservée */
    }
  }
  const projectOption = CRM_PROJECTS.find((option) => option.key === project)
  // Seuls le projet et la recherche sont communs aux trois listes.
  const search =
    !isLead && tab && SEARCH_TABS.includes(tab.id) ? new URLSearchParams(location.search).get('q')?.trim() : ''
  const tabLink = (entry: (typeof visible)[number]) => ({
    id: entry.id,
    label: t(entry.labelKey),
    to: withCrmProject(
      search && SEARCH_TABS.includes(entry.id) && entry.id !== tab?.id
        ? entry.to + '?' + new URLSearchParams({ q: search })
        : entry.id === tab?.id && !isLead
          ? path + suffix
          : entry.to,
      project,
    ),
    count: tabCount(entry.id),
    current: entry.id === tab?.id,
  })
  const shortcuts = visible.filter((entry) => entry.id === 'jour' || SEARCH_TABS.includes(entry.id)).map(tabLink)
  const navSummary = [
    projectOption ? t(projectOption.labelKey) : t('crmContacts.project.all'),
    tab?.id !== 'jour' && moments.find((moment) => moment.current)?.label,
    tab ? t(tab.labelKey) : undefined,
  ]
    .filter(Boolean)
    .join(' · ')
  const loadingFallback = <p role="status">{t('shell.hub.loading')}</p>
  return (
    <div className="admin-hub crm-hub crm-ui-shell">
      <div className="crm-hub-strip">
        <button
          type="button"
          className="crm-hub-navtoggle"
          aria-expanded={navOpen}
          aria-controls="crm-hub-nav"
          onClick={toggleNav}
        >
          <span>{navSummary}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
        {!navOpen && !isLead && shortcuts.length > 1 && (
          <CrmSubtabs label={t('crmSuivre.pipeline.quickViewsAria')} tabs={shortcuts} />
        )}
      </div>
      <div id="crm-hub-nav" className="crm-hub-nav" hidden={!navOpen}>
        <CrmProjectSwitch
          label={t('crmContacts.project.label')}
          allLabel={t('crmContacts.project.all')}
          options={CRM_PROJECTS.map((option) => ({
            value: option.key,
            label: t(option.labelKey),
            color: option.color,
          }))}
          value={project}
          onChange={setProject}
        />
        <CrmMomentNav label={t('shell.crm.momentsAria')} moments={moments} />
        {tab && currentMoment ? (
          <CrmSubtabs
            label={t('shell.crm.subtabsAria', {
              moment: t(CRM_MOMENTS.find((moment) => moment.id === currentMoment)!.labelKey),
            })}
            tabs={crmTabsOf(currentMoment, visible).map(tabLink)}
            extra={{ label: t('shell.crm.plan'), to: withCrmProject(CRM_PLAN_PATH, project) }}
          />
        ) : (
          <CrmSubtabs
            label={t('shell.crm.plan')}
            tabs={[{ id: 'back', label: t('shell.crm.backToCrm'), to: CRM_HOME_PATH }]}
          />
        )}
      </div>
      <section className="admin-hub-panel" data-hub-tab={tab?.id ?? 'plan'}>
        {/* Les écrans montés tels quels ont leur titre masqué dans un panneau de hub
            (AdminPortal.css, `.admin-hub-panel .pilotage-page`…) : la coque le porte,
            jusqu'à ce que l'écran pose son propre CrmPageHead. */}
        {tab && !isLead && screenTitles === 0 && <CrmPageHead shell title={t(tab.labelKey)} />}
        <CrmTitleSlot.Provider value={titleSlot}>
          <Suspense fallback={loadingFallback}>
            {/* La fiche d'un lead reste montée par le pipeline, quel que soit l'onglet mis en avant. */}
            {tab ? panel(isLead ? 'pipeline' : tab.id) : <CrmPlan visibleTabs={visible} />}
          </Suspense>
        </CrmTitleSlot.Provider>
      </section>
    </div>
  )
}
