import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { alertDialog } from '../components/ui/dialogs'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration: number
  action?: ToastAction
}

export interface ToastOptions {
  duration?: number
  /** Bouton dans le toast (« Annuler », « Réessayer »). Le toast se ferme après le clic. */
  action?: ToastAction
}

export interface UndoToastOptions {
  /** Fenêtre d'annulation, 6 s par défaut (même délai que le dev workspace). */
  duration?: number
  /** Appelé quand la fenêtre se ferme sans annulation : c'est là qu'on exécute l'action différée. */
  onExpire?: () => void
  type?: ToastType
  undoLabel?: string
}

interface ToastContextValue {
  toasts: Toast[]
  showToast: (message: string, type: ToastType, durationOrOptions?: number | ToastOptions) => string
  /**
   * Toast avec « Annuler » (modèle du dev workspace et de l'accueil, audit UX-02) :
   * `onUndo` si l'utilisateur annule, sinon `onExpire` à la fin du délai.
   */
  showUndoToast: (message: string, onUndo: () => void, options?: UndoToastOptions) => string
  removeToast: (id: string) => void
}

const DEFAULT_DURATIONS: Record<ToastType, number> = {
  success: 4000,
  info: 4000,
  error: 8000,
  warning: 6000,
}

export const UNDO_TOAST_DURATION = 6000

/** Durée minimale + temps de lecture (~ 60 ms par caractère) pour les messages longs (audit UX-28). */
export function toastDuration(type: ToastType, message: string, requested?: number): number {
  if (requested !== undefined) return requested
  return Math.max(DEFAULT_DURATIONS[type], Math.min(12000, message.length * 60))
}

let toastCounter = 0

const ToastContext = createContext<ToastContextValue | null>(null)

/** Callbacks de fin de vie des toasts d'annulation, hors état React. */
const expireHandlers = new Map<string, () => void>()

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    const onExpire = expireHandlers.get(id)
    if (onExpire) {
      expireHandlers.delete(id)
      onExpire()
    }
  }, [])

  const showToast = useCallback((message: string, type: ToastType, durationOrOptions?: number | ToastOptions) => {
    const id = `toast-${Date.now()}-${++toastCounter}`
    const options = typeof durationOrOptions === 'number' ? { duration: durationOrOptions } : (durationOrOptions ?? {})
    const toast: Toast = {
      id,
      message,
      type,
      duration: toastDuration(type, message, options.duration),
      action: options.action,
    }
    setToasts((prev) => [...prev, toast])
    return id
  }, [])

  const showUndoToast = useCallback(
    (message: string, onUndo: () => void, options: UndoToastOptions = {}) => {
      let id = ''
      const action: ToastAction = {
        label: options.undoLabel ?? '',
        onClick: () => {
          // L'annulation remplace l'exécution différée.
          expireHandlers.delete(id)
          onUndo()
        },
      }
      id = showToast(message, options.type ?? 'success', {
        duration: options.duration ?? UNDO_TOAST_DURATION,
        action,
      })
      if (options.onExpire) expireHandlers.set(id, options.onExpire)
      return id
    },
    [showToast],
  )

  const value = useMemo(
    () => ({ toasts, showToast, showUndoToast, removeToast }),
    [toasts, showToast, showUndoToast, removeToast],
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

/**
 * Variante tolérante de `useToast` pour les composants aussi rendus hors de
 * l'application (tests isolés, widgets) : sans fournisseur, les erreurs et
 * avertissements passent par `alertDialog`, les succès sont ignorés.
 */
export function useNotify(): ToastContextValue['showToast'] {
  const ctx = useContext(ToastContext)
  return useCallback(
    (message: string, type: ToastType, durationOrOptions?: number | ToastOptions) => {
      if (ctx) return ctx.showToast(message, type, durationOrOptions)
      if (type === 'error' || type === 'warning') void alertDialog(message)
      return ''
    },
    [ctx],
  )
}
