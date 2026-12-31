import type { ReactNode } from 'react'
import { useI18n } from '../../../../context/I18nContext'
import { formatDate } from '../../../../i18n/format'
import type { TileState } from '../../../../components/bento/layout'
import { hm, isoDay, minutesOf, sortDay, type CalEvent } from '../calendar'
import { useEventTitle } from '../HomeCalendar'

const SHOWN = 2

interface AgendaTileProps {
  state: TileState
  events: CalEvent[]
  /** Faux pendant le chargement ou une panne : la journée n'est pas forcément libre. */
  known: boolean
  greeting: string
  /** Ce qui attend dans la file ; vide tant qu'elle n'est pas chargée. */
  summary: string
  /** Calendrier complet, monté quand la tuile est agrandie. */
  calendar: ReactNode
}

/** La date en très grand, puis ce qui vient aujourd'hui. */
export default function AgendaTile({ state, events, known, greeting, summary, calendar }: AgendaTileProps) {
  const { t } = useI18n()
  const titleOf = useEventTitle()
  const now = new Date()
  const { allDay, timed } = sortDay(events.filter((event) => event.date === isoDay(now)))
  const next = timed.filter((event) => (event.end ?? event.start!) > minutesOf(now))
  const coming = [...next, ...allDay].slice(0, SHOWN)
  const weekday = formatDate(now, { weekday: 'long' })

  return (
    <>
      <h1 className="bt-huge bt-date">
        <time dateTime={isoDay(now)}>
          <span>{weekday[0]!.toUpperCase() + weekday.slice(1)}</span>{' '}
          <span className="bt-dim">{formatDate(now, { day: 'numeric', month: 'long' })}</span>
        </time>
      </h1>
      {state !== 'mini' && (
        <p className="bt-lead">
          {greeting}
          {summary && ` ${summary}`}
        </p>
      )}
      {state === 'base' && coming.length > 0 && (
        <ul className="bt-next">
          {coming.map((event) => (
            <li key={event.id}>
              <time>{event.start === undefined ? t('home.bento.agenda.today') : hm(event.start)}</time> {titleOf(event)}
            </li>
          ))}
        </ul>
      )}
      {state === 'mini' && (
        <p className="bt-foot">
          {coming[0]
            ? [coming[0].start !== undefined && hm(coming[0].start), titleOf(coming[0])].filter(Boolean).join(' ')
            : known && t('home.bento.agenda.free')}
        </p>
      )}
      {state === 'open' && <div className="bt-scroll">{calendar}</div>}
    </>
  )
}
