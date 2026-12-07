import { useI18n } from '../../../context/I18nContext'
import Modal from '../../../components/ui/Modal'
import { confirmDiscardChanges } from '../../../hooks/useUnsavedChanges'

interface Props {
  text: string
  onTextChange: (text: string) => void
  onClose: () => void
  onSubmit: () => void
}

export default function CommentModal({ text, onTextChange, onClose, onSubmit }: Props) {
  const { t } = useI18n()
  const requestClose = async () => {
    if (!text.trim() || (await confirmDiscardChanges())) onClose()
  }
  return (
    <Modal
      open
      onClose={() => void requestClose()}
      title={t('intern.comment.title')}
      closeLabel={t('intern.comment.close')}
      closeOnBackdrop={!text.trim()}
      onSubmit={onSubmit}
      footer={
        <>
          <button
            className="confirm-modal__btn confirm-modal__btn--cancel"
            onClick={() => void requestClose()}
            type="button"
          >
            {t('intern.comment.cancel')}
          </button>
          <button className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info" type="submit">
            {t('intern.comment.send')}
          </button>
        </>
      }
    >
      <div className="ticket-form-field">
        <label htmlFor="intern-comment-text">{t('intern.comment.label')}</label>
        <textarea
          id="intern-comment-text"
          rows={4}
          placeholder={t('intern.comment.placeholder')}
          value={text}
          onChange={(event) => onTextChange(event.target.value)}
        />
      </div>
    </Modal>
  )
}
