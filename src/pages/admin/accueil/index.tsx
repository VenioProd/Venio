import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { useToast } from '../../../context/ToastContext'
import { alertDialog } from '../../../components/ui/dialogs'
import { formatDate } from '../../../i18n/format'
import { PERMISSIONS, hasPermission } from '../../../lib/permissions'
import { decide, patchQueueTask, type DecisionVerdict, type QueueItem } from '../../../services/home'
import ActionQueue from './ActionQueue'
import HomeCalendar, { AgendaCard, useCalendarState, useEventDetail } from './HomeCalendar'
import Pulse from './Pulse'
import { Pinned, SinceLastVisit, WatchProjects } from './Side'
import {
  useCalendarEvents,
  useDashboard,
  useHomeQueue,
  useMediaQuery,
  useOverview,
  usePortfolio,
  useTicketStats,
} from './hooks'
import './Accueil.css'

/** Délai pendant lequel une décision reste annulable avant l'envoi. */
export const UNDO_DELAY_MS = 5000
const NOTICE_MS = 4000

type DecisionState = 'pending' | 'sending' | 'sent'
type DecisionQueue = ReadonlyMap<string, DecisionState>

let decisions: DecisionQueue = new Map()
const decisionListeners = new Set<() => void>()
const decisionErrors: string[] = []

function subscribeToDecisions(listener: () => void) {
  decisionListeners.add(listener)
  return () => decisionListeners.delete(listener)
}

function warnPendingDecision(event: BeforeUnloadEvent) {
  event.preventDefault()
  event.returnValue = true
}

function updateDecision(key: string, state?: DecisionState) {
  const next = new Map(decisions)
  if (state) next.set(key, state)
  else next.delete(key)
  decisions = next
  const awaitingSend = [...next.values()].some((value) => value === 'pending' || value === 'sending')
  if (awaitingSend) window.addEventListener('beforeunload', warnPendingDecision)
  else window.removeEventListener('beforeunload', warnPendingDecision)
  decisionListeners.forEach((listener) => listener())
  if (decisionErrors.length && ![...decisions.values()].includes('pending')) {
    for (const message of decisionErrors.splice(0)) void alertDialog(message)
  }
}

const decisionSnapshot = () => decisions

interface Notice {
  text: string
  tone: 'ok' | 'error'
}

function tomorrowNoon(): string {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 12).toISOString()
}

