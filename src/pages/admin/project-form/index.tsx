import PageHeader from '../../../components/admin/ui/PageHeader'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { apiFetch } from '../../../lib/api'
import type { AdminUser } from '../../../types/crm.types'
import { fromDateTimeLocal } from '../../../lib/formatUtils'
import type { User } from '../../../types/auth.types'
import type { Project } from '../../../types/project.types'
import type { ProjectTemplate } from '../../../types/template.types'
import { fetchTemplates } from '../../../services/templates'
import { useI18n } from '../../../context/I18nContext'
import CustomSelect from '../../../components/admin/CustomSelect'
import { confirmDialog } from '../../../components/ui/dialogs'
import { useUnsavedChanges } from '../../../hooks/useUnsavedChanges'
import type { ProjectFormData } from './types'
import ProjectInfoSection from './ProjectInfoSection'
import ProjectDatesSection from './ProjectDatesSection'
import ProjectManagementSection from './ProjectManagementSection'
import ProjectTypesSection from './ProjectTypesSection'
import ProjectBudgetSection from './ProjectBudgetSection'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import '../Production.css'

const ProjectForm = () => {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [clients, setClients] = useState<User[]>([])
  const [form, setForm] = useState<ProjectFormData>({
    clientId: searchParams.get('clientId') || '',
    name: '',
    description: '',
    status: 'EN_COURS',
    projectNumber: '',
    startDate: '',
    endDate: '',
    deliveredAt: '',
    priority: 'NORMALE',
    responsible: '',
    assignedTo: '',
    summary: '',
    internalNotes: '',
    serviceTypes: [],
    deliverableTypes: [],
    deadlines: [],
    budget: { amount: '', currency: 'EUR', note: '' },
    tags: [],
    billing: { amountInvoiced: '', billingStatus: 'NON_FACTURE', quoteReference: '' },
    reminderAt: '',
    isArchived: false,
  })
  const [serviceTypeInput, setServiceTypeInput] = useState<string>('')
  const [deliverableTypeInput, setDeliverableTypeInput] = useState<string>('')
  const [tagInput, setTagInput] = useState<string>('')
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('')
  const [templates, setTemplates] = useState<ProjectTemplate[]>([])
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [error, setError] = useState<string>('')
  const [submitting, setSubmitting] = useState(false)
  // Saisie protégée (UX-04) : comparée à l'état initial du formulaire.
  const [initialForm] = useState(() => JSON.stringify(form))
  const dirty = JSON.stringify(form) !== initialForm
  const { markSaved } = useUnsavedChanges(dirty && !submitting)

  useEffect(() => {
    const load = async () => {
      try {
        const [clientsData, templatesData, adminsData] = await Promise.all([
          apiFetch<{ users?: User[] }>('/api/admin/users?role=CLIENT'),
          fetchTemplates().catch(() => []),
          apiFetch<{ users?: AdminUser[] }>('/api/admin/admins').catch(() => ({ users: [] })),
        ])
        setClients(clientsData.users || [])
        setTemplates(templatesData)
        setAdmins(adminsData.users || [])
      } catch (err: unknown) {
        setError((err as Error).message || t('projects.form.loadAccountsError'))
      }
    }
    load()
  }, [t])

  const applyTemplate = async (templateId: string) => {
    const tpl = templates.find((x) => x._id === templateId)
    if (!tpl) return
    // Le modèle remplace description, budget, types et étiquettes : pas d'écrasement silencieux (UX-15).
    const overwrites =
      (tpl.description && form.description.trim() && tpl.description !== form.description) ||
      (tpl.budget?.amount && form.budget.amount !== '') ||
      (tpl.serviceTypes.length > 0 && form.serviceTypes.length > 0) ||
      (tpl.deliverableTypes.length > 0 && form.deliverableTypes.length > 0) ||
      (tpl.tags.length > 0 && form.tags.length > 0)
    if (overwrites) {
      const confirmed = await confirmDialog({
        title: t('projects.form.template.overwriteTitle'),
        message: t('projects.form.template.overwriteMessage', { name: tpl.name }),
        confirmLabel: t('projects.form.template.overwriteAction'),
        variant: 'warning',
      })
      if (!confirmed) return
    }
    // Mémorisé pour que le backend instancie defaultPhases à la création.
    setSelectedTemplateId(templateId)
    setForm((prev) => ({
      ...prev,
      description: tpl.description || prev.description,
      serviceTypes: tpl.serviceTypes.length > 0 ? tpl.serviceTypes : prev.serviceTypes,
      deliverableTypes: tpl.deliverableTypes.length > 0 ? tpl.deliverableTypes : prev.deliverableTypes,
      tags: tpl.tags.length > 0 ? tpl.tags : prev.tags,
      priority: tpl.priority || prev.priority,
      budget: tpl.budget?.amount
        ? { amount: tpl.budget.amount, currency: tpl.budget.currency || 'EUR', note: '' }
        : prev.budget,
    }))
  }

  const addServiceType = () => {
    const v = serviceTypeInput.trim()
    if (v && !form.serviceTypes.includes(v)) {
      setForm({ ...form, serviceTypes: [...form.serviceTypes, v] })
      setServiceTypeInput('')
    }
  }

  const removeServiceType = (index: number) => {
    setForm({ ...form, serviceTypes: form.serviceTypes.filter((_, i) => i !== index) })
  }

  const addDeliverableType = () => {
    const v = deliverableTypeInput.trim()
    if (v && !form.deliverableTypes.includes(v)) {
      setForm({ ...form, deliverableTypes: [...form.deliverableTypes, v] })
      setDeliverableTypeInput('')
    }
  }

  const removeDeliverableType = (index: number) => {
    setForm({ ...form, deliverableTypes: form.deliverableTypes.filter((_, i) => i !== index) })
  }

  const addTag = () => {
    const v = tagInput.trim()
    if (v && !form.tags.includes(v)) {
      setForm({ ...form, tags: [...form.tags, v] })
      setTagInput('')
    }
  }

  const removeTag = (index: number) => {
    setForm({ ...form, tags: form.tags.filter((_, i) => i !== index) })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Double clic ou réseau lent : une seule création (UX-15).
    if (submitting) return
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        clientId: form.clientId,
        name: form.name,
        description: form.description,
        status: form.status,
        projectNumber: form.projectNumber || '',
        startDate: form.startDate ? new Date(form.startDate).toISOString() : null,
        endDate: form.endDate ? new Date(form.endDate).toISOString() : null,
        deliveredAt: form.deliveredAt ? new Date(form.deliveredAt).toISOString() : null,
        priority: form.priority,
        responsible: form.responsible || '',
        assignedTo: form.assignedTo || null,
        summary: form.summary || '',
        internalNotes: form.internalNotes || '',
        serviceTypes: form.serviceTypes,
        deliverableTypes: form.deliverableTypes,
        deadlines: form.deadlines
          .filter((d) => d.label?.trim() || d.dueAt)
          .map((d) => ({
            label: d.label || '',
            dueAt: d.dueAt ? new Date(d.dueAt).toISOString() : null,
          })),
        budget: {
          amount: form.budget.amount === '' ? null : Number(form.budget.amount),
          currency: form.budget.currency || 'EUR',
          note: form.budget.note || '',
        },
        tags: form.tags,
        billing: {
          amountInvoiced: form.billing.amountInvoiced === '' ? null : Number(form.billing.amountInvoiced),
          billingStatus: form.billing.billingStatus || 'NON_FACTURE',
          quoteReference: form.billing.quoteReference || '',
        },
        reminderAt: form.reminderAt ? new Date(form.reminderAt).toISOString() : null,
        isArchived: form.isArchived,
        ...(selectedTemplateId ? { templateId: selectedTemplateId } : {}),
      }
      if (Number.isNaN(payload.budget.amount)) payload.budget.amount = null
      if (Number.isNaN(payload.billing.amountInvoiced)) payload.billing.amountInvoiced = null
      const data = await apiFetch<{ project: Project }>('/api/admin/projects', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      markSaved()
      navigate(`/admin/projets/${data.project._id}`)
    } catch (err: unknown) {
      setError((err as Error).message || t('projects.form.createError'))
      setSubmitting(false)
    }
  }

  return (
    <div className="portal-container production-page production-project-form">
      <PageHeader
        eyebrow={t('shell.navItem.projects')}
        title={t('projects.form.heading')}
        subtitle={t('projects.form.headingText')}
      />

      <form onSubmit={handleSubmit}>
        {templates.length > 0 && (
          <div className="project-form-section" style={{ marginBottom: 16 }}>
            <div className="project-form-section-header">
              <div className="project-form-section-icon">{'\u{1F4CB}'}</div>
              <div>
                <h2 className="project-form-section-title">{t('projects.form.template.title')}</h2>
                <p className="project-form-section-subtitle">{t('projects.form.template.subtitle')}</p>
              </div>
            </div>
            <div className="portal-list">
              <CustomSelect
                className="portal-input"
                value=""
                onChange={(v) => {
                  if (v) void applyTemplate(v)
                }}
                options={[
                  { value: '', label: t('projects.form.template.none') },
                  ...templates.map((tpl) => ({ value: tpl._id, label: tpl.name })),
                ]}
              />
            </div>
          </div>
        )}
        <div className="project-form-container">
          <ProjectInfoSection form={form} setForm={setForm} clients={clients} />
          <ProjectDatesSection form={form} setForm={setForm} />
          <ProjectManagementSection
            form={form}
            setForm={setForm}
            admins={admins}
            tagInput={tagInput}
            setTagInput={setTagInput}
            addTag={addTag}
            removeTag={removeTag}
          />
          <ProjectTypesSection
            form={form}
            setForm={setForm}
            serviceTypeInput={serviceTypeInput}
            setServiceTypeInput={setServiceTypeInput}
            addServiceType={addServiceType}
            removeServiceType={removeServiceType}
            deliverableTypeInput={deliverableTypeInput}
            setDeliverableTypeInput={setDeliverableTypeInput}
            addDeliverableType={addDeliverableType}
            removeDeliverableType={removeDeliverableType}
          />
          <ProjectBudgetSection form={form} setForm={setForm} />
        </div>

        {error && (
          <div className="admin-error" role="alert" style={{ marginTop: 24 }}>
            {error}
          </div>
        )}

        {/* Submit Section */}
        <div className="project-form-submit">
          <div className="admin-button-group" style={{ justifyContent: 'center' }}>
            <button className="portal-button" type="submit" disabled={submitting} aria-busy={submitting || undefined}>
              {submitting ? t('projects.form.submitting') : t('projects.form.submit')}
            </button>
            <Link className="portal-button secondary" to="/admin">
              {t('projects.form.cancel')}
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}

export default ProjectForm
