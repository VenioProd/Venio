import { Link } from 'react-router-dom'
import type { DeckAction } from './types'

/** Action d'un accueil : lien ou bouton, selon ce qu'elle fait. */
export default function DeckButton({ action, main = false }: { action: DeckAction; main?: boolean }) {
  const className = `bt-btn${main ? ' bt-btn--main' : ''}`
  if (action.to)
    return (
      <Link className={className} to={action.to} aria-label={action.ariaLabel}>
        {action.label}
      </Link>
    )
  return (
    <button type="button" className={className} aria-label={action.ariaLabel} onClick={action.onClick}>
      {action.label}
    </button>
  )
}
