import { useState } from 'react'
import type React from 'react'
import { useI18n } from '../../../context/I18nContext'
import Modal from '../../../components/ui/Modal'
import { confirmDiscardChanges } from '../../../hooks/useUnsavedChanges'
import { eventTypeLabel, type EndpointFormState } from './types'

interface Props {
  form: EndpointFormState
  eventTypes: string[]
  saving: boolean
  isEdit: boolean
  error: string
  onChange: (next: EndpointFormState) => void
  onSubmit: (event: React.FormEvent) => void
  onClose: () => void
}

/**
 * Éditeur d'endpoint. Le sélecteur de types est multiple et volontairement
 * vide par défaut : aucun type coché = abonnement à tous les événements.
 */
export default function EndpointEditorModal({
  form,
  eventTypes,
  saving,
  isEdit,
  error,
  onChange,
  onSubmit,
  onClose,
}: Props) {
  const { t } = useI18n()
  const toggleType = (type: string) => {
    onChange({
      ...form,
      eventTypes: form.eventTypes.includes(type)
        ? form.eventTypes.filter((value) => value !== type)
        : [...form.eventTypes, type],
    })
  }

  const [initialForm] = useState(() => JSON.stringify(form))
  const dirty = JSON.stringify(form) !== initialForm
  const requestClose = async () => {
    if (saving) return
    if (!dirty || (await confirmDiscardChanges())) onClose()
  }

  return (
    <Modal
      open
      onClose={() => void requestClose()}
      title={isEdit ? t('adminTech.webhooks.editTitle') : t('adminTech.webhooks.newEndpoint')}
      size="lg"
      closeOnBackdrop={!dirty}
      onSubmit={(event) => {
        // La modale désactive la validation native au profit de reportValidity, qui garde les bulles.
        if (!event.currentTarget.reportValidity()) return
        onSubmit(event)
      }}
      footer={
        <>
          <button
            type="button"
            className="confirm-modal__btn confirm-modal__btn--cancel"
            onClick={() => void requestClose()}
          >
            {t('common.cancel')}
          </button>
          <button type="submit" className="confirm-modal__btn confirm-modal__btn--confirm" disabled={saving}>
            {isEdit ? t('common.save') : t('adminTech.webhooks.create')}
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 16 }}>
        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <label>
          <div style={{ marginBottom: 4 }}>{t('adminTech.webhooks.nameLabel')}</div>
          <input
            type="text"
            className="portal-input"
            value={form.name}
            onChange={(e) => onChange({ ...form, name: e.target.value })}
            placeholder={t('adminTech.webhooks.namePlaceholder')}
            required
            maxLength={120}
          />
        </label>

        <label>
          <div style={{ marginBottom: 4 }}>{t('adminTech.webhooks.urlLabel')}</div>
          <input
            type="text"
            className="portal-input"
            value={form.url}
            onChange={(e) => onChange({ ...form, url: e.target.value })}
            placeholder="https://kuro.example.com/hooks/venio"
            required
          />
          <small style={{ color: 'var(--text-muted)' }}>{t('adminTech.webhooks.urlHint')}</small>
        </label>

        <div>
          <div style={{ marginBottom: 8 }}>
            {t('adminTech.webhooks.eventTypesLabel')}{' '}
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              {form.eventTypes.length === 0
                ? t('adminTech.webhooks.noneSelected')
                : t('adminTech.webhooks.selectedCount', { count: form.eventTypes.length })}
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
              gap: 6,
              maxHeight: 260,
              overflowY: 'auto',
              padding: 8,
              border: '1px solid var(--border-color)',
            }}
          >
            {eventTypes.map((type) => (
              <label key={type} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '0.9rem' }}>
                <input type="checkbox" checked={form.eventTypes.includes(type)} onChange={() => toggleType(type)} />
                <span>{eventTypeLabel(type)}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}
