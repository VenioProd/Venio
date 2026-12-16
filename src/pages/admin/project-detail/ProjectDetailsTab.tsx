import React from 'react'
import { Link } from 'react-router-dom'
import { apiDownload } from '../../../lib/api'
import {
  formatCurrency,
  parseCurrency,
  toDateTimeLocal,
  SUGGESTIONS_SERVICE_TYPES,
  SUGGESTIONS_DELIVERABLE_TYPES,
  SUGGESTIONS_TAGS,
} from '../../../lib/formatUtils'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import LoadError from '../../../components/ui/LoadError'
import CustomSelect from '../../../components/admin/CustomSelect'
import type { ProjectDetailsTabProps } from './types'
import './ProjectDetailsTab.css'

const BILLING_STATUS_LABEL_KEYS: Record<string, MessageKey> = {
  DRAFT: 'projects.billingStatus.draft',
  ISSUED: 'projects.billingStatus.issued',
  SENT: 'projects.billingStatus.sent',
  ACCEPTED: 'projects.billingStatus.accepted',
  PAID: 'projects.billingStatus.paid',
  CANCELLED: 'projects.billingStatus.cancelled',
}

const deadlineDueAtDisplay = (dueAt: string): string => (dueAt ? toDateTimeLocal(dueAt) : '')

