import { LOOKS, useTheme } from '../context/ThemeContext'
import { useI18n } from '../context/I18nContext'
import type { MessageKey } from '../i18n'

/** Choix du thème des espaces privés : quatre aperçus, appliqués au clic. Styles : src/styles/portail.css. */
export default function LookPicker() {
  const { look, setLook } = useTheme()
  const { t } = useI18n()
  return (
    <div className="look-picker" role="group" aria-label={t('shell.look.title')}>
      {LOOKS.map((id) => (
        <button key={id} type="button" aria-pressed={look === id} onClick={() => setLook(id)}>
          <span className={`look-swatch look-swatch--${id}`} aria-hidden="true">
            <i />
            <i />
          </span>
          {t(`shell.look.${id}` as MessageKey)}
        </button>
      ))}
    </div>
  )
}
