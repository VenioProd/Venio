import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModalA11y } from '../../hooks/useModalA11y'
import { translate } from '../../i18n'

/**
 * Modale unique du produit (audit UX-30, A11Y-03, A11Y-11).
 *
 * - `role="dialog"` (ou `alertdialog`), `aria-modal`, titre relié par `aria-labelledby` ;
 * - piège du focus, arrière-plan inerte et restitution du focus (via `useModalA11y`) ;
 * - Échap ferme la modale du dessus seulement (les modales empilées ne se ferment pas en cascade) ;
 * - le clic sur le fond ne ferme que si le geste commence ET finit sur le fond : une sélection
 *   de texte relâchée hors du cadre ne ferme plus rien ; `closeOnBackdrop={false}` l'interdit ;
 * - reprend les classes `confirm-modal*`, donc le style de l'admin et de l'espace client.
 */
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl'

export interface ModalProps {
  open: boolean
  /** Fermeture demandée (bouton ×, Échap, fond). Peut afficher une confirmation avant de fermer. */
  onClose: () => void
  title: ReactNode
  /** Texte d'introduction relié par `aria-describedby`. */
  description?: ReactNode
  children?: ReactNode
  /** Boutons d'action, alignés à droite dans le pied de la modale. */
  footer?: ReactNode
  size?: ModalSize
  role?: 'dialog' | 'alertdialog'
  /** Faux : le clic sur le fond ne ferme pas (formulaire en cours, secret à usage unique). */
  closeOnBackdrop?: boolean
  /** Faux : Échap est ignoré. Préférer un `onClose` qui demande confirmation. */
  closeOnEscape?: boolean
  hideCloseButton?: boolean
  /** Élément à focaliser à l'ouverture ; par défaut le premier champ du corps. */
  initialFocusRef?: RefObject<HTMLElement>
  className?: string
  bodyClassName?: string
  /** Variante visuelle de la bordure (reprise de ConfirmModal). */
  tone?: 'info' | 'danger' | 'warning'
  /** Libellé du bouton × (par défaut « Fermer »). */
  closeLabel?: string
  /** Rend le corps comme un `<form>` : Entrée soumet, le pied peut contenir un bouton `type="submit"`. */
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  /**
   * `drawer` : panneau latéral (droite) au lieu d'une boîte centrée. Même contrat d'accessibilité
   * (rôle, titre relié, Échap, piège et restitution du focus). Voir aussi `Drawer`.
   */
  variant?: 'center' | 'drawer'
  /** Titre conservé pour les lecteurs d'écran mais masqué visuellement (en-tête maison dans le corps). */
  titleHidden?: boolean
  /** Contenu additionnel de l'en-tête, entre le titre et le bouton × (badges, actions). */
  headerActions?: ReactNode
  'data-testid'?: string
}

const FOCUSABLE =
  'input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'

/** Pile des modales ouvertes : seule celle du dessus réagit à Échap. */
const modalStack: string[] = []
let scrollLocks = 0
let previousOverflow = ''

function lockScroll() {
  if (typeof document === 'undefined') return
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  scrollLocks += 1
}

function unlockScroll() {
  if (typeof document === 'undefined') return
  scrollLocks = Math.max(0, scrollLocks - 1)
  if (scrollLocks === 0) document.body.style.overflow = previousOverflow
}

export function isTopModal(id: string): boolean {
  return modalStack[modalStack.length - 1] === id
}

export default function Modal(props: ModalProps) {
  if (!props.open) return null
  return <ModalSurface {...props} />
}

