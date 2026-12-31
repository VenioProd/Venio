import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import BentoTile from '../../../components/bento/BentoTile'
import TileStatus from '../../../components/bento/TileStatus'
import { TILE_IDS, layoutTiles, type TileId, type TileState } from '../../../components/bento/layout'
import AuroreDeck from '../../../components/deck/AuroreDeck'
import PlatineDeck from '../../../components/deck/PlatineDeck'
import type { DeckDomain } from '../../../components/deck/types'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { useTheme } from '../../../context/ThemeContext'
import { useToast } from '../../../context/ToastContext'
import { alertDialog } from '../../../components/ui/dialogs'
import { translate } from '../../../i18n'
import { PERMISSIONS, hasPermission } from '../../../lib/permissions'
import {
  decide,
  patchQueueTask,
  readUnloadVerdicts,
  storeUnloadVerdicts,
  type DecisionVerdict,
  type PendingVerdict,
  type QueueItem,
  type QueueKind,
} from '../../../services/home'
import { fetchWindow } from './calendar'
import ActionQueue from './ActionQueue'
import HomeCalendar, { useCalendarState, useEventDetail } from './HomeCalendar'
import Pulse from './Pulse'
import { Pinned, SinceLastVisit } from './Side'
import {
  useCalendarEvents,
  useDashboard,
  useHomeMoney,
  useHomeQueue,
  useOverview,
  usePortfolio,
  useTicketStats,
  useWorklist,
  type Loadable,
} from './hooks'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { useHomeDeck } from './useHomeDeck'
import ActionTile from './tiles/ActionTile'
import AgendaTile from './tiles/AgendaTile'
import ProjectsTile from './tiles/ProjectsTile'
import ReceivablesTile from './tiles/ReceivablesTile'
import RequestsTile from './tiles/RequestsTile'
import SalesTile from './tiles/SalesTile'
import TreasuryTile from './tiles/TreasuryTile'
import '../../../components/bento/bento.css'
import './Accueil.css'

/** Délai pendant lequel une décision reste annulable avant l'envoi. */
export const UNDO_DELAY_MS = 5000
export const DOUBLE_CLICK_MS = 600
const NOTICE_MS = 4000

type DecisionState = 'pending' | 'sending' | 'sent'
type DecisionQueue = ReadonlyMap<string, DecisionState>

const pendingVerdicts = new Map<string, { submission: PendingVerdict; timer: number }>()
let leaving = false

function flushPendingVerdicts() {
  leaving = true
  const unsent = readUnloadVerdicts()
  for (const [key, { submission, timer }] of pendingVerdicts) {
    window.clearTimeout(timer)
    unsent[key] = submission
  }
  storeUnloadVerdicts(unsent)
  for (const [key, { submission }] of pendingVerdicts) {
    void decide(submission.decisionId, submission.verdict, submission.expectedUserId, true).then(
      () => {
        clearUnloadVerdict(key)
        pendingVerdicts.delete(key)
        updateDecision(key, 'sent')
      },
      () => {
        if (!leaving) void sendVerdict(key, submission)
      },
    )
  }
}

function clearUnloadVerdict(key: string) {
  const unsent = readUnloadVerdicts()
  delete unsent[key]
  storeUnloadVerdicts(unsent)
}

async function sendVerdict(key: string, submission: PendingVerdict) {
  updateDecision(key, 'sending')
  try {
    if (await decide(submission.decisionId, submission.verdict, submission.expectedUserId)) {
      updateDecision(key, 'sent')
    } else if (!leaving) {
      decisionErrors.push(translate('home.undo.accountChanged'))
      updateDecision(key)
    }
  } catch {
    if (!leaving) {
      decisionErrors.push(translate('home.notice.failed', { title: submission.title }))
      updateDecision(key)
    }
  } finally {
    if (!leaving || decisions.get(key) === 'sent') {
      clearUnloadVerdict(key)
      pendingVerdicts.delete(key)
    }
  }
}

