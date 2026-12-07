import { PromptForm } from './ui/dialogs'

export interface PromptModalProps {
  isOpen: boolean
  title: string
  message?: string
  placeholder?: string
  initialValue?: string
  confirmLabel?: string
  cancelLabel?: string
  multiline?: boolean
  maxLength?: number
  label?: string
  validate?: (value: string) => string | null
  onConfirm: (value: string) => void
  onCancel: () => void
}

/**
 * Saisie dans une modale, déclarative. Pour un appel ponctuel depuis un
 * gestionnaire, préférer `promptDialog()` (src/components/ui/dialogs.tsx).
 */
export default function PromptModal({ isOpen, onConfirm, onCancel, ...options }: PromptModalProps) {
  if (!isOpen) return null
  return <PromptForm options={options} onSubmit={onConfirm} onCancel={onCancel} />
}