export default function Accueil() {
  const { user } = useAuth()
  const { t } = useI18n()
  const { showToast, removeToast } = useToast()
  // Tablette paysage (1180) et desktop : deux colonnes et grille horaire.
  const wide = useMediaQuery('(min-width: 1150px)')

  const queue = useHomeQueue()
  const overview = useOverview()
  const canProjects = hasPermission(user, PERMISSIONS.VIEW_PROJECTS)
  const canTickets = hasPermission(user, PERMISSIONS.VIEW_TICKETS)
  const canCrm = hasPermission(user, PERMISSIONS.VIEW_CRM)
  const portfolio = usePortfolio(canProjects)
  const dashboard = useDashboard()
  const [secondaryReady, setSecondaryReady] = useState(false)
  useEffect(() => {
    let timer: number
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setSecondaryReady(true), 0)
    })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [])
  const ticketStats = useTicketStats(canTickets && secondaryReady)

  const cal = useCalendarState()
  const calendar = useCalendarEvents(cal.anchor, user?.role === 'SUPER_ADMIN', secondaryReady)
  const detail = useEventDetail(!wide)

  // ─── Actions de la file ───────────────────────────────────────────────────
  const [hiddenTasks, setHidden] = useState<ReadonlySet<string>>(new Set())
  const decisionStates = useSyncExternalStore(subscribeToDecisions, decisionSnapshot)
  const decisionKey = (id: string) => `${user?._id ?? ''}:${id}`
  const hidden = new Set(hiddenTasks)
  for (const item of queue.data?.items ?? []) {
    if (decisionStates.has(decisionKey(item.id))) hidden.add(item.id)
  }
  const [notice, setNotice] = useState<Notice | null>(null)

  const hide = useCallback((id: string) => setHidden((s) => new Set(s).add(id)), [])
  const unhide = useCallback(
    (id: string) =>
      setHidden((s) => {
        const next = new Set(s)
        next.delete(id)
        return next
      }),
    [],
  )

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), NOTICE_MS)
    return () => window.clearTimeout(timer)
  }, [notice])

  const onDecide = (item: QueueItem, verdict: DecisionVerdict) => {
    const expectedUserId = user?._id
    const key = decisionKey(item.id)
    if (!expectedUserId || decisions.has(key)) return
    updateDecision(key, 'pending')
    const timer = window.setTimeout(async () => {
      removeToast(toastId)
      updateDecision(key, 'sending')
      try {
        if (await decide(item.sourceId, verdict, expectedUserId)) {
          updateDecision(key, 'sent')
        } else {
          decisionErrors.push(t('home.undo.accountChanged'))
          updateDecision(key)
        }
      } catch {
        decisionErrors.push(t('home.notice.failed', { title: item.title }))
        updateDecision(key)
      }
    }, UNDO_DELAY_MS)
    const toastId = showToast(`${verdictText[verdict]} ${item.title}`, 'success', {
      duration: UNDO_DELAY_MS,
      action: {
        label: t('home.undo.action'),
        onClick: () => {
          if (decisions.get(key) !== 'pending') return
          window.clearTimeout(timer)
          updateDecision(key)
        },
      },
    })
  }

  useEffect(() => {
    if (!queue.data) return
    const keys = new Set(queue.data.items.map((item) => `${user?._id ?? ''}:${item.id}`))
    for (const [key, state] of decisionStates) {
      if (state === 'sent' && key.startsWith(`${user?._id ?? ''}:`) && !keys.has(key)) updateDecision(key)
    }
  }, [decisionStates, queue.data, user?._id])

  const runTask = async (item: QueueItem, patch: Parameters<typeof patchQueueTask>[1], done: string) => {
    hide(item.id)
    try {
      await patchQueueTask(item, patch)
      setNotice({ text: done, tone: 'ok' })
    } catch {
      unhide(item.id)
      setNotice({ text: t('home.notice.failed', { title: item.title }), tone: 'error' })
    }
  }

  // ─── En-tête ──────────────────────────────────────────────────────────────
  const visible = (queue.data?.items ?? []).filter((it) => !hidden.has(it.id))
  const hiddenItems = (queue.data?.items ?? []).filter((it) => hidden.has(it.id))
  const total = Math.max(0, (queue.data?.counts.all ?? 0) - hiddenItems.length)
  const overdue = Math.max(0, (queue.data?.overdue ?? 0) - hiddenItems.filter((it) => it.overdue).length)
  const today = Math.max(0, (queue.data?.dueToday ?? 0) - hiddenItems.filter((it) => it.dueToday).length)
  const urgent = visible.filter((it) => it.priority === 'URGENT').length

  const hour = new Date().getHours()
  const name = user?.name?.split(' ')[0] ?? ''
  const greeting = t(hour < 12 ? 'home.header.morning' : hour < 18 ? 'home.header.afternoon' : 'home.header.evening', {
    name,
  })

  const verdictText: Record<DecisionVerdict, string> = {
    approve: t('home.undo.approve'),
    improve: t('home.undo.improve'),
    reject: t('home.undo.reject'),
  }

  return (
    <div className="home">
      <header className="hm-ph">
        <p className="hm-eyebrow">
          <i aria-hidden="true" />
          {t('home.header.eyebrow')}
        </p>
        <h1>
          <span className="hm-gt">{greeting}</span>
          {queue.data && (
            <>
              {t('home.header.separator')}
              <em>{t('home.header.waiting', { count: total })}</em>
            </>
          )}
        </h1>
        <p className="hm-sub">
          <time dateTime={new Date().toISOString().slice(0, 10)}>
            {formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}
          </time>
          {queue.data && total > 0 && (
            <>
              {' · '}
              {t('home.header.summary', { overdue, today })}
            </>
          )}
        </p>
      </header>

      {queue.data && (
        <ul className="hm-tiles" aria-label={t('home.tiles.aria')}>
          <li className="is-rose">
            <b>{urgent}</b>
            <span>{t('home.tiles.urgent', { count: urgent })}</span>
          </li>
          <li className="is-amber">
            <b>{overdue}</b>
            <span>{t('home.tiles.overdue', { count: overdue })}</span>
          </li>
          <li className="is-sky">
            <b>{today}</b>
            <span>{t('home.tiles.today', { count: today })}</span>
          </li>
        </ul>
      )}

      <div className="hm-grid">
        <div className="hm-col">
          <ActionQueue
            data={queue.data}
            loading={queue.loading}
            error={queue.error}
            onRetry={queue.reload}
            hidden={hidden}
            onDecide={onDecide}
            onComplete={(item) =>
              runTask(item, { status: 'TERMINE' }, t('home.notice.completed', { title: item.title }))
            }
            onPostpone={(item) =>
              runTask(item, { dueDate: tomorrowNoon() }, t('home.notice.postponed', { title: item.title }))
            }
          />
          <HomeCalendar
            state={cal}
            events={calendar.events}
            loading={calendar.loading}
            error={calendar.error}
            wide={wide}
            onOpen={detail.open}
          />
          <Pulse
            loading={dashboard.loading || portfolio.loading || overview.loading}
            dashboard={dashboard.data}
            dashboardError={dashboard.error}
            onRetry={dashboard.reload}
            portfolio={portfolio.data}
            tickets={ticketStats.data}
            kpis={overview.data?.kpis ?? []}
            canCrm={canCrm}
          />
          <div className="hm-two">
            <SinceLastVisit overview={overview.data} loading={overview.loading} />
            {canProjects && <WatchProjects portfolio={portfolio.data} loading={portfolio.loading} />}
          </div>
        </div>
        <aside className="hm-col hm-side" aria-label={t('home.sideAria')}>
          {wide && <AgendaCard state={cal} events={calendar.events} onOpen={detail.open} />}
          <Pinned overview={overview.data} />
        </aside>
      </div>

      {detail.node}

      {notice && (
        <div
          className={`hm-toast${notice.tone === 'error' ? ' is-error' : ''}`}
          role={notice.tone === 'error' ? 'alert' : 'status'}
        >
          <span>{notice.text}</span>
        </div>
      )}
    </div>
  )
}
