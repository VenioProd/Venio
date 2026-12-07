import PageHeader from '../../../components/admin/ui/PageHeader'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { confirmDialog } from '../../../components/ui/dialogs'
import { useI18n } from '../../../context/I18nContext'
import { useToast } from '../../../context/ToastContext'
import { useUnsavedChanges } from '../../../hooks/useUnsavedChanges'
import { formatDate, formatMoney } from '../../../i18n/format'
import { computeQuoteTotals } from '../../../lib/quoteTotals'
import {
  cancelAdminProposal,
  createAdminProposal,
  createAdminProposalFromTemplate,
  getAdminProposal,
  listActiveQuoteTemplates,
  listQuotableProjects,
  sendAdminProposal,
  updateAdminProposal,
} from '../../../services/adminQuoteProposals'
import type { AdminQuoteProposal, QuoteTemplateSummary } from '../../../types/adminQuoteProposal.types'
import LinesEditor from './LinesEditor'
import QuestionsEditor from './QuestionsEditor'
import {
  type DraftForm,
  emptyDraft,
  parseNumber,
  PROPOSALS_PATH,
  STATUS_CONFIG,
  toDraft,
  toPayload,
  validateDraft,
} from './types'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'

type StartMode = 'blank' | 'template'

const QuoteProposalEditor = () => {
  const { t } = useI18n()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const { proposalId } = useParams<{ proposalId: string }>()
  const [searchParams] = useSearchParams()
  const isNew = !proposalId

  const [proposal, setProposal] = useState<AdminQuoteProposal | null>(null)
  const [form, setForm] = useState<DraftForm>(emptyDraft)
  const [baseline, setBaseline] = useState<string>(() => JSON.stringify(form))
  const [projects, setProjects] = useState<{ _id: string; name: string }[]>([])
  const [templates, setTemplates] = useState<QuoteTemplateSummary[]>([])
  const [projectId, setProjectId] = useState(searchParams.get('projet') ?? '')
  const [startMode, setStartMode] = useState<StartMode>('blank')
  const [templateId, setTemplateId] = useState('')
  const [loadError, setLoadError] = useState<{ id: string; message: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    listQuotableProjects()
      .then(({ projects: list }) => setProjects(list))
      .catch(() => setProjects([]))
    if (isNew) {
      listActiveQuoteTemplates()
        .then(({ templates: list }) => setTemplates(list))
        .catch(() => setTemplates([]))
    }
  }, [isNew])

  useEffect(() => {
    if (!proposalId) return
    getAdminProposal(proposalId)
      .then(({ proposal: loaded }) => {
        const draft = toDraft(loaded)
        setProposal(loaded)
        setForm(draft)
        setBaseline(JSON.stringify(draft))
        setProjectId(loaded.project ?? '')
      })
      .catch((err: Error) => setLoadError({ id: proposalId, message: err.message || t('quoteAdmin.error.load') }))
  }, [proposalId, t])

  const loading = !isNew && proposal?._id !== proposalId && loadError?.id !== proposalId

  const status = proposal?.status ?? 'DRAFT'
  const readOnly = status !== 'DRAFT'
  const isDirty = !readOnly && JSON.stringify(form) !== baseline
  const { markSaved } = useUnsavedChanges(isDirty && !busy)

  const totals = useMemo(
    () =>
      computeQuoteTotals(
        form.lines.map((line) => ({
          quantity: parseNumber(line.quantity),
          unitPrice: parseNumber(line.unitPrice),
          taxRate: line.taxRate.trim() === '' ? 0 : parseNumber(line.taxRate),
          isOptional: line.isOptional,
          isSelectedByDefault: line.isSelectedByDefault,
        })),
      ),
    [form.lines],
  )

  const projectName = (id: string | null) => projects.find((project) => project._id === id)?.name

  const fail = (err: unknown, fallback: Parameters<typeof t>[0]) => {
    const message = (err as Error)?.message || t(fallback)
    setError(message)
    showToast(message, 'error')
  }

  const applySaved = (saved: AdminQuoteProposal) => {
    const draft = toDraft(saved)
    setProposal(saved)
    setForm(draft)
    setBaseline(JSON.stringify(draft))
  }

  /** Enregistre le brouillon ; renvoie la proposition à jour, ou null en cas d'échec. */
  const save = async (): Promise<AdminQuoteProposal | null> => {
    setError('')
    const invalid = validateDraft(form)
    if (invalid) {
      setError(t(invalid))
      return null
    }
    if (isNew && !projectId) {
      setError(t('quoteAdmin.error.projectRequired'))
      return null
    }
    setBusy(true)
    try {
      if (isNew) {
        const { proposal: created } = await createAdminProposal({ project: projectId, ...toPayload(form) })
        markSaved()
        showToast(t('quoteAdmin.toast.created'), 'success')
        navigate(`${PROPOSALS_PATH}/${created._id}`, { replace: true })
        return created
      }
      const { proposal: saved } = await updateAdminProposal(proposalId!, toPayload(form))
      applySaved(saved)
      showToast(t('quoteAdmin.toast.saved'), 'success')
      return saved
    } catch (err) {
      fail(err, 'quoteAdmin.error.save')
      return null
    } finally {
      setBusy(false)
    }
  }

  const createFromTemplate = async () => {
    setError('')
    if (!projectId) return setError(t('quoteAdmin.error.projectRequired'))
    if (!templateId) return setError(t('quoteAdmin.error.templateRequired'))
    setBusy(true)
    try {
      const { proposal: created } = await createAdminProposalFromTemplate({
        templateId,
        project: projectId,
        ...(form.title.trim() ? { title: form.title.trim() } : {}),
      })
      markSaved()
      showToast(t('quoteAdmin.toast.created'), 'success')
      navigate(`${PROPOSALS_PATH}/${created._id}`, { replace: true })
    } catch (err) {
      fail(err, 'quoteAdmin.error.save')
    } finally {
      setBusy(false)
    }
  }

  const send = async () => {
    if (!proposal) return
    const confirmed = await confirmDialog({
      title: t('quoteAdmin.send.confirmTitle'),
      message: t('quoteAdmin.send.confirmMessage', {
        title: form.title.trim() || proposal.title,
        amount: formatMoney(totals.total),
      }),
      confirmLabel: t('quoteAdmin.send.confirm'),
      cancelLabel: t('quoteAdmin.action.keepEditing'),
      variant: 'warning',
    })
    if (!confirmed) return
    // Ce qui part chez le client est ce qui est à l'écran : on enregistre d'abord.
    if (isDirty && !(await save())) return
    setBusy(true)
    setError('')
    try {
      const { proposal: sent } = await sendAdminProposal(proposal._id)
      applySaved(sent)
      showToast(t('quoteAdmin.toast.sent'), 'success')
    } catch (err) {
      fail(err, 'quoteAdmin.error.send')
    } finally {
      setBusy(false)
    }
  }

  const cancelProposal = async () => {
    if (!proposal) return
    const confirmed = await confirmDialog({
      title: t('quoteAdmin.cancel.confirmTitle'),
      message: t('quoteAdmin.cancel.confirmMessage', { title: proposal.title }),
      confirmLabel: t('quoteAdmin.cancel.confirm'),
      cancelLabel: t('quoteAdmin.action.keepProposal'),
      variant: 'danger',
    })
    if (!confirmed) return
    setBusy(true)
    setError('')
    try {
      const { proposal: cancelled } = await cancelAdminProposal(proposal._id)
      markSaved()
      applySaved(cancelled)
      showToast(t('quoteAdmin.toast.cancelled'), 'success')
    } catch (err) {
      fail(err, 'quoteAdmin.error.cancel')
    } finally {
      setBusy(false)
    }
  }

  const backTo = projectId ? `${PROPOSALS_PATH}?projet=${projectId}` : PROPOSALS_PATH
  const statusConfig = STATUS_CONFIG[status]
  const fromTemplate = isNew && startMode === 'template'
  const canSend = !isNew && status === 'DRAFT' && Boolean(proposal?.project)
  const canCancel = !isNew && (status === 'DRAFT' || status === 'SENT')

  if (loading) return <div className="portal-spinner" role="status" aria-label={t('quoteAdmin.loading')} />

  if (!isNew && proposal?._id !== proposalId) {
    return (
      <div className="portal-container">
        <div className="admin-error" role="alert">
          {loadError?.message || t('quoteAdmin.error.load')}
        </div>
        <Link className="portal-button secondary" to={PROPOSALS_PATH} style={{ marginTop: 16 }}>
          {t('quoteAdmin.action.backToList')}
        </Link>
      </div>
    )
  }

  return (
    <div className="portal-container production-page quote-proposal-editor">
      <PageHeader
        eyebrow={t('quoteAdmin.eyebrow')}
        title={isNew ? t('quoteAdmin.editor.newTitle') : proposal!.title}
        subtitle={
          isNew ? (
            t('quoteAdmin.editor.newSubtitle')
          ) : (
            <>
              {proposal!.reference && <span>{proposal!.reference} · </span>}
              <span style={{ color: statusConfig.color, fontWeight: 600 }}>{t(statusConfig.labelKey)}</span>
              {projectName(proposal!.project) && <span> · {projectName(proposal!.project)}</span>}
            </>
          )
        }
        actions={
          <Link className="portal-button secondary" to={backTo}>
            {t('quoteAdmin.action.backToList')}
          </Link>
        }
      />

      {readOnly && (
        <div className="admin-info" role="status" style={{ marginTop: 24 }}>
          {t('quoteAdmin.editor.readOnly', { status: t(statusConfig.labelKey) })}
        </div>
      )}
      {!isNew && status === 'DRAFT' && !proposal?.project && (
        <div className="admin-info" role="status" style={{ marginTop: 24 }}>
          {t('quoteAdmin.editor.noProject')}
        </div>
      )}

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          if (fromTemplate) void createFromTemplate()
          else void save()
        }}
      >
        {isNew && (
          <section className="portal-card" style={{ marginTop: 24 }} aria-labelledby="quote-start-heading">
            <h2 id="quote-start-heading" style={{ marginTop: 0 }}>
              {t('quoteAdmin.start.heading')}
            </h2>
            <label style={{ display: 'grid', gap: 6, maxWidth: 480 }}>
              <span>{t('quoteAdmin.start.project')}</span>
              <select
                className="portal-input"
                value={projectId}
                required
                onChange={(event) => setProjectId(event.target.value)}
              >
                <option value="">{t('quoteAdmin.start.projectPlaceholder')}</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </label>
            <fieldset style={{ border: 0, padding: 0, margin: '16px 0 0', display: 'grid', gap: 8 }}>
              <legend style={{ marginBottom: 8 }}>{t('quoteAdmin.start.modeLegend')}</legend>
              <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="radio"
                  name="start-mode"
                  checked={startMode === 'blank'}
                  onChange={() => setStartMode('blank')}
                />
                {t('quoteAdmin.start.blank')}
              </label>
              <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="radio"
                  name="start-mode"
                  checked={startMode === 'template'}
                  disabled={templates.length === 0}
                  onChange={() => setStartMode('template')}
                />
                {t('quoteAdmin.start.template')}
              </label>
              {templates.length === 0 && (
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{t('quoteAdmin.start.noTemplates')}</span>
              )}
            </fieldset>
            {fromTemplate && (
              <div className="portal-grid" style={{ marginTop: 16 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.start.templateLabel')}</span>
                  <select
                    className="portal-input"
                    value={templateId}
                    onChange={(event) => setTemplateId(event.target.value)}
                  >
                    <option value="">{t('quoteAdmin.start.templatePlaceholder')}</option>
                    {templates.map((template) => (
                      <option key={template._id} value={template._id}>
                        {t('quoteAdmin.start.templateOption', { name: template.name, days: template.validityDays })}
                      </option>
                    ))}
                  </select>
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.start.titleOverride')}</span>
                  <input
                    className="portal-input"
                    value={form.title}
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                  />
                </label>
              </div>
            )}
          </section>
        )}

        {!fromTemplate && (
          <fieldset disabled={readOnly || busy} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
            <section className="portal-card" style={{ marginTop: 24 }} aria-labelledby="quote-general-heading">
              <h2 id="quote-general-heading" style={{ marginTop: 0 }}>
                {t('quoteAdmin.general.heading')}
              </h2>
              <div className="portal-grid">
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.general.title')}</span>
                  <input
                    className="portal-input"
                    value={form.title}
                    required
                    onChange={(event) => setForm({ ...form, title: event.target.value })}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.general.expiresAt')}</span>
                  <input
                    className="portal-input"
                    type="date"
                    value={form.expiresAt}
                    onChange={(event) => setForm({ ...form, expiresAt: event.target.value })}
                  />
                </label>
              </div>
              <label style={{ display: 'grid', gap: 6, marginTop: 12 }}>
                <span>{t('quoteAdmin.general.intro')}</span>
                <textarea
                  className="portal-input"
                  rows={4}
                  value={form.intro}
                  placeholder={t('quoteAdmin.general.introPlaceholder')}
                  onChange={(event) => setForm({ ...form, intro: event.target.value })}
                />
              </label>
            </section>

            <LinesEditor lines={form.lines} readOnly={readOnly} onChange={(lines) => setForm({ ...form, lines })} />

            <section className="portal-card" style={{ marginTop: 24 }} aria-labelledby="quote-totals-heading">
              <h2 id="quote-totals-heading" style={{ marginTop: 0 }}>
                {t('quoteAdmin.totals.heading')}
              </h2>
              <dl
                aria-live="polite"
                style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '8px 24px', margin: 0, maxWidth: 420 }}
              >
                <dt>{t('quoteAdmin.totals.subtotal')}</dt>
                <dd style={{ margin: 0, textAlign: 'right' }} data-testid="quote-subtotal">
                  {formatMoney(totals.subtotal)}
                </dd>
                <dt>{t('quoteAdmin.totals.tax')}</dt>
                <dd style={{ margin: 0, textAlign: 'right' }}>{formatMoney(totals.taxTotal)}</dd>
                <dt style={{ fontWeight: 700 }}>{t('quoteAdmin.totals.total')}</dt>
                <dd style={{ margin: 0, textAlign: 'right', fontWeight: 700 }} data-testid="quote-total">
                  {formatMoney(totals.total)}
                </dd>
              </dl>
              {totals.optionalExcluded > 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 0 }}>
                  {t('quoteAdmin.totals.optionalExcluded', { amount: formatMoney(totals.optionalExcluded) })}
                </p>
              )}
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 0 }}>{t('quoteAdmin.totals.hint')}</p>
            </section>

            <QuestionsEditor
              questions={form.questions}
              readOnly={readOnly}
              onChange={(questions) => setForm({ ...form, questions })}
            />
          </fieldset>
        )}

        {error && (
          <div className="admin-error" role="alert" style={{ marginTop: 24 }}>
            {error}
          </div>
        )}

        <div className="admin-button-group" style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {fromTemplate && (
            <button className="portal-button" type="submit" disabled={busy}>
              {t('quoteAdmin.action.createFromTemplate')}
            </button>
          )}
          {!fromTemplate && !readOnly && (
            <button className="portal-button" type="submit" disabled={busy || (!isNew && !isDirty)}>
              {isNew ? t('quoteAdmin.action.createDraft') : t('quoteAdmin.action.saveDraft')}
            </button>
          )}
          {canSend && (
            <button className="portal-button secondary" type="button" disabled={busy} onClick={() => void send()}>
              {t('quoteAdmin.action.send')}
            </button>
          )}
          {canCancel && (
            <button
              className="portal-button danger"
              type="button"
              disabled={busy}
              onClick={() => void cancelProposal()}
            >
              {t('quoteAdmin.action.cancelProposal')}
            </button>
          )}
        </div>
        {!isNew && proposal?.updatedAt && (
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
            {t('quoteAdmin.editor.updatedAt', { date: formatDate(proposal.updatedAt) })}
          </p>
        )}
      </form>
    </div>
  )
}

export default QuoteProposalEditor
