import { useCallback, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import BentoList from '../../../../components/bento/BentoList'
import TileStatus from '../../../../components/bento/TileStatus'
import type { TileState } from '../../../../components/bento/layout'
import { useI18n } from '../../../../context/I18nContext'
import { getAdminChangeRequest, replyAsAdmin } from '../../../../services/changeRequests'
import type { QueueItem } from '../../../../services/home'
import type { AdminChangeRequest } from '../../../../types/changeRequest.types'
import { useLoad, type TicketStats } from '../hooks'
import { ago } from '../timeText'

const SHOWN = 2

/** Demande lue et réponse au client, sans quitter l'accueil. */
function RequestThread({ item, canReply }: { item: QueueItem; canReply: boolean }) {
  const { t } = useI18n()
  const load = useCallback(() => getAdminChangeRequest(item.sourceId), [item.sourceId])
  const { data, error, reload } = useLoad(load)
  const [updated, setUpdated] = useState<AdminChangeRequest | null>(null)
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const request = updated ?? data?.changeRequest
  if (!request) return <TileStatus error={error} onRetry={reload} />

  const send = async (event: FormEvent) => {
    event.preventDefault()
    const text = message.trim()
    if (!text || sending) return
    setSending(true)
    setFailed(false)
    try {
      setUpdated((await replyAsAdmin(item.sourceId, text)).changeRequest)
      // Ce qui a été écrit pendant l'envoi reste dans le champ.
      setMessage((draft) => (draft.startsWith(message) ? draft.slice(message.length).trimStart() : draft))
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }
  const now = new Date()

  return (
    <article className="bt-thread">
      <h3>{request.title}</h3>
      <div className="bt-scroll">
        <p className="bt-quote">{request.description}</p>
        <p className="bt-dim">
          {request.createdByName}, {ago(t, request.createdAt, now)}
        </p>
        {request.replies.map((reply) => (
          <div key={reply._id} className="bt-reply">
            <p>{reply.message}</p>
            <p className="bt-dim">
              {reply.authorName}, {ago(t, reply.createdAt, now)}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={send}>
        {canReply && (
          <textarea
            rows={2}
            value={message}
            aria-label={t('home.bento.clients.reply')}
            placeholder={t('home.bento.clients.replyHint')}
            onChange={(event) => setMessage(event.target.value)}
          />
        )}
        {failed && (
          <p className="bt-alert" role="alert">
            {t('home.bento.clients.failed')}
          </p>
        )}
        <div className="bt-actions">
          {canReply && (
            <button type="submit" className="bt-btn bt-btn--main" disabled={!message.trim() || sending}>
              {t(sending ? 'home.bento.clients.sending' : 'home.bento.clients.send')}
            </button>
          )}
          <Link className="bt-btn" to={`/admin/demandes-clients/${item.sourceId}`}>
            {t('home.bento.clients.openOne')}
          </Link>
        </div>
      </form>
    </article>
  )
}

interface RequestsTileProps {
  state: TileState
  requests: QueueItem[]
  tickets: TicketStats | null
  canReply: boolean
}

/** Demandes des clients qui attendent une réponse de l'équipe. */
export default function RequestsTile({ state, requests, tickets, canReply }: RequestsTileProps) {
  const { t } = useI18n()
  const [picked, setPicked] = useState<string | null>(null)
  const now = new Date()
  const current = requests.find((item) => item.id === picked) ?? requests[0]
  const title = t('home.bento.clients.title')

  if (state === 'mini')
    return (
      <>
        <h2>{t('home.bento.clients.short')}</h2>
        <p className="bt-huge bt-figure">{requests.length}</p>
        <p className="bt-foot">
          {requests
            .slice(0, 3)
            .map((item) => item.subtitle ?? item.title)
            .join(', ') || t('home.bento.clients.empty')}
        </p>
      </>
    )
  const rows = requests.map((item) => ({
    id: item.id,
    title: item.subtitle ?? item.title,
    detail: item.subtitle ? item.title : null,
    value: ago(t, item.createdAt, now),
    tone: 'sky' as const,
  }))
  if (state === 'base')
    return (
      <>
        <h2>{title}</h2>
        {requests.length ? (
          <div className="bt-foot">
            <BentoList rows={rows.slice(0, SHOWN).map((row, i) => ({ ...row, to: requests[i]!.link ?? undefined }))} />
          </div>
        ) : (
          <p className="bt-foot">{t('home.bento.clients.empty')}</p>
        )}
      </>
    )
  return (
    <>
      <h2>{title}</h2>
      {current ? (
        <div className="bt-inbox">
          <div className="bt-scroll">
            <BentoList
              label={title}
              rows={rows.map((row) => ({
                ...row,
                onSelect: () => setPicked(row.id),
                selected: row.id === current.id,
              }))}
            />
          </div>
          <RequestThread key={current.id} item={current} canReply={canReply} />
        </div>
      ) : (
        <p className="bt-note">{t('home.bento.clients.empty')}</p>
      )}
      <div className="bt-actions bt-actions--split">
        <Link className="bt-btn" to="/admin/demandes">
          {t('home.bento.clients.all')}
        </Link>
        {!!tickets && tickets.open + tickets.inProgress > 0 && (
          <Link className="bt-dim" to="/admin/demandes/equipe">
            {t('home.bento.clients.tickets', { count: tickets.open + tickets.inProgress })}
          </Link>
        )}
      </div>
    </>
  )
}
