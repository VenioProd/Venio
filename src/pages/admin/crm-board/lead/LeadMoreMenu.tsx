import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { MoreHorizontal } from 'lucide-react'
import { useMenuButton } from '../../../../components/ui/MenuButton'
import './lead.css'

export interface LeadMenuItem {
  key: string
  label: string
  /** Lien interne : rendu en `<a>`. */
  to?: string
  onSelect?: () => void
  tone?: 'danger'
  disabled?: boolean
  icon?: ReactNode
  /** Filet au-dessus : sépare les actions sensibles. */
  separated?: boolean
}

/**
 * Menu « Autres actions » de la fiche. Le calque est portalisé dans `body` (`src/App.css` isole chaque élément,
 * un menu resté dans la fiche serait rogné ou recouvert). Motif « bouton de menu » partagé (`useMenuButton`) :
 * Entrée/Espace/flèches ouvrent, flèches circulaires, Début/Fin, Échap et Tab ferment en rendant le focus.
 */
export default function LeadMoreMenu({ label, items }: { label: string; items: LeadMenuItem[] }) {
  const { open, close, triggerProps, menuProps } = useMenuButton({ align: 'end' })

  if (items.length === 0) return null

  return (
    <>
      <button {...triggerProps} className="crm-ui-btn" aria-label={label}>
        <MoreHorizontal aria-hidden="true" />
      </button>
      {open &&
        createPortal(
          <div
            {...menuProps}
            role="menu"
            tabIndex={-1}
            aria-label={label}
            className="crm-lead-menu"
            style={{ ...menuProps.style, zIndex: 'var(--z-overlay)' }}
          >
            {items.map((item) => {
              const common = {
                role: 'menuitem',
                className: `crm-lead-menu__item${item.tone === 'danger' ? ' crm-lead-menu__item--danger' : ''}${item.separated ? ' crm-lead-menu__item--sep' : ''}`,
                'aria-disabled': item.disabled || undefined,
                tabIndex: -1,
              } as const
              return item.to ? (
                <Link
                  key={item.key}
                  to={item.to}
                  {...common}
                  onClick={() => {
                    close(false)
                    item.onSelect?.()
                  }}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.key}
                  type="button"
                  {...common}
                  onClick={() => {
                    if (item.disabled) return
                    // Le focus revient au bouton « … » : une modale ouverte par l'action le lui rendra.
                    close(true)
                    item.onSelect?.()
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              )
            })}
          </div>,
          document.body,
        )}
    </>
  )
}
