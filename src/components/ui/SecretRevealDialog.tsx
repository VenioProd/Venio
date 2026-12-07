import { useId, useState, type ReactNode } from 'react'
import Modal from './Modal'
import { useSecretCloseGuard } from './useSecretCloseGuard'
import { translate } from '../../i18n'

export interface SecretItem {
  label?: string
  value: string
  copyLabel: string
  copiedLabel: string
}

interface Props {
  title: ReactNode
  /** Avertissement « affiché une seule fois ». */
  warning: ReactNode
  secrets: SecretItem[]
  closeLabel: string
  onClose: () => void
  size?: 'md' | 'lg'
  children?: ReactNode
}

/**
 * Secret affiché une seule fois (audit UX-08) : pas de fermeture au clic
 * extérieur ; Échap, × et le bouton de fermeture demandent confirmation tant
 * qu'aucune copie n'a été faite ni la case « enregistré ailleurs » cochée.
 */
export default function SecretRevealDialog({
  title,
  warning,
  secrets,
  closeLabel,
  onClose,
  size = 'lg',
  children,
}: Props) {
  const guard = useSecretCloseGuard(onClose)
  const [copied, setCopied] = useState<Record<number, boolean>>({})
  const ackId = useId()

  const copy = async (index: number, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied((current) => ({ ...current, [index]: true }))
      guard.markSecured()
    } catch {
      setCopied((current) => ({ ...current, [index]: false }))
    }
  }

  return (
    <Modal
      open
      onClose={() => void guard.requestClose()}
      title={title}
      role="alertdialog"
      size={size}
      tone="warning"
      closeOnBackdrop={false}
      footer={
        <button
          type="button"
          className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info"
          onClick={() => void guard.requestClose()}
        >
          {closeLabel}
        </button>
      }
    >
      <div className="ui-secret-warning" role="note">
        {warning}
      </div>
      {secrets.map((secret, index) => (
        <div key={index} className="ui-secret">
          {secret.label ? <div className="ui-secret__label">{secret.label}</div> : null}
          <code className="ui-secret__value">{secret.value}</code>
          <button
            type="button"
            className="portal-button ui-secret__copy"
            onClick={() => void copy(index, secret.value)}
          >
            {copied[index] ? secret.copiedLabel : secret.copyLabel}
          </button>
        </div>
      ))}
      {children}
      <label className="ui-secret-ack" htmlFor={ackId}>
        <input
          id={ackId}
          type="checkbox"
          checked={guard.secured}
          onChange={(event) => guard.setSecured(event.target.checked)}
        />
        {translate('shell.secret.savedElsewhere')}
      </label>
    </Modal>
  )
}
