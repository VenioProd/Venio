import { createPortal } from 'react-dom'
import React, { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { useI18n } from '../../../../context/I18nContext'
import type { MessageKey } from '../../../../i18n'
import { focusMenuItem, useMenuButton } from '../../../../components/ui/MenuButton'

/** Heure par défaut d'une relance reportée : début de journée ouvrée. */
const FOLLOW_UP_HOUR = 9

export function inDays(days: number, from: Date = new Date()): Date {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  date.setHours(FOLLOW_UP_HOUR, 0, 0, 0)
  return date
}

const PRESETS: { labelKey: MessageKey; days: number }[] = [
  { labelKey: 'crm.postpone.tomorrow', days: 1 },
  { labelKey: 'crm.postpone.in3Days', days: 3 },
  { labelKey: 'crm.postpone.in1Week', days: 7 },
]

interface PostponeMenuProps {
  disabled?: boolean
  /** Nom accessible du bouton, qui commence par son libellé visible (« Reporter la relance de … »). */
  ariaLabel?: string
  onPostpone: (date: Date) => void
}

const PostponeMenu: React.FC<PostponeMenuProps> = ({ disabled, ariaLabel, onPostpone }) => {
  const { t } = useI18n()
  // Motif « bouton de menu » (A11Y-32) : flèches entre les reports prédéfinis, Tab mène au champ
  // date, Échap ferme et rend le focus au bouton.
  const { open, close, triggerProps, menuProps, menuRef } = useMenuButton({ align: 'end' })
  const dateRef = useRef<HTMLInputElement>(null)

  const choose = (date: Date) => {
    close(true)
    onPostpone(date)
  }

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target === dateRef.current) {
      // Le champ date garde ses flèches ; Maj+Tab revient aux reports, Tab ou Échap ferment.
      if (event.key === 'Tab' && event.shiftKey) {
        event.preventDefault()
        focusMenuItem(menuRef.current, 'last')
      } else if (event.key === 'Tab' || event.key === 'Escape') {
        menuProps.onKeyDown(event)
      }
      return
    }
    if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault()
      dateRef.current?.focus()
      return
    }
    menuProps.onKeyDown(event)
  }

  return (
    <div className="crm-worklist-postpone">
      <button
        {...triggerProps}
        className="crm-ui-btn crm-ui-btn--ghost crm-ui-btn--sm"
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {t('crm.postpone.button')}
        <ChevronDown aria-hidden="true" />
      </button>
      {open &&
        createPortal(
          <div
            {...menuProps}
            role="menu"
            tabIndex={-1}
            onKeyDown={onMenuKeyDown}
            aria-label={t('crm.postpone.button')}
            className="crm-worklist-popover"
            style={{
              ...menuProps.style,
              zIndex: 'var(--z-overlay)',
              width: 200,
              maxHeight: 'calc(100dvh - 16px)',
              overflowY: 'auto',
            }}
          >
            {PRESETS.map((preset) => (
              <button
                key={preset.days}
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => choose(inDays(preset.days))}
              >
                {t(preset.labelKey)}
              </button>
            ))}
            <div role="group">
              <label className="crm-worklist-popover-date">
                <span>{t('crm.postpone.exactDate')}</span>
                <input
                  ref={dateRef}
                  type="date"
                  onChange={(event) => {
                    // Découpage manuel : `new Date('2026-08-30')` serait lu comme
                    // minuit UTC, donc la veille dans les fuseaux à l'ouest.
                    const [year, month, day] = event.target.value.split('-').map(Number)
                    if (!year || !month || !day) return
                    choose(new Date(year, month - 1, day, FOLLOW_UP_HOUR, 0, 0, 0))
                  }}
                />
              </label>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

export default PostponeMenu