function restoreUnloadVerdicts() {
  const returning = leaving
  leaving = false
  for (const [key, submission] of Object.entries(readUnloadVerdicts())) {
    if (!returning && decisions.get(key) === 'sending') continue
    void sendVerdict(key, submission)
  }
}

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
  if (awaitingSend) {
    window.addEventListener('beforeunload', warnPendingDecision)
    window.addEventListener('pagehide', flushPendingVerdicts)
    window.addEventListener('pageshow', restoreUnloadVerdicts)
  } else {
    window.removeEventListener('beforeunload', warnPendingDecision)
    window.removeEventListener('pagehide', flushPendingVerdicts)
    window.removeEventListener('pageshow', restoreUnloadVerdicts)
  }
  decisionListeners.forEach((listener) => listener())
  if (decisionErrors.length && ![...decisions.values()].includes('pending')) {
    for (const message of decisionErrors.splice(0)) void alertDialog(message)
  }
}

const decisionSnapshot = () => decisions

/** Tuile agrandie → actions de la file à proposer d'abord dans la tuile blanche. */
const DOMAIN_KINDS: Partial<Record<TileId, QueueKind[]>> = {
  vendre: ['crm'],
  produire: ['task', 'dev'],
  clients: ['request', 'ticket'],
}
const VIEW_PARAM = 'vue'
/** Accueils Platine et Aurore : l'action du moment d'abord. */
const DECK_ORDER: TileId[] = ['actions', 'agenda', 'vendre', 'produire', 'compter', 'encaisser', 'clients', 'reperes']
/** Thème Platine : vue complète du domaine au lieu de la molette. */
const FULL_PARAM = 'plein'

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
  const { style } = useTheme()
  const { showToast, removeToast } = useToast()
  const [params, setParams] = useSearchParams()
  // La grille horaire demande la largeur d'une tuile agrandie sur ordinateur.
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
  const canBill = hasPermission(user, PERMISSIONS.VIEW_BILLING)
  const canAccount = hasPermission(user, PERMISSIONS.VIEW_ACCOUNTING)
  const canRequests = hasPermission(user, PERMISSIONS.VIEW_CHANGE_REQUESTS)
  const money = useHomeMoney(canBill || canAccount)
  const worklist = useWorklist(canCrm && secondaryReady)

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

  // Un élément traité laisse sa place au suivant : le second clic d'un double-clic ne doit rien toucher.
  const lastClick = useRef<{ target: EventTarget; x: number; y: number } | null>(null)
  const treated = useRef<{ at: number; click: typeof lastClick.current } | null>(null)
  const markTreated = () => {
    treated.current = { at: Date.now(), click: lastClick.current }
  }
  const ignoreDoubleClick = (event: MouseEvent) => {
    const { target, clientX: x, clientY: y, detail } = event
    const done = treated.current
    // Un clic ou une touche ailleurs est voulu : seul le même endroit, juste après, est un double-clic.
    const samePlace =
      done?.click &&
      (target === done.click.target || (detail > 0 && Math.hypot(x - done.click.x, y - done.click.y) < 24))
    // `detail` compte les clics rapprochés selon le réglage du système, parfois plus lent que le délai.
    if (done && (detail > 1 || (samePlace && Date.now() - done.at < DOUBLE_CLICK_MS))) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    treated.current = null
    lastClick.current = { target, x, y }
  }

  const onDecide = (item: QueueItem, verdict: DecisionVerdict) => {
    const expectedUserId = user?._id
    const key = decisionKey(item.id)
    if (!expectedUserId || decisions.has(key)) return
    markTreated()
    const submission = { decisionId: item.sourceId, verdict, expectedUserId, title: item.title }
    const timer = window.setTimeout(() => {
      removeToast(toastId)
      void sendVerdict(key, submission)
    }, UNDO_DELAY_MS)
    pendingVerdicts.set(key, { submission, timer })
    updateDecision(key, 'pending')
    const toastId = showToast(`${verdictText[verdict]} ${item.title}`, 'success', {
      duration: UNDO_DELAY_MS,
      action: {
        label: t('home.undo.action'),
        onClick: () => {
          if (decisions.get(key) !== 'pending') return
          window.clearTimeout(timer)
          pendingVerdicts.delete(key)
          updateDecision(key)
        },
      },
    })
  }

  useEffect(() => {
    if (user?._id) restoreUnloadVerdicts()
  }, [user?._id])

  useEffect(() => {
    if (!queue.data) return
    const keys = new Set(queue.data.items.map((item) => `${user?._id ?? ''}:${item.id}`))
    for (const [key, state] of decisionStates) {
      if (state === 'sent' && key.startsWith(`${user?._id ?? ''}:`) && !keys.has(key)) updateDecision(key)
    }
  }, [decisionStates, queue.data, user?._id])

  const runTask = async (item: QueueItem, patch: Parameters<typeof patchQueueTask>[1], done: string) => {
    markTreated()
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

  // ─── Tuiles ───────────────────────────────────────────────────────────────
  const allowed: Record<TileId, boolean> = {
    agenda: true,
    actions: true,
    encaisser: canBill,
    compter: canAccount,
    vendre: canCrm,
    produire: canProjects,
    clients: canRequests,
    // Repères du rôle : seulement si un domaine manque, sinon chaque chiffre est déjà dans sa tuile.
    reperes: !(canAccount && canCrm && canProjects && canRequests),
  }
  const ids = TILE_IDS.filter((id) => allowed[id])
  const view = params.get(VIEW_PARAM) as TileId | null
  const open = view && ids.includes(view) ? view : null
  const slots = layoutTiles(ids, open)
  const show = (id: TileId | null) =>
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (id) next.set(VIEW_PARAM, id)
      else next.delete(VIEW_PARAM)
      return next
    })

  const labels: Record<TileId, string> = {
    agenda: t('home.bento.agenda.title'),
    actions: t('home.bento.actions.title'),
    encaisser: t('home.bento.owed.title'),
    compter: t('home.bento.bank.title'),
    vendre: t('home.bento.sales.title'),
    produire: t('home.bento.projects.title'),
    clients: t('home.bento.clients.title'),
    reperes: t('home.pulse.title'),
  }
  /** Contenu d'une tuile, ou son état de chargement. */
  const withData = <T,>(
    id: TileId,
    source: Loadable<unknown>,
    data: T | null | undefined,
    render: (data: T) => ReactNode,
  ) =>
    data ? (
      render(data)
    ) : (
      <>
        <h2>{labels[id]}</h2>
        <TileStatus error={source.error} onRetry={source.reload} />
      </>
    )

  const onComplete = (item: QueueItem) =>
    void runTask(item, { status: 'TERMINE' }, t('home.notice.completed', { title: item.title }))
  const onPostpone = (item: QueueItem) =>
    void runTask(item, { dueDate: tomorrowNoon() }, t('home.notice.postponed', { title: item.title }))
  const domainKinds = open ? DOMAIN_KINDS[open] : undefined
  const topItem = visible.find((item) => domainKinds?.includes(item.kind)) ?? visible[0] ?? null
  const summary = queue.data
    ? total
      ? `${t('home.header.waiting', { count: total })}, ${t('home.header.summary', { overdue, today })}.`
      : t('home.queue.allClear')
    : ''

  // Un autre mois peut être chargé, ou une source manquer : ne pas en déduire que rien n'est prévu.
  const now = new Date()
  const loaded = fetchWindow(cal.anchor)
  const calendarKnown = !calendar.loading && !calendar.error && loaded.start <= now && now < loaded.end
  const contents: Record<TileId, (state: TileState) => ReactNode> = {
    agenda: (state) => (
      <AgendaTile
        state={state}
        events={calendar.events}
        known={calendarKnown}
        greeting={`${greeting}.`}
        summary={summary}
        calendar={
          <HomeCalendar
            state={cal}
            events={calendar.events}
            loading={calendar.loading}
            error={calendar.error}
            wide={wide}
            onOpen={detail.open}
          />
        }
      />
    ),
    actions: (state) =>
      state === 'open' ? (
        <div className="bt-scroll">
          <ActionQueue
            data={queue.data}
            loading={queue.loading}
            error={queue.error}
            onRetry={queue.reload}
            hidden={hidden}
            onDecide={onDecide}
            onComplete={onComplete}
            onPostpone={onPostpone}
          />
          <SinceLastVisit overview={overview.data} loading={overview.loading} />
          <Pinned overview={overview.data} />
        </div>
      ) : (
        withData('actions', queue, queue.data, () => (
          <ActionTile
            mini={state === 'mini'}
            item={topItem}
            waiting={total}
            onDecide={onDecide}
            onComplete={onComplete}
          />
        ))
      ),
    encaisser: (state) =>
      withData('encaisser', money, money.data?.receivables, (data) => <ReceivablesTile state={state} data={data} />),
    compter: (state) =>
      withData('compter', money, money.data?.treasury, (data) => <TreasuryTile state={state} data={data} />),
    vendre: (state) =>
      withData('vendre', worklist, worklist.data, (data) => (
        <SalesTile
          state={state}
          data={data}
          pipeline={dashboard.data?.pipelineValue ?? null}
          canCall={hasPermission(user, PERMISSIONS.MANAGE_CRM)}
          onOpen={() => show('vendre')}
        />
      )),
    produire: (state) =>
      withData('produire', portfolio, portfolio.data, (data) => <ProjectsTile state={state} data={data} />),
    clients: (state) =>
      withData('clients', queue, queue.data, () => (
        <RequestsTile
          state={state}
          requests={visible.filter((item) => item.kind === 'request')}
          tickets={ticketStats.data}
          canReply={hasPermission(user, PERMISSIONS.MANAGE_CHANGE_REQUESTS)}
        />
      )),
    reperes: () => (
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
    ),
  }
  const toneOf = (id: TileId, state: TileState) => {
    if (id === 'agenda') return state === 'open' ? 'plain' : 'bare'
    // La file complète garde ses étiquettes de couleur, illisibles sur fond blanc.
    if (id === 'actions') return state === 'open' ? 'plain' : 'act'
    return id === 'encaisser' ? 'sky' : 'plain'
  }

  const { deck, hero } = useHomeDeck({
    queue: queue.data,
    items: visible,
    total,
    summary,
    events: calendar.events,
    worklist: worklist.data,
    portfolio: portfolio.data,
    money: money.data,
    pipeline: dashboard.data?.pipelineValue ?? null,
    scheduleKnown: calendarKnown && (!canCrm || !!worklist.data),
    onDecide,
    onComplete,
    onPostpone,
  })
  const sources: Partial<Record<TileId, { data: unknown; error: boolean; reload: () => void }>> = {
    actions: queue,
    agenda: { ...calendar, data: calendar.events.length || calendarKnown },
    clients: queue,
    vendre: worklist,
    produire: portfolio,
    compter: { ...money, data: money.data?.treasury },
    encaisser: { ...money, data: money.data?.receivables },
  }
  const domains = DECK_ORDER.filter((id) => allowed[id]).map((id): DeckDomain => {
    const source = sources[id]
    const full = contents[id]('open')
    if (id === 'reperes')
      return { id, label: labels[id], word: labels[id], entries: [], empty: t('home.deck.openPulse'), full }
    return {
      id,
      label: labels[id],
      ...deck[id],
      status: source && !source.data ? <TileStatus error={source.error} onRetry={source.reload} /> : undefined,
      full,
    }
  })
  /** Tourner la molette ne remplit pas l'historique ; ouvrir une vue complète, si. */
  const showDeck = (id: string, full: boolean) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (id === 'actions') next.delete(VIEW_PARAM)
        else next.set(VIEW_PARAM, id)
        if (full) next.set(FULL_PARAM, '1')
        else next.delete(FULL_PARAM)
        return next
      },
      { replace: !full },
    )

  const bento = (
    <div className="bt-grid" data-open={open ?? undefined}>
      {ids.map((id) => {
        const slot = slots[id]
        if (!slot) return null
        return (
          <BentoTile
            key={id}
            label={labels[id]}
            slot={slot}
            tone={toneOf(id, slot.state)}
            onToggle={id === 'reperes' ? undefined : () => show(open === id ? null : id)}
          >
            {contents[id](slot.state)}
          </BentoTile>
        )
      })}
    </div>
  )

  return (
    <div className="home" onClickCapture={ignoreDoubleClick}>
      {style === 'platine' ? (
        <PlatineDeck
          domains={domains}
          current={open ?? 'actions'}
          full={params.has(FULL_PARAM)}
          onDomain={(id) => showDeck(id, false)}
          onFull={(full) => showDeck(open ?? 'actions', full)}
        />
      ) : style === 'aurore' ? (
        <AuroreDeck
          hero={hero}
          title={`${greeting}.`}
          domains={domains.filter((domain) => domain.id !== 'compter' || !hero || open === 'compter')}
          next={deck.actions.entries[0] ?? null}
          opened={open}
          onOpen={(id) => show(id as TileId | null)}
        />
      ) : (
        bento
      )}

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