function ModalSurface({
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  role = 'dialog',
  closeOnBackdrop = true,
  closeOnEscape = true,
  hideCloseButton = false,
  initialFocusRef,
  className,
  bodyClassName,
  tone = 'info',
  closeLabel,
  onSubmit,
  variant = 'center',
  titleHidden = false,
  headerActions,
  'data-testid': testId,
}: ModalProps) {
  const isDrawer = variant === 'drawer'
  const id = useId()
  const titleId = `${id}-title`
  const descriptionId = `${id}-description`
  const dialogRef = useRef<HTMLDivElement>(null)
  const autoFocusRef = useRef<HTMLElement | null>(null)
  const pressStartedOnBackdrop = useRef(false)
  const onCloseRef = useRef(onClose)
  useLayoutEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // Choisit le premier élément utile avant que useModalA11y ne place le focus.
  useLayoutEffect(() => {
    if (initialFocusRef?.current) {
      autoFocusRef.current = initialFocusRef.current
      return
    }
    const dialog = dialogRef.current
    if (!dialog) return
    const body = dialog.querySelector<HTMLElement>('[data-modal-body]')
    autoFocusRef.current =
      dialog.querySelector<HTMLElement>('[data-autofocus], [autofocus]') ||
      body?.querySelector<HTMLElement>(FOCUSABLE) ||
      dialog.querySelector<HTMLElement>('[data-modal-footer] button:not([disabled])') ||
      dialog
  }, [initialFocusRef])

  useModalA11y(true, dialogRef, autoFocusRef as RefObject<HTMLElement>)

  useEffect(() => {
    modalStack.push(id)
    lockScroll()
    return () => {
      const index = modalStack.lastIndexOf(id)
      if (index >= 0) modalStack.splice(index, 1)
      unlockScroll()
    }
  }, [id])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !isTopModal(id)) return
      event.preventDefault()
      event.stopPropagation()
      if (closeOnEscape) onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [id, closeOnEscape])

  const onBackdropMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    pressStartedOnBackdrop.current = event.target === event.currentTarget
  }
  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const startedHere = pressStartedOnBackdrop.current
    pressStartedOnBackdrop.current = false
    if (!closeOnBackdrop || !startedHere || event.target !== event.currentTarget) return
    onCloseRef.current()
  }

  const content = (
    <>
      <div className={`confirm-modal__body${bodyClassName ? ` ${bodyClassName}` : ''}`} data-modal-body="">
        {description ? (
          <p id={descriptionId} className="confirm-modal__message">
            {description}
          </p>
        ) : null}
        {children}
      </div>
      {footer ? (
        <div className="confirm-modal__footer" data-modal-footer="">
          {footer}
        </div>
      ) : null}
    </>
  )

  const surface = (
    // Fond de la modale : le clic n'est qu'un confort souris, Échap est géré au niveau du document.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      className={`confirm-modal-overlay ui-modal-overlay${isDrawer ? ' ui-drawer-overlay' : ''}`}
      onMouseDown={onBackdropMouseDown}
      onClick={onBackdropClick}
      data-testid={testId ? `${testId}-backdrop` : undefined}
    >
      <div
        ref={dialogRef}
        className={
          isDrawer
            ? `ui-drawer ui-drawer--${size}${className ? ` ${className}` : ''}`
            : `confirm-modal confirm-modal--${tone} ui-modal ui-modal--${size}${className ? ` ${className}` : ''}`
        }
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        data-testid={testId}
      >
        <div className={`confirm-modal__header${titleHidden ? ' ui-modal__header--bare' : ''}`}>
          <h2 id={titleId} className={titleHidden ? 'sr-only' : 'confirm-modal__title'}>
            {title}
          </h2>
          {headerActions ? <div className="ui-modal__header-actions">{headerActions}</div> : null}
          {!hideCloseButton && (
            <button
              type="button"
              className="confirm-modal__close"
              onClick={() => onCloseRef.current()}
              aria-label={closeLabel ?? translate('common.close')}
            >
              <X aria-hidden="true" />
            </button>
          )}
        </div>
        {onSubmit ? (
          <form
            className="ui-modal__form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              onSubmit(event)
            }}
          >
            {content}
          </form>
        ) : (
          content
        )}
      </div>
    </div>
  )

  if (typeof document === 'undefined') return surface
  return createPortal(surface, document.body)
}
