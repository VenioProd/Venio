import type { ReactNode } from 'react'
import { Maximize2, Minimize2 } from 'lucide-react'
import { useI18n } from '../../context/I18nContext'
import type { TileSlot } from './layout'

interface BentoTileProps {
  label: string
  slot: TileSlot
  tone?: 'plain' | 'bare' | 'act' | 'sky'
  /** Sans cette fonction, la tuile ne s'agrandit pas. */
  onToggle?: () => void
  children: ReactNode
}

/** Tuile posée sur la grille ; elle glisse et change de taille quand sa place change. */
export default function BentoTile({ label, slot, tone = 'plain', onToggle, children }: BentoTileProps) {
  const { t } = useI18n()
  const open = slot.state === 'open'
  const Icon = open ? Minimize2 : Maximize2
  return (
    <section
      className={`bt-tile bt-tile--${tone}`}
      data-state={slot.state}
      aria-label={label}
      style={{
        left: `${(slot.x / 12) * 100}%`,
        top: `${(slot.y / 6) * 100}%`,
        width: `calc(${(slot.w / 12) * 100}% - var(--bt-gap))`,
        height: `calc(${(slot.h / 6) * 100}% - var(--bt-gap))`,
      }}
    >
      {children}
      {onToggle && (
        <button
          type="button"
          className="bt-toggle"
          aria-expanded={open}
          aria-label={t(open ? 'home.bento.close' : 'home.bento.open', { name: label })}
          onClick={onToggle}
        >
          <Icon size={18} aria-hidden="true" />
        </button>
      )}
    </section>
  )
}
