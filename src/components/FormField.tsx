import React, { cloneElement, isValidElement, useId } from 'react'

/**
 * Champ de formulaire étiqueté (A11Y-01, A11Y-09, A11Y-24, A11Y-31).
 *
 * - l'`id` du champ est pris sur l'enfant, sur `htmlFor`, ou généré (`useId`) puis injecté ;
 * - le libellé est relié par `htmlFor` ; l'astérisque est masqué aux lecteurs d'écran,
 *   le caractère obligatoire passe par `aria-required` ;
 * - l'aide et l'erreur sont reliées par `aria-describedby`, l'erreur pose `aria-invalid`
 *   et s'annonce (`role="alert"`) ;
 * - `autoComplete` est transmis au champ (WCAG 1.3.5).
 *
 * L'enfant est soit un champ unique (`<input>`, `<select>`, `<textarea>`, composant qui
 * transmet ses props), soit une fonction qui reçoit les attributs à poser.
 */
export interface FieldControlProps {
  id: string
  'aria-describedby'?: string
  'aria-invalid'?: true
  'aria-required'?: true
  autoComplete?: string
}

interface FormFieldProps {
  label: React.ReactNode
  error?: string | null
  hint?: React.ReactNode
  required?: boolean
  /** Id du champ, si l'enfant n'en porte pas déjà un. Sinon un id est généré. */
  htmlFor?: string
  autoComplete?: string
  /** Libellé conservé pour les lecteurs d'écran mais masqué visuellement. */
  labelHidden?: boolean
  className?: string
  labelClassName?: string
  children: React.ReactNode | ((props: FieldControlProps) => React.ReactNode)
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  hint,
  required,
  htmlFor,
  autoComplete,
  labelHidden,
  className,
  labelClassName,
  children,
}) => {
  const generatedId = useId()
  const element = typeof children !== 'function' && isValidElement(children) ? children : null
  const childProps = (element?.props ?? {}) as Record<string, unknown>
  const fieldId =
    (typeof childProps.id === 'string' && childProps.id) ||
    htmlFor ||
    `field-${generatedId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const hintId = hint ? `${fieldId}-hint` : undefined
  const errorId = error ? `${fieldId}-error` : undefined
  const describedBy =
    [typeof childProps['aria-describedby'] === 'string' ? childProps['aria-describedby'] : '', hintId, errorId]
      .filter(Boolean)
      .join(' ') || undefined

  const controlProps: FieldControlProps = {
    id: fieldId,
    'aria-describedby': describedBy,
    ...(error ? { 'aria-invalid': true as const } : {}),
    ...(required ? { 'aria-required': true as const } : {}),
    ...(autoComplete && !childProps.autoComplete ? { autoComplete } : {}),
  }

  if (
    import.meta.env?.DEV &&
    element &&
    typeof element.type === 'string' &&
    !['input', 'select', 'textarea'].includes(element.type)
  ) {
    // Un conteneur recevrait l'id à la place du champ : le libellé ne serait relié à rien.
    console.warn(`FormField : l'enfant <${element.type}> n'est pas un champ ; utilisez la variante fonction.`)
  }

  let control: React.ReactNode = children as React.ReactNode
  if (typeof children === 'function') control = children(controlProps)
  else if (element) control = cloneElement(element as React.ReactElement<Record<string, unknown>>, { ...controlProps })

  return (
    <div className={`form-field${error ? ' form-field--error' : ''}${className ? ` ${className}` : ''}`}>
      <label
        className={labelHidden ? 'sr-only' : `form-field__label${labelClassName ? ` ${labelClassName}` : ''}`}
        htmlFor={fieldId}
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {control}
      {hint && (
        <p id={hintId} className="form-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
