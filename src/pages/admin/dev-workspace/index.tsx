import ModelFields, { type Recommendation } from './ModelFields'
import { STATUS_COLOR, PRIORITY_COLOR, TYPE_COLOR } from './colors'
import PageHeader from '../../../components/admin/ui/PageHeader'
import { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { useParams, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  GitBranch,
  GitPullRequest,
  Plus,
  RefreshCw,
  ShieldCheck,
  Target,
  Trash2,
  X,
  XCircle,
  Archive,
} from 'lucide-react'
import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import { useConfirm } from '../../../hooks/useConfirm'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { ACCENT, DEV_PRIORITY_COLORS, DEV_STATUS_COLORS } from '../../../lib/chartColors'
import {
  listDevProjects,
  listDevIssues,
  fetchDevIssueAnalytics,
  type DevIssueAnalytics,
  fetchDevStats,
  fetchDevOverview,
  fetchDevDailyPriorities,
  createDevIssue,
  updateDevIssue,
  deleteDevIssue,
  bulkDevIssues,
  createDevProject,
  addDevIssueComment,
  getDevIssue,
  deleteDevIssueComment,
  STATUS_LABEL,
  STATUS_ORDER,
  PRIORITY_LABEL,
  PRIORITY_ORDER,
  TYPE_LABEL,
  computeWeightedProgress,
  type DevProject,
  type DevIssue,
  type DevIssueComment,
  type DevIssueCommentKind,
  type DevIssueStatus,
  type DevIssuePriority,
  type DevIssueType,
  type DevStats,
  type DevOverview,
  type DevDailyPriorities,
  type DevIssueGithubLink,
  type DevCiStatus,
  type IssueFilters,
} from '../../../services/dev'
import { PRIORITY_ICON, formatRelative, userInitial, ciStatusTone, type DeepLinkParams } from './helpers'
import GithubLinkPanel from './GithubLinkPanel'
import ProjectCreateModal from './ProjectCreateModal'
import IssueDetailPanel from './IssueDetailPanel'
import { ReviewQueue } from './ReviewQueue'
import CommandPalette from './CommandPalette'
import { CompletionRing } from './charts/CompletionRing'
import { MiniStats, type MiniStatItem } from './charts/MiniStats'
import { VelocityChart } from './charts/VelocityChart'
import { StatusBreakdownBar } from './charts/StatusBreakdownBar'
import { HorizontalBarList } from './charts/HorizontalBarList'
import NewTabHint from '../../../components/ui/NewTabHint'
import './DevWorkspace.css'
import '../Production.css'

// Persistance des filtres & préférences d'affichage (A4).
const FILTERS_KEY = 'dev-workspace-prefs-v1'

const QUICK_VIEW_VALUES = ['today', 'all', 'mine', 'urgent', 'blocked', 'review', 'backlog'] as const
type QuickView = (typeof QUICK_VIEW_VALUES)[number]

// Tri client des issues (A7).
const SORT_VALUES = ['activity', 'created', 'priority', 'due'] as const
type SortBy = (typeof SORT_VALUES)[number]

type DevWorkspacePrefs = {
  filters?: IssueFilters
  groupBy?: 'status' | 'priority' | 'none'
  viewMode?: 'list' | 'kanban'
  quickView?: QuickView
  sortBy?: SortBy
}

function readPrefs(): DevWorkspacePrefs {
  try {
    return JSON.parse(localStorage.getItem(FILTERS_KEY) || '{}') as DevWorkspacePrefs
  } catch {
    return {}
  }
}

// Suppression différée avec undo (A9) : l'appel API réel est retardé de 6 s.
const UNDO_DELETE_DELAY_MS = 6000

type PendingDelete = { issue: DevIssue; timer: ReturnType<typeof setTimeout> }

function issueIdentifier(issue: DevIssue) {
  const project = typeof issue.project === 'object' ? issue.project : null
  return project ? `${project.key}-${issue.number}` : issue.identifier
}

function creatorModelLabel(issue: DevIssue): string {
  return issue.createdByModel || translate('devA.workspace.creatorModelUnset')
}

const DevWorkspace = () => {
  const { t } = useI18n()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_DEV)
  const { confirm, ConfirmDialog } = useConfirm()
  const params = useParams<DeepLinkParams>()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const deepIssueId = params.issueId
  const queryProjectId = searchParams.get('project') || undefined
  const deepProjectId = params.projectId || queryProjectId

  const [projects, setProjects] = useState<DevProject[]>([])
  const [issues, setIssues] = useState<DevIssue[]>([])
  const [overview, setOverview] = useState<DevOverview | null>(null)
  const [dailyPriorities, setDailyPriorities] = useState<DevDailyPriorities | null>(null)
  const [stats, setStats] = useState<DevStats | null>(null)
  const [analytics, setAnalytics] = useState<DevIssueAnalytics | null>(null)
  const [issueError, setIssueError] = useState<string | null>(null)
  const [analyticsError, setAnalyticsError] = useState<string | null>(null)
  const dataError = issueError || analyticsError
  const issueRequest = useRef(0)
  const analyticsRequest = useRef(0)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)

  const [loading, setLoading] = useState(true)
  // Init paresseuse depuis localStorage ; le deep link ?project= garde la priorité.
  const [filters, setFilters] = useState<IssueFilters>(() => {
    try {
      const stored = readPrefs()
      return { status: 'open', ...stored.filters, project: deepProjectId ?? stored.filters?.project }
    } catch {
      return { status: 'open', project: deepProjectId }
    }
  })
  const [selectedIssue, setSelectedIssue] = useState<DevIssue | null>(null)
  const [comments, setComments] = useState<DevIssueComment[]>([])
  const [commentDraft, setCommentDraft] = useState('')
  const [groupBy, setGroupBy] = useState<'status' | 'priority' | 'none'>(() => {
    const g = readPrefs().groupBy
    return g === 'priority' || g === 'none' ? g : 'status'
  })
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>(() =>
    readPrefs().viewMode === 'kanban' ? 'kanban' : 'list',
  )
  const [quickView, setQuickView] = useState<QuickView>(() => {
    const q = readPrefs().quickView
    return q && QUICK_VIEW_VALUES.includes(q) ? q : 'all'
  })
  // Tri des issues (A7), persisté avec les autres préférences.
  const [sortBy, setSortBy] = useState<SortBy>(() => {
    const s = readPrefs().sortBy
    return s && SORT_VALUES.includes(s) ? s : 'activity'
  })
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [showArchived, setShowArchived] = useState(false)
  const [showReviewQueue, setShowReviewQueue] = useState(false)
  const [showPalette, setShowPalette] = useState(false)
  const [dragOverCol, setDragOverCol] = useState<DevIssueStatus | null>(null)
  const searchRef = useRef<HTMLInputElement | null>(null)

  // Sélection multiple + bulk actions (A2).
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [lastClickedId, setLastClickedId] = useState<string | null>(null)
  const [bulkStatus, setBulkStatus] = useState<'' | DevIssueStatus>('')
  const [bulkPriority, setBulkPriority] = useState<'' | DevIssuePriority>('')
  const [bulkLabel, setBulkLabel] = useState('')
  const [bulkAssignee, setBulkAssignee] = useState('')
  const [bulkApplying, setBulkApplying] = useState(false)
  const [bulkError, setBulkError] = useState<string | null>(null)

  const [showProjectModal, setShowProjectModal] = useState(false)
  const [projectForm, setProjectForm] = useState({ key: '', name: '', description: '', color: '#7c5cff' })
  const [projectError, setProjectError] = useState<string | null>(null)
  const [savingProject, setSavingProject] = useState(false)

  // Suppression différée avec undo (A9). La ref évite les closures périmées
  // (timer setTimeout + flush au démontage).
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null)
  const pendingDeleteRef = useRef<PendingDelete | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const [showQuickCreate, setShowQuickCreate] = useState(false)
  const [recommendation, setRecommendation] = useState<Recommendation>({
    recommendedModel: null,
    reasoningEffort: null,
  })
  const [quickCreate, setQuickCreate] = useState<{
    title: string
    project: string
    type: DevIssueType
    priority: DevIssuePriority
    status: DevIssueStatus
  }>({ title: '', project: '', type: 'TASK', priority: 'NO_PRIORITY', status: 'TODO' })
  const [creating, setCreating] = useState(false)

  const loadProjects = useCallback(async () => {
    try {
      const data = await listDevProjects(undefined, { includeArchived: showArchived })
      setProjects(data.projects)
      if (data.projects.length && !quickCreate.project) {
        setQuickCreate((q) => ({ ...q, project: data.projects[0]!._id }))
      }
    } catch (e) {
      console.error(e)
    }
  }, [quickCreate.project, showArchived])

  const loadIssues = useCallback(async () => {
    const request = ++issueRequest.current
    setLoading(true)
    setIssueError(null)
    try {
      const data = await listDevIssues(filters)
      if (request !== issueRequest.current) return
      // Un refetch pendant la fenêtre d'undo ne doit pas faire réapparaître
      // l'issue en attente de suppression (elle n'est pas encore supprimée côté serveur).
      const pendingId = pendingDeleteRef.current?.issue._id
      setIssues(pendingId ? data.issues.filter((i) => i._id !== pendingId) : data.issues)
    } catch (e) {
      if (request === issueRequest.current)
        setIssueError(e instanceof Error ? e.message : t('devA.workspace.loadIssuesError'))
    } finally {
      if (request === issueRequest.current) setLoading(false)
    }
  }, [filters, t])

  const loadStats = useCallback(async () => {
    try {
      const s = await fetchDevStats(filters.project, { includeArchived: showArchived })
      setStats(s)
    } catch (e) {
      console.error(e)
    }
  }, [filters.project, showArchived])

  const loadAnalyticsIssues = useCallback(async () => {
    const request = ++analyticsRequest.current
    setAnalyticsError(null)
    setAnalyticsLoading(true)
    setAnalytics(null)
    try {
      const data = await fetchDevIssueAnalytics(filters.project)
      if (request === analyticsRequest.current) setAnalytics(data)
    } catch (e) {
      if (request === analyticsRequest.current)
        setAnalyticsError(e instanceof Error ? e.message : t('devA.workspace.loadChartsError'))
    } finally {
      if (request === analyticsRequest.current) setAnalyticsLoading(false)
    }
  }, [filters.project, t])

  const loadOverview = useCallback(async () => {
    try {
      const data = await fetchDevOverview({ includeArchived: showArchived })
      setOverview(data)
    } catch (e) {
      console.error(e)
    }
  }, [showArchived])

  const loadDailyPriorities = useCallback(async () => {
    try {
      setDailyPriorities(await fetchDevDailyPriorities())
    } catch (e) {
      console.error(e)
    }
  }, [])

  useEffect(() => {
    loadProjects()
  }, [loadProjects])
  useEffect(() => {
    loadIssues()
  }, [loadIssues])
  useEffect(() => {
    loadStats()
  }, [loadStats])
  useEffect(() => {
    loadAnalyticsIssues()
  }, [loadAnalyticsIssues])
  useEffect(() => {
    loadOverview()
  }, [loadOverview])
  useEffect(() => {
    loadDailyPriorities()
  }, [loadDailyPriorities])

  const refreshWorkspace = useCallback(async () => {
    await Promise.all([loadIssues(), loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
  }, [loadIssues, loadStats, loadOverview, loadDailyPriorities, loadAnalyticsIssues])

  const loadIssueDetail = useCallback(
    async (id: string) => {
      try {
        const data = await getDevIssue(id)
        setSelectedIssue(data.issue)
        setComments(data.comments)
      } catch (e) {
        console.error(e)
        // Deep link to an issue that no longer exists: bounce back to workspace root.
        if (location.pathname.startsWith('/admin/dev/issues/')) navigate('/admin/dev/workspace', { replace: true })
      }
    },
    [location.pathname, navigate],
  )

  const handleSelectIssue = (issue: DevIssue) => {
    setSelectedIssue(issue)
    setComments([])
    setCommentDraft('')
    loadIssueDetail(issue._id)
    if (deepIssueId !== issue._id) {
      navigate(`/admin/dev/issues/${issue._id}`, { replace: false })
    }
  }

  const handleCloseDetail = () => {
    setSelectedIssue(null)
    setComments([])
    if (location.pathname.startsWith('/admin/dev/issues/')) {
      navigate('/admin/dev/workspace', { replace: false })
    }
  }

  // Deep link: open the issue when /admin/dev/issues/:id is navigated to.
  useEffect(() => {
    if (deepIssueId && selectedIssue?._id !== deepIssueId) {
      setSelectedIssue(null)
      setComments([])
      setCommentDraft('')
      loadIssueDetail(deepIssueId)
    }
    if (!deepIssueId && selectedIssue && location.pathname === '/admin/dev/workspace') {
      setSelectedIssue(null)
      setComments([])
    }
  }, [deepIssueId, loadIssueDetail, selectedIssue, location.pathname])

  // Deep link: scope filters to the project when /admin/dev/projects/:id is navigated to.
  useEffect(() => {
    if (deepProjectId && filters.project !== deepProjectId) {
      setFilters((f) => ({ ...f, project: deepProjectId }))
    }
  }, [deepProjectId, filters.project])

  // Persistance des filtres + préférences d'affichage.
  useEffect(() => {
    try {
      localStorage.setItem(FILTERS_KEY, JSON.stringify({ filters, groupBy, viewMode, quickView, sortBy }))
    } catch {
      /* quota */
    }
  }, [filters, groupBy, viewMode, quickView, sortBy])

  // La sélection multiple ne survit pas à un changement de filtres.
  useEffect(() => {
    setSelectedIds(new Set())
    setLastClickedId(null)
  }, [filters])

  // Raccourcis clavier globaux (A6) : ⌘K palette, c créer, / recherche, v vue.
  useEffect(() => {
    const overlayOpen = showReviewQueue || showProjectModal
    const onKeyDown = (e: KeyboardEvent) => {
      // ⌘K / Ctrl+K : toggle palette (sauf si un autre overlay est déjà ouvert).
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (overlayOpen) return
        e.preventDefault()
        setShowPalette((v) => !v)
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      // Ignorés si focus dans un champ ou si un overlay est ouvert (palette comprise).
      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      if (overlayOpen || showPalette) return
      if (e.key === 'c') {
        if (canManage && projects.length > 0) {
          e.preventDefault()
          setShowQuickCreate(true)
        }
      } else if (e.key === '/') {
        e.preventDefault()
        searchRef.current?.focus()
      } else if (e.key === 'v') {
        e.preventDefault()
        setViewMode((v) => (v === 'list' ? 'kanban' : 'list'))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showPalette, showReviewQueue, showProjectModal, canManage, projects.length])

  const applyQuickView = (view: typeof quickView) => {
    setQuickView(view)
    setFilters((f) => {
      const base: IssueFilters = { ...f }
      // Reset quick-view-managed fields each time.
      base.assignee = undefined
      base.priority = undefined
      base.label = undefined
      base.blocked = undefined
      base.status = 'open'
      switch (view) {
        case 'mine':
          base.assignee = 'me'
          break
        case 'urgent':
          base.priority = 'URGENT'
          break
        case 'blocked':
          base.blocked = 'true'
          break
        case 'review':
          base.status = 'IN_REVIEW'
          break
        case 'backlog':
          base.status = 'BACKLOG'
          break
        default:
          base.status = 'open'
      }
      return base
    })
  }

  // Mutations
  const handleQuickCreate = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!quickCreate.title.trim() || !quickCreate.project) return
    setCreating(true)
    try {
      await createDevIssue({
        title: quickCreate.title.trim(),
        project: quickCreate.project,
        type: quickCreate.type,
        priority: quickCreate.priority,
        status: quickCreate.status,
        executionProfile:
          recommendation.recommendedModel || recommendation.reasoningEffort
            ? { ...recommendation, context: '', executionPlan: '', verificationPlan: '', handoff: '' }
            : undefined,
      })
      setRecommendation({ recommendedModel: null, reasoningEffort: null })
      setQuickCreate((q) => ({ ...q, title: '' }))
      await Promise.all([loadIssues(), loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
    } catch (err) {
      console.error(err)
    } finally {
      setCreating(false)
    }
  }

  const handlePatchIssue = async (id: string, patch: Partial<DevIssue> & { assignee?: string | null }) => {
    try {
      const updated = await updateDevIssue(id, patch)
      setIssues((prev) => prev.map((i) => (i._id === id ? { ...i, ...updated } : i)))
      if (selectedIssue?._id === id) setSelectedIssue((prev) => (prev ? { ...prev, ...updated } : prev))
      Promise.all([loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
    } catch (err) {
      console.error(err)
    }
  }

  // Suppression différée (A9) : exécute réellement la suppression en attente.
  // En cas d'échec API, l'issue est réinsérée dans la liste + bannière d'erreur.
  const flushDelete = useCallback(async () => {
    const pending = pendingDeleteRef.current
    if (!pending) return
    clearTimeout(pending.timer)
    pendingDeleteRef.current = null
    setPendingDelete(null)
    try {
      await deleteDevIssue(pending.issue._id)
      Promise.all([loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
    } catch (err) {
      console.error(err)
      setIssues((prev) => (prev.some((i) => i._id === pending.issue._id) ? prev : [...prev, pending.issue]))
      setDeleteError(t('devA.workspace.deleteFailed', { id: issueIdentifier(pending.issue) }))
    }
  }, [loadStats, loadOverview, loadDailyPriorities, loadAnalyticsIssues, t])

  const undoDelete = () => {
    const pending = pendingDeleteRef.current
    if (!pending) return
    clearTimeout(pending.timer)
    pendingDeleteRef.current = null
    setPendingDelete(null)
    // L'ordre exact n'a pas besoin d'être préservé : le tri/groupement la replace.
    setIssues((prev) => (prev.some((i) => i._id === pending.issue._id) ? prev : [...prev, pending.issue]))
  }

  const handleDeleteIssue = async (id: string) => {
    if (
      !(await confirm({
        message: t('devA.workspace.confirmDeleteIssue'),
        title: t('devA.workspace.confirmDeleteTitle'),
      }))
    )
      return
    const issue = issues.find((i) => i._id === id)
    if (!issue) return
    // Une seule suppression en attente à la fois : flush immédiat de la précédente.
    if (pendingDeleteRef.current) await flushDelete()
    setDeleteError(null)
    // Retrait optimiste : l'appel API réel part dans 6 s (sauf undo).
    setIssues((prev) => prev.filter((i) => i._id !== id))
    setSelectedIds((prev) => {
      if (!prev.has(id)) return prev
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    if (selectedIssue?._id === id) handleCloseDetail()
    const timer = setTimeout(() => {
      void flushDelete()
    }, UNDO_DELETE_DELAY_MS)
    const pending: PendingDelete = { issue, timer }
    pendingDeleteRef.current = pending
    setPendingDelete(pending)
  }

  // Au démontage : si une suppression est encore en attente, on l'exécute
  // immédiatement (via la ref, pour éviter une closure périmée).
  useEffect(() => {
    return () => {
      const pending = pendingDeleteRef.current
      if (!pending) return
      clearTimeout(pending.timer)
      pendingDeleteRef.current = null
      deleteDevIssue(pending.issue._id).catch((err) => console.error(err))
    }
  }, [])

  const handleAddComment = async (comment: { body: string; kind: DevIssueCommentKind; context: string }) => {
    if (!comment.body || !selectedIssue) return
    try {
      const c = await addDevIssueComment(selectedIssue._id, comment)
      setComments((prev) => [...prev, c])
      setCommentDraft('')
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    if (!selectedIssue) return
    if (
      !(await confirm({
        message: t('devA.workspace.confirmDeleteComment'),
        title: t('devA.workspace.confirmDeleteTitle'),
      }))
    )
      return
    try {
      await deleteDevIssueComment(selectedIssue._id, commentId)
      setComments((prev) => prev.filter((c) => c._id !== commentId))
    } catch (err) {
      console.error(err)
    }
  }

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    setProjectError(null)
    if (!projectForm.key.trim() || !projectForm.name.trim()) {
      setProjectError(t('devA.workspace.projectKeyNameRequired'))
      return
    }
    setSavingProject(true)
    try {
      const created = await createDevProject({
        key: projectForm.key.trim(),
        name: projectForm.name.trim(),
        description: projectForm.description.trim(),
        color: projectForm.color,
      })
      setShowProjectModal(false)
      setProjectForm({ key: '', name: '', description: '', color: '#7c5cff' })
      await loadProjects()
      setFilters((f) => ({ ...f, project: created._id }))
      setQuickCreate((q) => ({ ...q, project: created._id }))
    } catch (err) {
      setProjectError(err instanceof Error ? err.message : t('common.error'))
    } finally {
      setSavingProject(false)
    }
  }

  // Tri client (A7) — appliqué aux groupes de la vue liste et aux colonnes kanban.
  const sortIssues = useCallback(
    (list: DevIssue[]) => {
      const ts = (d: string) => new Date(d).getTime()
      return [...list].sort((a, b) => {
        switch (sortBy) {
          case 'created':
            return ts(b.createdAt) - ts(a.createdAt)
          case 'priority':
            return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
          case 'due': {
            // Échéance croissante, issues sans échéance en dernier.
            const da = a.dueDate ? ts(a.dueDate) : Infinity
            const db = b.dueDate ? ts(b.dueDate) : Infinity
            return da - db
          }
          default:
            return ts(b.updatedAt) - ts(a.updatedAt)
        }
      })
    },
    [sortBy],
  )

  // Group issues for display
  const grouped = useMemo(() => {
    if (groupBy === 'none') return [{ key: t('devA.list.groupAll'), issues: sortIssues(issues), count: issues.length }]
    if (groupBy === 'priority') {
      return PRIORITY_ORDER.map((p) => {
        const list = sortIssues(issues.filter((i) => i.priority === p))
        return { key: PRIORITY_LABEL[p], color: PRIORITY_COLOR[p], issues: list, count: list.length }
      }).filter((g) => g.count > 0)
    }
    return STATUS_ORDER.map((s) => {
      const list = sortIssues(issues.filter((i) => i.status === s))
      return { key: STATUS_LABEL[s], color: STATUS_COLOR[s], issues: list, count: list.length }
    }).filter((g) => g.count > 0)
  }, [issues, groupBy, sortIssues, t])

  // Vue « Ma journée » (A5) : 3 groupes calculés client, ordre fixe, vides masqués.
  // Une issue n'apparaît que dans son premier groupe éligible.
  const todayGroups = useMemo(() => {
    if (quickView !== 'today') return []
    // eslint-disable-next-line react-hooks/purity -- les retards se jugent à l'instant du calcul (recalculé à chaque refetch)
    const now = Date.now()
    const ts = (d: string) => new Date(d).getTime()
    const used = new Set<string>()
    const claim = (list: DevIssue[]) => {
      list.forEach((i) => used.add(i._id))
      return list
    }
    const review = claim(
      issues.filter((i) => i.status === 'IN_REVIEW').sort((a, b) => ts(a.updatedAt) - ts(b.updatedAt)),
    )
    const urgent = claim(
      issues
        .filter(
          (i) =>
            !used.has(i._id) &&
            i.status !== 'DONE' &&
            i.status !== 'CANCELLED' &&
            (i.priority === 'URGENT' || (i.dueDate !== null && ts(i.dueDate) < now)),
        )
        .sort((a, b) => {
          // Échéance la plus proche d'abord (sans échéance en dernier), puis priorité.
          const da = a.dueDate ? ts(a.dueDate) : Infinity
          const db = b.dueDate ? ts(b.dueDate) : Infinity
          if (da !== db) return da - db
          return PRIORITY_ORDER.indexOf(a.priority) - PRIORITY_ORDER.indexOf(b.priority)
        }),
    )
    const inProgress = issues
      .filter((i) => !used.has(i._id) && i.status === 'IN_PROGRESS')
      .sort((a, b) => ts(b.updatedAt) - ts(a.updatedAt))
    return [
      {
        key: t('devA.list.groupReview'),
        color: 'var(--primary)',
        issues: review,
        count: review.length,
        reviewShortcut: true,
      },
      {
        key: t('devA.list.groupUrgent'),
        color: '#ef4444',
        issues: urgent,
        count: urgent.length,
        reviewShortcut: false,
      },
      {
        key: t('devA.list.groupInProgress'),
        color: '#eab308',
        issues: inProgress,
        count: inProgress.length,
        reviewShortcut: false,
      },
    ].filter((g) => g.count > 0)
  }, [issues, quickView, t])

  // Ordre plat des issues visibles (pour la sélection par plage avec Shift).
  const visibleFlat = useMemo(
    () => (quickView === 'today' ? todayGroups.flatMap((g) => g.issues) : grouped.flatMap((g) => g.issues)),
    [grouped, todayGroups, quickView],
  )

  const toggleSelect = (id: string, shift: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (shift && lastClickedId) {
        const ids = visibleFlat.map((i) => i._id)
        const a = ids.indexOf(lastClickedId)
        const b = ids.indexOf(id)
        if (a !== -1 && b !== -1) {
          const [from, to] = a < b ? [a, b] : [b, a]
          for (let i = from; i <= to; i++) next.add(ids[i]!)
          return next
        }
      }
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    setLastClickedId(id)
  }

  const applyBulk = async () => {
    const label = bulkLabel.trim()
    if ((!bulkStatus && !bulkPriority && !label && !bulkAssignee) || selectedIds.size === 0 || bulkApplying) return
    setBulkApplying(true)
    setBulkError(null)
    const patchFor = (id: string) => {
      const issue = issues.find((i) => i._id === id)
      const patch: Partial<Pick<DevIssue, 'status' | 'priority' | 'labels'>> & { assignee?: string | null } = {}
      if (bulkAssignee) patch.assignee = bulkAssignee === 'none' ? null : bulkAssignee
      if (bulkStatus) patch.status = bulkStatus
      if (bulkPriority) patch.priority = bulkPriority
      if (label && issue) patch.labels = Array.from(new Set([...issue.labels, label]))
      return patch
    }
    try {
      const results = await Promise.allSettled([...selectedIds].map((id) => updateDevIssue(id, patchFor(id))))
      const failed = results.filter((r) => r.status === 'rejected').length
      if (failed > 0) {
        console.error(`Bulk : ${failed} mise(s) à jour en échec`, results)
        setBulkError(t('devA.workspace.bulkFailed', { count: failed }))
      }
      await Promise.all([loadIssues(), loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
    } finally {
      setSelectedIds(new Set())
      setLastClickedId(null)
      setBulkStatus('')
      setBulkPriority('')
      setBulkLabel('')
      setBulkAssignee('')
      setBulkApplying(false)
    }
  }

  // Archiver / supprimer en lot : un seul appel serveur, rapport par issue.
  const applyBulkRemoval = async (action: 'archive' | 'delete') => {
    if (selectedIds.size === 0 || bulkApplying) return
    const message =
      action === 'delete'
        ? t('devA.bulk.confirmDelete', { count: selectedIds.size })
        : t('devA.bulk.confirmArchive', { count: selectedIds.size })
    if (!(await confirm({ message, variant: action === 'delete' ? 'danger' : 'warning' }))) return
    setBulkApplying(true)
    setBulkError(null)
    try {
      const report = await bulkDevIssues([...selectedIds], action)
      if (report.failed.length > 0) setBulkError(t('devA.workspace.bulkFailed', { count: report.failed.length }))
      await Promise.all([loadIssues(), loadStats(), loadOverview(), loadDailyPriorities(), loadAnalyticsIssues()])
    } catch (err) {
      setBulkError(err instanceof Error ? err.message : String(err))
    } finally {
      setSelectedIds(new Set())
      setLastClickedId(null)
      setBulkApplying(false)
    }
  }

  const assigneeOptions = useMemo(() => {
    const seen = new Map<string, string>()
    for (const p of projects) {
      for (const u of [p.lead, ...(p.members ?? [])]) {
        if (u?._id && !seen.has(u._id)) seen.set(u._id, u.name || u.email || u._id)
      }
    }
    return [...seen.entries()].map(([id, name]) => ({ id, name }))
  }, [projects])

  const projectOverview = useMemo(() => {
    if (!overview) return []
    const dailyByProjectId = new Map(dailyPriorities?.projects.map((state) => [state.project._id, state]) ?? [])
    return [...overview.projects]
      .sort((a, b) => new Date(b.lastActivityAt).getTime() - new Date(a.lastActivityAt).getTime())
      .map((p) => {
        const active = (p.counts.byStatus.IN_PROGRESS || 0) + (p.counts.byStatus.IN_REVIEW || 0)
        return {
          project: { _id: p._id, key: p.key, name: p.name, color: p.color, status: p.status },
          total: p.counts.total,
          done: p.counts.done,
          active,
          urgent: p.counts.urgent,
          blocked: p.counts.blocked,
          percent: p.progress,
          lastActivityAt: p.lastActivityAt,
          nextAction: dailyByProjectId.get(p._id)?.nextAction ?? null,
          healthState: dailyByProjectId.get(p._id)?.state ?? null,
        }
      })
  }, [overview, dailyPriorities])

  const visibleProjectOverview = showAllProjects ? projectOverview : projectOverview.slice(0, 6)

  const globalCompletion = stats ? computeWeightedProgress(stats.byStatus as Record<DevIssueStatus, number>) : 0

  // Tous les graphiques utilisent des agrégats serveur, indépendants des pages de tickets.
  const miniStats: MiniStatItem[] = useMemo(() => {
    if (!stats) return []
    return [
      { key: 'open', label: t('devA.overview.statOpen'), value: stats.open, tone: 'neutral' },
      {
        key: 'urgent',
        label: t('devA.quickView.urgent'),
        value: stats.urgent ?? stats.byPriority.URGENT ?? 0,
        tone: 'critical',
      },
      {
        key: 'blocked',
        label: t('devA.quickView.blocked'),
        value: stats.blocked ?? stats.byStatus.BLOCKED ?? 0,
        tone: 'serious',
      },
      { key: 'done14', label: t('devA.overview.statDone14'), value: stats.completedRecent, tone: 'good' },
    ]
  }, [stats, t])

  const statusSegments = useMemo(() => {
    if (!stats) return []
    return STATUS_ORDER.map((s) => ({
      key: s,
      label: STATUS_LABEL[s],
      value: stats.byStatus[s] || 0,
      color: DEV_STATUS_COLORS[s],
    }))
  }, [stats])

  const priorityRows = useMemo(() => {
    if (!stats) return []
    return PRIORITY_ORDER.map((p) => ({
      key: p,
      label: PRIORITY_LABEL[p],
      value: stats.byPriority[p] || 0,
      color: DEV_PRIORITY_COLORS[p],
    })).filter((r) => r.value > 0)
  }, [stats])

  const velocitySeries = analytics?.velocity ?? []
  const creatorModelRows = (analytics?.creatorModels ?? []).map((r) => ({ ...r, color: ACCENT }))

  const renderRow = (issue: DevIssue) => {
    const project = typeof issue.project === 'object' ? issue.project : null
    return (
      // Clic sur la ligne : confort souris ; le titre est un bouton natif (Entrée et Espace, A11Y-02).
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- clic de conteneur = confort souris, un bouton natif interne porte l’action au clavier (A11Y-02)
      <div
        key={issue._id}
        className={`dev-row${selectedIssue?._id === issue._id ? ' selected' : ''}`}
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest('button, a, input')) handleSelectIssue(issue)
        }}
      >
        <input
          type="checkbox"
          className="dev-row-check"
          aria-label={t('bulk.selectRowAria', { name: issue.title })}
          checked={selectedIds.has(issue._id)}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => toggleSelect(issue._id, (e.nativeEvent as MouseEvent).shiftKey)}
        />
        <span
          className="dev-row-priority"
          title={PRIORITY_LABEL[issue.priority]}
          style={{ ['--prio-color' as never]: PRIORITY_COLOR[issue.priority] }}
        >
          {PRIORITY_ICON[issue.priority]}
        </span>
        <span className="dev-row-identifier">{project ? `${project.key}-${issue.number}` : issue.identifier}</span>
        <span
          className="dev-row-status"
          style={{ color: STATUS_COLOR[issue.status] }}
          title={STATUS_LABEL[issue.status]}
        >
          <span
            className={`dev-row-status-dot${issue.status === 'DONE' || issue.status === 'CANCELLED' ? ' filled' : ''}`}
          />
        </span>
        <button type="button" className="dev-row-title dev-row-title-btn" onClick={() => handleSelectIssue(issue)}>
          {issue.title}
        </button>
        <span className="dev-row-type" style={{ ['--type-color' as never]: TYPE_COLOR[issue.type] }}>
          {TYPE_LABEL[issue.type]}
        </span>
        <span className="dev-row-labels">
          {issue.labels.slice(0, 2).map((l) => (
            <span key={l} className="dev-row-label">
              {l}
            </span>
          ))}
          {issue.labels.length > 2 && <span className="dev-row-label">+{issue.labels.length - 2}</span>}
        </span>
        <span
          className={`dev-row-model${issue.createdByModel ? '' : ' unknown'}`}
          title={t('devA.workspace.creatorModelTitle', { model: creatorModelLabel(issue) })}
        >
          {creatorModelLabel(issue)}
        </span>
        <span className="dev-row-date">{formatRelative(issue.updatedAt)}</span>
        <span
          className={`dev-row-assignee${issue.assignee ? ' filled' : ''}`}
          title={issue.assignee?.name || issue.assignee?.email || t('devA.workspace.unassignedFem')}
        >
          {issue.assignee ? userInitial(issue.assignee) : '?'}
        </span>
      </div>
    )
  }

  return (
    <div className="dev-workspace production-page production-list">
      {ConfirmDialog}
      {dataError && (
        <div className="dev-empty" role="alert">
          {dataError}{' '}
          <button className="dev-btn" onClick={refreshWorkspace}>
            {t('devA.common.retry')}
          </button>
        </div>
      )}

      <div className="production-header">
        <PageHeader
          eyebrow={t('shell.navItem.dev')}
          title={t('devA.workspace.title')}
          subtitle={t('devA.workspace.subtitle', { projects: stats?.totalProjects ?? 0, open: stats?.open ?? 0 })}
          actions={
            <div className="dev-header-actions">
              <button
                type="button"
                aria-label={t('devA.workspace.refreshTitle')}
                className="dev-btn subtle"
                onClick={refreshWorkspace}
                title={t('devA.workspace.refreshTitle')}
              >
                <RefreshCw size={13} />
              </button>
              {(stats?.byStatus?.IN_REVIEW ?? 0) > 0 && (
                <button
                  className="dev-btn review"
                  onClick={() => setShowReviewQueue(true)}
                  title={t('devA.workspace.openReviewQueue')}
                >
                  <Check size={13} /> {t('devA.workspace.toValidateCount', { count: stats!.byStatus.IN_REVIEW })}
                </button>
              )}
              {canManage && (
                <>
                  <button className="dev-btn subtle" onClick={() => setShowProjectModal(true)}>
                    <Plus size={13} /> {t('devA.workspace.addProject')}
                  </button>
                  <button
                    className="dev-btn primary"
                    onClick={() => setShowQuickCreate((s) => !s)}
                    disabled={projects.length === 0}
                    title={projects.length === 0 ? t('devA.workspace.createProjectFirst') : undefined}
                  >
                    <Plus size={13} /> {t('devA.workspace.newIssue')}
                  </button>
                </>
              )}
            </div>
          }
        />
      </div>

      {stats && (
        <div className="dev-overview">
          <section className="dev-command-card">
            <div className="dev-command-card-main">
              <span className="dev-kicker">Command center</span>
              <div className="dev-command-ring-row">
                <CompletionRing percent={globalCompletion} />
                <div className="dev-command-ring-caption">
                  <span className="dev-command-ring-value">{globalCompletion}%</span>
                  <span className="dev-command-ring-label">{t('devA.overview.completion')}</span>
                </div>
              </div>
            </div>
            <MiniStats items={miniStats} />
          </section>

          <section className="dev-viz-grid" aria-label={t('devA.overview.vizAria')}>
            <div className="dev-viz-card">
              <span className="dev-kicker">{t('devA.overview.velocityKicker')}</span>
              <h3>{t('devA.overview.velocityTitle')}</h3>
              {analyticsLoading ? (
                <div className="dev-viz-loading">{t('devA.common.loading')}</div>
              ) : (
                <VelocityChart data={velocitySeries} />
              )}
            </div>
            <div className="dev-viz-card">
              <span className="dev-kicker">{t('devA.overview.breakdownKicker')}</span>
              <h3>{t('devA.overview.byStatus')}</h3>
              <StatusBreakdownBar segments={statusSegments} />
            </div>
            <div className="dev-viz-card">
              <span className="dev-kicker">{t('devA.overview.severityKicker')}</span>
              <h3>{t('devA.overview.byPriority')}</h3>
              <HorizontalBarList rows={priorityRows} ariaLabel={t('devA.overview.byPriority')} />
            </div>
            <div className="dev-viz-card">
              <span className="dev-kicker">{t('devA.overview.originKicker')}</span>
              <h3>{t('devA.overview.byCreatorModel')}</h3>
              {analyticsLoading ? (
                <div className="dev-viz-loading">{t('devA.common.loading')}</div>
              ) : (
                <HorizontalBarList rows={creatorModelRows} ariaLabel={t('devA.overview.byCreatorModel')} />
              )}
            </div>
          </section>

          {dailyPriorities && (
            <section className="dev-daily-priorities" aria-label={t('devA.daily.aria')}>
              <header className="dev-daily-header">
                <div>
                  <span className="dev-kicker">{t('devA.daily.kicker')}</span>
                  <h2>{t('devA.daily.title')}</h2>
                </div>
                <span className="dev-daily-freshness">
                  {t('devA.daily.freshness', { when: formatRelative(dailyPriorities.generatedAt) })}
                </span>
              </header>
              {dailyPriorities.items.length === 0 ? (
                <div className="dev-daily-empty">
                  <ShieldCheck size={16} aria-hidden />
                  {t('devA.daily.empty')}
                </div>
              ) : (
                <ol className="dev-daily-list">
                  {dailyPriorities.items.map((item) => (
                    <li key={item.id} className={`dev-daily-item severity-${item.severity}`}>
                      <span className="dev-daily-icon" aria-hidden>
                        {item.kind === 'build_failure' ? (
                          <AlertTriangle size={15} />
                        ) : item.kind === 'pr_review' ? (
                          <GitPullRequest size={15} />
                        ) : (
                          <CircleDot size={15} />
                        )}
                      </span>
                      <div className="dev-daily-main">
                        <div className="dev-daily-title-row">
                          <strong>{item.title}</strong>
                          <span
                            className="dev-daily-project"
                            style={{ ['--project-color' as never]: item.project.color }}
                          >
                            {item.project.key}
                          </span>
                        </div>
                        <span>{item.description}</span>
                        <small>
                          {t('devA.daily.source', {
                            source:
                              item.source.type === 'ci'
                                ? t('devA.daily.sourceCi')
                                : item.source.type === 'pull_request'
                                  ? t('devA.daily.sourcePr')
                                  : item.source.type === 'freshness'
                                    ? t('devA.daily.sourceFreshness')
                                    : t('devA.daily.sourceIssue'),
                            when: formatRelative(item.source.observedAt),
                          })}
                        </small>
                      </div>
                      {item.action.href ? (
                        <a
                          className="dev-daily-action"
                          href={item.action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.action.label}
                          <NewTabHint />
                        </a>
                      ) : (
                        <button
                          className="dev-daily-action"
                          type="button"
                          onClick={() => navigate(`/admin/dev/issues/${item.issue._id}`)}
                        >
                          {item.action.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {(projectOverview.length > 0 || showArchived) && (
            <section className="dev-project-overview-block" aria-label={t('devA.projects.aria')}>
              <div className="dev-project-strip-header">
                <span>{t('devA.projects.heading')}</span>
                <small>{t('devA.projects.sortNote')}</small>
                <label className="dev-project-archived-toggle">
                  <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />{' '}
                  {t('devA.projects.showArchived')}
                </label>
                {projectOverview.length > 6 && (
                  <button type="button" className="dev-project-toggle" onClick={() => setShowAllProjects((v) => !v)}>
                    {showAllProjects ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    {showAllProjects
                      ? t('devA.projects.collapse')
                      : t('devA.projects.showAll', { count: projectOverview.length })}
                  </button>
                )}
              </div>
              <div className={'dev-project-strip' + (showAllProjects ? ' expanded' : '')}>
                {visibleProjectOverview.map(
                  ({
                    project,
                    total,
                    done,
                    active,
                    urgent,
                    blocked,
                    percent,
                    lastActivityAt,
                    nextAction,
                    healthState,
                  }) => (
                    <button
                      key={project._id}
                      type="button"
                      className={'dev-project-card' + (filters.project === project._id ? ' selected' : '')}
                      onClick={() => navigate(`/admin/dev/projects/${project._id}`)}
                      style={{ ['--project-color' as never]: project.color || '#7c5cff' }}
                      title={t('devA.projects.openCockpit')}
                    >
                      <span className="dev-project-card-key">{project.key}</span>
                      <strong>{project.name}</strong>
                      {project.status === 'ARCHIVED' && (
                        <span className="dev-project-card-archived">{t('devA.projects.archivedBadge')}</span>
                      )}
                      <span className="dev-project-card-meta">
                        {t('devA.projects.doneActive', { done, total, active })}
                      </span>
                      <span className="dev-project-card-activity">
                        {t('devA.projects.updated', { when: formatRelative(lastActivityAt) })}
                      </span>
                      <span className="dev-project-progress">
                        <span style={{ width: percent + '%' }} />
                      </span>
                      <span className="dev-project-card-footer">
                        <span className={urgent ? 'warn' : ''}>
                          {t('devA.projects.urgentCount', { count: urgent })}
                        </span>
                        <span className={blocked ? 'warn' : ''}>
                          {blocked
                            ? t('devA.projects.blockedCount', { count: blocked })
                            : t('devA.projects.progressPercent', { percent })}
                        </span>
                      </span>
                      <span className={`dev-project-next-action${healthState === 'healthy' ? ' healthy' : ''}`}>
                        {nextAction
                          ? t('devA.projects.nextAction', { id: nextAction.issue.identifier })
                          : t('devA.projects.healthy')}
                      </span>
                    </button>
                  ),
                )}
              </div>
            </section>
          )}
        </div>
      )}

      <div className="dev-quick-views">
        {(
          [
            ['today', t('devA.quickView.today')],
            ['all', t('devA.quickView.all')],
            ['mine', t('devA.quickView.mine')],
            ['urgent', t('devA.quickView.urgent')],
            ['blocked', t('devA.quickView.blocked')],
            ['review', t('devA.quickView.review')],
            ['backlog', t('devA.quickView.backlog')],
          ] as Array<[typeof quickView, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={'dev-quick-view-btn' + (quickView === key ? ' active' : '')}
            onClick={() => applyQuickView(key)}
          >
            {label}
          </button>
        ))}
        <div className="dev-view-mode">
          <button
            type="button"
            className={'dev-view-mode-btn' + (viewMode === 'list' ? ' active' : '')}
            onClick={() => setViewMode('list')}
            title={t('devA.view.listTitle')}
          >
            {t('devA.view.list')}
          </button>
          <button
            type="button"
            className={'dev-view-mode-btn' + (viewMode === 'kanban' ? ' active' : '')}
            onClick={() => setViewMode('kanban')}
            title={t('devA.view.kanbanTitle')}
          >
            {t('devA.view.kanban')}
          </button>
        </div>
      </div>

      <div className="dev-toolbar">
        <input
          aria-label={t('a11y.search')}
          ref={searchRef}
          className="dev-search"
          placeholder={t('devA.toolbar.searchPlaceholder')}
          value={filters.q || ''}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
        />
        <select
          aria-label={t('devA.toolbar.filterProject')}
          className="dev-select"
          value={filters.project || 'all'}
          onChange={(e) => {
            const next = e.target.value === 'all' ? undefined : e.target.value
            setFilters((f) => ({ ...f, project: next }))
          }}
        >
          <option value="all">{t('devA.toolbar.allProjects')}</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.key} · {p.name}
            </option>
          ))}
        </select>
        {filters.project && (
          <button
            type="button"
            className="dev-btn subtle"
            onClick={() => navigate(`/admin/dev/projects/${filters.project}`)}
            title={t('devA.toolbar.openProjectCockpit')}
          >
            <Target size={12} /> {t('devA.toolbar.projectCockpit')}
          </button>
        )}
        <select
          aria-label={t('devA.toolbar.filterStatus')}
          className="dev-select"
          value={filters.status || 'open'}
          onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as IssueFilters['status'] }))}
        >
          <option value="open">{t('devA.toolbar.statusOpen')}</option>
          <option value="all">{t('devA.toolbar.statusAll')}</option>
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <select
          aria-label={t('devA.toolbar.filterPriority')}
          className="dev-select"
          value={filters.priority || 'all'}
          onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as IssueFilters['priority'] }))}
        >
          <option value="all">{t('devA.toolbar.allPriorities')}</option>
          {PRIORITY_ORDER.map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABEL[p]}
            </option>
          ))}
        </select>
        <select
          aria-label={t('devA.toolbar.filterType')}
          className="dev-select"
          value={filters.type || 'all'}
          onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value as IssueFilters['type'] }))}
        >
          <option value="all">{t('devA.toolbar.allTypes')}</option>
          {Object.entries(TYPE_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select
          aria-label={t('devA.toolbar.filterAssignee')}
          className="dev-select"
          value={filters.assignee || 'all'}
          onChange={(e) => setFilters((f) => ({ ...f, assignee: e.target.value as IssueFilters['assignee'] }))}
        >
          <option value="all">{t('devA.toolbar.allAssignees')}</option>
          <option value="me">{t('devA.toolbar.assigneeMe')}</option>
          <option value="unassigned">{t('devA.toolbar.assigneeNone')}</option>
        </select>
        <select
          aria-label={t('devA.toolbar.groupBy')}
          className="dev-select"
          value={groupBy}
          onChange={(e) => setGroupBy(e.target.value as 'status' | 'priority' | 'none')}
        >
          <option value="status">{t('devA.toolbar.groupStatus')}</option>
          <option value="priority">{t('devA.toolbar.groupPriority')}</option>
          <option value="none">{t('devA.toolbar.groupNone')}</option>
        </select>
        <select
          aria-label={t('devA.toolbar.sortTitle')}
          className="dev-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          title={t('devA.toolbar.sortTitle')}
        >
          <option value="activity">{t('devA.toolbar.sortActivity')}</option>
          <option value="created">{t('devA.toolbar.sortCreated')}</option>
          <option value="priority">{t('devA.toolbar.sortPriority')}</option>
          <option value="due">{t('devA.toolbar.sortDue')}</option>
        </select>
      </div>

      <div className={`dev-body${selectedIssue ? ' with-detail' : ''}`}>
        <div className="dev-list">
          {canManage && showQuickCreate && (
            <form className="dev-quick-create" onSubmit={handleQuickCreate}>
              <select
                aria-label={t('devA.quickCreate.project')}
                value={quickCreate.project}
                onChange={(e) => setQuickCreate((q) => ({ ...q, project: e.target.value }))}
              >
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.key}
                  </option>
                ))}
              </select>
              <input
                aria-label={t('devA.detail.title')}
                className="title"
                placeholder={t('devA.quickCreate.titlePlaceholder')}
                value={quickCreate.title}
                onChange={(e) => setQuickCreate((q) => ({ ...q, title: e.target.value }))}
                autoFocus
              />
              <select
                aria-label={t('devA.detail.type')}
                value={quickCreate.type}
                onChange={(e) => setQuickCreate((q) => ({ ...q, type: e.target.value as DevIssueType }))}
              >
                {Object.entries(TYPE_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <select
                aria-label={t('devA.detail.priority')}
                value={quickCreate.priority}
                onChange={(e) => setQuickCreate((q) => ({ ...q, priority: e.target.value as DevIssuePriority }))}
              >
                {PRIORITY_ORDER.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABEL[p]}
                  </option>
                ))}
              </select>
              <select
                aria-label={t('devA.detail.status')}
                value={quickCreate.status}
                onChange={(e) => setQuickCreate((q) => ({ ...q, status: e.target.value as DevIssueStatus }))}
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
              <ModelFields compact value={recommendation} onChange={setRecommendation} disabled={creating} />
              <button type="submit" className="dev-btn primary" disabled={creating || !quickCreate.title.trim()}>
                {creating ? '…' : t('devA.quickCreate.submit')}
              </button>
              <button type="button" className="dev-btn subtle" onClick={() => setShowQuickCreate(false)}>
                {t('common.cancel')}
              </button>
            </form>
          )}

          {loading ? (
            <div className="dev-loading">{t('devA.common.loading')}</div>
          ) : issues.length === 0 ? (
            <div className="dev-empty">
              {t('devA.list.empty')}
              {projects.length === 0 && canManage && (
                <div style={{ marginTop: 12 }}>
                  <button className="dev-btn primary" onClick={() => setShowProjectModal(true)}>
                    {t('devA.list.createFirstProject')}
                  </button>
                </div>
              )}
            </div>
          ) : viewMode === 'kanban' ? (
            <div className="dev-kanban">
              {STATUS_ORDER.filter((s) => s !== 'CANCELLED').map((status) => {
                const colIssues = sortIssues(issues.filter((i) => i.status === status))
                return (
                  <div
                    key={status}
                    className={'dev-kanban-col' + (dragOverCol === status ? ' drag-over' : '')}
                    style={{ ['--col-color' as never]: STATUS_COLOR[status] }}
                    onDragOver={(e) => {
                      e.preventDefault()
                      e.dataTransfer.dropEffect = 'move'
                      setDragOverCol(status)
                    }}
                    onDragLeave={() => setDragOverCol((c) => (c === status ? null : c))}
                    onDrop={(e) => {
                      e.preventDefault()
                      setDragOverCol(null)
                      const id = e.dataTransfer.getData('text/plain')
                      const dropped = issues.find((i) => i._id === id)
                      if (id && dropped && dropped.status !== status) handlePatchIssue(id, { status })
                    }}
                  >
                    <header
                      className="dev-kanban-col-header"
                      style={{ ['--col-color' as never]: STATUS_COLOR[status] }}
                    >
                      <span className="dev-kanban-col-dot" />
                      <span className="dev-kanban-col-title">{STATUS_LABEL[status]}</span>
                      <span className="dev-kanban-col-count">{colIssues.length}</span>
                    </header>
                    <div className="dev-kanban-col-body">
                      {colIssues.length === 0 ? (
                        <div className="dev-kanban-empty">—</div>
                      ) : (
                        colIssues.map((issue) => {
                          const project = typeof issue.project === 'object' ? issue.project : null
                          return (
                            <button
                              key={issue._id}
                              type="button"
                              className={'dev-kanban-card' + (selectedIssue?._id === issue._id ? ' selected' : '')}
                              onClick={() => handleSelectIssue(issue)}
                              style={{ ['--prio-color' as never]: PRIORITY_COLOR[issue.priority] }}
                              draggable={canManage}
                              onDragStart={(e) => {
                                e.dataTransfer.setData('text/plain', issue._id)
                                e.dataTransfer.effectAllowed = 'move'
                              }}
                            >
                              <div className="dev-kanban-card-top">
                                <span className="dev-kanban-card-id">
                                  {project ? `${project.key}-${issue.number}` : issue.identifier}
                                </span>
                                <span className="dev-kanban-card-prio">{PRIORITY_ICON[issue.priority]}</span>
                              </div>
                              <div className="dev-kanban-card-title">{issue.title}</div>
                              <div className="dev-kanban-card-meta">
                                <span
                                  className="dev-kanban-card-type"
                                  style={{ ['--type-color' as never]: TYPE_COLOR[issue.type] }}
                                >
                                  {TYPE_LABEL[issue.type]}
                                </span>
                                {issue.labels.slice(0, 2).map((l) => (
                                  <span key={l} className="dev-kanban-card-label">
                                    {l}
                                  </span>
                                ))}
                                {issue.assignee && (
                                  <span
                                    className="dev-kanban-card-assignee"
                                    title={issue.assignee.name || issue.assignee.email}
                                  >
                                    {userInitial(issue.assignee)}
                                  </span>
                                )}
                              </div>
                            </button>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : quickView === 'today' ? (
            // Vue « Ma journée » : 3 groupes client à accent couleur (A5).
            todayGroups.length === 0 ? (
              <div className="dev-empty">{t('devA.list.todayEmpty')}</div>
            ) : (
              todayGroups.map((group) => (
                <div key={group.key}>
                  <div className="dev-list-group-header dev-today-group" style={{ color: group.color }}>
                    {group.key}
                    <span className="dev-list-group-count">{group.count}</span>
                    {group.reviewShortcut && (
                      <button type="button" className="dev-today-review-link" onClick={() => setShowReviewQueue(true)}>
                        {t('devA.list.openReviewQueue')}
                      </button>
                    )}
                  </div>
                  {group.issues.map(renderRow)}
                </div>
              ))
            )
          ) : (
            grouped.map((group) => (
              <div key={group.key}>
                <div className="dev-list-group-header" style={{ color: (group as { color?: string }).color }}>
                  {group.key}
                  <span className="dev-list-group-count">{group.count}</span>
                </div>
                {group.issues.map(renderRow)}
              </div>
            ))
          )}
        </div>

        {selectedIssue && (
          <IssueDetailPanel
            issue={selectedIssue}
            comments={comments}
            user={user}
            canManage={canManage}
            commentDraft={commentDraft}
            setCommentDraft={setCommentDraft}
            setIssue={setSelectedIssue}
            onPatch={handlePatchIssue}
            onClose={handleCloseDetail}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
            onDeleteIssue={handleDeleteIssue}
          />
        )}
      </div>

      {(selectedIds.size > 0 || bulkError) && (
        <div className="dev-bulk-bar">
          {bulkError ? (
            <>
              <span className="dev-bulk-error">{bulkError}</span>
              <button
                type="button"
                aria-label={t('common.close')}
                className="dev-btn subtle"
                onClick={() => setBulkError(null)}
                title={t('common.close')}
              >
                <X size={12} />
              </button>
            </>
          ) : (
            <>
              <span className="dev-bulk-count">{t('devA.bulk.selected', { count: selectedIds.size })}</span>
              <select
                aria-label={t('devA.bulk.statusLabel')}
                className="dev-select"
                value={bulkStatus}
                onChange={(e) => setBulkStatus(e.target.value as '' | DevIssueStatus)}
              >
                <option value="">{t('devA.bulk.status')}</option>
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
              <select
                aria-label={t('devA.bulk.priorityLabel')}
                className="dev-select"
                value={bulkPriority}
                onChange={(e) => setBulkPriority(e.target.value as '' | DevIssuePriority)}
              >
                <option value="">{t('devA.bulk.priority')}</option>
                {PRIORITY_ORDER.map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABEL[p]}
                  </option>
                ))}
              </select>
              <select
                aria-label={t('devA.bulk.assigneeLabel')}
                className="dev-select"
                value={bulkAssignee}
                onChange={(e) => setBulkAssignee(e.target.value)}
              >
                <option value="">{t('devA.bulk.assignee')}</option>
                <option value="none">{t('devA.bulk.unassign')}</option>
                {assigneeOptions.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
              <input
                aria-label={t('devA.bulk.labelLabel')}
                className="dev-bulk-label-input"
                placeholder={t('devA.bulk.labelPlaceholder')}
                value={bulkLabel}
                onChange={(e) => setBulkLabel(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void applyBulk()
                }}
              />
              <button
                className="dev-btn primary"
                onClick={() => void applyBulk()}
                disabled={bulkApplying || (!bulkStatus && !bulkPriority && !bulkLabel.trim() && !bulkAssignee)}
              >
                {bulkApplying ? '…' : t('devA.bulk.apply')}
              </button>
              <button
                className="dev-btn subtle"
                disabled={bulkApplying}
                onClick={() => void applyBulkRemoval('archive')}
              >
                <Archive size={12} /> {t('devA.bulk.archive')}
              </button>
              <button
                className="dev-btn subtle"
                disabled={bulkApplying}
                onClick={() => void applyBulkRemoval('delete')}
              >
                <Trash2 size={12} /> {t('devA.bulk.delete')}
              </button>
              <button
                type="button"
                aria-label={t('devA.bulk.clear')}
                className="dev-btn subtle"
                onClick={() => setSelectedIds(new Set())}
                title={t('devA.bulk.clear')}
              >
                <X size={12} />
              </button>
            </>
          )}
        </div>
      )}

      {/* Toast undo (A9) : même zone que la bulk bar ; décalé au-dessus si elle est visible. */}
      {pendingDelete && (
        <div
          className={'dev-undo-toast' + (selectedIds.size > 0 || bulkError ? ' lift-1' : '')}
          role="status"
          aria-live="polite"
        >
          <span>{t('devA.undo.deleted', { id: issueIdentifier(pendingDelete.issue) })}</span>
          <button type="button" className="dev-undo-toast-btn" onClick={undoDelete}>
            {t('common.cancel')}
          </button>
        </div>
      )}

      {deleteError && (
        <div
          className={
            'dev-undo-toast error' +
            (selectedIds.size > 0 || bulkError
              ? pendingDelete
                ? ' lift-2'
                : ' lift-1'
              : pendingDelete
                ? ' lift-1'
                : '')
          }
          role="alert"
        >
          <span>{deleteError}</span>
          <button
            aria-label={t('common.close')}
            type="button"
            className="dev-undo-toast-btn"
            onClick={() => setDeleteError(null)}
            title={t('common.close')}
          >
            <X size={12} />
          </button>
        </div>
      )}

      {showPalette && (
        <CommandPalette
          issues={issues}
          projects={projects}
          canCreate={canManage && projects.length > 0}
          onClose={() => setShowPalette(false)}
          onSelectIssue={handleSelectIssue}
          onNewIssue={() => setShowQuickCreate(true)}
          onOpenReviewQueue={() => setShowReviewQueue(true)}
          onToggleViewMode={() => setViewMode((v) => (v === 'list' ? 'kanban' : 'list'))}
          onShowToday={() => applyQuickView('today')}
          onOpenCockpit={(id) => navigate(`/admin/dev/projects/${id}`)}
        />
      )}

      {showReviewQueue && (
        <ReviewQueue
          canManage={canManage}
          projects={projects}
          onClose={() => setShowReviewQueue(false)}
          onChanged={() => {
            loadIssues()
            loadStats()
            loadOverview()
          }}
        />
      )}

      {showProjectModal && (
        <ProjectCreateModal
          form={projectForm}
          setForm={setProjectForm}
          error={projectError}
          saving={savingProject}
          onSubmit={handleCreateProject}
          onClose={() => setShowProjectModal(false)}
        />
      )}
    </div>
  )
}

export default DevWorkspace
