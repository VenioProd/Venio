import { useRef, type ReactNode } from 'react'
import Modal from './Modal'
import { translate } from '../../i18n'

export type ConfirmVariant = 'danger' | 'warning' | 'info'

export interface ConfirmDialogProps {
  open: boolean
  title: ReactNode
  message?: ReactNode
  /** Libellé explicite de l'action (« Supprimer la mission », « Envoyer à 120 destinataires »). */
  confirmLabel?: string
  cancelLabel?: string
  /** `danger` : action destructive, bouton rouge. */
  variant?: ConfirmVariant
  /** Pendant l'action : boutons désactivés, la modale reste ouverte. */
  busy?: boolean
  /** Contenu additionnel (récapitulatif, case à cocher…). */
  children?: ReactNode
  /** Désactive le bouton de confirmation (ex. case « j'ai compris » non cochée). */
  confirmDisabled?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Confirmation accessible bâtie sur `Modal` : `alertdialog`, focus initial sur
 * « Annuler » (choix le plus sûr), Échap et clic sur le fond annulent.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  variant = 'info',
  busy = false,
  children,
  confirmDisabled = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const cancel = () => {
    if (!busy) onCancel()
  }
  return (
    <Modal
      open={open}
      onClose={cancel}
      title={title}
      description={message}
      role="alertdialog"
      size="sm"
      tone={variant}
      initialFocusRef={cancelRef}
      footer={
        <>
          <button
            ref={cancelRef}
            type="button"
            className="confirm-modal__btn confirm-modal__btn--cancel"
            onClick={cancel}
            disabled={busy}
          >
            {cancelLabel ?? translate('common.cancel')}
          </button>
          <button
            type="button"
            className={`confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--${variant}`}
            onClick={onConfirm}
            disabled={busy || confirmDisabled}
            aria-busy={busy || undefined}
          >
            {confirmLabel ?? translate('common.confirm')}
          </button>
        </>
      }
    >
      {children}
    </Modal>
  )
}
