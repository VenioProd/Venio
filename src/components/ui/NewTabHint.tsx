import { useI18n } from '../../context/I18nContext'

/**
 * Mention « (nouvel onglet) » masquée visuellement, à placer dans tout lien
 * `target="_blank"` (A11Y-21, RGAA 13.2) : le lecteur d'écran prévient l'ouverture.
 */
export default function NewTabHint() {
  const { t } = useI18n()
  return <span className="sr-only"> {t('a11y.newTab')}</span>
}
