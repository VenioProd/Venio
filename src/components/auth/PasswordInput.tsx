import React, { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useI18n } from '../../context/I18nContext'

type PasswordInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /** Classe du conteneur (positionnement du bouton). */
  wrapperClassName?: string
  wrapperStyle?: React.CSSProperties
}

/**
 * Champ mot de passe avec bouton « Afficher le mot de passe » (A11Y-08) :
 * nom constant, état porté par `aria-pressed`, relié au champ par `aria-controls`.
 * Toutes les props (id, aria-describedby, aria-invalid, autoComplete…) vont au champ,
 * ce qui le rend compatible avec `FormField`.
 */
const PasswordInput: React.FC<PasswordInputProps> = ({ wrapperClassName, wrapperStyle, style, id, ...rest }) => {
  const { t } = useI18n()
  const [visible, setVisible] = useState(false)
  const generatedId = useId()
  const inputId = id || `password${generatedId}`

  return (
    <div className={wrapperClassName} style={{ position: 'relative', ...wrapperStyle }}>
      <input
        {...rest}
        id={inputId}
        type={visible ? 'text' : 'password'}
        style={{ width: '100%', paddingRight: '44px', ...style }}
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={t('a11y.password.show')}
        aria-pressed={visible}
        aria-controls={inputId}
        style={{
          position: 'absolute',
          right: '8px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          padding: '4px',
          lineHeight: 1,
          display: 'inline-flex',
        }}
      >
        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    </div>
  )
}

export default PasswordInput
