import { useCallback, useEffect, useRef, useState } from 'react'
import { useToast, type Toast, type ToastType } from '../context/ToastContext'
import { useI18n } from '../context/I18nContext'

const ICONS: Record<ToastType, JSX.Element> = {
  success: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm-1 15l-5-5 1.41-1.41L9 12.17l7.59-7.59L18 6l-9 9z"
        fill="currentColor"
      />
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9v-2h2v2zm0-4H9V5h2v6z"
        fill="currentColor"
      />
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm1 15H9V9h2v6zm0-8H9V5h2v2z"
        fill="currentColor"
      />
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M1 18h18L10 1 1 18zm10-2H9v-2h2v2zm0-4H9V8h2v4z" fill="currentColor" />
    </svg>
  ),
}

const COLORS: Record<ToastType, string> = {
  success: 'var(--good, #15803d)',
  error: 'var(--critical, #dc2626)',
  info: 'var(--primary, #0284c7)',
  warning: 'var(--warning, #b45309)',
}

/**
 * Toast unique (audit UX-10, UX-28, A11Y-16, A11Y-27) :
 * - régions live permanentes : `status`/polite pour succès et info, `alert` pour erreurs et avertissements ;
 * - la minuterie se met en pause au survol et au focus clavier ;
 * - bouton d'action optionnel (« Annuler », « Réessayer »).
 */
function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const { t } = useI18n()
  const [exiting, setExiting] = useState(false)
  const [paused, setPaused] = useState(false)
  const remainingRef = useRef(toast.duration)
  const startedAtRef = useRef(0)

  const handleClose = useCallback(() => {
    if (exiting) return
    setExiting(true)
    setTimeout(() => onRemove(toast.id), 300)
  }, [exiting, onRemove, toast.id])

  useEffect(() => {
    if (paused || exiting) return
    startedAtRef.current = Date.now()
    const timer = setTimeout(handleClose, remainingRef.current)
    return () => {
      clearTimeout(timer)
      remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current))
    }
  }, [paused, exiting, handleClose])

  const color = COLORS[toast.type]
  const action = toast.action

  return (
    <div
      className={`toast-item toast-item--${toast.type}${exiting ? ' toast-exit' : ''}${paused ? ' is-paused' : ''}`}
      style={{ borderLeftColor: color }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      data-testid="toast"
    >
      <div className="toast-icon" style={{ color }}>
        {ICONS[toast.type]}
      </div>
      <p className="toast-message">{toast.message}</p>
      {action && (
        <button
          type="button"
          className="toast-action"
          onClick={() => {
            action.onClick()
            handleClose()
          }}
        >
          {action.label || t('shell.toast.undo')}
        </button>
      )}
      <button className="toast-close" onClick={handleClose} aria-label={t('shell.toast.close')} type="button">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M14 1.41L12.59 0 7 5.59 1.41 0 0 1.41 5.59 7 0 12.59 1.41 14 7 8.41 12.59 14 14 12.59 8.41 7 14 1.41z"
            fill="currentColor"
          />
        </svg>
      </button>
      <div
        className="toast-progress"
        aria-hidden="true"
        style={{
          backgroundColor: color,
          animationDuration: `${toast.duration}ms`,
        }}
      />
    </div>
  )
}

export default function ToastContainer() {
  const { toasts, removeToast } = useToast()
  const { t } = useI18n()
  const polite = toasts.filter((toast) => toast.type === 'success' || toast.type === 'info')
  const assertive = toasts.filter((toast) => toast.type === 'error' || toast.type === 'warning')

  // Les régions restent montées en permanence : un lecteur d'écran n'annonce
  // que ce qui est inséré dans une région déjà présente.
  return (
    <section className="toast-container" aria-label={t('shell.toast.region')}>
      <div className="toast-stack" role="status" aria-live="polite">
        {polite.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
      <div className="toast-stack" role="alert" aria-live="assertive">
        {assertive.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </section>
  )
}
