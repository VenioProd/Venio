import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type MutableRefObject,
} from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { Columns3, Download, Search, SearchX, SlidersHorizontal } from 'lucide-react'
import { apiFetch } from '../../../../lib/api'
import { logInteraction } from '../../../../services/interactions'
import Dialog from '../automations/Dialog'
import ConfirmModal from '../../../../components/ConfirmModal'
import { csvLines, downloadCsv, exportToCsv } from '../../../../lib/exportCsv'
import { useI18n } from '../../../../context/I18nContext'
import type { MessageKey } from '../../../../i18n'
import type { AdminUser, Lead } from '../../../../types/crm.types'
import EnrollDialog from '../sequences/EnrollDialog'
import PipelineHead from '../PipelineHead'
import { CrmEmpty } from '../../../../components/admin/crm-ui'
import {
  CRM_PRIORITIES,
  CRM_PROJECTS,
  CRM_STATUSES,
  CRM_TEMPERATURES,
  STATUS_MAP,
  leadEntity,
  parseEntityParam,
} from '../constants'
import {
  CALL_COLUMNS,
  COLUMN_GROUPS,
  COLUMN_MAP,
  DEFAULT_COLUMNS,
  RICH_COLUMNS,
  formatEuro,
  daysSince,
  isLate,
  isOpen,
  lastActivityOf,
  weightedOf,
  type ColumnContext,
  type RichColumn,
} from './columns'
import {
  bulkLeads,
  createView,
  deleteView,
  fetchLeadSignals,
  listViews,
  updateView,
  type BulkAction,
  type CrmView,
  type LeadSignals,
  type RichFilters,
} from './api'
import './rich.css'
import { useCallOutcomes } from '../useCallOutcomes'
import { callColorOf } from '../callColor'
import { storeCrmProject } from '../../../../lib/crmProject'
import { clearLeadPageSizes, type LeadPageState } from '../leadPages'
import type { CallOutcome } from '../../../../services/externalSales'

interface Props {
  leads: Lead[]
  page?: LeadPageState & { loadMore: () => void; exportRows: () => AsyncIterable<Lead[]> }
  admins: AdminUser[]
  adminsById: Record<string, AdminUser>
  canManageCrm: boolean
  currentUserId?: string
  onOpenLead: (lead: Lead) => void
  onReload: () => Promise<void>
  onError: (message: string) => void
  /** Filtre plateforme tenu par l'URL (?project=) pour rester partageable entre les vues. */
  project: string
  onProjectChange: (project: string) => void
  entityFilter?: ReactNode
  exportRef?: MutableRefObject<(() => void) | null>
  updatedLead?: Lead | null
  onUpdateLead?: (id: string, patch: Record<string, unknown>) => Promise<void>
  renderBoard?: (leads: Lead[]) => ReactNode
  /** Actions de l'en-tête de page (bascule Tableau / Kanban, « Nouveau lead »). Sans elles, pas d'en-tête. */
  headActions?: ReactNode
  /** Onglet des clients signés, avec ses indicateurs et filtres propres. */
  signed?: boolean
  /** Fond des lignes selon le dernier résultat d'appel (`callColor.ts`). */
  callColors?: boolean
  /** Partage pipeline / Clients signés, réappliqué aux archives chargées à part. */
  leadScope?: (lead: Lead) => boolean
  /** Fiches gagnées hors de la liste, pour les signatures du mois du pipeline. */
  wonLeads?: Lead[]
}

interface Sort {
  key: string
  dir: 1 | -1
}

// v2 (1er déc. 2026) : nouvelles colonnes par défaut (chaîne des interlocuteurs, téléphone, appels).
const COLUMNS_STORAGE = 'venio.crm.columns.v2'

type BuiltinView = { id: string; nameKey: MessageKey; filters: RichFilters }

/** Vues rapides ; « Mes fiches » seulement quand l'utilisateur est connu. */
function builtinViewsFor(currentUserId?: string): BuiltinView[] {
  return [
    { id: 'all', nameKey: 'crmRich.view.all', filters: {} },
    ...(currentUserId
      ? [{ id: 'mine', nameKey: 'crmSuivre.view.mine' as MessageKey, filters: { owner: currentUserId } }]
      : []),
    { id: 'hot', nameKey: 'crmRich.view.hot', filters: { temperature: 'HOT' } },
    { id: 'late', nameKey: 'crmRich.view.late', filters: { late: true } },
    { id: 'big', nameKey: 'crmRich.view.big', filters: { big: true } },
    { id: 'unassigned', nameKey: 'crmSuivre.view.unassigned', filters: { owner: 'none' } },
  ]
}

const PARIS_MONTH = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit' })
/** Passée à ce statut dans le mois de Paris en cours (`statusChangedAt`, comme les prévisions du serveur). */
const closedThisMonth = (lead: Lead, status: 'WON' | 'LOST', now: Date) =>
  lead.status === status &&
  Boolean(lead.statusChangedAt) &&
  PARIS_MONTH.format(new Date(lead.statusChangedAt!)) === PARIS_MONTH.format(now)

function loadStoredColumns(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(COLUMNS_STORAGE) || 'null')
    if (Array.isArray(raw) && raw.every((k) => typeof k === 'string' && COLUMN_MAP[k])) return raw
  } catch {
    /* stockage indisponible : colonnes par défaut */
  }
  return DEFAULT_COLUMNS
}

function matches(lead: Lead, f: RichFilters, now: Date): boolean {
  if (f.q) {
    const q = f.q.toLowerCase()
    const hay = [
      lead.company,
      lead.contactName,
      lead.contactEmail,
      lead.contactPhone,
      ...(lead.contacts ?? []).flatMap((contact) => [contact.name, contact.email]),
      lead.city,
      lead.schoolGroup,
      lead.source,
      ...(lead.tags ?? []),
    ]
      .join(' ')
      .toLowerCase()
    if (!hay.includes(q)) return false
  }
  if (f.status && lead.status !== f.status) return false
  if (f.priority && lead.priority !== f.priority) return false
  if (f.project && lead.project !== f.project) return false
  if (f.owner === 'none' ? lead.assignedTo : f.owner && lead.assignedTo !== f.owner) return false
  if (f.source && lead.source !== f.source) return false
  if (
    f.temperature === 'HOT'
      ? !['CHAUD', 'TRES_CHAUD'].includes(lead.leadTemperature || '')
      : f.temperature && lead.leadTemperature !== f.temperature
  )
    return false
  if (f.tag && !(lead.tags ?? []).includes(f.tag)) return false
  if (f.late && !isLate(lead, now)) return false
  if (f.big && (lead.budget ?? 0) <= 30000) return false
  return true
}

