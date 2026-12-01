import type { CSSProperties } from 'react'
import './crm-ui.css'

export interface CrmProjectOption {
  value: string
  label: string
  color?: string
}

/**
 * Sélecteur du projet actif du CRM (Artosera, Arrow, Venio…), en tête de la coque : il filtre les quatre moments.
 * Gélules à choix unique, « tous les projets » en premier.
 */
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
      <span className="crm-ui-projects__label" aria-hidden="true">
        {label}
      </span>
      {[{ value: '', label: allLabel }, ...options].map((option) => (
        <button
          type="button"
          key={option.value || '__all'}
          className="crm-ui-project"
          aria-pressed={value === option.value}
          style={option.color ? ({ '--crm-ui-project-color': option.color } as CSSProperties) : undefined}
          onClick={() => value !== option.value && onChange(option.value)}
        >
          {option.color && <span className="crm-ui-project__dot" aria-hidden="true" />}
          {option.label}
        </button>
      ))}
    </div>
  )
}