const ProjectDetailsTab: React.FC<ProjectDetailsTabProps> = ({
  project,
  form,
  setForm,
  admins,
  billingDocuments,
  billingStatus,
  onRetryBilling,
  canEditProjects,
  canManageBilling,
  canViewBilling,
  serviceTypeInput,
  setServiceTypeInput,
  deliverableTypeInput,
  setDeliverableTypeInput,
  tagInput,
  setTagInput,
  setError,
  onSave,
  isDirty,
  saving,
  onAddServiceType,
  onRemoveServiceType,
  onAddDeliverableType,
  onRemoveDeliverableType,
  onAddDeadline,
  onUpdateDeadline,
  onRemoveDeadline,
  onAddTag,
  onRemoveTag,
  onCreateQuote,
  onCreateInvoice,
  onGeneratePdf,
  onMarkSent,
  onMarkPaid,
}) => {
  const { t } = useI18n()
  return (
    <div className="admin-form-section project-details-tab">
      <h2>{t('projects.detailTab.heading')}</h2>
      <form className="portal-list" onSubmit={onSave} aria-busy={saving}>
        <div>
          <label htmlFor="project-details-tab-info-name" className="project-details-tab__label">
            {t('projects.form.info.name')}
          </label>
          <input
            id="project-details-tab-info-name"
            className="portal-input"
            placeholder={t('projects.detailTab.namePlaceholder')}
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </div>
        <div>
          <label htmlFor="project-details-tab-detail-tab-description" className="project-details-tab__label">
            {t('projects.detailTab.description')}
          </label>
          <textarea
            id="project-details-tab-detail-tab-description"
            placeholder={t('projects.detailTab.description')}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            rows={4}
            className="portal-input project-details-tab__textarea"
          />
        </div>
        <div>
          <label id="project-details-tab-info-status-label" className="project-details-tab__label">
            {t('projects.form.info.status')}
          </label>
          <CustomSelect
            aria-labelledby="project-details-tab-info-status-label"
            className="portal-input"
            value={form.status}
            onChange={(v) => setForm({ ...form, status: v })}
            options={[
              { value: 'EN_COURS', label: t('projects.status.inProgress') },
              { value: 'EN_ATTENTE', label: t('projects.status.onHold') },
              { value: 'TERMINE', label: t('projects.status.done') },
            ]}
          />
        </div>

        <div>
          <label htmlFor="project-details-tab-info-number" className="project-details-tab__label">
            {t('projects.form.info.number')}
          </label>
          <input
            id="project-details-tab-info-number"
            className="portal-input"
            placeholder={t('projects.detailTab.numberPlaceholder')}
            value={form.projectNumber ?? ''}
            onChange={(e) => setForm({ ...form, projectNumber: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="project-details-tab-preview-url" className="project-details-tab__label">
            {t('projects.detailTab.previewUrl')}
          </label>
          <input
            id="project-details-tab-preview-url"
            className="portal-input"
            type="url"
            placeholder="https://"
            value={form.previewUrl ?? ''}
            onChange={(e) => setForm({ ...form, previewUrl: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="project-details-tab-progress-mode" className="project-details-tab__label">
            {t('projects.detailTab.progressMode')}
          </label>
          <select
            id="project-details-tab-progress-mode"
            className="portal-input"
            value={form.progressMode}
            onChange={(e) => setForm({ ...form, progressMode: e.target.value === 'MANUAL' ? 'MANUAL' : 'AUTO' })}
          >
            <option value="AUTO">{t('projects.detailTab.progressAuto')}</option>
            <option value="MANUAL">{t('projects.detailTab.progressManual')}</option>
          </select>
          {form.progressMode === 'MANUAL' && (
            <input
              aria-label={t('projects.detailTab.progressManualValue')}
              className="portal-input"
              type="number"
              min={0}
              max={100}
              value={form.progressManualPercent}
              onChange={(e) =>
                setForm({ ...form, progressManualPercent: e.target.value === '' ? '' : Number(e.target.value) })
              }
            />
          )}
        </div>

        <div className="project-details-tab__dates">
          <div className="project-details-tab__date-field">
            <label htmlFor="project-details-tab-dates-start" className="project-details-tab__label">
              {t('projects.form.dates.start')}
            </label>
            <input
              id="project-details-tab-dates-start"
              className="portal-input"
              type="date"
              value={form.startDate ?? ''}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
          </div>
          <div className="project-details-tab__date-field">
            <label htmlFor="project-details-tab-dates-planned-end" className="project-details-tab__label">
              {t('projects.form.dates.plannedEnd')}
            </label>
            <input
              id="project-details-tab-dates-planned-end"
              className="portal-input"
              type="date"
              value={form.endDate ?? ''}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
          </div>
          <div className="project-details-tab__date-field">
            <label htmlFor="project-details-tab-dates-actual-delivery" className="project-details-tab__label">
              {t('projects.form.dates.actualDelivery')}
            </label>
            <input
              id="project-details-tab-dates-actual-delivery"
              className="portal-input"
              type="date"
              value={form.deliveredAt ?? ''}
              onChange={(e) => setForm({ ...form, deliveredAt: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label id="project-details-tab-mgmt-priority-label" className="project-details-tab__label">
            {t('projects.form.mgmt.priority')}
          </label>
          <CustomSelect
            aria-labelledby="project-details-tab-mgmt-priority-label"
            className="portal-input"
            value={form.priority ?? 'NORMALE'}
            onChange={(v) => setForm({ ...form, priority: v })}
            options={[
              { value: 'BASSE', label: t('projects.priority.low') },
              { value: 'NORMALE', label: t('projects.priority.normal') },
              { value: 'HAUTE', label: t('projects.priority.high') },
              { value: 'URGENTE', label: t('projects.priority.urgent') },
            ]}
          />
        </div>

        <div>
          <label id="project-details-tab-detail-tab-owner-label" className="project-details-tab__label">
            {t('projects.detailTab.ownerLabel')}
          </label>
          <CustomSelect
            aria-labelledby="project-details-tab-detail-tab-owner-label"
            className="portal-input"
            value={form.assignedTo}
            onChange={(v) => setForm({ ...form, assignedTo: v })}
            options={[
              { value: '', label: t('projects.form.mgmt.unassigned') },
              ...admins.map((a) => ({ value: a._id, label: `${a.name} (${a.role})` })),
            ]}
          />
        </div>

        <div>
          <label htmlFor="project-details-tab-detail-tab-summary" className="project-details-tab__label">
            {t('projects.detailTab.summaryLabel')}
          </label>
          <input
            id="project-details-tab-detail-tab-summary"
            className="portal-input"
            placeholder={t('projects.detailTab.summaryPlaceholder')}
            value={form.summary ?? ''}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="project-details-tab-detail-tab-internal-notes" className="project-details-tab__label">
            {t('projects.detailTab.internalNotesLabel')}
          </label>
          <textarea
            id="project-details-tab-detail-tab-internal-notes"
            placeholder={t('projects.detailTab.internalNotesPlaceholder')}
            value={form.internalNotes ?? ''}
            onChange={(e) => setForm({ ...form, internalNotes: e.target.value })}
            rows={3}
            className="portal-input project-details-tab__textarea"
          />
        </div>

        <h2 className="project-details-tab__options-title">{t('projects.detailTab.moduleOptions')}</h2>

        <div className="project-details-tab__field">
          <label htmlFor="project-details-tab-types-service" className="project-details-tab__label">
            {t('projects.form.types.service')}
          </label>
          <datalist id="detail-service-types-suggestions">
            {SUGGESTIONS_SERVICE_TYPES.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <div className="project-details-tab__input-row">
            <input
              id="project-details-tab-types-service"
              className="portal-input project-details-tab__type-input"
              list="detail-service-types-suggestions"
              placeholder={t('projects.form.types.servicePlaceholder')}
              value={serviceTypeInput}
              onChange={(e) => setServiceTypeInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onAddServiceType())}
            />
            <button type="button" className="portal-button secondary" onClick={onAddServiceType}>
              {t('projects.form.add')}
            </button>
          </div>
          {(form.serviceTypes || []).length > 0 && (
            <div className="project-details-tab__tags">
              {(form.serviceTypes || []).map((s, i) => (
                <span key={i} className="admin-tag">
                  {s}
                  <button type="button" onClick={() => onRemoveServiceType(i)} aria-label={t('projects.form.remove')}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="project-details-tab__field">
          <label htmlFor="project-details-tab-types-deliverable" className="project-details-tab__label">
            {t('projects.form.types.deliverable')}
          </label>
          <datalist id="detail-deliverable-types-suggestions">
            {SUGGESTIONS_DELIVERABLE_TYPES.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <div className="project-details-tab__input-row">
            <input
              id="project-details-tab-types-deliverable"
              className="portal-input project-details-tab__type-input"
              list="detail-deliverable-types-suggestions"
              placeholder={t('projects.form.types.deliverablePlaceholder')}
              value={deliverableTypeInput}
              onChange={(e) => setDeliverableTypeInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onAddDeliverableType())}
            />
            <button type="button" className="portal-button secondary" onClick={onAddDeliverableType}>
              {t('projects.form.add')}
            </button>
          </div>
          {(form.deliverableTypes || []).length > 0 && (
            <div className="project-details-tab__tags">
              {(form.deliverableTypes || []).map((s, i) => (
                <span key={i} className="admin-tag">
                  {s}
                  <button
                    type="button"
                    onClick={() => onRemoveDeliverableType(i)}
                    aria-label={t('projects.form.remove')}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="project-details-tab__field">
          <label className="project-details-tab__label">{t('projects.detailTab.deadlines')}</label>
          {(form.deadlines || []).map((d, i) => (
            <div key={i} className="project-details-tab__deadline">
              <input
                className="portal-input project-details-tab__deadline-label"
                placeholder={t('projects.detailTab.labelPlaceholder')}
                aria-label={t('projects.form.a11y.deadlineLabel', { n: i + 1 })}
                value={d.label}
                onChange={(e) => onUpdateDeadline(i, 'label', e.target.value)}
              />
              <div className="project-details-tab__relative">
                <input
                  className="portal-input project-details-tab__deadline-date"
                  type="datetime-local"
                  value={deadlineDueAtDisplay(d.dueAt)}
                  aria-label={t('projects.form.a11y.deadlineDate', { n: i + 1 })}
                  onChange={(e) => onUpdateDeadline(i, 'dueAt', e.target.value || '')}
                />
              </div>
              <button type="button" className="portal-button secondary" onClick={() => onRemoveDeadline(i)}>
                {t('projects.detailTab.removeShort')}
              </button>
            </div>
          ))}
          <button type="button" className="portal-button secondary" onClick={onAddDeadline}>
            {t('projects.detailTab.addDeadline')}
          </button>
        </div>

        <div className="project-details-tab__field">
          <label className="project-details-tab__label">{t('projects.detailTab.budget')}</label>
          <div className="project-details-tab__amount-row">
            <input
              className="portal-input project-details-tab__amount"
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              aria-label={t('projects.form.a11y.budgetAmount')}
              value={
                form.budget?.amount !== '' && form.budget?.amount != null ? formatCurrency(form.budget.amount) : ''
              }
              onChange={(e) => {
                const parsed = parseCurrency(e.target.value)
                setForm({ ...form, budget: { ...form.budget, amount: parsed === '' ? '' : parsed } })
              }}
            />
            <CustomSelect
              className="portal-input"
              value={form.budget?.currency ?? 'EUR'}
              aria-label={t('projects.form.a11y.budgetCurrency')}
              onChange={(v) => setForm({ ...form, budget: { ...form.budget, currency: v } })}
              options={[
                { value: 'EUR', label: 'EUR' },
                { value: 'USD', label: 'USD' },
                { value: 'CHF', label: 'CHF' },
              ]}
            />
          </div>
          <input
            className="portal-input project-details-tab__note"
            placeholder={t('projects.detailTab.budgetNotePlaceholder')}
            aria-label={t('projects.form.a11y.budgetNote')}
            value={form.budget?.note ?? ''}
            onChange={(e) => setForm({ ...form, budget: { ...form.budget, note: e.target.value } })}
          />
        </div>

        <div className="project-details-tab__field project-details-tab__field--spaced">
          <label htmlFor="project-details-tab-mgmt-tags" className="project-details-tab__label">
            {t('projects.form.mgmt.tags')}
          </label>
          <datalist id="detail-tags-suggestions">
            {SUGGESTIONS_TAGS.map((tag) => (
              <option key={tag} value={tag} />
            ))}
          </datalist>
          <div className="project-details-tab__input-row">
            <input
              id="project-details-tab-mgmt-tags"
              className="portal-input project-details-tab__type-input"
              list="detail-tags-suggestions"
              placeholder={t('projects.form.mgmt.tagPlaceholder')}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onAddTag())}
            />
            <button type="button" className="portal-button secondary" onClick={onAddTag}>
              {t('projects.form.add')}
            </button>
          </div>
          {(form.tags || []).length > 0 && (
            <div className="project-details-tab__tags">
              {(form.tags || []).map((tag, i) => (
                <span key={i} className="admin-tag">
                  {tag}
                  <button type="button" onClick={() => onRemoveTag(i)} aria-label={t('projects.form.remove')}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="project-details-tab__field">
          <label className="project-details-tab__label">{t('projects.detailTab.billing')}</label>
          <div className="project-details-tab__amount-row project-details-tab__amount-row--center">
            <input
              className="portal-input project-details-tab__amount"
              type="text"
              inputMode="decimal"
              placeholder="0,00"
              aria-label={t('projects.form.a11y.invoicedAmount')}
              value={
                form.billing?.amountInvoiced !== '' && form.billing?.amountInvoiced != null
                  ? formatCurrency(form.billing.amountInvoiced)
                  : ''
              }
              onChange={(e) => {
                const parsed = parseCurrency(e.target.value)
                setForm({ ...form, billing: { ...form.billing, amountInvoiced: parsed === '' ? '' : parsed } })
              }}
            />
            <CustomSelect
              className="portal-input"
              value={form.billing?.billingStatus ?? 'NON_FACTURE'}
              aria-label={t('projects.form.a11y.billingStatus')}
              onChange={(v) => setForm({ ...form, billing: { ...form.billing, billingStatus: v } })}
              options={[
                { value: 'NON_FACTURE', label: t('projects.form.budget.notBilled') },
                { value: 'PARTIEL', label: t('projects.form.budget.partial') },
                { value: 'FACTURE', label: t('projects.form.budget.billed') },
              ]}
            />
          </div>
          <input
            className="portal-input project-details-tab__note"
            placeholder={t('projects.detailTab.quoteRefPlaceholder')}
            aria-label={t('projects.form.a11y.quoteRef')}
            value={form.billing?.quoteReference ?? ''}
            onChange={(e) => setForm({ ...form, billing: { ...form.billing, quoteReference: e.target.value } })}
          />
        </div>

        <div className="project-details-tab__field">
          <label htmlFor="project-details-tab-dates-reminder" className="project-details-tab__label">
            {t('projects.form.dates.reminder')}
          </label>
          <div className="project-details-tab__reminder-wrap">
            <input
              id="project-details-tab-dates-reminder"
              className="portal-input project-details-tab__reminder"
              type="datetime-local"
              value={toDateTimeLocal(form.reminderAt)}
              onChange={(e) => setForm({ ...form, reminderAt: e.target.value || '' })}
            />
          </div>
        </div>

        <label className="project-details-tab__archive">
          <input
            type="checkbox"
            checked={form.isArchived}
            onChange={(e) => setForm({ ...form, isArchived: e.target.checked })}
          />
          <span className="project-details-tab__archive-text">{t('projects.detailTab.archived')}</span>
        </label>

        <div className="project-form-section project-details-tab__billing">
          <div className="project-form-section-header">
            <div className="project-form-section-icon">🧾</div>
            <div>
              <h2 className="project-form-section-title">{t('projects.detailTab.billingTitle')}</h2>
              <p className="project-form-section-subtitle">{t('projects.detailTab.billingSubtitle')}</p>
            </div>
          </div>
          <div className="portal-list">
            <div className="project-details-tab__billing-actions">
              <button
                type="button"
                className="portal-button secondary"
                onClick={onCreateQuote}
                disabled={!canManageBilling || billingStatus !== 'ready'}
              >
                {t('projects.detailTab.generateQuote')}
              </button>
              <button
                type="button"
                className="portal-button secondary"
                onClick={onCreateInvoice}
                disabled={!canManageBilling || billingStatus !== 'ready'}
              >
                {t('projects.detailTab.generateInvoice')}
              </button>
              {canManageBilling && billingStatus === 'ready' && project?._id && (
                <>
                  <Link
                    className="portal-button secondary"
                    to={`/admin/propositions-devis/nouvelle?projet=${project._id}`}
                  >
                    {t('quoteAdmin.action.new')}
                  </Link>
                  <Link className="portal-button secondary" to={`/admin/propositions-devis?projet=${project._id}`}>
                    {t('quoteAdmin.action.viewAll')}
                  </Link>
                </>
              )}
            </div>
            {!canManageBilling && (
              <div className="admin-info project-details-tab__readonly">{t('projects.detailTab.billingReadOnly')}</div>
            )}
            {billingStatus === 'error' ? (
              <LoadError message={t('projects.detailTab.billingLoadError')} onRetry={onRetryBilling} />
            ) : billingStatus === 'loading' ? (
              <p role="status">{t('projects.detailTab.billingLoading')}</p>
            ) : billingDocuments.length === 0 ? (
              <p className="project-details-tab__empty">{t('projects.detailTab.noBillingDocs')}</p>
            ) : (
              <ul className="admin-list project-details-tab__docs">
                {billingDocuments.map((doc) => (
                  <li key={doc._id} className="admin-list-item project-details-tab__doc">
                    <div className="project-details-tab__doc-head">
                      <span className="project-details-tab__doc-title">
                        {doc.type === 'QUOTE'
                          ? t('projects.detailTab.docQuote', { number: doc.number })
                          : t('projects.detailTab.docInvoice', { number: doc.number })}
                      </span>
                      <span className="admin-badge project-details-tab__badge">
                        {BILLING_STATUS_LABEL_KEYS[doc.status] ? t(BILLING_STATUS_LABEL_KEYS[doc.status]) : doc.status}
                      </span>
                    </div>
                    <div className="project-details-tab__doc-total">
                      {t('projects.detailTab.total', {
                        amount: Number(doc.total || 0).toFixed(2),
                        currency: doc.currency || 'EUR',
                      })}
                    </div>
                    <div className="project-details-tab__doc-actions">
                      {canViewBilling && doc.pdfStoragePath && (
                        <button
                          type="button"
                          className="portal-button secondary project-details-tab__doc-btn"
                          onClick={async () => {
                            try {
                              const { blob } = await apiDownload(`/api/admin/billing/${doc._id}/pdf`)
                              const url = URL.createObjectURL(blob)
                              window.open(url, '_blank')
                            } catch (e: unknown) {
                              setError((e as Error).message || t('projects.detailTab.pdfDownloadError'))
                            }
                          }}
                        >
                          {t('projects.detailTab.downloadPdf')}
                        </button>
                      )}
                      {canManageBilling && !doc.pdfStoragePath && (
                        <button
                          type="button"
                          className="portal-button secondary project-details-tab__doc-btn"
                          onClick={() => onGeneratePdf(doc._id)}
                        >
                          {t('projects.detailTab.generatePdf')}
                        </button>
                      )}
                      {canManageBilling && doc.status !== 'SENT' && doc.status !== 'PAID' && doc.type === 'INVOICE' && (
                        <button
                          type="button"
                          className="portal-button secondary project-details-tab__doc-btn"
                          onClick={() => onMarkSent(doc._id)}
                        >
                          {t('projects.detailTab.markSent')}
                        </button>
                      )}
                      {canManageBilling && doc.type === 'INVOICE' && doc.status !== 'PAID' && (
                        <button
                          type="button"
                          className="portal-button secondary project-details-tab__doc-btn"
                          onClick={() => onMarkPaid(doc._id)}
                        >
                          {t('projects.detailTab.markPaid')}
                        </button>
                      )}
                      {canManageBilling && doc.type === 'QUOTE' && doc.status !== 'SENT' && (
                        <button
                          type="button"
                          className="portal-button secondary project-details-tab__doc-btn"
                          onClick={() => onMarkSent(doc._id)}
                        >
                          {t('projects.detailTab.markSent')}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {canEditProjects && (isDirty || saving) && (
          <div className="project-details-tab__save-bar">
            <span role="status">{t(saving ? 'projects.detail.saving' : 'shell.unsaved.title')}</span>
            <button className="portal-button" type="submit" disabled={saving}>
              {t('projects.detailTab.saveChanges')}
            </button>
          </div>
        )}
      </form>
    </div>
  )
}

export default ProjectDetailsTab