export default function RichLeadTable({
  leads,
  page,
  admins,
  adminsById,
  canManageCrm,
  currentUserId,
  onOpenLead,
  onReload,
  onError,
  project,
  onProjectChange,
  entityFilter,
  exportRef,
  updatedLead,
  onUpdateLead,
  renderBoard,
  headActions,
  signed = false,
  callColors = false,
  leadScope,
  wonLeads,
}: Props) {
  const { t } = useI18n()
  const paginated = Boolean(page)
  const [now] = useState(() => new Date())
  const builtinViews = useMemo(() => builtinViewsFor(currentUserId), [currentUserId])
  const [signals, setSignals] = useState<LeadSignals | undefined>()
  const outcomes = useCallOutcomes(canManageCrm)
  // Commentaire en ligne : un échange NOTE du lead, comme depuis la fiche (même route, mêmes droits).
  const onAddComment = useCallback(async (lead: Lead, body: string) => {
    await logInteraction('LEAD', lead._id, { kind: 'NOTE', body })
  }, [])
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q')?.trim().toLowerCase()
  const ctx: ColumnContext = useMemo(
    () => ({
      t: t as ColumnContext['t'],
      search,
      adminsById,
      now,
      signals,
      outcomes,
      onAddComment: canManageCrm ? onAddComment : undefined,
    }),
    [t, search, adminsById, now, signals, outcomes, canManageCrm, onAddComment],
  )

  const filters = useMemo(() => {
    const parsed: RichFilters = {}
    for (const key of ['q', 'status', 'priority', 'owner', 'source', 'temperature', 'tag'] as const) {
      const value = searchParams.get(key)
      if (value) parsed[key] = value
    }
    for (const key of ['late', 'big'] as const) if (searchParams.get(key) === '1') parsed[key] = true
    return parsed
  }, [searchParams])
  // Un clic sur une vue peut être suivi d’une frappe avant que le routeur ait rendu
  // la nouvelle URL. Appliquer les changements successifs à la dernière requête demandée.
  const requestedParams = useRef(searchParams)
  useLayoutEffect(() => {
    requestedParams.current = searchParams
  }, [searchParams])
  const setFilters = (
    next: RichFilters,
    options: { patch?: boolean; sort?: Sort | null; archived?: boolean; resetEntity?: boolean } = {},
  ) => {
    const params = new URLSearchParams(requestedParams.current)
    clearLeadPageSizes(params)
    for (const key of [
      'q',
      'status',
      'priority',
      'owner',
      'source',
      'temperature',
      'tag',
      'late',
      'big',
      'project',
    ] as const) {
      if (options.patch && !(key in next)) continue
      const value = next[key]
      if (value) params.set(key, value === true ? '1' : String(value))
      else params.delete(key)
    }
    if (options.resetEntity) params.delete('entity')
    if (options.archived !== undefined) {
      if (options.archived) params.set('archived', '1')
      else params.delete('archived')
    }
    if (options.sort) {
      params.set('sort', options.sort.key)
      params.set('dir', options.sort.dir === 1 ? 'asc' : 'desc')
    }
    requestedParams.current = params
    setSearchParams(params, { replace: true })
  }
  const archived = searchParams.get('archived') === '1'
  const [archivedLeads, setArchivedLeads] = useState<Lead[]>([])
  useEffect(() => {
    if (updatedLead)
      setArchivedLeads((items) => items.map((lead) => (lead._id === updatedLead._id ? updatedLead : lead)))
  }, [updatedLead])
  const [archiveLoading, setArchiveLoading] = useState(archived)
  const [archiveVersion, setArchiveVersion] = useState(0)
  useEffect(() => {
    if (!archived || paginated) return
    let active = true
    setArchiveLoading(true)
    apiFetch<{ leads: Lead[]; truncated?: boolean }>('/api/admin/crm/leads?archived=true')
      .then((data) => {
        if (!active) return
        setArchivedLeads(data.leads)
        if (data.truncated) onError(t('crmRich.archived.truncated', { max: data.leads.length }))
      })
      .catch((error) => {
        if (active) onError((error as Error).message)
      })
      .finally(() => {
        if (active) setArchiveLoading(false)
      })
    return () => {
      active = false
    }
  }, [archived, archiveVersion, paginated, onError, t])
  const [query, setQuery] = useState(filters.q)
  useEffect(() => {
    const timer = setTimeout(() => setQuery(filters.q), 300)
    return () => clearTimeout(timer)
  }, [filters.q])
  const rowLimit = Math.max(100, parseInt(searchParams.get('rows') || '', 10) || 100)
  const wrapRef = useRef<HTMLDivElement>(null)
  const restoredScroll = useRef(false)
  const [activeView, setActiveView] = useState<string | null>(null)
  const [views, setViews] = useState<CrmView[]>([])
  const [columns, setColumns] = useState<string[]>(loadStoredColumns)
  const sortKey = searchParams.get('sort')
  const sortDirection = searchParams.get('dir')
  const sort = useMemo<Sort>(
    () => ({
      key: RICH_COLUMNS.some((column) => column.key === sortKey) ? sortKey! : 'lastInteractionAt',
      dir: sortDirection === 'asc' ? 1 : -1,
    }),
    [sortKey, sortDirection],
  )
  const setSort = (next: Sort) =>
    setSearchParams(
      (params) => {
        clearLeadPageSizes(params)
        params.set('sort', next.key)
        params.set('dir', next.dir === 1 ? 'asc' : 'desc')
        return params
      },
      { replace: true },
    )
  const [selected, setSelected] = useState<Set<string>>(new Set())
  // Une sélection ne doit pas revenir après une recherche ou un changement de périmètre.
  const selectionKey = JSON.stringify([project, searchParams.get('entity'), filters, archived])
  const [selectedFor, setSelectedFor] = useState(selectionKey)
  if (selectedFor !== selectionKey) {
    setSelectedFor(selectionKey)
    setSelected(new Set())
  }
  const [colsOpen, setColsOpen] = useState(false)
  // Une vue rapide peut poser des filtres sans imposer l’ouverture du volet.
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [allViews, setAllViews] = useState(false)
  const [saving, setSaving] = useState(false)
  const [viewName, setViewName] = useState('')
  const [viewScope, setViewScope] = useState<'PRIVATE' | 'TEAM'>('PRIVATE')
  const [pending, setPending] = useState<{
    action: BulkAction
    payload?: Record<string, unknown>
    label: string
  } | null>(null)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [enrollOpen, setEnrollOpen] = useState(false)
  const colsRef = useRef<HTMLDivElement>(null)
  const colsPanelRef = useRef<HTMLDivElement>(null)
  const [colsPosition, setColsPosition] = useState({ top: 0, left: 0, maxHeight: 600 })
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())
  const [moreOpen, setMoreOpen] = useState(false)
  useEffect(() => {
    if (!selected.size) setMoreOpen(false)
  }, [selected.size])
  const [tagOpen, setTagOpen] = useState(false)
  const [tag, setTag] = useState('')
  useEffect(() => {
    listViews()
      .then(setViews)
      .catch(() => setViews([]))
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(COLUMNS_STORAGE, JSON.stringify(columns))
    } catch {
      /* préférence non persistée */
    }
  }, [columns])

  useEffect(() => {
    if (!colsOpen) return
    const close = (e: MouseEvent) => {
      if (!colsRef.current?.contains(e.target as Node) && !colsPanelRef.current?.contains(e.target as Node))
        setColsOpen(false)
    }
    const position = () => {
      const anchor = colsRef.current?.getBoundingClientRect()
      if (!anchor) return
      const below = window.innerHeight - anchor.bottom - 20
      const above = anchor.top - 20
      const naturalHeight = colsPanelRef.current?.scrollHeight || 520
      const upwards = below < Math.min(naturalHeight, 300) && above > below
      const maxHeight = Math.min(600, upwards ? above : below)
      const height = Math.min(naturalHeight, maxHeight)
      const width = Math.min(340, window.innerWidth - 24)
      setColsPosition({
        left: Math.max(12, Math.min(anchor.right - width, window.innerWidth - width - 12)),
        top: upwards ? Math.max(12, anchor.top - height - 8) : anchor.bottom + 8,
        maxHeight,
      })
    }
    position()
    const trigger = colsRef.current?.querySelector('button')
    colsPanelRef.current?.querySelector('button')?.focus({ preventScroll: true })
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position, true)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setColsOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      trigger?.focus()
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position, true)
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [colsOpen])

  const effective = useMemo(
    () => ({ ...filters, q: paginated ? filters.q : query, project }),
    [filters, paginated, project, query],
  )
  const entity = parseEntityParam(searchParams.get('entity'))
  const visible = useMemo(
    () =>
      // Les archives viennent du serveur sans tri par onglet : le même partage pipeline / signés s'y applique.
      paginated
        ? leads
        : (archived ? archivedLeads.filter((l) => !leadScope || leadScope(l)) : leads).filter(
            (l) => (!entity || leadEntity(l) === entity) && matches(l, effective, now),
          ),
    [leads, archived, archivedLeads, leadScope, entity, effective, now, paginated],
  )
  const rows = useMemo(() => {
    if (paginated) return visible
    const col = COLUMN_MAP[sort.key] ?? COLUMN_MAP.lastInteractionAt
    // Fiches à ne pas contacter toujours en bas, quel que soit le tri.
    const muted = (l: Lead) => (l.doNotContact || l.doNotCall ? 1 : 0)
    return [...visible].sort((a, b) => {
      if (muted(a) !== muted(b)) return muted(a) - muted(b)
      if (sort.key === 'lastInteractionAt') {
        if (!a.lastInteractionAt) return b.lastInteractionAt ? 1 : 0
        if (!b.lastInteractionAt) return -1
      }
      const x = col.sortValue(a, ctx)
      const y = col.sortValue(b, ctx)
      return (x > y ? 1 : x < y ? -1 : 0) * sort.dir
    })
  }, [visible, sort, ctx, paginated])

  useEffect(() => {
    if (
      restoredScroll.current ||
      (paginated ? page?.loading || (!rows.length && !page?.summary && !page?.error) : archiveLoading)
    )
      return
    const frame = requestAnimationFrame(() => {
      const table = wrapRef.current?.querySelector('.rich-table-wrap')
      if (table) {
        table.scrollTop = Number(searchParams.get('tableScroll')) || 0
        table.scrollLeft = Number(searchParams.get('tableX')) || 0
      }
      const board = wrapRef.current?.querySelector('.crm-board')
      if (board) board.scrollLeft = Number(searchParams.get('boardX')) || 0
      wrapRef.current?.querySelectorAll<HTMLElement>('.crm-column').forEach((column) => {
        column.scrollTop = Number(searchParams.get(`columnScroll_${column.dataset.status}`)) || 0
      })
      restoredScroll.current = true
    })
    return () => cancelAnimationFrame(frame)
  }, [archiveLoading, paginated, page?.loading, page?.summary, page?.error, rows.length, searchParams])

  // Défilement infini : les fiches sont déjà toutes chargées, le bouton « Afficher plus » se déclenche seul en
  // approchant du bas. Seuls les signaux d'appel des nouvelles lignes partent au serveur (par lots de 100).
  const moreRef = useRef<HTMLButtonElement>(null)
  const showMore = () => {
    if (page) {
      page.loadMore()
      return
    }
    setSearchParams(
      (params) => {
        params.set('rows', String(rowLimit + 100))
        return params
      },
      { replace: true },
    )
  }
  const showMoreRef = useRef(showMore)
  useEffect(() => {
    showMoreRef.current = showMore
  })
  const hasMore = page ? Boolean(page.nextCursor) : rows.length > 200 && rowLimit < rows.length
  useEffect(() => {
    const button = moreRef.current
    if (!hasMore || page?.loading || page?.error || !button || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) showMoreRef.current()
      },
      { root: button.closest('.rich-table-wrap'), rootMargin: '400px' },
    )
    observer.observe(button)
    return () => observer.disconnect()
  }, [hasMore, rowLimit, page?.loading, page?.error, rows.length])
  // Signaux d'appel des seules lignes affichées du tableau, relus quand elles changent.
  // Trier sur le nombre d'appels exige les compteurs de toutes les lignes, pas seulement des premières.
  const pageRows = renderBoard
    ? []
    : !page && rows.length > 200 && sort.key !== 'callCount'
      ? rows.slice(0, rowLimit)
      : rows
  const pageIds = pageRows.map((lead) => lead._id).join(',')
  // Les signaux déjà lus sont gardés : le défilement ne demande que les lignes nouvelles. Ils sont relus quand
  // les fiches changent (rechargement), pas à chaque palier de 100.
  const signalsRef = useRef<{ leads: Lead[]; ids: Set<string>; value?: LeadSignals }>({ leads, ids: new Set() })
  useEffect(() => {
    if (!pageIds) return
    if (!paginated && signalsRef.current.leads !== leads) signalsRef.current = { leads, ids: new Set() }
    const cache = signalsRef.current
    const missing = pageIds.split(',').filter((id) => !cache.ids.has(id))
    if (!missing.length) return
    missing.forEach((id) => cache.ids.add(id))
    fetchLeadSignals(missing)
      .then((next) => {
        if (signalsRef.current !== cache) return
        const prev = cache.value
        cache.value = prev
          ? {
              analysisReady: new Set([...prev.analysisReady, ...next.analysisReady]),
              voicemail: new Set([...prev.voicemail, ...next.voicemail]),
              callCounts: new Map([...prev.callCounts, ...next.callCounts]),
            }
          : next
        setSignals(cache.value)
      })
      .catch(() => missing.forEach((id) => cache.ids.delete(id)))
  }, [pageIds, leads, paginated])

  const shown = useMemo(() => columns.map((k) => COLUMN_MAP[k]).filter(Boolean), [columns])
  const mobileShown = useMemo(
    () => [...shown, ...MOBILE_KEYS.filter((key) => !columns.includes(key)).map((key) => COLUMN_MAP[key])],
    [shown, columns],
  )
  // Rappels stables pour les lignes mémoïsées : une interaction sur une ligne (case cochée, ligne dépliée) ne
  // re-rend plus que celle-ci, et non toutes les lignes × toutes les colonnes.
  const latest = useRef({ onOpenLead, onUpdateLead, restoreOne: (_id: string) => {} })
  const toggleSelected = useCallback(
    (id: string, checked: boolean) =>
      setSelected((s) => {
        const next = new Set(s)
        if (checked) next.add(id)
        else next.delete(id)
        return next
      }),
    [setSelected],
  )
  const toggleExpanded = useCallback(
    (id: string) =>
      setExpandedRows((rows) => {
        const next = new Set(rows)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      }),
    [],
  )
  const openLead = useCallback((lead: Lead) => latest.current.onOpenLead(lead), [])
  const updateLead = useCallback(
    (id: string, patch: Record<string, unknown>) => latest.current.onUpdateLead?.(id, patch) ?? Promise.resolve(),
    [],
  )
  const restoreLead = useCallback((id: string) => latest.current.restoreOne(id), [])
  const open = visible.filter(isOpen)
  const openSummary = page?.summary?.filter((row) => row._id !== 'WON' && row._id !== 'LOST') ?? []
  const openCount = page ? (archived ? 0 : openSummary.reduce((n, row) => n + row.count, 0)) : open.length
  const totals = page
    ? {
        open: archived ? 0 : openSummary.reduce((n, row) => n + row.budget, 0),
        weighted: openSummary.reduce((n, row) => n + row.weighted, 0),
        idle: openSummary.reduce((n, row) => n + row.idle, 0),
        late: openSummary.reduce((n, row) => n + row.late, 0),
      }
    : {
        open: open.reduce((s, l) => s + (l.budget ?? 0), 0),
        weighted: open.reduce((s, l) => s + weightedOf(l), 0),
        idle: open.filter((l) => (daysSince(lastActivityOf(l), now) ?? 0) >= 7).length,
        late: open.filter((l) => isLate(l, now)).length,
      }
  const wonPool =
    archived || !wonLeads
      ? visible
      : wonLeads.filter((l) => (!entity || leadEntity(l) === entity) && matches(l, effective, now))
  const wonThisMonth = wonPool.filter((l) => closedThisMonth(l, 'WON', now))
  const wonSummary = page?.summary?.find((row) => row._id === 'WON')
  const lostThisMonth = page
    ? (page.summary?.find((row) => row._id === 'LOST')?.closedThisMonth ?? 0)
    : visible.filter((l) => closedThisMonth(l, 'LOST', now)).length
  const countOf = (viewFilters: RichFilters) =>
    page
      ? null
      : leads.filter(
          (l) =>
            (!entity || leadEntity(l) === entity) &&
            (viewFilters.project || !project || l.project === project) &&
            matches(l, viewFilters, now),
        ).length

  const sources = [...new Set([...(page ? (page.sources ?? []) : leads.map((l) => l.source)), filters.source])]
    .filter((source): source is string => Boolean(source))
    .sort()
  const allOn = rows.length > 0 && rows.every((l) => selected.has(l._id))
  const filterCount =
    Object.values(filters).filter(Boolean).length +
    Number(Boolean(project)) +
    Number(Boolean(entity)) +
    Number(archived)
  // Filtres du volet seulement : la recherche et le projet actif du CRM ont leur propre place.
  const criteria = Object.entries(filters).filter(([key, value]) => value && key !== 'q')
  const panelFilterCount = criteria.length + Number(Boolean(entity))
  const builtin = builtinViews.find(
    (view) =>
      Object.keys(view.filters).length === criteria.length &&
      criteria.every(([key, value]) => view.filters[key as keyof RichFilters] === value),
  )
  const currentView = archived ? 'archived' : (activeView ?? builtin?.id)

  const resetFilters = () => {
    storeCrmProject('')
    setActiveView(null)
    setSelected(new Set())
    setFilters({}, { archived: false, resetEntity: true })
  }

  const patchFilters = (patch: RichFilters) => {
    if ('project' in patch) onProjectChange(patch.project ?? '')
    else setFilters(patch, { patch: true })
    if (!('q' in patch)) {
      setActiveView(null)
    }
  }
  const applyBuiltin = (id: string) => {
    const v = builtinViews.find((x) => x.id === id)
    setActiveView(null)
    setFilters({ ...(v?.filters ?? {}), project: v?.filters.project || project }, { archived: id === 'archived' })
    setSelected(new Set())
  }
  const applySaved = (view: CrmView) => {
    setActiveView(view._id)
    setFilters({ ...view.filters, project: view.filters.project || project }, { sort: view.sort, archived: false })
    if (view.columns?.length) setColumns(view.columns.filter((k) => COLUMN_MAP[k]))
  }
  const toggleSort = (key: string) =>
    setSort(sort.key === key ? { key, dir: -sort.dir as 1 | -1 } : { key, dir: key === 'company' ? 1 : -1 })
  const toggleColumn = (key: string) =>
    setColumns((cols) =>
      cols.includes(key)
        ? cols.filter((k) => k !== key)
        : RICH_COLUMNS.map((c) => c.key).filter((k) => cols.includes(k) || k === key),
    )

  const saveView = async () => {
    const name = viewName.trim()
    if (!name) return
    try {
      const created = await createView({ name, scope: viewScope, filters: effective, columns, sort, mode: 'table' })
      setViews((v) => [...v, created])
      setActiveView(created._id)
      setSaving(false)
      setViewName('')
    } catch (err) {
      onError((err as Error).message || t('crmRich.views.saveError'))
    }
  }
  const removeView = async (view: CrmView) => {
    try {
      await deleteView(view._id)
      setViews((v) => v.filter((x) => x._id !== view._id))
      if (activeView === view._id) applyBuiltin('all')
    } catch (err) {
      onError((err as Error).message || t('crmRich.views.deleteError'))
    }
  }
  const saveColumnsInView = async () => {
    const view = views.find((v) => v._id === activeView)
    if (!view) return
    try {
      const updated = await updateView(view._id, { columns, sort, filters: effective })
      setViews((vs) => vs.map((x) => (x._id === updated._id ? updated : x)))
      setNotice(t('crmRich.views.columnsSaved', { name: view.name }))
    } catch (err) {
      onError((err as Error).message || t('crmRich.views.updateError'))
    }
  }

  const runBulk = useCallback(
    async (action: BulkAction, payload: Record<string, unknown> = {}) => {
      setBusy(true)
      try {
        // Seules les lignes encore visibles partent : une sélection d'un autre onglet ou filtre ne compte pas.
        const res = await bulkLeads(
          rows.filter((l) => selected.has(l._id)).map((l) => l._id),
          action,
          payload,
        )
        setNotice(
          res.failed
            ? t('crmRich.bulk.resultPartial', { ok: res.ok, failed: res.failed })
            : t('crmRich.bulk.result', { ok: res.ok }),
        )
        setSelected(new Set())
        if (archived && !page) {
          const succeeded = new Set(res.results?.filter((result) => result.ok).map((result) => result.id) ?? [])
          setArchivedLeads((items) => items.filter((lead) => !succeeded.has(lead._id)))
          setArchiveVersion((value) => value + 1)
        }
        await onReload()
      } catch (err) {
        onError((err as Error).message || t('crmRich.bulk.error'))
      } finally {
        setBusy(false)
        setPending(null)
      }
    },
    [selected, setSelected, rows, onReload, onError, t, archived, page],
  )

  // Le CSV couvre des lignes dont les compteurs d'appels n'ont pas encore été lus : il les demande d'abord.
  const exportContext = useCallback(
    async (list: Lead[]): Promise<ColumnContext> => {
      if (!columns.includes('callCount') || !list.length) return ctx
      try {
        return { ...ctx, signals: await fetchLeadSignals(list.map((l) => l._id)) }
      } catch {
        return { ...ctx, signals: undefined }
      }
    },
    [columns, ctx],
  )
  const exportSelected = async () => {
    const chosen = [...new Map(rows.filter((l) => selected.has(l._id)).map((lead) => [lead._id, lead])).values()]
    const exportCtx = await exportContext(chosen)
    exportToCsv(
      'crm-leads.csv',
      shown.map((c) => t(c.labelKey)),
      chosen.map((l) => shown.map((c) => c.csv(l, exportCtx))),
    )
    setNotice(t('crmRich.export.done', { leads: chosen.length, columns: shown.length }))
  }

  const exportAll = useCallback(async () => {
    try {
      const headers = shown.map((column) => t(column.labelKey))
      if (page) {
        const parts: BlobPart[] = [csvLines([headers])]
        for await (const batch of page.exportRows()) {
          const exportCtx = await exportContext(batch)
          parts.push(
            new Blob(['\r\n', csvLines(batch.map((lead) => shown.map((column) => column.csv(lead, exportCtx))))]),
          )
        }
        downloadCsv('crm-leads.csv', parts)
      } else {
        const list = [...new Map(rows.map((lead) => [lead._id, lead])).values()]
        const exportCtx = await exportContext(list)
        exportToCsv(
          'crm-leads.csv',
          headers,
          list.map((lead) => shown.map((column) => column.csv(lead, exportCtx))),
        )
      }
    } catch (error) {
      onError((error as Error).message)
    }
  }, [page, rows, shown, exportContext, t, onError])
  useEffect(() => {
    if (!exportRef) return
    exportRef.current = () => void exportAll()
    return () => {
      exportRef.current = null
    }
  }, [exportRef, exportAll])

  const restoreOne = async (id: string) => {
    setBusy(true)
    try {
      const result = await bulkLeads([id], 'restore')
      if (result.failed) throw new Error(result.results.find((item) => !item.ok)?.error || t('crmRich.bulk.error'))
      setArchivedLeads((items) => items.filter((lead) => lead._id !== id))
      await onReload()
    } catch (error) {
      onError((error as Error).message || t('crmRich.bulk.error'))
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    latest.current = { onOpenLead, onUpdateLead, restoreOne: (id: string) => void restoreOne(id) }
  })

  const tags = [...new Set([...(page ? (page.tags ?? []) : leads.flatMap((l) => l.tags ?? [])), filters.tag])]
    .filter((tag): tag is string => Boolean(tag))
    .sort()
  const listLoading = page ? page.loading : archiveLoading
  const totalRows = page?.summary
    ? (signed && !renderBoard ? page.summary : page.summary.filter((row) => row._id !== 'WON')).reduce(
        (n, row) => n + row.count,
        0,
      )
    : rows.length

  // Chiffres de l'écran ; les montants ne s'affichent que s'il y en a (un projet sans budget n'a que des 0 €).
  const stats: Array<[string, string]> = [
    [String(openCount), t(openCount === 1 ? 'crmSuivre.stat.oneOpen' : 'crmSuivre.stat.count')],
    ...(totals.open || totals.weighted
      ? ([
          [formatEuro(totals.open), t('crmSuivre.stat.open')],
          [formatEuro(totals.weighted), t('crmSuivre.stat.weighted')],
        ] as Array<[string, string]>)
      : []),
    [
      t('crmSuivre.stat.wonMonth', { count: page ? (wonSummary?.closedThisMonth ?? 0) : wonThisMonth.length }),
      t('crmSuivre.stat.wonMonthHint', {
        amount: formatEuro(
          page ? (wonSummary?.closedBudget ?? 0) : wonThisMonth.reduce((s, l) => s + (l.budget ?? 0), 0),
        ),
        lost: lostThisMonth,
      }),
    ],
    [String(totals.idle), t('crmSuivre.stat.idle')],
    [
      totals.late ? String(totals.late) : '',
      totals.late
        ? t(totals.late === 1 ? 'crmSuivre.stat.oneLate' : 'crmSuivre.stat.late')
        : t('crmSuivre.stat.lateNone'),
    ],
  ]

  const displayedStats = signed
    ? [
        [String(totalRows), t(totalRows === 1 ? 'crmSuivre.signedOne' : 'crmSuivre.signedMany')],
        [
          formatEuro(wonSummary?.budget ?? visible.reduce((sum, lead) => sum + (lead.budget ?? 0), 0)),
          t('crmSuivre.stat.open'),
        ],
      ]
    : stats

  return (
    <div className="rich-wrap" ref={wrapRef}>
      {headActions !== undefined ? (
        <PipelineHead
          title={signed ? t('shell.crm.tab.signes') : undefined}
          summary={
            <span className="crm-suivre-summary" aria-label={t('crmRich.kpi.aria')}>
              {displayedStats.map(([value, label]) => (
                <span key={label}>
                  <b>{value}</b> {label}
                </span>
              ))}
            </span>
          }
          actions={headActions}
        />
      ) : (
        <section className="crm-suivre-stats" aria-label={t('crmRich.kpi.aria')}>
          {displayedStats.map(([value, label]) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </section>
      )}

      <div className="rich-controls">
        <div className="crm-suivre-toolbar" role="search">
          <label className="crm-suivre-search">
            <Search aria-hidden="true" />
            <span className="rich-sr">{t(signed ? 'crmSuivre.searchSigned' : 'crmRich.filter.searchLabel')}</span>
            <input
              type="search"
              placeholder={t('crmRich.filter.searchPlaceholder')}
              value={filters.q ?? ''}
              onChange={(e) => patchFilters({ q: e.target.value })}
            />
          </label>
          {filters.q?.trim() && (
            <span className="crm-result-count" role="status">
              {listLoading ? t('shell.hub.loading') : page?.error ? '' : t('crmSuivre.results', { count: totalRows })}
            </span>
          )}
          <div className="crm-suivre-pills" role="group" aria-label={t('crmRich.views.aria')} data-expanded={allViews}>
            {[
              ...builtinViews
                .filter((view) => !signed || view.id !== 'late')
                .map((view) => ({
                  id: view.id,
                  label: t(signed && view.id === 'all' ? 'crmSuivre.allSigned' : view.nameKey),
                  count: countOf(view.filters),
                  saved: null,
                })),
              // Les fiches archivées ne sont lues qu'à l'ouverture de leur vue : pas de compte ici.
              { id: 'archived', label: t('crmRich.view.archived'), count: null, saved: null },
              ...views.map((view) => ({
                id: view._id,
                label: view.name,
                count: countOf(view.filters),
                saved: view,
              })),
            ]
              // Une vue vide n'encombre pas la barre, sauf si c'est celle qu'on regarde.
              .filter((view) => view.count !== 0 || currentView === view.id)
              .map((view) => (
                <button
                  key={view.id}
                  type="button"
                  className="crm-suivre-pill"
                  aria-pressed={currentView === view.id}
                  data-quick={['all', 'mine', 'late'].includes(view.id)}
                  data-view={view.id}
                  onClick={() => {
                    if (view.saved) applySaved(view.saved)
                    else applyBuiltin(view.id)
                    setAllViews(false)
                  }}
                >
                  {view.label}
                  {view.count !== null && <span className="crm-suivre-pill__n">{view.count}</span>}
                </button>
              ))}
            <button
              type="button"
              className="crm-suivre-pill crm-view-toggle"
              aria-expanded={allViews}
              onClick={() => setAllViews(!allViews)}
            >
              {t(allViews ? 'crmSuivre.lessViews' : 'crmSuivre.moreViews')}
            </button>
            <button
              type="button"
              className="crm-suivre-pill crm-suivre-pill--dashed"
              onClick={() => setSaving((value) => !value)}
              aria-expanded={saving}
              aria-label={t('crmRich.views.saveThis')}
              title={t('crmRich.views.saveThis')}
            >
              {t('crmRich.views.saveThis')}
            </button>
            {activeView &&
              canManageCrm &&
              views
                .filter((view) => view._id === activeView && (view.owner === currentUserId || !currentUserId))
                .map((view) => (
                  <button
                    key={view._id}
                    type="button"
                    className="rich-chip-x"
                    aria-label={t('crmRich.views.deleteAria', { name: view.name })}
                    onClick={() => removeView(view)}
                  >
                    ×
                  </button>
                ))}
          </div>
          <span className="rich-grow" />
          <button
            type="button"
            className="crm-ui-btn"
            aria-expanded={filtersOpen}
            aria-controls="rich-filters"
            onClick={() => setFiltersOpen((open) => !open)}
          >
            <SlidersHorizontal aria-hidden="true" />
            {t('crmRich.filter.toggle')}
            {panelFilterCount > 0 && <span className="crm-suivre-pill__n">{panelFilterCount}</span>}
          </button>
          {!renderBoard && (
            <>
              <div className="rich-cols" ref={colsRef}>
                <button
                  type="button"
                  className="crm-ui-btn"
                  aria-label={t('crmRich.cols.button')}
                  title={t('crmRich.cols.button')}
                  aria-haspopup="dialog"
                  aria-expanded={colsOpen}
                  onClick={() => setColsOpen((o) => !o)}
                >
                  <Columns3 aria-hidden="true" />
                  <span>{t('crmRich.cols.button')}</span>
                </button>
                {colsOpen &&
                  createPortal(
                    <div
                      ref={colsPanelRef}
                      style={colsPosition}
                      className="rich-colpn"
                      role="dialog"
                      aria-label={t('crmRich.cols.dialogAria')}
                    >
                      <header>
                        <h3>{t('crmRich.cols.title')}</h3>
                        <button type="button" className="rich-link-btn" onClick={() => setColumns(DEFAULT_COLUMNS)}>
                          {t('crmRich.cols.default')}
                        </button>
                      </header>
                      <button type="button" className="rich-link-btn" onClick={() => setColumns(CALL_COLUMNS)}>
                        {t('crmSuivre.callColumns')}
                      </button>
                      <div className="rich-cl">
                        {COLUMN_GROUPS.map((g) => (
                          <fieldset key={g}>
                            <legend>{t(`crmRich.group.${g}`)}</legend>
                            {RICH_COLUMNS.filter((c) => c.group === g).map((c) => (
                              <label key={c.key} className={c.locked ? 'is-locked' : ''}>
                                <input
                                  type="checkbox"
                                  checked={columns.includes(c.key)}
                                  disabled={c.locked}
                                  onChange={() => toggleColumn(c.key)}
                                />
                                {t(c.labelKey)}
                              </label>
                            ))}
                          </fieldset>
                        ))}
                      </div>
                      <footer>
                        {activeView && (
                          <button type="button" className="crm-ui-btn crm-ui-btn--sm" onClick={saveColumnsInView}>
                            {t('crmRich.cols.saveInView')}
                          </button>
                        )}
                        <button
                          type="button"
                          className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--primary"
                          onClick={() => setColsOpen(false)}
                        >
                          {t('crmRich.cols.done')}
                        </button>
                      </footer>
                    </div>,
                    document.body,
                  )}
              </div>
              <button
                type="button"
                className="crm-ui-btn"
                aria-label={t('crm.page.exportCsv')}
                title={t('crm.page.exportCsv')}
                onClick={() => void exportAll()}
              >
                <Download aria-hidden="true" />
                <span>{t('crm.page.exportCsv')}</span>
              </button>
            </>
          )}
        </div>

        <div
          id="rich-filters"
          className="rich-filters"
          role="group"
          aria-label={t('crmSuivre.pipeline.filtersAria')}
          hidden={!filtersOpen}
        >
          {entityFilter}
          <select
            aria-label={t('crmRich.filter.project')}
            value={project}
            onChange={(e) => patchFilters({ project: e.target.value })}
          >
            <option value="">{t('crmRich.filter.project')}</option>
            {CRM_PROJECTS.map((p) => (
              <option key={p.key} value={p.key}>
                {t(p.labelKey)}
              </option>
            ))}
          </select>
          {!signed && (
            <select
              aria-label={t('crmRich.col.status')}
              value={filters.status ?? ''}
              onChange={(e) => patchFilters({ status: e.target.value })}
            >
              <option value="">{t('crm.filters.allStatuses')}</option>
              {CRM_STATUSES.filter((s) => s.key !== 'WON').map((s) => (
                <option key={s.key} value={s.key}>
                  {t(s.labelKey)}
                </option>
              ))}
            </select>
          )}
          <select
            aria-label={t('crm.col.priority')}
            value={filters.priority ?? ''}
            onChange={(e) => patchFilters({ priority: e.target.value })}
          >
            <option value="">{t('crm.filters.allPriorities')}</option>
            {CRM_PRIORITIES.map((p) => (
              <option key={p.key} value={p.key}>
                {t(p.labelKey)}
              </option>
            ))}
          </select>
          <select
            aria-label={t('crmRich.filter.owner')}
            value={filters.owner ?? ''}
            onChange={(e) => patchFilters({ owner: e.target.value })}
          >
            <option value="">{t('crmRich.filter.owner')}</option>
            <option value="none">{t('crmRich.filter.unassigned')}</option>
            {admins.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name}
              </option>
            ))}
          </select>
          <select
            aria-label={t('crmRich.filter.source')}
            value={filters.source ?? ''}
            onChange={(e) => patchFilters({ source: e.target.value })}
          >
            <option value="">{t('crmRich.filter.source')}</option>
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            aria-label={t('crmRich.filter.temperature')}
            value={filters.temperature ?? ''}
            onChange={(e) => patchFilters({ temperature: e.target.value })}
          >
            <option value="">{t('crmRich.filter.temperature')}</option>
            <option value="HOT">{t('crmRich.filter.hotAndAbove')}</option>
            {CRM_TEMPERATURES.map((x) => (
              <option key={x.key} value={x.key}>
                {t(x.labelKey)}
              </option>
            ))}
          </select>
          {tags.length > 0 && (
            <select
              aria-label={t('crmRich.filter.tag')}
              value={filters.tag ?? ''}
              onChange={(e) => patchFilters({ tag: e.target.value })}
            >
              <option value="">{t('crmRich.filter.tag')}</option>
              {tags.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          )}
          {filterCount > 0 && (
            <button type="button" className="rich-link-btn" onClick={resetFilters}>
              {t('crmRich.filter.reset')}
            </button>
          )}
        </div>
      </div>
      {saving && (
        <form
          className="rich-save"
          onSubmit={(e) => {
            e.preventDefault()
            void saveView()
          }}
        >
          <label>
            <span>{t('crmRich.views.name')}</span>
            <input value={viewName} onChange={(e) => setViewName(e.target.value)} maxLength={80} autoFocus />
          </label>
          <label>
            <span>{t('crmRich.views.visibility')}</span>
            <select value={viewScope} onChange={(e) => setViewScope(e.target.value as 'PRIVATE' | 'TEAM')}>
              <option value="PRIVATE">{t('crmRich.views.private')}</option>
              <option value="TEAM">{t('crmRich.views.team')}</option>
            </select>
          </label>
          <button type="submit" className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--primary" disabled={!viewName.trim()}>
            {t('crmRich.views.save')}
          </button>
          <button type="button" className="crm-ui-btn crm-ui-btn--sm" onClick={() => setSaving(false)}>
            {t('common.cancel')}
          </button>
          <small>{t('crmRich.views.hint', { count: columns.length })}</small>
        </form>
      )}

      {notice && (
        <p className="rich-notice" role="status">
          {notice}
          <button type="button" aria-label={t('crmRich.close')} onClick={() => setNotice('')}>
            ×
          </button>
        </p>
      )}

      {renderBoard ? (
        renderBoard(rows)
      ) : (
        <div className="rich-table-wrap">
          <table className="rich-table" aria-label={t('crmRich.table.aria')}>
            <thead>
              <tr>
                {canManageCrm && (
                  <th scope="col" className="rich-ck">
                    <input
                      type="checkbox"
                      aria-label={t('crmRich.table.selectAll')}
                      checked={allOn}
                      ref={(el) => {
                        if (el) el.indeterminate = !allOn && rows.some((l) => selected.has(l._id))
                      }}
                      onChange={(e) => setSelected(e.target.checked ? new Set(rows.map((l) => l._id)) : new Set())}
                    />
                  </th>
                )}
                {shown.map((c, i) => (
                  <th
                    scope="col"
                    key={c.key}
                    className={`${c.align === 'right' ? 'is-r' : ''} ${i === 0 ? 'is-sticky' : ''}`}
                    aria-sort={sort.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}
                  >
                    <button type="button" onClick={() => toggleSort(c.key)}>
                      {t(c.labelKey)}
                      <span aria-hidden="true">{sort.key === c.key ? (sort.dir === 1 ? '↑' : '↓') : ''}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(page || rows.length <= 200 ? rows : rows.slice(0, rowLimit)).map((lead) => (
                <LeadRow
                  key={lead._id}
                  lead={lead}
                  selected={selected.has(lead._id)}
                  expanded={expandedRows.has(lead._id)}
                  cells={mobileShown}
                  columns={columns}
                  ctx={ctx}
                  t={t}
                  admins={admins}
                  outcomes={outcomes}
                  callColors={callColors}
                  canManageCrm={canManageCrm}
                  canUpdate={Boolean(onUpdateLead)}
                  archived={archived}
                  busy={busy}
                  onOpen={openLead}
                  onUpdate={updateLead}
                  onToggleSelect={toggleSelected}
                  onToggleExpand={toggleExpanded}
                  onRestore={restoreLead}
                />
              ))}
            </tbody>
          </table>
          {listLoading && <p role="status">{t('common.loading')}</p>}
          {page?.error && <p role="alert">{t('crm.error.load')}</p>}
          {(hasMore || page?.error) && (
            <button
              type="button"
              ref={moreRef}
              className="crm-ui-btn crm-ui-btn--sm"
              onClick={showMore}
              disabled={listLoading}
            >
              {t(page?.error ? 'crmRich.panel.retry' : 'crmRich.table.showMore')}
            </button>
          )}
          {rows.length === 0 && !listLoading && !page?.error && (
            <CrmEmpty
              icon={<SearchX size={28} />}
              title={t('crmRich.table.empty')}
              action={
                filterCount > 0 ? (
                  <button type="button" className="crm-ui-btn" onClick={resetFilters}>
                    {t('crmSuivre.table.empty.action')}
                  </button>
                ) : undefined
              }
            >
              {t('crmSuivre.table.empty.text')}
            </CrmEmpty>
          )}
          <div className="rich-foot">
            <span>
              {signed
                ? t('crmSuivre.results', { count: totalRows })
                : t('crmRich.table.footCount', { leads: totalRows, columns: shown.length })}
            </span>
            {!signed && (
              <span>
                {t('crmRich.table.footTotals', {
                  open: formatEuro(totals.open),
                  weighted: formatEuro(totals.weighted),
                })}
              </span>
            )}
          </div>
        </div>
      )}

      {!renderBoard &&
        selected.size > 0 &&
        canManageCrm &&
        createPortal(
          <div className="rich-bulk" role="region" aria-label={t('crmRich.bulk.aria')}>
            <span className="rich-bulk-n">
              <b>{selected.size}</b> {t('crmRich.bulk.selected')}
            </span>
            {archived ? (
              <button
                type="button"
                className="crm-ui-btn crm-ui-btn--sm"
                disabled={busy}
                onClick={() =>
                  setPending({ action: 'restore', label: t('crmRich.bulk.restoreConfirm', { count: selected.size }) })
                }
              >
                {t('crmRich.bulk.restore')}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="crm-ui-btn crm-ui-btn--sm"
                  disabled={busy}
                  onClick={() =>
                    setPending({ action: 'archive', label: t('crmRich.bulk.archiveConfirm', { count: selected.size }) })
                  }
                >
                  {t('crmRich.bulk.archive')}
                </button>
              </>
            )}
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--sm"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((value) => !value)}
            >
              {t('crmRich.bulk.more')}
            </button>
            <button
              type="button"
              className="rich-x"
              aria-label={t('crmRich.bulk.clearAria')}
              onClick={() => setSelected(new Set())}
            >
              ×
            </button>
          </div>,
          document.body,
        )}

      {moreOpen &&
        selected.size > 0 &&
        createPortal(
          <div className="rich-bulk-more" role="region" aria-label={t('crmRich.bulk.more')}>
            <button type="button" className="rich-x" onClick={() => setMoreOpen(false)} aria-label={t('common.close')}>
              ×
            </button>
            <select
              aria-label={t('crmRich.bulk.assignAria')}
              value=""
              disabled={busy}
              onChange={(e) =>
                e.target.value &&
                setPending({
                  action: 'assign',
                  payload: { userId: e.target.value },
                  label: t('crmRich.bulk.assignConfirm', {
                    count: selected.size,
                    name: adminsById[e.target.value]?.name ?? '',
                  }),
                })
              }
            >
              <option value="">{t('crmRich.bulk.assignPlaceholder')}</option>
              {admins.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.name}
                </option>
              ))}
            </select>
            <select
              aria-label={t('crmRich.bulk.statusAria')}
              value=""
              disabled={busy}
              onChange={(e) =>
                e.target.value &&
                setPending({
                  action: 'status',
                  payload: { status: e.target.value },
                  label: t('crmRich.bulk.statusConfirm', {
                    count: selected.size,
                    status: t(CRM_STATUSES.find((s) => s.key === e.target.value)!.labelKey),
                  }),
                })
              }
            >
              <option value="">{t('crmRich.bulk.statusPlaceholder')}</option>
              {CRM_STATUSES.map((s) => (
                <option key={s.key} value={s.key}>
                  {t(s.labelKey)}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--sm"
              disabled={busy}
              onClick={() => {
                setTag('')
                setTagOpen(true)
              }}
            >
              {t('crmRich.bulk.tag')}
            </button>
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--sm"
              disabled={busy}
              onClick={() => setEnrollOpen(true)}
            >
              {t('crmSeq.bulk.add')}
            </button>
            <button type="button" className="crm-ui-btn crm-ui-btn--sm" onClick={() => void exportSelected()}>
              {t('crmRich.bulk.export')}
            </button>
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--sm crm-ui-btn--danger"
              disabled={busy}
              onClick={() =>
                setPending({ action: 'delete', label: t('crmRich.bulk.deleteConfirm', { count: selected.size }) })
              }
            >
              {t('crmRich.bulk.delete')}
            </button>
          </div>,
          document.body,
        )}

      {tagOpen && (
        <Dialog titleId="rich-tag-title" onClose={() => setTagOpen(false)}>
          <h3 id="rich-tag-title">{t('crmRich.bulk.tagPrompt')}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (tag.trim() && !busy) void runBulk('tag', { tag: tag.trim() }).then(() => setTagOpen(false))
            }}
          >
            <input
              className="portal-input"
              aria-label={t('crmRich.bulk.tagPrompt')}
              maxLength={40}
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            />
            <div className="crm-auto-row">
              <button type="button" className="crm-ui-btn crm-ui-btn--sm" onClick={() => setTagOpen(false)}>
                {t('common.cancel')}
              </button>
              <button type="submit" className="crm-ui-btn crm-ui-btn--sm" disabled={!tag.trim() || busy}>
                {t('crmRich.bulk.confirm')}
              </button>
            </div>
          </form>
        </Dialog>
      )}

      {enrollOpen && selected.size > 0 && (
        <EnrollDialog
          leadIds={[...selected]}
          leadLabels={Object.fromEntries(leads.filter((l) => selected.has(l._id)).map((l) => [l._id, l.company]))}
          onClose={() => setEnrollOpen(false)}
        />
      )}

      {pending &&
        createPortal(
          <div className="crm-rich-confirm">
            <ConfirmModal
              isOpen={pending !== null}
              title={t('crmRich.bulk.confirmTitle')}
              message={pending?.label ?? ''}
              confirmLabel={t('crmRich.bulk.confirm')}
              cancelLabel={t('crmRich.bulk.cancel')}
              variant={pending?.action === 'delete' ? 'danger' : 'info'}
              onConfirm={() => pending && void runBulk(pending.action, pending.payload)}
              onCancel={() => setPending(null)}
            />
          </div>,
          document.body,
        )}
    </div>
  )
}

