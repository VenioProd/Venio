import PageHeader from '../../../components/admin/ui/PageHeader'
import React, { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { useToast } from '../../../context/ToastContext'
import { useConfirm } from '../../../hooks/useConfirm'
import { useParams } from 'react-router-dom'
import { confirmDiscardChanges, useUnsavedChanges } from '../../../hooks/useUnsavedChanges'
import { useTabState } from '../../../hooks/useTabState'
import { ApiError, apiDownload, apiFetch, apiUpload } from '../../../lib/api'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import '../Production.css'
import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import type { Project, ProjectDocument, ProjectUpdate, ProjectSection, ProjectItem } from '../../../types/project.types'
import type { BillingDocument } from '../../../types/client.types'
import type { AdminUser } from '../../../types/crm.types'
import TaskBoard from '../../../components/admin/TaskBoard'
import ActivityTimeline from '../../../components/admin/ActivityTimeline'
import ProjectChat from '../../../components/admin/ProjectChat'
import type { ProjectFormState } from './types'
import ProjectDetailsTab from './ProjectDetailsTab'
import ProjectContentTab from './ProjectContentTab'
import ProjectUpdatesTab from './ProjectUpdatesTab'
import ProjectDocumentsTab from './ProjectDocumentsTab'
import ProjectPhasesTab from './ProjectPhasesTab'
import { useProjectContent } from './hooks/useProjectContent'
import { useProjectPhases } from './hooks/useProjectPhases'

const ProjectAccountingTab = React.lazy(() => import('../accounting/projects/ProjectAccountingTab'))

function changedFields<T extends object>(baseline: T, draft: T) {
  return (Object.keys(draft) as (keyof T)[]).filter(
    (field) => JSON.stringify(baseline[field]) !== JSON.stringify(draft[field]),
  )
}

function mergeFields<T extends object>(server: T, baseline: T, draft: T): T {
  const merged = { ...server }
  for (const field of changedFields(baseline, draft)) merged[field] = draft[field]
  return merged
}

function mergeDraft(server: ProjectFormState, baseline: ProjectFormState, draft: ProjectFormState) {
  const mergeList = (field: 'tags' | 'serviceTypes' | 'deliverableTypes') => {
    const before = new Set(baseline[field])
    const after = new Set(draft[field])
    return [
      ...new Set([
        ...server[field].filter((value) => !before.has(value) || after.has(value)),
        ...[...after].filter((value) => !before.has(value)),
      ]),
    ]
  }
  return {
    ...mergeFields(server, baseline, draft),
    budget: mergeFields(server.budget, baseline.budget, draft.budget),
    billing: mergeFields(server.billing, baseline.billing, draft.billing),
    tags: mergeList('tags'),
    serviceTypes: mergeList('serviceTypes'),
    deliverableTypes: mergeList('deliverableTypes'),
  }
}

const AdminProjectDetail = () => {
  const { id } = useParams<{ id: string }>()
  return <ProjectDetail key={id} id={id} />
}

const ProjectDetail = ({ id }: { id?: string }) => {
  const { t } = useI18n()
  const { showToast } = useToast()
  const { user } = useAuth()
  const { confirm, ConfirmDialog } = useConfirm()
  const [project, setProject] = useState<Project | null>(null)
  const [documents, setDocuments] = useState<ProjectDocument[]>([])
  const [updates, setUpdates] = useState<ProjectUpdate[]>([])
  const [sections, setSections] = useState<ProjectSection[]>([])
  const [items, setItems] = useState<ProjectItem[]>([])
  const [form, setForm] = useState<ProjectFormState | null>(null)
  const [savedForm, setSavedForm] = useState<ProjectFormState | null>(null)
  const [saving, setSaving] = useState(false)
  const [conflict, setConflict] = useState(false)
  const [serviceTypeInput, setServiceTypeInput] = useState<string>('')
  const [deliverableTypeInput, setDeliverableTypeInput] = useState<string>('')
  const [tagInput, setTagInput] = useState<string>('')
  const [updateForm, setUpdateForm] = useState<{ title: string; description: string }>({ title: '', description: '' })
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [billingDocuments, setBillingDocuments] = useState<BillingDocument[]>([])
  const [billingStatus, setBillingStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState<string>('')
  const [activeTab, setActiveTab] = useTabState('content')
  const canEditProjects = hasPermission(user, PERMISSIONS.EDIT_PROJECTS)
  const canUploadDocuments = hasPermission(user, PERMISSIONS.UPLOAD_PROJECT_DOCUMENTS)
  const canEditContent = hasPermission(user, PERMISSIONS.EDIT_CONTENT)
  const canManageBilling = hasPermission(user, PERMISSIONS.MANAGE_BILLING)
  const canViewContent = hasPermission(user, PERMISSIONS.VIEW_CONTENT)
  const canViewBilling = hasPermission(user, PERMISSIONS.VIEW_BILLING)
  const canViewPhases = hasPermission(user, PERMISSIONS.VIEW_PHASES)
  const canManagePhases = hasPermission(user, PERMISSIONS.MANAGE_PHASES)
  const canViewAccounting = hasPermission(user, PERMISSIONS.VIEW_ACCOUNTING)

  const ensurePermission = (allowed: boolean, message: string): boolean => {
    if (!allowed) {
      setError(message)
      return false
    }
    return true
  }

  const getStatusBadgeClass = (status: string): string => {
    switch (status) {
      case 'EN_COURS':
        return 'status-en-cours'
      case 'EN_ATTENTE':
        return 'status-en-attente'
      case 'TERMINE':
        return 'status-termine'
      default:
        return ''
    }
  }

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'EN_COURS':
        return t('projects.status.inProgress')
      case 'EN_ATTENTE':
        return t('projects.status.onHold')
      case 'TERMINE':
        return t('projects.status.done')
      default:
        return status
    }
  }

  const isDirty =
    canEditProjects &&
    (JSON.stringify(form) !== JSON.stringify(savedForm) ||
      Boolean(serviceTypeInput.trim() || deliverableTypeInput.trim() || tagInput.trim()))
  useUnsavedChanges(isDirty)

  const clearPendingValues = () => {
    setServiceTypeInput('')
    setDeliverableTypeInput('')
    setTagInput('')
  }

  const changeTab = async (tab: string) => {
    if (tab === activeTab || saving) return
    if (isDirty) {
      if (!(await confirmDiscardChanges())) return
      setForm(savedForm)
      clearPendingValues()
      setError('')
    }
    setActiveTab(tab)
  }

  const loadContent = useCallback(
    (signal?: AbortSignal) =>
      canViewContent
        ? Promise.all([
            apiFetch<{ sections?: ProjectSection[] }>(`/api/admin/projects/${id}/sections`, { signal }),
            apiFetch<{ items?: ProjectItem[] }>(`/api/admin/projects/${id}/items`, { signal }),
          ]).then(([sectionsRes, itemsRes]) => {
            if (signal?.aborted) return
            setSections(sectionsRes.sections || [])
            setItems(itemsRes.items || [])
          })
        : Promise.resolve(),
    [id, canViewContent],
  )

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    Promise.all([
      apiFetch<{ project: Project }>(`/api/admin/projects/${id}`, { signal }),
      apiFetch<{ documents?: ProjectDocument[] }>(`/api/admin/projects/${id}/documents`, { signal }),
      apiFetch<{ updates?: ProjectUpdate[] }>(`/api/admin/projects/${id}/updates`, { signal }),
      apiFetch<{ users?: AdminUser[] }>('/api/admin/admins', { signal }).catch(() => ({ users: [] })),
    ])
      .then(([projectRes, documentsRes, updatesRes, adminsRes]) => {
        if (signal.aborted) return
        const initialForm = projectToForm(projectRes.project)
        setProject(projectRes.project)
        setForm(initialForm)
        setSavedForm(initialForm)
        setDocuments(documentsRes.documents || [])
        setUpdates(updatesRes.updates || [])
        setAdmins(adminsRes.users || [])
      })
      .catch((err: Error) => {
        if (!signal.aborted) setError(err.message || translate('projects.detail.loadError'))
      })
    return () => controller.abort()
  }, [id])

  useEffect(() => {
    const controller = new AbortController()
    loadContent(controller.signal).catch((err: Error) => {
      if (!controller.signal.aborted) setError(err.message || t('projects.detail.loadError'))
    })
    return () => controller.abort()
  }, [loadContent, t])

  const projectContent = useProjectContent({
    projectId: id,
    canEditContent,
    canUploadDocuments,
    userId: user?._id,
    items,
    canViewContent,
    confirm,
    ensurePermission,
    load: loadContent,
    setError,
  })

  const projectPhases = useProjectPhases({
    projectId: id,
    canViewPhases,
    canManagePhases,
    confirm,
    ensurePermission,
    setError,
  })

  const { loadPhases } = projectPhases
  useEffect(() => {
    loadPhases()
  }, [loadPhases])

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!project || !form || !savedForm || !isDirty || saving || conflict) return
    setSaving(true)
    const addPending = (values: string[], pending: string) =>
      pending.trim() ? [...new Set([...values, pending.trim()])] : values
    const draft = {
      ...form,
      serviceTypes: addPending(form.serviceTypes, serviceTypeInput),
      deliverableTypes: addPending(form.deliverableTypes, deliverableTypeInput),
      tags: addPending(form.tags, tagInput),
    }
    setForm(draft)
    clearPendingValues()
    try {
      const payload = {
        name: draft.name,
        description: draft.description,
        status: draft.status,
        projectNumber: draft.projectNumber || '',
        previewUrl: draft.previewUrl || '',
        progressMode: draft.progressMode,
        progressManualPercent: Number(draft.progressManualPercent) || 0,
        startDate: draft.startDate ? new Date(draft.startDate).toISOString() : null,
        endDate: draft.endDate ? new Date(draft.endDate).toISOString() : null,
        deliveredAt: draft.deliveredAt ? new Date(draft.deliveredAt).toISOString() : null,
        priority: draft.priority || 'NORMALE',
        responsible: draft.responsible || '',
        assignedTo: draft.assignedTo || null,
        summary: draft.summary || '',
        internalNotes: draft.internalNotes || '',
        serviceTypes: draft.serviceTypes,
        deliverableTypes: draft.deliverableTypes,
        deadlines: (draft.deadlines || [])
          .filter((d) => d.label?.trim() || d.dueAt)
          .map((d) => ({
            label: d.label || '',
            dueAt: d.dueAt ? new Date(d.dueAt).toISOString() : null,
          })),
        budget: {
          amount: (draft.budget?.amount ?? '') === '' ? null : Number(draft.budget.amount),
          currency: draft.budget?.currency || 'EUR',
          note: draft.budget?.note || '',
        },
        tags: draft.tags,
        billing: {
          amountInvoiced: (draft.billing?.amountInvoiced ?? '') === '' ? null : Number(draft.billing.amountInvoiced),
          billingStatus: draft.billing?.billingStatus || 'NON_FACTURE',
          quoteReference: draft.billing?.quoteReference || '',
        },
        reminderAt: draft.reminderAt ? new Date(draft.reminderAt).toISOString() : null,
        isArchived: draft.isArchived,
      }
      if (Number.isNaN(payload.budget.amount)) payload.budget.amount = null
      if (Number.isNaN(payload.billing.amountInvoiced)) payload.billing.amountInvoiced = null
      const fields = changedFields(savedForm, draft)
      if (!fields.length) return
      const changes = Object.fromEntries(fields.map((field) => [field, payload[field]]))
      const data = await apiFetch<{ project: Project }>(`/api/admin/projects/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ ...changes, updatedAt: project.updatedAt ?? null }),
      })
      const nextForm = projectToForm(data.project)
      setProject(data.project)
      setForm((current) => (current ? mergeDraft(nextForm, draft, current) : nextForm))
      setSavedForm(nextForm)
      showToast(t('projects.detail.saved'), 'success')
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 409) {
        setConflict(true)
        setError(t('projects.detail.conflict'))
      } else {
        setError((err as Error).message || t('projects.detail.updateError'))
      }
    } finally {
      setSaving(false)
    }
  }

  const reloadConflictingProject = async () => {
    if (!savedForm || saving) return
    setSaving(true)
    try {
      const { project: latest } = await apiFetch<{ project: Project }>(`/api/admin/projects/${id}`)
      const nextForm = projectToForm(latest)
      setProject(latest)
      setForm((current) => (current ? mergeDraft(nextForm, savedForm, current) : nextForm))
      setSavedForm(nextForm)
      setConflict(false)
      setError('')
      showToast(t('projects.detail.conflictReloaded'), 'info')
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.loadError'))
    } finally {
      setSaving(false)
    }
  }

  const addServiceType = () => {
    if (!form) return
    const v = serviceTypeInput.trim()
    if (v && !form.serviceTypes.includes(v)) {
      setForm({ ...form, serviceTypes: [...form.serviceTypes, v] })
      setServiceTypeInput('')
    }
  }

  const removeServiceType = (index: number) => {
    if (!form) return
    setForm({ ...form, serviceTypes: form.serviceTypes.filter((_, i) => i !== index) })
  }

  const addDeliverableType = () => {
    if (!form) return
    const v = deliverableTypeInput.trim()
    if (v && !form.deliverableTypes.includes(v)) {
      setForm({ ...form, deliverableTypes: [...form.deliverableTypes, v] })
      setDeliverableTypeInput('')
    }
  }

  const removeDeliverableType = (index: number) => {
    if (!form) return
    setForm({ ...form, deliverableTypes: form.deliverableTypes.filter((_, i) => i !== index) })
  }

  const addDeadline = () => {
    if (!form) return
    setForm({
      ...form,
      deadlines: [...(form.deadlines || []), { label: '', dueAt: '' }],
    })
  }

  const updateDeadline = (index: number, field: string, value: string) => {
    if (!form) return
    const next = [...(form.deadlines || [])]
    next[index] = { ...next[index], [field]: value }
    setForm({ ...form, deadlines: next })
  }

  const removeDeadline = (index: number) => {
    if (!form) return
    setForm({ ...form, deadlines: (form.deadlines || []).filter((_, i) => i !== index) })
  }

  const addTag = () => {
    if (!form) return
    const v = tagInput.trim()
    if (v && !(form.tags || []).includes(v)) {
      setForm({ ...form, tags: [...(form.tags || []), v] })
      setTagInput('')
    }
  }

  const removeTag = (index: number) => {
    if (!form) return
    setForm({ ...form, tags: (form.tags || []).filter((_, i) => i !== index) })
  }

  const refreshBillingDocuments = useCallback(
    async (signal?: AbortSignal) => {
      setBillingStatus('loading')
      try {
        const { documents } = await apiFetch<{ documents?: BillingDocument[] }>(
          `/api/admin/billing/projects/${id}/billing-documents`,
          { signal },
        )
        if (signal?.aborted) return
        setBillingDocuments(documents ?? [])
        setBillingStatus('ready')
      } catch {
        if (!signal?.aborted) setBillingStatus('error')
      }
    },
    [id],
  )

  useEffect(() => {
    if (!canViewBilling) return
    const controller = new AbortController()
    void refreshBillingDocuments(controller.signal)
    return () => controller.abort()
  }, [canViewBilling, refreshBillingDocuments])

  const handleCreateQuote = async () => {
    setError('')
    if (!ensurePermission(canManageBilling, t('projects.detail.readOnly'))) return
    try {
      await apiFetch(`/api/admin/billing/projects/${id}/quotes`, { method: 'POST', body: JSON.stringify({}) })
      await refreshBillingDocuments()
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.createQuoteError'))
    }
  }

  const handleCreateInvoice = async () => {
    setError('')
    if (!ensurePermission(canManageBilling, t('projects.detail.readOnly'))) return
    try {
      await apiFetch(`/api/admin/billing/projects/${id}/invoices`, { method: 'POST', body: JSON.stringify({}) })
      await refreshBillingDocuments()
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.createInvoiceError'))
    }
  }

  const handleGeneratePdf = async (docId: string) => {
    setError('')
    if (!ensurePermission(canManageBilling, t('projects.detail.readOnly'))) return
    try {
      await apiFetch(`/api/admin/billing/${docId}/generate-pdf`, { method: 'POST' })
      await refreshBillingDocuments()
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.pdfError'))
    }
  }

  const handleMarkSent = async (docId: string) => {
    setError('')
    if (!ensurePermission(canManageBilling, t('projects.detail.readOnly'))) return
    try {
      await apiFetch(`/api/admin/billing/${docId}/send`, { method: 'POST' })
      await refreshBillingDocuments()
    } catch (err: unknown) {
      setError((err as Error).message || t('common.error'))
    }
  }

  const handleMarkPaid = async (docId: string) => {
    setError('')
    if (!ensurePermission(canManageBilling, t('projects.detail.readOnly'))) return
    try {
      await apiFetch(`/api/admin/billing/${docId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'PAID', paidAt: new Date().toISOString() }),
      })
      await refreshBillingDocuments()
    } catch (err: unknown) {
      setError((err as Error).message || t('common.error'))
    }
  }

  const handleAddUpdate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!ensurePermission(canEditProjects, t('projects.detail.readOnly'))) return
    try {
      const { update } = await apiFetch<{ update: ProjectUpdate }>(`/api/admin/projects/${id}/updates`, {
        method: 'POST',
        body: JSON.stringify(updateForm),
      })
      setUpdateForm((current) => (current === updateForm ? { title: '', description: '' } : current))
      setUpdates((current) => [update, ...current])
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.addUpdateError'))
    }
  }

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (!ensurePermission(canEditProjects, t('projects.detail.readOnly'))) return
    const formEl = event.currentTarget
    try {
      const formData = new FormData(formEl)
      const { document } = await apiUpload<{ document: ProjectDocument }>(
        `/api/admin/projects/${id}/documents`,
        formData,
      )
      setDocuments((current) => [document, ...current])
      formEl.reset()
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.detail.uploadError'))
    }
  }

  return (
    <div className="portal-container production-page production-project-detail">
      {ConfirmDialog}
      {project && (
        <PageHeader
          eyebrow={t('shell.navItem.projects')}
          title={project.name}
          subtitle={
            <span className={`admin-badge ${getStatusBadgeClass(project.status)}`}>
              {getStatusLabel(project.status)}
            </span>
          }
          actions={
            <button
              className="admin-button secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              onClick={async () => {
                try {
                  const { blob, filename } = await apiDownload(`/api/admin/projects/${id}/recap-pdf`)
                  const url = window.URL.createObjectURL(blob)
                  const a = document.createElement('a')
                  a.href = url
                  a.download = filename ?? `Recap_${project.name.replace(/\s+/g, '_')}.pdf`
                  a.click()
                  window.URL.revokeObjectURL(url)
                } catch {
                  showToast(t('projects.detail.recapPdfAlert'), 'error')
                }
              }}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              {t('projects.detail.recapPdf')}
            </button>
          }
        />
      )}

      {(error || conflict) && (
        <div className="admin-error" style={{ marginTop: 24 }}>
          <p role="alert">{error || t('projects.detail.conflict')}</p>
          {conflict && (
            <button
              type="button"
              className="admin-button secondary"
              onClick={reloadConflictingProject}
              disabled={saving}
            >
              {t('projects.detail.conflictReload')}
            </button>
          )}
        </div>
      )}

      {/* Onglets */}
      <div className="admin-tabs" style={{ marginTop: 24 }}>
        {canViewAccounting && (
          <button
            className={`admin-tab ${activeTab === 'accounting' ? 'active' : ''}`}
            onClick={() => changeTab('accounting')}
          >
            {t('projects.detail.tab.accounting')}
          </button>
        )}
        <button className={`admin-tab ${activeTab === 'details' ? 'active' : ''}`} onClick={() => changeTab('details')}>
          {t('projects.detail.tab.details')}
        </button>
        <button className={`admin-tab ${activeTab === 'content' ? 'active' : ''}`} onClick={() => changeTab('content')}>
          {t('projects.detail.tab.content')}
        </button>
        {canViewPhases && (
          <button className={`admin-tab ${activeTab === 'phases' ? 'active' : ''}`} onClick={() => changeTab('phases')}>
            {t('projects.detail.tab.phases')}
          </button>
        )}
        <button className={`admin-tab ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => changeTab('tasks')}>
          {t('projects.detail.tab.tasks')}
        </button>
        <button
          className={`admin-tab ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => changeTab('activity')}
        >
          {t('projects.detail.tab.activity')}
        </button>
        <button className={`admin-tab ${activeTab === 'updates' ? 'active' : ''}`} onClick={() => changeTab('updates')}>
          {t('projects.detail.tab.updates')}
        </button>
        <button
          className={`admin-tab ${activeTab === 'documents' ? 'active' : ''}`}
          onClick={() => changeTab('documents')}
        >
          {t('projects.detail.tab.documents')}
        </button>
        <button
          className={`admin-tab ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => changeTab('messages')}
        >
          {t('projects.detail.tab.messages')}
        </button>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'accounting' && id && canViewAccounting && (
        <React.Suspense fallback={<p role="status">{t('projects.detail.accountingLoading')}</p>}>
          <ProjectAccountingTab key={id} projectId={id} clientId={project?.client?._id} />
        </React.Suspense>
      )}
      {activeTab === 'details' && form && (
        <ProjectDetailsTab
          project={project}
          form={form}
          setForm={setForm}
          admins={admins}
          billingDocuments={billingDocuments}
          billingStatus={billingStatus}
          onRetryBilling={() => refreshBillingDocuments()}
          canEditProjects={canEditProjects}
          canManageBilling={canManageBilling}
          canViewBilling={canViewBilling}
          serviceTypeInput={serviceTypeInput}
          setServiceTypeInput={setServiceTypeInput}
          deliverableTypeInput={deliverableTypeInput}
          setDeliverableTypeInput={setDeliverableTypeInput}
          tagInput={tagInput}
          setTagInput={setTagInput}
          setError={setError}
          onSave={handleSave}
          isDirty={isDirty && !conflict}
          saving={saving}
          onAddServiceType={addServiceType}
          onRemoveServiceType={removeServiceType}
          onAddDeliverableType={addDeliverableType}
          onRemoveDeliverableType={removeDeliverableType}
          onAddDeadline={addDeadline}
          onUpdateDeadline={updateDeadline}
          onRemoveDeadline={removeDeadline}
          onAddTag={addTag}
          onRemoveTag={removeTag}
          onCreateQuote={handleCreateQuote}
          onCreateInvoice={handleCreateInvoice}
          onGeneratePdf={handleGeneratePdf}
          onMarkSent={handleMarkSent}
          onMarkPaid={handleMarkPaid}
        />
      )}

      {activeTab === 'content' && id && (
        <ProjectContentTab
          projectId={id}
          sections={sections}
          items={items}
          sectionForm={projectContent.sectionForm}
          setSectionForm={projectContent.setSectionForm}
          itemForm={projectContent.itemForm}
          setItemForm={projectContent.setItemForm}
          selectedFile={projectContent.selectedFile}
          setSelectedFile={projectContent.setSelectedFile}
          canUploadDocuments={canUploadDocuments}
          editingItemId={projectContent.editingItemId}
          canModifyItem={projectContent.canModifyItem}
          onEditItem={projectContent.handleEditItem}
          onCancelEdit={projectContent.resetItemForm}
          canEditContent={canEditContent}
          canViewContent={canViewContent}
          onAddSection={projectContent.handleAddSection}
          onDeleteSection={projectContent.handleDeleteSection}
          onToggleSectionVisibility={projectContent.handleToggleSectionVisibility}
          onAddItem={projectContent.handleAddItem}
          onDeleteItem={projectContent.handleDeleteItem}
          onToggleItemVisibility={projectContent.handleToggleItemVisibility}
          onDownloadItem={projectContent.handleDownloadItem}
        />
      )}

      {activeTab === 'phases' && id && canViewPhases && (
        <ProjectPhasesTab
          phases={projectPhases.phases}
          items={items}
          phaseForm={projectPhases.phaseForm}
          setPhaseForm={projectPhases.setPhaseForm}
          editingPhaseId={projectPhases.editingPhaseId}
          canManagePhases={canManagePhases}
          onSubmitPhase={projectPhases.handleSubmitPhase}
          onStartEdit={projectPhases.startEditPhase}
          onCancelEdit={projectPhases.cancelEditPhase}
          onDeletePhase={projectPhases.handleDeletePhase}
          onTransition={projectPhases.handleTransition}
          onMovePhase={projectPhases.handleMovePhase}
          onResolveRevision={projectPhases.handleResolveRevision}
        />
      )}

      {activeTab === 'tasks' && id && (
        <div style={{ marginTop: 24 }}>
          <TaskBoard projectId={id} />
        </div>
      )}

      {activeTab === 'activity' && id && (
        <div className="admin-form-section" style={{ marginTop: 24 }}>
          <h2>{t('projects.detail.activityHeading')}</h2>
          <ActivityTimeline projectId={id} />
        </div>
      )}

      {activeTab === 'updates' && project && (
        <ProjectUpdatesTab
          updates={updates}
          updateForm={updateForm}
          setUpdateForm={setUpdateForm}
          canEditProjects={canEditProjects}
          onAddUpdate={handleAddUpdate}
        />
      )}

      {activeTab === 'documents' && project && (
        <ProjectDocumentsTab
          documents={documents}
          canEditProjects={canEditProjects}
          onUpload={handleUpload}
          projectId={id ?? ''}
        />
      )}

      {activeTab === 'messages' && id && (
        <div className="admin-form-section" style={{ marginTop: 24 }}>
          <h2>{t('projects.detail.tab.messages')}</h2>
          <ProjectChat projectId={id} />
        </div>
      )}
    </div>
  )
}

function projectToForm(p: Project): ProjectFormState {
  const deadlines = (p.deadlines || []).map((d) => ({
    label: d.label || '',
    dueAt: d.dueAt ? (typeof d.dueAt === 'string' ? d.dueAt : new Date(d.dueAt).toISOString()) : '',
  }))
  const budget: { amount: number | ''; currency: string; note: string } =
    p.budget && typeof p.budget === 'object'
      ? {
          amount: p.budget.amount != null && p.budget.amount !== '' ? Number(p.budget.amount) : '',
          currency: p.budget.currency || 'EUR',
          note: p.budget.note || '',
        }
      : { amount: '', currency: 'EUR', note: '' }
  const billing: { amountInvoiced: number | ''; billingStatus: string; quoteReference: string } =
    p.billing && typeof p.billing === 'object'
      ? {
          amountInvoiced: p.billing.amountInvoiced != null ? Number(p.billing.amountInvoiced) : '',
          billingStatus: p.billing.billingStatus || 'NON_FACTURE',
          quoteReference: p.billing.quoteReference || '',
        }
      : { amountInvoiced: '', billingStatus: 'NON_FACTURE', quoteReference: '' }
  return {
    name: p.name,
    description: p.description || '',
    status: p.status,
    projectNumber: p.projectNumber || '',
    previewUrl: p.previewUrl || '',
    progressMode: p.progressMode === 'MANUAL' ? 'MANUAL' : 'AUTO',
    progressManualPercent: p.progressManualPercent ?? 0,
    startDate: p.startDate
      ? typeof p.startDate === 'string'
        ? p.startDate.slice(0, 10)
        : new Date(p.startDate).toISOString().slice(0, 10)
      : '',
    endDate: p.endDate
      ? typeof p.endDate === 'string'
        ? p.endDate.slice(0, 10)
        : new Date(p.endDate).toISOString().slice(0, 10)
      : '',
    deliveredAt: p.deliveredAt
      ? typeof p.deliveredAt === 'string'
        ? p.deliveredAt.slice(0, 10)
        : new Date(p.deliveredAt).toISOString().slice(0, 10)
      : '',
    priority: p.priority || 'NORMALE',
    responsible: p.responsible || '',
    assignedTo: typeof p.assignedTo === 'string' ? p.assignedTo : (p.assignedTo?._id ?? ''),
    summary: p.summary || '',
    internalNotes: p.internalNotes || '',
    serviceTypes: Array.isArray(p.serviceTypes) ? p.serviceTypes : [],
    deliverableTypes: Array.isArray(p.deliverableTypes) ? p.deliverableTypes : [],
    deadlines,
    budget,
    tags: Array.isArray(p.tags) ? p.tags : [],
    billing,
    reminderAt: p.reminderAt
      ? typeof p.reminderAt === 'string'
        ? p.reminderAt
        : new Date(p.reminderAt).toISOString()
      : '',
    isArchived: Boolean(p.isArchived),
  }
}

export default AdminProjectDetail
