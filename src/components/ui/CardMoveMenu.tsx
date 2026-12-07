import { MoveRight } from 'lucide-react'
import { useI18n } from '../../context/I18nContext'
import { announce } from '../../lib/announce'
import MenuButton, { type MenuItem } from './MenuButton'

/**
 * Alternative clavier et pointeur simple au glisser-déposer des kanbans (A11Y-04, A11Y-10,
 * WCAG 2.1.1 et 2.5.7) : menu « Déplacer vers… » + « Monter / Descendre » dans la colonne,
 * avec annonce du résultat dans une région live.
 */
export interface CardMoveColumn {
  id: string
  label: string
}

export interface CardMoveMenuProps {
  /** Nom de la carte, repris dans le nom du bouton et l'annonce. */
  name: string
  columns: CardMoveColumn[]
  currentColumn: string
  onMove: (columnId: string) => void | Promise<unknown>
  /** Réordonnancement dans la colonne ; absent = entrées masquées. */
  onMoveUp?: () => void | Promise<unknown>
  onMoveDown?: () => void | Promise<unknown>
  /** Position (1-based) après déplacement, pour l'annonce. */
  index?: number
  triggerClassName?: string
  disabled?: boolean
}

export default function CardMoveMenu({
  name,
  columns,
  currentColumn,
  onMove,
  onMoveUp,
  onMoveDown,
  index,
  triggerClassName,
  disabled,
}: CardMoveMenuProps) {
  const { t } = useI18n()
  const items: MenuItem[] = []
  if (onMoveUp)
    items.push({
      id: 'up',
      label: t('a11y.move.up'),
      onSelect: () => {
        void onMoveUp()
        if (index) announce(t('a11y.move.reordered', { name, position: Math.max(1, index - 1) }))
      },
    })
  if (onMoveDown)
    items.push({
      id: 'down',
      label: t('a11y.move.down'),
      onSelect: () => {
        void onMoveDown()
        if (index) announce(t('a11y.move.reordered', { name, position: index + 1 }))
      },
    })
  for (const column of columns) {
    if (column.id === currentColumn) continue
    items.push({
      id: `to-${column.id}`,
      label: t('a11y.move.to', { column: column.label }),
      onSelect: () => {
        void onMove(column.id)
        announce(t('a11y.move.done', { name, column: column.label }))
      },
    })
  }
  return (
    <MenuButton
      label={t('a11y.move.menu', { name })}
      items={items}
      triggerClassName={`ui-menu-trigger${triggerClassName ? ` ${triggerClassName}` : ''}`}
      align="end"
      disabled={disabled}
      title={t('a11y.move.menu', { name })}
    >
      <MoveRight size={14} aria-hidden="true" />
    </MenuButton>
  )
}