const MOBILE_KEYS = ['company', 'status', 'nextAction', 'assignedTo']

interface LeadRowProps {
  lead: Lead
  selected: boolean
  expanded: boolean
  /** Colonnes rendues (affichées + celles du résumé mobile). */
  cells: RichColumn[]
  columns: string[]
  ctx: ColumnContext
  t: ColumnContext['t']
  admins: AdminUser[]
  outcomes: CallOutcome[]
  callColors: boolean
  canManageCrm: boolean
  canUpdate: boolean
  archived: boolean
  busy: boolean
  onOpen: (lead: Lead) => void
  onUpdate: (id: string, patch: Record<string, unknown>) => Promise<void>
  onToggleSelect: (id: string, checked: boolean) => void
  onToggleExpand: (id: string) => void
  onRestore: (id: string) => void
}

/**
 * Une ligne du tableau, mémoïsée (audit perf F3) : elle ne se re-rend que si sa
 * fiche, son état (sélection, dépliée) ou le contexte des colonnes change.
 */
const LeadRow = memo(function LeadRow({
  lead,
  selected,
  expanded,
  cells,
  columns,
  ctx,
  t,
  admins,
  outcomes,
  callColors,
  canManageCrm,
  canUpdate,
  archived,
  busy,
  onOpen,
  onUpdate,
  onToggleSelect,
  onToggleExpand,
  onRestore,
}: LeadRowProps) {
  return (
    <tr
      data-call={(callColors && callColorOf(lead, outcomes)) || undefined}
      className={`${selected ? 'is-sel' : ''} ${expanded ? 'is-expanded' : ''}`}
      onClick={() => onOpen(lead)}
    >
      {canManageCrm && (
        <td className="rich-ck" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            aria-label={t('crmRich.table.selectRow', { name: lead.company })}
            checked={selected}
            onChange={(e) => onToggleSelect(lead._id, e.target.checked)}
          />
        </td>
      )}
      {cells.map((c) => (
        <td
          key={c.key}
          data-key={c.key}
          data-l={t(c.labelKey)}
          className={`${c.align === 'right' ? 'is-r' : ''} ${c.key === 'company' ? 'is-sticky' : ''} ${MOBILE_KEYS.includes(c.key) ? 'rich-mobile-main' : 'rich-mobile-extra'} ${columns.includes(c.key) ? '' : 'rich-mobile-only'}`}
        >
          {c.key === 'company' ? (
            <button
              type="button"
              className="rich-open"
              onClick={(e) => {
                e.stopPropagation()
                onOpen(lead)
              }}
            >
              {c.render(lead, ctx)}
            </button>
          ) : canManageCrm && canUpdate && ['status', 'priority', 'assignedTo'].includes(c.key) ? (
            <select
              className={`rich-inline-select${c.key === 'status' ? ' rich-inline-select--status' : ''}`}
              style={
                c.key === 'status' ? ({ '--crm-ui-tone': STATUS_MAP[lead.status]?.color } as CSSProperties) : undefined
              }
              aria-label={`${t(c.labelKey)} — ${lead.company}`}
              value={String(lead[c.key as 'status' | 'priority' | 'assignedTo'] || '')}
              onClick={(event) => event.stopPropagation()}
              onChange={(event) => void onUpdate(lead._id, { [c.key]: event.target.value || null })}
            >
              {c.key === 'assignedTo' ? (
                <>
                  <option value="">{t('crm.common.unassigned')}</option>
                  {admins.map((admin) => (
                    <option key={admin._id} value={admin._id}>
                      {admin.name}
                    </option>
                  ))}
                </>
              ) : (
                <>
                  <option value="" disabled>
                    —
                  </option>
                  {(c.key === 'status' ? CRM_STATUSES : CRM_PRIORITIES).map((option) => (
                    <option key={option.key} value={option.key}>
                      {t(option.labelKey)}
                    </option>
                  ))}
                </>
              )}
            </select>
          ) : (
            c.render(lead, ctx)
          )}
          {archived && c.key === 'company' && canManageCrm && (
            <button
              type="button"
              className="crm-ui-btn crm-ui-btn--sm"
              disabled={busy}
              onClick={(event) => {
                event.stopPropagation()
                onRestore(lead._id)
              }}
            >
              {t('crmRich.bulk.restore')}
            </button>
          )}
        </td>
      ))}
      <td className="rich-mobile-toggle" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="rich-link-btn"
          aria-expanded={expanded}
          onClick={() => onToggleExpand(lead._id)}
        >
          {t(expanded ? 'crmRich.table.less' : 'crmRich.table.more')}
        </button>
      </td>
    </tr>
  )
})
