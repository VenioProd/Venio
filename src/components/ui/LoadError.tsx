import { useState } from 'react'
import { translate } from '../../i18n'

interface LoadErrorProps {
  /** Message déjà traduit (les erreurs réseau sont normalisées par apiFetch). */
  message: string
  /** Relance le chargement ; le bouton reste désactivé pendant la relance. */
  onRetry: () => unknown
  /** Ligne « Écrivez-nous… » pour l'espace client. */
  showContact?: boolean
  className?: string
}

/**
 * Écran d'erreur de chargement avec une issue (audit UX-20) : « Réessayer »
 * et, côté client, un contact. Reprend le style `client-dashboard-error`.
 */
export default function LoadError({ message, onRetry, showContact = false, className }: LoadErrorProps) {
  const [retrying, setRetrying] = useState(false)
  const retry = async () => {
    setRetrying(true)
    try {
      await onRetry()
    } finally {
      setRetrying(false)
    }
  }
  return (
    <div className={`client-dashboard-error ui-load-error${className ? ` ${className}` : ''}`} role="alert">
      <span className="client-dashboard-error-icon" aria-hidden="true">
        !
      </span>
      <div className="ui-load-error__text">
        <p>{message}</p>
        {showContact ? <p className="ui-load-error__contact">{translate('shell.loadError.contact')}</p> : null}
      </div>
      <button
        type="button"
        className="portal-button secondary ui-load-error__retry"
        onClick={() => void retry()}
        disabled={retrying}
        aria-busy={retrying || undefined}
      >
        {translate('shell.error.retry')}
      </button>
    </div>
  )
}
