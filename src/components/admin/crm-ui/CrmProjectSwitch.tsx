import type { CSSProperties } from 'react'
import './crm-ui.css'

export interface CrmProjectOption {
  value: string
  label: string
  color?: string
}

/** Projet actif du CRM (Artosera, Arrow, Venio…), qui filtre tous les moments. Choix unique, « tous les projets » en premier. */
export default function CrmProjectSwitch({
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  label: string
  allLabel: string
  options: readonly CrmProjectOption[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="crm-ui-projects" role="group" aria-label={label}>
      {[{ value: '', label: allLabel }, ...options].map((option) => (
        <button
          type="button"
          key={option.value || '__all'}
          className="crm-ui-project"
          data-closes-menu
          aria-pressed={value === option.value}
          style={option.color ? ({ '--crm-ui-project-color': option.color } as CSSProperties) : undefined}
          onClick={() => value !== option.value && onChange(option.value)}
        >
          <span className="crm-ui-project__dot" aria-hidden="true" />
          {option.label}
        </button>
      ))}
    </div>
  )
}
