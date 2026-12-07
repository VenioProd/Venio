import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useModalA11y } from '../../../../hooks/useModalA11y'

interface DialogProps {
  titleId: string
  className?: string
  onClose: () => void
  children: ReactNode
}

/**
 * Boîte de dialogue modale légère dont l'en-tête est dessiné par l'appelant (titre relié par
 * `titleId`). Même contrat que `Modal` (A11Y-11) : Échap ferme, le focus entre, reste piégé,
 * l'arrière-plan devient inerte et le focus revient à l'appelant (`useModalA11y`).
 */
export default function Dialog({ titleId, onClose, className = 'crm-auto-dlg', children }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useModalA11y(true, ref)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return createPortal(
    <>
      <div className="crm-auto-scrim" onClick={onClose} aria-hidden="true" />
      <div className={className} role="dialog" aria-modal="true" aria-labelledby={titleId} ref={ref} tabIndex={-1}>
        {children}
      </div>
    </>,
    document.body,
  )
}
