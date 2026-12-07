import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'

/**
 * Fenêtre contextuelle non modale (sélecteurs d'emoji, de couverture) — A11Y-03, A11Y-11 :
 * focus placé dans la fenêtre à l'ouverture, Échap et clic extérieur ferment, le focus revient
 * au déclencheur s'il était dans la fenêtre. Remplace les fonds transparents cliquables.
 */
export function usePopoverDismiss<T extends HTMLElement>(
  onClose: () => void,
  triggerRef: RefObject<HTMLElement | null>,
): RefObject<T> {
  const popoverRef = useRef<T>(null)
  const onCloseRef = useRef(onClose)
  useLayoutEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const popover = popoverRef.current
    const trigger = triggerRef.current
    popover?.querySelector<HTMLElement>('button:not([disabled]), input, select, textarea, [href]')?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      onCloseRef.current()
    }
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (popover?.contains(target) || trigger?.contains(target)) return
      onCloseRef.current()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      const active = document.activeElement
      if (!active || active === document.body || popover?.contains(active)) trigger?.focus()
    }
  }, [triggerRef])

  return popoverRef
}
