import { useI18n } from '../../context/I18nContext'

/** Chargement ou échec d'une tuile ; l'échec propose de relancer. */
export default function TileStatus({ error, onRetry }: { error: boolean; onRetry: () => void }) {
  const { t } = useI18n()
  if (!error)
    return (
      <p className="bt-note" role="status">
        {t('home.loading')}
      </p>
    )
  return (
    <div className="bt-note" role="alert">
      <p>{t('home.bento.error')}</p>
      <button type="button" className="bt-btn" onClick={onRetry}>
        {t('home.retry')}
      </button>
    </div>
  )
}
