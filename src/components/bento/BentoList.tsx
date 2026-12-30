import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export interface BentoRow {
  id: string
  title: string
  detail?: string | null
  value?: ReactNode
  tone?: 'sky' | 'alert' | 'quiet'
  to?: string
  onSelect?: () => void
  selected?: boolean
}

/** Liste à filets fins : un libellé, une précision, une valeur à droite. */
export default function BentoList({ rows, label }: { rows: BentoRow[]; label?: string }) {
  return (
    <ul className="bt-list" aria-label={label}>
      {rows.map((row) => {
        const body = (
          <>
            <span className="bt-list-t">
              {row.title}
              {row.detail && <small>{row.detail}</small>}
            </span>
            {row.value != null && <b data-tone={row.tone}>{row.value}</b>}
          </>
        )
        return (
          <li key={row.id}>
            {row.to ? (
              <Link to={row.to}>{body}</Link>
            ) : row.onSelect ? (
              <button type="button" aria-pressed={row.selected} onClick={row.onSelect}>
                {body}
              </button>
            ) : (
              <div>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
