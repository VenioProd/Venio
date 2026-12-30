import { Columns3, Table2, Palette } from 'lucide-react'
import React, { useEffect, useMemo, useState, useCallback, useRef } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { apiFetch } from '../../../lib/api'
import { createPortal } from 'react-dom'
import { logInteraction } from '../../../services/interactions'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import ConfirmModal from '../../../components/ConfirmModal'
import type { Lead, LeadFormData, AdminUser, WorklistGroupKey, WorklistResponse } from '../../../types/crm.types'
import { CRM_PATHS, CRM_QUEUE_ORIGINS, crmQueueOrigin, resolveCrmTab } from '../../../lib/crmNavigation'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import './crm.css'

import PipelineColumnComponent from './PipelineColumn'
import PipelineHead from './PipelineHead'
import RichLeadTable from './rich/RichLeadTable'
import { clearLeadPageSizes, KANBAN_PREVIEW, leadPageQuery, useLeadPages } from './leadPages'
import LeadFormPanel from './LeadFormPanel'
import LeadDetailPage from './LeadDetailPage'
import ReservedLeadView from './ReservedLeadView'
import { useCallColors } from './callColor'
import WorklistView from './worklist/WorklistView'
import LostReasonDialog from './LostReasonDialog'
import Dialog from './automations/Dialog'
import './automations/automations.css'
import { DEFAULT_FOLLOW_UP } from './worklist/helpers'
import { CrmThresholdsContext } from './thresholdsContext'
import {
  DEFAULT_WORKLIST_THRESHOLDS,
  CRM_PROJECTS,
  CRM_ENTITIES,
  CRM_STATUSES,
  parseEntityParam,
  EMPTY_FORM,
} from './constants'

/** Même règle que le serveur (conversion d'un lead gagné en compte client). */
const hasValidEmail = (value: unknown) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? '').trim())

