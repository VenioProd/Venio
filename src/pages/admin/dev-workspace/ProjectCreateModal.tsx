import type { FormEvent } from 'react'
import { useI18n } from '../../../context/I18nContext'
import Modal from '../../../components/ui/Modal'
import { confirmDiscardChanges } from '../../../hooks/useUnsavedChanges'

interface ProjectFormState {
  key: string
  name: string
  description: string
  color: string
}

interface Props {
  form: ProjectFormState
  setForm: (updater: (f: ProjectFormState) => ProjectFormState) => void
  error: string | null
  saving: boolean
  onSubmit: (e: FormEvent) => void
  onClose: () => void
}

export default function ProjectCreateModal({ form, setForm, error, saving, onSubmit, onClose }: Props) {
  const { t } = useI18n()
  const dirty = Boolean(form.key.trim() || form.name.trim() || form.description.trim())
  const requestClose = async () => {
    if (saving) return
    if (!dirty || (await confirmDiscardChanges())) onClose()
  }
  return (
    <Modal
      open
      onClose={() => void requestClose()}
      title={t('devA.projectModal.title')}
      closeOnBackdrop={!dirty}
      onSubmit={onSubmit}
      className="dev-modal-shell"
      footer={
        <div className="dev-modal-actions" style={{ marginTop: 0 }}>
          <button type="button" className="dev-btn subtle" onClick={() => void requestClose()} disabled={saving}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="dev-btn primary" disabled={saving} aria-busy={saving || undefined}>
            {saving ? t('devA.projectModal.creating') : t('devA.projectModal.create')}
          </button>
        </div>
      }
    >
      <div className="dev-modal-field">
        <label htmlFor="dev-project-key">{t('devA.projectModal.keyLabel')}</label>
        <input
          id="dev-project-key"
          value={form.key}
          onChange={(e) => setForm((f) => ({ ...f, key: e.target.value.toUpperCase() }))}
          placeholder="ARROW, VEN…"
          maxLength={8}
          required
        />
      </div>
      <div className="dev-modal-field">
        <label htmlFor="dev-project-name">{t('devA.projectModal.nameLabel')}</label>
        <input
          id="dev-project-name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Arrow SaaS, Site Venio…"
          required
        />
      </div>
      <div className="dev-modal-field">
        <label htmlFor="dev-project-description">{t('devA.projectModal.descriptionLabel')}</label>
        <textarea
          id="dev-project-description"
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          rows={3}
        />
      </div>
      <div className="dev-modal-field">
        <label htmlFor="dev-project-color">{t('devA.projectModal.colorLabel')}</label>
        <input
          id="dev-project-color"
          type="color"
          value={form.color}
          onChange={(e) => setForm((f) => ({ ...f, color: e.target.value }))}
        />
      </div>
      {error && (
        <div role="alert" style={{ color: 'var(--critical)', fontSize: 12.5, marginTop: 6 }}>
          {error}
        </div>
      )}
    </Modal>
  )
}
