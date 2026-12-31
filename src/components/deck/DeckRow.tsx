import { Link } from 'react-router-dom'
import type { DeckEntry } from './types'

/** Ligne d'une colonne : ouvre l'élément s'il a une page, sinon la vue complète de son domaine. */
export function DeckRow({ entry, onOpen }: { entry: DeckEntry; onOpen?: () => void }) {
  const body = (
    <>
      <span>
        {entry.title}
        {entry.detail && <small>{entry.detail}</small>}
      </span>
      {entry.value && <b data-tone={entry.tone}>{entry.value}</b>}
    </>
  )
  const to = entry.actions.find((action) => action.to)?.to
  return (
    <li>
      {to ? (
        <Link to={to}>{body}</Link>
      ) : onOpen ? (
        <button type="button" onClick={onOpen}>
          {body}
        </button>
      ) : (
        <div>{body}</div>
      )}
    </li>
  )
}