const CrmBoard = ({
  queue = false,
  signed = false,
  worklistGroups,
  onWorklistCounts,
}: {
  queue?: boolean
  /** Onglet « Clients signés » : les fiches gagnées seules, en tableau. Le pipeline, lui, ne les montre plus. */
  signed?: boolean
  /** File seulement : groupes montrés (sous-onglets d'« Aujourd'hui »). Tous par défaut. */
  worklistGroups?: readonly WorklistGroupKey[]
  /** Compteurs de la file, remontés à la coque après chaque chargement. */
  onWorklistCounts?: (counts: WorklistResponse['counts']) => void
}) => {
  const { user } = useAuth()
  const { t } = useI18n()
  const canManageCrm = hasPermission(user, PERMISSIONS.MANAGE_CRM)
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [error, setError] = useState<string>('')
  const [searchParams, setSearchParams] = useSearchParams()
  // `/suivre/pipeline/kanban` est l'adresse propre du Kanban ; `?mode=` reste lu et l'emporte.
  const { leadId: linkedLeadId, '*': subPath } = useParams()
  const requestedMode = searchParams.get('mode') ?? (subPath === 'kanban' ? 'kanban' : null)
  const [mobile, setMobile] = useState(window.innerWidth < 768)
  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  const viewMode = queue || requestedMode === 'file' ? 'file' : requestedMode === 'kanban' ? 'kanban' : 'liste'
  const boardRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (linkedLeadId || viewMode === 'file' || mobile) return
    const board = boardRef.current
    const measure = () => {
      if (!board) return
      board.style.setProperty('--crm-board-top', `${board.getBoundingClientRect().top + window.scrollY}px`)
      const main = board.closest('main')
      board.style.setProperty(
        '--crm-board-bottom',
        `${main ? parseFloat(getComputedStyle(main).paddingBottom) || 0 : 0}px`,
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    const header = board?.closest('.crm-hub')?.querySelector('header')
    if (header) observer.observe(header)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [viewMode, mobile, linkedLeadId])
  const setParam = useCallback(
    (key: string, value: string) =>
      setSearchParams(
        (params) => {
          if (value) params.set(key, value)
          else params.delete(key)
          return params
        },
        { replace: true },
      ),
    [setSearchParams],
  )

  // File de travail : groupes, seuils d'alerte effectifs et délais de relance,
  // tous servis par /crm/worklist. Les seuils alimentent aussi les badges des
  // vues Tableau et Kanban via CrmThresholdsContext.
  const [worklistResult, setWorklistResult] = useState<{ url: string; data: WorklistResponse } | null>(null)
  const [worklistLoading, setWorklistLoading] = useState(true)
  const [busyLeadId, setBusyLeadId] = useState<string | null>(null)
  // Patch mis en attente le temps que l'utilisateur donne un motif de perte.
  const [lostTarget, setLostTarget] = useState<{
    lead: Lead
    apply: (patch: Record<string, unknown>) => Promise<unknown>
  } | null>(null)
  const [showForm, setShowForm] = useState<boolean>(false)

  const requestedProject = searchParams.get('project') || ''
  const filterProject = CRM_PROJECTS.some((project) => project.key === requestedProject) ? requestedProject : ''
  const setFilterProject = useCallback(
    (project: string) => {
      // Le choix vaut pour tout le CRM, et se retient (voir lib/crmProject).
      storeCrmProject(project)
      setSearchParams(
        (params) => {
          clearLeadPageSizes(params)
          if (project) params.set('project', project)
          else params.delete('project')
          return params
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )
  // Entité du groupe, portée par l'URL (?entity=) comme le projet : commune à toutes les vues.
  const filterEntity = parseEntityParam(searchParams.get('entity'))
  const setFilterEntity = useCallback(
    (entity: string) => {
      setSearchParams(
        (params) => {
          clearLeadPageSizes(params)
          if (entity) params.set('entity', entity)
          else params.delete('entity')
          return params
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )
  const [form, setForm] = useState<LeadFormData>({ ...EMPTY_FORM })

  const [expandedLead, setExpandedLead] = useState<Lead | null>(null)
  // Fiche réservée à un externe, ouverte par le super-admin en lecture seule (demande sur les données personnelles).
  const [reservedLeadId, setReservedLeadId] = useState<string | null>(null)
  const [callColors, setCallColors] = useCallColors()

  const adminsById = useMemo(() => {
    const map: Record<string, AdminUser> = {}
    admins.forEach((admin) => {
      map[admin._id] = admin
    })
    return map
  }, [admins])

  const countsCallback = useRef(onWorklistCounts)
  useEffect(() => {
    countsCallback.current = onWorklistCounts
  }, [onWorklistCounts])
  const worklistRequest = useRef<AbortController | null>(null)
  const worklistQuery = new URLSearchParams()
  if (filterProject) worklistQuery.set('project', filterProject)
  if (filterEntity) worklistQuery.set('entity', filterEntity)
  if (viewMode !== 'file' || linkedLeadId) worklistQuery.set('countsOnly', 'true')
  const worklistUrl = `/api/admin/crm/worklist${worklistQuery.size ? `?${worklistQuery}` : ''}`
  const worklist = worklistResult?.url === worklistUrl ? worklistResult.data : null
  const loadWorklist = useCallback(async () => {
    worklistRequest.current?.abort()
    const request = new AbortController()
    worklistRequest.current = request
    setWorklistLoading(true)
    try {
      const data = await apiFetch<WorklistResponse>(worklistUrl, { signal: request.signal })
      if (request.signal.aborted) return
      setWorklistResult({ url: worklistUrl, data })
      if (data.counts) countsCallback.current?.(data.counts)
    } catch (err: unknown) {
      if (!request.signal.aborted) setError((err as Error).message || translate('crm.error.loadWorklist'))
    } finally {
      if (!request.signal.aborted) setWorklistLoading(false)
    }
  }, [worklistUrl])

  useEffect(() => {
    let active = true
    void Promise.resolve().then(() => {
      if (active) return loadWorklist()
    })
    return () => {
      active = false
      worklistRequest.current?.abort()
    }
  }, [loadWorklist])

  useEffect(() => {
    const controller = new AbortController()
    apiFetch<{ users?: AdminUser[] }>('/api/admin/admins', { signal: controller.signal })
      .then(({ users }) => {
        if (!controller.signal.aborted) setAdmins(users ?? [])
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError((err as Error).message || translate('crm.error.load'))
      })
    return () => controller.abort()
  }, [])

  const [revision, setRevision] = useState(0)
  const refreshPages = () => setRevision((value) => value + 1)
  const {
    table,
    pages,
    summary,
    loadMore,
    exportRows,
    updateLead: updatePageLead,
  } = useLeadPages(
    leadPageQuery(searchParams, filterProject, filterEntity, signed),
    linkedLeadId ? 'detail' : signed ? 'liste' : viewMode,
    searchParams,
    revision,
  )
  const loading = viewMode === 'kanban' ? Object.values(pages).some((page) => page.loading) : table.loading
  const load = async () => {
    refreshPages()
    await loadWorklist()
  }

  const changeViewMode = (mode: string) => {
    if (subPath === 'kanban') {
      const params = new URLSearchParams(searchParams)
      params.set('mode', mode)
      navigate(
        { pathname: location.pathname.replace(/\/kanban\/?$/, ''), search: `?${params}`, hash: location.hash },
        { replace: true },
      )
      return
    }
    setSearchParams(
      (params) => {
        params.set('mode', mode)
        return params
      },
      { replace: true },
    )
  }
  // Colonnes du Kanban dépliées au-delà de leurs premières cartes : dans l'adresse, pour le retour depuis une fiche.
  const openColumns = (searchParams.get('kanbanOpen') ?? '').split(',').filter(Boolean)
  const toggleColumn = (status: string) =>
    setParam(
      'kanbanOpen',
      (openColumns.includes(status) ? openColumns.filter((item) => item !== status) : [...openColumns, status]).join(
        ',',
      ),
    )

  // Une action de la file verrouille sa ligne, puis recharge la file seule :
  // traiter dix relances ne doit pas déclencher dix rechargements du board.
  // En cas d'échec, le rechargement remet la ligne dans son état réel et
  // l'erreur reste affichée.
  const runLeadAction = async (leadId: string, action: () => Promise<unknown>) => {
    setError('')
    setBusyLeadId(leadId)
    let succeeded = false
    try {
      await action()
      succeeded = true
    } catch (err: unknown) {
      setError((err as Error).message || t('crm.error.leadAction'))
    } finally {
      await loadWorklist()
      setBusyLeadId(null)
    }
    return succeeded
  }

  const handleWorklistPatch = async (leadId: string, patch: Record<string, unknown>) => {
    const lead = findLead(leadId)
    if (needsLostReason(patch) && lead) {
      setLostTarget({
        lead,
        apply: (extra) => runLeadAction(leadId, () => patchLead(leadId, { ...patch, ...extra })),
      })
      return false
    }
    return runLeadAction(leadId, () => patchLead(leadId, patch))
  }

  const handleLogContact = (leadId: string, payload: { nextActionAt: string | null; note: string }) =>
    runLeadAction(leadId, async () => {
      await patchLead(leadId, { lastContactAt: new Date().toISOString(), nextActionAt: payload.nextActionAt })
      if (payload.note) {
        await logInteraction('LEAD', leadId, { kind: 'NOTE', body: payload.note })
      }
    })

  const handleAddNote = (leadId: string, text: string) =>
    runLeadAction(leadId, () => logInteraction('LEAD', leadId, { kind: 'NOTE', body: text }))

  const allLeads = viewMode === 'kanban' ? CRM_STATUSES.flatMap(({ key }) => pages[key]?.leads ?? []) : table.leads

  const navigate = useNavigate()
  const location = useLocation()
  const backParams = new URLSearchParams(location.search)
  // `from` dit quel écran de la file a ouvert la fiche ; sans lui, retour au pipeline.
  const queueTab = CRM_QUEUE_ORIGINS[backParams.get('from') ?? '']
  const returnTo = queueTab ? CRM_PATHS[queueTab] : CRM_PATHS.pipeline
  backParams.delete('from')
  const callRequested = backParams.get('appel') === '1'
  backParams.delete('appel')
  const closeDetail = () => navigate(`${returnTo}?${backParams}${location.hash}`)
  const openDetail = (lead: Lead, options: { call?: boolean } = {}) => {
    const params = new URLSearchParams(searchParams)
    params.delete('appel')
    // Ouvert depuis l'adresse `/kanban` : le retour, qui revient au pipeline, garde le Kanban.
    if (viewMode === 'kanban') params.set('mode', 'kanban')
    params.set('scroll', String(Math.round(window.scrollY)))
    params.set('rows', String(table.leads.length))
    for (const { key } of CRM_STATUSES) {
      if (pages[key]) params.set(`columnRows_${key}`, String(pages[key].leads.length))
    }
    params.set('tableScroll', String(Math.round(boardRef.current?.querySelector('.rich-table-wrap')?.scrollTop || 0)))
    params.set('boardX', String(Math.round(boardRef.current?.querySelector('.crm-board')?.scrollLeft || 0)))
    params.set('tableX', String(Math.round(boardRef.current?.querySelector('.rich-table-wrap')?.scrollLeft || 0)))
    boardRef.current?.querySelectorAll<HTMLElement>('.crm-column').forEach((column) => {
      params.set(`columnScroll_${column.dataset.status}`, String(Math.round(column.scrollTop)))
    })
    if (queue || requestedMode === 'file') {
      const current = resolveCrmTab(location.pathname)
      params.set('from', (current && crmQueueOrigin(current.id)) || 'queue')
    } else if (signed) params.set('from', 'signes')
    setSearchParams(new URLSearchParams(params), { replace: true })
    setExpandedLead(lead)
    // `appel=1` ne vaut que pour la fiche : il n'entre pas dans l'adresse de la liste.
    const target = new URLSearchParams(params)
    if (options.call) target.set('appel', '1')
    navigate(`/admin/crm/leads/${lead._id}?${target}${location.hash}`)
  }
  useEffect(() => {
    if (!linkedLeadId) {
      setExpandedLead(null)
      return
    }
    let active = true
    setExpandedLead(null)
    apiFetch<{ lead: Lead; reservedForRep?: boolean }>(`/api/admin/crm/leads/${linkedLeadId}`)
      .then(({ lead, reservedForRep }) => {
        if (!active) return
        setReservedLeadId(reservedForRep ? lead._id : null)
        setExpandedLead(lead)
      })
      .catch((err) => {
        if (active) setError((err as Error).message || t('crm.error.load'))
      })
    window.scrollTo?.(0, 0)
    return () => {
      active = false
    }
  }, [linkedLeadId])
  useEffect(() => {
    if (linkedLeadId || loading) return
    const frame = requestAnimationFrame(() => {
      window.scrollTo?.(0, Number(searchParams.get('scroll')) || 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [linkedLeadId, loading, viewMode])
  useEffect(() => {
    if (requestedMode === 'table') setParam('mode', 'liste')
  }, [requestedMode, setParam])

  const handleCreateLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    try {
      const payload = {
        company: form.company,
        contactName: form.contactName,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        source: form.source,
        project: form.project,
        // Sans choix explicite, le serveur déduit l'entité du projet.
        ...(form.entity ? { entity: form.entity } : {}),
        budget: form.budget === '' ? null : Number(form.budget),
        priority: form.priority,
        status: form.status,
        nextActionAt: form.nextActionAt ? new Date(form.nextActionAt).toISOString() : null,
        notes: form.notes,
        serviceType: form.serviceType,
        leadTemperature: form.leadTemperature,
        interactionNotes: form.interactionNotes,
        assignedTo: form.assignedTo || null,
      }
      const result = await apiFetch<{ lead: Lead }>('/api/admin/crm/leads', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setForm({ ...EMPTY_FORM })
      setShowForm(false)
      putLead(result.lead)
      void load()
    } catch (err: unknown) {
      setError((err as Error).message || t('crm.error.create'))
    }
  }

  /**
   * Vrai si le patch ferme une affaire sans dire pourquoi. Le motif est demandé
   * ici plutôt qu'exigé par l'API, qui doit rester ouverte à l'agent et aux
   * automatisations.
   */
  const needsLostReason = (patch: Record<string, unknown>) =>
    patch.status === 'LOST' && !patch.lostReason && lostReasons.length > 0

  const findLead = (leadId: string) =>
    allLeads.find((item) => item._id === leadId) ??
    (expandedLead?._id === leadId ? expandedLead : null) ??
    Object.values(worklist?.groups ?? {})
      .flat()
      .find((item) => item._id === leadId)

  const putLead = (lead: Lead) => {
    updatePageLead(lead._id, lead)
    setExpandedLead((current) => (current?._id === lead._id ? lead : current))
  }

  const patchLead = async (leadId: string, patch: Record<string, unknown>) => {
    const previous = findLead(leadId)
    if (previous)
      putLead({
        ...previous,
        ...patch,
        ...('consent' in patch ? { consent: { ...previous.consent, ...(patch.consent as Lead['consent']) } } : {}),
        ...('automationPaused' in patch
          ? { automationPausedAt: patch.automationPaused ? new Date().toISOString() : null }
          : {}),
      } as Lead)
    try {
      const { lead } = await apiFetch<{ lead: Lead }>(`/api/admin/crm/leads/${leadId}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      })
      if (lead) putLead(lead)
      return lead
    } catch (error) {
      if (previous) putLead(previous)
      throw error
    }
  }

  const handleUpdateLead = async (leadId: string, patch: Record<string, unknown>) => {
    const lead = findLead(leadId)
    if (needsLostReason(patch) && lead) {
      setLostTarget({ lead, apply: (extra) => handleUpdateLead(leadId, { ...patch, ...extra }) })
      return
    }
    setError('')
    try {
      await patchLead(leadId, patch)
      void load()
    } catch (err: unknown) {
      setError((err as Error).message || t('crm.error.update'))
    }
  }

  const handleDeleteLead = async (leadId: string) => {
    setError('')
    const previous = findLead(leadId)
    updatePageLead(leadId, null)
    try {
      await apiFetch(`/api/admin/crm/leads/${leadId}`, { method: 'DELETE' })
      if (linkedLeadId === leadId) closeDetail()
      setExpandedLead((lead) => (lead?._id === leadId ? null : lead))
      void load()
    } catch (err: unknown) {
      if (previous) putLead(previous)
      setError((err as Error).message || t('crm.error.delete'))
    }
  }

  const [converting, setConverting] = useState<string | null>(null)
  const [convertTarget, setConvertTarget] = useState<Lead | null>(null)

  const handleConvertToClient = (lead: Lead) => {
    setConvertTarget(lead)
  }

  const confirmConvertToClient = async () => {
    if (!convertTarget) return
    const lead = convertTarget
    setConvertTarget(null)
    setError('')
    setConverting(lead._id)
    try {
      // Sans adresse e-mail valide, le serveur exige le choix explicite « sans accès à l'espace client ».
      const res = await apiFetch<{ client?: { _id: string; name: string }; lead?: Lead }>(
        `/api/admin/crm/leads/${lead._id}/convert-to-client`,
        {
          method: 'POST',
          ...(hasValidEmail(lead.contactEmail) ? {} : { body: JSON.stringify({ withoutPortalAccess: true }) }),
        },
      )
      if (res.client) {
        setError('')
        putLead(res.lead ?? { ...lead, clientAccountId: res.client._id })
        void load()
      }
    } catch (err: unknown) {
      setError((err as Error).message || t('crm.error.convert'))
    } finally {
      setConverting(null)
    }
  }

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>, status: string) => {
    event.preventDefault()
    if (!canManageCrm) return
    const leadId = event.dataTransfer.getData('text/plain')
    if (!leadId) return
    await handleUpdateLead(leadId, { status })
  }

  const handleDragStart = (event: React.DragEvent<HTMLDivElement>, leadId: string) => {
    event.dataTransfer.setData('text/plain', leadId)
  }

  const shownGroup = (key: WorklistGroupKey) => !worklistGroups || worklistGroups.includes(key)
  const projectGroups = worklist
    ? {
        overdue: shownGroup('overdue') ? worklist.groups.overdue : [],
        today: shownGroup('today') ? worklist.groups.today : [],
        upcoming: shownGroup('upcoming') ? worklist.groups.upcoming : [],
        drifting: shownGroup('drifting') ? worklist.groups.drifting : [],
      }
    : null

  const lostReasons = worklist?.lostReasons ?? []
  const entityFilterControl = (
    <label className="crm-entity-filter">
      {t('crm.col.entity')}
      <select value={filterEntity} onChange={(event) => setFilterEntity(event.target.value)}>
        <option value="">{t('crm.filters.allEntities')}</option>
        {CRM_ENTITIES.filter((entity) => !user?.crmEntities?.length || user.crmEntities.includes(entity.key)).map(
          (entity) => (
            <option key={entity.key} value={entity.key}>
              {t(entity.labelKey)}
            </option>
          ),
        )}
      </select>
    </label>
  )

  const headActions = {
    view: !signed && (
      <div className="crm-suivre-seg" role="group" aria-label={t('crmSuivre.pipeline.viewAria')}>
        <button
          type="button"
          onClick={() => changeViewMode('liste')}
          title={t('crmRich.view.enrichedTable')}
          aria-pressed={viewMode === 'liste'}
          aria-label={t('crmRich.view.enrichedTable')}
        >
          <Table2 aria-hidden="true" />
          <span>{t('crmSuivre.pipeline.viewTable')}</span>
        </button>
        <button
          type="button"
          onClick={() => changeViewMode('kanban')}
          title={t('crm.page.viewKanban')}
          aria-pressed={viewMode === 'kanban'}
          aria-label={t('crm.page.viewKanban')}
        >
          <Columns3 aria-hidden="true" />
          <span>{t('crmSuivre.pipeline.viewKanban')}</span>
        </button>
      </div>
    ),
    colors: (
      <button
        type="button"
        className="crm-ui-btn"
        aria-label={t(callColors ? 'crmSuivre.pipeline.colorsOn' : 'crmSuivre.pipeline.colorsOff')}
        aria-pressed={callColors}
        title={t('crmSuivre.pipeline.colorsHint')}
        onClick={() => setCallColors(!callColors)}
      >
        <Palette aria-hidden="true" />{' '}
        <span>{t(callColors ? 'crmSuivre.pipeline.colorsOn' : 'crmSuivre.pipeline.colorsOff')}</span>
      </button>
    ),
    create: canManageCrm && !signed && (
      <button type="button" className="crm-ui-btn crm-ui-btn--primary" onClick={() => setShowForm((v) => !v)}>
        {showForm ? t('crm.page.hideForm') : t('crm.page.newLead')}
      </button>
    ),
  }

  return (
    <CrmThresholdsContext.Provider value={worklist?.thresholds ?? DEFAULT_WORKLIST_THRESHOLDS}>
      <div
        ref={boardRef}
        className={`portal-container crm-page-container pilotage-page pipeline-page ${!linkedLeadId && viewMode !== 'file' ? 'crm-table-page' : ''}`}
      >
        {error &&
          createPortal(
            <div className="crm-action-toast" role="alert">
              {error}
              <button type="button" onClick={() => setError('')} aria-label={t('common.close')}>
                ×
              </button>
            </div>,
            document.body,
          )}

        {!linkedLeadId && (
          <>
            {viewMode === 'file' && (
              <PipelineHead
                actions={
                  <>
                    {headActions.view}
                    {headActions.colors}
                    {headActions.create}
                  </>
                }
              />
            )}

            {showForm && canManageCrm && (
              <Dialog
                titleId="crm-create-title"
                className="crm-auto-dlg crm-create-dialog"
                onClose={() => setShowForm(false)}
              >
                <LeadFormPanel
                  form={form}
                  crmEntities={user?.crmEntities}
                  admins={admins}
                  isSuperAdmin={user?.role === 'SUPER_ADMIN'}
                  canManageCrm={canManageCrm}
                  onFormChange={setForm}
                  onSubmit={handleCreateLead}
                  onClose={() => setShowForm(false)}
                />
              </Dialog>
            )}

            {/* Main content area */}
            <div
              className={`${viewMode === 'file' ? 'portal-card ' : ''}crm-board-content`}
              style={{
                marginTop: 12,
                padding: viewMode !== 'file' ? 0 : undefined,
                overflow: 'visible',
              }}
            >
              {viewMode === 'file' && entityFilterControl}
              {viewMode === 'file' && (
                <label className="crm-table-toolbar">
                  {t('crm.col.project')}
                  <select value={filterProject} onChange={(event) => setFilterProject(event.target.value)}>
                    <option value="">{t('crm.filters.allProjects')}</option>
                    {CRM_PROJECTS.map((project) => (
                      <option key={project.key} value={project.key}>
                        {t(project.labelKey)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {viewMode === 'file' ? (
                <WorklistView
                  groups={projectGroups}
                  thresholds={worklist?.thresholds ?? DEFAULT_WORKLIST_THRESHOLDS}
                  followUp={worklist?.followUp ?? DEFAULT_FOLLOW_UP}
                  adminsById={adminsById}
                  canManageCrm={canManageCrm}
                  loading={!worklist && (loading || worklistLoading)}
                  busyLeadId={busyLeadId}
                  onPatch={handleWorklistPatch}
                  onLogContact={handleLogContact}
                  onAddNote={handleAddNote}
                  onOpenDetail={openDetail}
                  onCall={canManageCrm ? (lead) => openDetail(lead, { call: true }) : undefined}
                />
              ) : (
                <RichLeadTable
                  leads={allLeads}
                  page={{
                    ...table,
                    summary: summary?.summary,
                    sources: summary?.sources,
                    tags: summary?.tags,
                    loading,
                    loadMore: () => loadMore(),
                    exportRows,
                  }}
                  admins={admins}
                  adminsById={adminsById}
                  canManageCrm={canManageCrm}
                  currentUserId={user?._id}
                  onOpenLead={openDetail}
                  onUpdateLead={handleUpdateLead}
                  onReload={load}
                  onError={setError}
                  entityFilter={entityFilterControl}
                  project={filterProject}
                  onProjectChange={setFilterProject}
                  headActions={headActions}
                  signed={signed}
                  callColors={callColors}
                  renderBoard={
                    viewMode === 'kanban' && !signed
                      ? () => (
                          <>
                            {summary?.error && (
                              <button type="button" className="crm-ui-btn" onClick={() => loadMore('summary')}>
                                {t('crmRich.panel.retry')}
                              </button>
                            )}
                            {canManageCrm && <p className="crm-suivre-hint">{t('crmSuivre.kanban.hint')}</p>}
                            <div className="crm-board" role="group" aria-label={t('crmSuivre.kanban.columnsAria')}>
                              {/* Les fiches signées ont leur onglet : pas de colonne « Gagné » dans le pipeline. */}
                              {CRM_STATUSES.filter(({ key }) => key !== 'WON').map(({ key }) => (
                                <PipelineColumnComponent
                                  key={key}
                                  column={{ status: key, leads: pages[key]?.leads ?? [] }}
                                  totals={summary?.summary?.find((row) => row._id === key)}
                                  loading={pages[key]?.loading}
                                  error={pages[key]?.error}
                                  hasMore={Boolean(pages[key]?.nextCursor)}
                                  onLoadMore={() => loadMore(key)}
                                  admins={admins}
                                  adminsById={adminsById}
                                  canManageCrm={canManageCrm}
                                  callColors={callColors}
                                  converting={converting}
                                  onUpdateLead={handleUpdateLead}
                                  onConvertToClient={handleConvertToClient}
                                  onDrop={handleDrop}
                                  onDragStart={handleDragStart}
                                  onOpenDetail={openDetail}
                                  expanded={openColumns.includes(key)}
                                  onToggleExpanded={() => {
                                    if (
                                      !openColumns.includes(key) &&
                                      pages[key]?.nextCursor &&
                                      pages[key].leads.length <= KANBAN_PREVIEW
                                    )
                                      loadMore(key)
                                    toggleColumn(key)
                                  }}
                                />
                              ))}
                            </div>
                          </>
                        )
                      : undefined
                  }
                />
              )}
            </div>
          </>
        )}

        {linkedLeadId &&
          (expandedLead && reservedLeadId === expandedLead._id ? (
            <ReservedLeadView lead={expandedLead} onClose={closeDetail} onLeadChange={setExpandedLead} />
          ) : expandedLead ? (
            <LeadDetailPage
              key={expandedLead._id}
              lead={expandedLead}
              admins={admins}
              canManageCrm={canManageCrm}
              converting={converting}
              onClose={closeDetail}
              onLeadChange={setExpandedLead}
              onUpdateLead={handleUpdateLead}
              onConvertToClient={handleConvertToClient}
              onDeleteLead={handleDeleteLead}
              focusCall={callRequested}
              onMerged={async () => {
                closeDetail()
                await load()
              }}
            />
          ) : (
            <div role="status">
              {error || t('crm.page.loadingPipeline')}
              <button className="portal-button secondary" onClick={closeDetail}>
                {t('crm.detail.back')}
              </button>
            </div>
          ))}

        {lostTarget && (
          <LostReasonDialog
            company={lostTarget.lead.company}
            reasons={lostReasons}
            saving={busyLeadId === lostTarget.lead._id}
            onCancel={() => setLostTarget(null)}
            onConfirm={async (payload) => {
              const target = lostTarget
              setLostTarget(null)
              await target.apply(payload)
            }}
          />
        )}

        {createPortal(
          <ConfirmModal
            isOpen={convertTarget !== null}
            title={t('crm.row.convertToClient')}
            message={
              convertTarget
                ? hasValidEmail(convertTarget.contactEmail)
                  ? t('crm.convert.message', { company: convertTarget.company })
                  : t('crm.convert.noEmailMessage', { company: convertTarget.company })
                : ''
            }
            confirmLabel={
              convertTarget && !hasValidEmail(convertTarget.contactEmail)
                ? t('crm.convert.noEmailConfirm')
                : t('crm.convert.confirm')
            }
            cancelLabel={t('common.cancel')}
            variant="info"
            onConfirm={confirmConvertToClient}
            onCancel={() => setConvertTarget(null)}
          />,
          document.body,
        )}
      </div>
    </CrmThresholdsContext.Provider>
  )
}

// ── Lot 1 de la refonte : la file de travail (`queue`, sous-onglets d'« Aujourd'hui ») est l'écran `crm-today`.
// Composant distinct plutôt qu'un retour anticipé : passer d'« Aujourd'hui » au pipeline remonte l'écran
// au lieu de réutiliser ses hooks. Le mode `?mode=file` du pipeline reste celui de CrmBoard.
import CrmToday from '../crm-today'
import { storeCrmProject } from '../../../lib/crmProject'

const CrmBoardEntry = (props: React.ComponentProps<typeof CrmBoard>) =>
  props.queue ? (
    <CrmToday worklistGroups={props.worklistGroups} onWorklistCounts={props.onWorklistCounts} />
  ) : (
    <CrmBoard {...props} />
  )

export default CrmBoardEntry
