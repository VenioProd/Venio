import { Link } from 'react-router-dom'
import { ignoreRepeat } from '../../../../components/deck/ignoreRepeat'
import { useI18n } from '../../../../context/I18nContext'
import type { MessageKey } from '../../../../i18n'
import type { DecisionVerdict, QueueItem } from '../../../../services/home'

interface ActionTileProps {
  mini: boolean
  /** `null` : la file est vide. */
  item: QueueItem | null
  waiting: number
  onDecide: (item: QueueItem, verdict: DecisionVerdict) => void
  onComplete: (item: QueueItem) => void
}

/** Tuile blanche : l'action du moment, et le bouton pour la faire. */
export default function ActionTile({ mini, item, waiting, onDecide, onComplete }: ActionTileProps) {
  const { t } = useI18n()
  if (!item)
    return (
      <>
        <h2>{t('home.bento.actions.none')}</h2>
        {!mini && <p className="bt-foot">{t('home.bento.actions.noneHint')}</p>}
      </>
    )

  const kind = t(`home.queue.kind.${item.kind}` as MessageKey)
  const late = item.overdue ? t('home.bento.actions.late') : null
  const context = [item.subtitle, late].filter(Boolean).join(', ')
  return (
    <>
      <h2>{kind}</h2>
      <p className="bt-act-title bt-clamp">{item.title}</p>
      {!mini && context && <p className="bt-dim bt-act-context">{context}</p>}
      <div className="bt-actions" onKeyDown={ignoreRepeat}>
        {item.actions.includes('approve') ? (
          <>
            <button type="button" className="bt-btn bt-btn--main" onClick={() => onDecide(item, 'approve')}>
              {t('home.queue.action.approve')}
            </button>
            {!mini && (
              <button type="button" className="bt-btn" onClick={() => onDecide(item, 'reject')}>
                {t('home.queue.action.reject')}
              </button>
            )}
          </>
        ) : item.actions.includes('complete') ? (
          <button
            type="button"
            className="bt-btn bt-btn--main"
            aria-label={t('home.queue.action.completeAria', { title: item.title })}
            onClick={() => onComplete(item)}
          >
            {t('home.queue.action.complete')}
          </button>
        ) : (
          item.link && (
            <Link
              className="bt-btn bt-btn--main"
              to={item.link}
              aria-label={t('home.queue.action.openAria', { title: item.title })}
            >
              {t('home.queue.action.open')}
            </Link>
          )
        )}
        {!mini && waiting > 1 && (
          <span className="bt-dim">{t('home.bento.actions.others', { count: waiting - 1 })}</span>
        )}
      </div>
    </>
  )
}
