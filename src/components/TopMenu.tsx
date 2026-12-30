import type { FocusEvent, KeyboardEvent, ReactNode } from 'react'
import './TopNav.css'

/** Menu natif <details> : Échap le referme et rend le focus, comme la sortie du focus. */
export default function TopMenu({
  className,
  summary,
  label,
  children,
}: {
  className: string
  summary: ReactNode
  /** Nom accessible du bouton quand son contenu n'est pas un texte. */
  label?: string
  children: ReactNode
}) {
  return (
    <details
      className={`top-menu ${className}`}
      onKeyDown={(event: KeyboardEvent<HTMLDetailsElement>) => {
        if (event.key !== 'Escape') return
        event.currentTarget.open = false
        event.currentTarget.querySelector('summary')?.focus()
      }}
      onBlur={(event: FocusEvent<HTMLDetailsElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('a, [data-closes-menu]')) event.currentTarget.open = false
      }}
    >
      <summary aria-label={label}>{summary}</summary>
      <div className="top-menu-body">{children}</div>
    </details>
  )
}
