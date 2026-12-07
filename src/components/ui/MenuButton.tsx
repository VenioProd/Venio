import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import './MenuButton.css'

/**
 * Bouton de menu accessible (motif WAI-ARIA « menu button ») — A11Y-04, A11Y-10, A11Y-32.
 *
 * - déclencheur : `aria-haspopup="menu"`, `aria-expanded`, `aria-controls` ;
 * - ouverture par clic, Entrée, Espace, Flèche bas (premier élément) ou Flèche haut (dernier) ;
 * - dans le menu : flèches haut/bas (circulaires), Début/Fin, Échap ferme et rend le focus
 *   au déclencheur, Tab ferme ; le clic extérieur ferme ;
 * - le menu est porté dans `body` en position fixe : il n'est pas rogné par une colonne de kanban.
 */
export interface MenuItem {
  id: string
  label: ReactNode
  onSelect: () => void
  disabled?: boolean
  danger?: boolean
  /** Élément coché (radio) : `role="menuitemradio"` + `aria-checked`. */
  checked?: boolean
  icon?: ReactNode
}

export interface MenuButtonProps {
  /** Nom accessible du déclencheur (souvent un bouton-icône « … »). */
  label: string
  /** Contenu visuel du déclencheur. Par défaut « … ». */
  children?: ReactNode
  items: MenuItem[]
  /** Nom du menu ; par défaut le nom du déclencheur. */
  menuLabel?: string
  triggerClassName?: string
  menuClassName?: string
  /** Aligne le menu sur le bord droit du déclencheur. */
  align?: 'start' | 'end'
  disabled?: boolean
  title?: string
  'data-testid'?: string
}

const MENU_WIDTH = 240

export function focusMenuItem(menu: HTMLElement | null, which: 'first' | 'last' | 'next' | 'prev') {
  if (!menu) return
  const items = Array.from(menu.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])'))
  if (items.length === 0) return
  const current = items.indexOf(document.activeElement as HTMLElement)
  let index = 0
  if (which === 'last') index = items.length - 1
  else if (which === 'next') index = current < 0 ? 0 : (current + 1) % items.length
  else if (which === 'prev') index = current <= 0 ? items.length - 1 : current - 1
  items[index]?.focus()
}

/**
 * Logique clavier/focus du bouton de menu, réutilisable pour un menu au contenu sur mesure
 * (sous-panneaux, champs) : renvoie les props à poser sur le déclencheur et sur le menu.
 */
export function useMenuButton({ align = 'start' }: { align?: 'start' | 'end' } = {}) {
  const id = useId()
  const menuId = `${id}-menu`
  const [open, setOpen] = useState(false)
  const [initialFocus, setInitialFocus] = useState<'first' | 'last'>('first')
  const [position, setPosition] = useState<CSSProperties>({})
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }, [])

  const openMenu = useCallback((focus: 'first' | 'last' = 'first') => {
    setInitialFocus(focus)
    setOpen(true)
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const rect = triggerRef.current?.getBoundingClientRect()
      if (!rect) return
      const width = menuRef.current?.offsetWidth || MENU_WIDTH
      const height = menuRef.current?.offsetHeight || 0
      const left = align === 'end' ? rect.right - width : rect.left
      const below = rect.bottom + 4
      const top = height && below + height > window.innerHeight - 8 ? Math.max(8, rect.top - height - 4) : below
      setPosition({
        position: 'fixed',
        top,
        left: Math.max(8, Math.min(left, window.innerWidth - width - 8)),
        zIndex: 'var(--z-floating)',
      })
    }
    place()
    focusMenuItem(menuRef.current, initialFocus)
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (menuRef.current?.contains(target) || triggerRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open, align, initialFocus])

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      openMenu('first')
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      openMenu('last')
    }
  }

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusMenuItem(menuRef.current, 'next')
        break
      case 'ArrowUp':
        event.preventDefault()
        focusMenuItem(menuRef.current, 'prev')
        break
      case 'Home':
        event.preventDefault()
        focusMenuItem(menuRef.current, 'first')
        break
      case 'End':
        event.preventDefault()
        focusMenuItem(menuRef.current, 'last')
        break
      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        close(true)
        break
      case 'Tab':
        event.preventDefault()
        close(true)
        break
    }
  }

  return {
    open,
    openMenu,
    close,
    triggerRef,
    menuRef,
    triggerProps: {
      ref: triggerRef,
      type: 'button' as const,
      'aria-haspopup': 'menu' as const,
      'aria-expanded': open,
      'aria-controls': open ? menuId : undefined,
      onClick: () => (open ? close(false) : openMenu('first')),
      onKeyDown: onTriggerKeyDown,
    },
    menuProps: {
      ref: menuRef,
      id: menuId,
      role: 'menu' as const,
      tabIndex: -1,
      style: position,
      onKeyDown: onMenuKeyDown,
    },
  }
}

export default function MenuButton({
  label,
  children = '…',
  items,
  menuLabel,
  triggerClassName = 'ui-menu-trigger',
  menuClassName,
  align = 'start',
  disabled,
  title,
  'data-testid': testId,
}: MenuButtonProps) {
  const { open, close, triggerProps, menuProps } = useMenuButton({ align })

  // Un menu vidé pendant qu'il est ouvert se referme.
  useEffect(() => {
    if (open && items.length === 0) close(true)
  }, [open, items.length, close])

  return (
    <>
      <button
        {...triggerProps}
        className={triggerClassName}
        aria-label={label}
        title={title}
        disabled={disabled}
        data-testid={testId}
      >
        {children}
      </button>
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            {...menuProps}
            aria-label={menuLabel ?? label}
            className={`ui-menu${menuClassName ? ` ${menuClassName}` : ''}`}
            data-testid={testId ? `${testId}-menu` : undefined}
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                role={item.checked === undefined ? 'menuitem' : 'menuitemradio'}
                aria-checked={item.checked === undefined ? undefined : item.checked}
                aria-disabled={item.disabled || undefined}
                tabIndex={-1}
                className={`ui-menu__item${item.danger ? ' ui-menu__item--danger' : ''}`}
                onClick={() => {
                  if (item.disabled) return
                  close(true)
                  item.onSelect()
                }}
              >
                {item.icon ? (
                  <span className="ui-menu__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                ) : null}
                <span>{item.label}</span>
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  )
}
