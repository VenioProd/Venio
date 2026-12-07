import { useState, type Dispatch, type SetStateAction } from 'react'
import { useI18n } from '../../../context/I18nContext'
import Modal from '../../../components/ui/Modal'
import { confirmDiscardChanges } from '../../../hooks/useUnsavedChanges'

type ArrowPilotageSection = 'goals' | 'scorecard' | 'decisions' | 'cadence'

interface Props {
  section: ArrowPilotageSection
  draft: string
  setDraft: Dispatch<SetStateAction<string>>
  defaults: Record<ArrowPilotageSection, string[]>
  labels: Record<ArrowPilotageSection, string>
  saving: boolean
  onClose: () => void
  onSave: () => void
}

export default function ArrowSectionEditorModal({
  section,
  draft,
  setDraft,
  defaults,
  labels,
  saving,
  onClose,
  onSave,
}: Props) {
  const { t } = useI18n()
  const [initialDraft] = useState(draft)
  const dirty = draft !== initialDraft
  const requestClose = async () => {
    if (saving) return
    if (!dirty || (await confirmDiscardChanges())) onClose()
  }
  return (
    <Modal
      open
      onClose={() => void requestClose()}
      title={t('projA.editor.title', { label: labels[section] })}
      description={t('projA.editor.help')}
      size="lg"
      closeOnBackdrop={!dirty}
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', width: '100%' }}>
          <button
            className="portal-button secondary"
            type="button"
            onClick={() => setDraft(defaults[section].join('\n'))}
          >
            {t('projA.editor.restore')}
          </button>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="portal-button secondary" type="button" onClick={() => void requestClose()}>
              {t('common.cancel')}
            </button>
            <button className="portal-button" type="button" onClick={onSave} disabled={saving}>
              {saving ? t('projA.common.saving') : t('common.save')}
            </button>
          </div>
        </div>
      }
    >
      <textarea
        className="portal-input"
        aria-label={t('projA.editor.title', { label: labels[section] })}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={section === 'goals' ? 7 : 10}
        style={{
          width: '100%',
          resize: 'vertical',
          boxSizing: 'border-box',
          fontSize: 13,
          lineHeight: 1.55,
          marginTop: 12,
        }}
      />
    </Modal>
  )
}
