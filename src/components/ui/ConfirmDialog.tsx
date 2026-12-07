import { useId, useRef, useState, type ReactNode } from 'react'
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
  /**
   * Texte à recopier à l'identique (espaces de bord ignorés) avant que la
   * confirmation ne s'active : réservé aux actions irréversibles (effacement…).
   */
  requireText?: string
  /** Consigne affichée au-dessus du champ (« Tapez l'adresse … pour confirmer »). */
  requireTextLabel?: ReactNode
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Confirmation accessible bâtie sur `Modal` : `alertdialog`, focus initial sur
 * « Annuler » (choix le plus sûr), Échap et clic sur le fond annulent. Avec
 * `requireText`, le focus va au champ de saisie et la confirmation reste
 * désactivée tant que le texte n'est pas recopié.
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
  requireText,
  requireTextLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  const typedRef = useRef<HTMLInputElement>(null)
  const typedId = `confirm-text-${useId()}`
  const [typed, setTyped] = useState('')
  // Chaque ouverture repart d'un champ vide (ajustement pendant le rendu, sans effet).
  const [wasOpen, setWasOpen] = useState(open)
  if (wasOpen !== open) {
    setWasOpen(open)
    setTyped('')
  }
  const textRequired = typeof requireText === 'string' && requireText.length > 0
  const textMatches = !textRequired || typed.trim() === requireText.trim()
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
      initialFocusRef={textRequired ? typedRef : cancelRef}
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
            disabled={busy || confirmDisabled || !textMatches}
            aria-busy={busy || undefined}
          >
            {confirmLabel ?? translate('common.confirm')}
          </button>
        </>
      }
    >
      {children}
      {textRequired && (
        <>
          <label className="prompt-modal__label" htmlFor={typedId}>
            {requireTextLabel ?? translate('shell.confirm.typeToConfirm', { text: requireText })}
          </label>
          <input
            id={typedId}
            ref={typedRef}
            type="text"
            className="prompt-modal__input"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            disabled={busy}
          />
        </>
      )}
    </Modal>
  )
}
