import { useMemo } from 'react'
import { TreasuryLine } from './tiles/TreasuryCurve'
import type { AuroreHero } from '../../../components/deck/AuroreDeck'
import type { DeckAction, DeckDomain, DeckEntry } from '../../../components/deck/types'
import { buildChart, buildLoadChart, type TreasuryChart } from '../../../components/bento/treasuryChart'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { formatDate, formatMoney, formatNumber } from '../../../i18n/format'
import { CRM_PATHS } from '../../../lib/crmNavigation'
import type { DecisionVerdict, HomeMoney, HomeQueue, OpenInvoice, QueueItem } from '../../../services/home'
import type { Lead, WorklistResponse } from '../../../types/crm.types'
import type { PortfolioItem, PortfolioOverview } from '../projects-portfolio/portfolio'
import { hm, isoDay, minutesOf, parseDay, type CalEvent } from './calendar'
import { useEventTitle } from './HomeCalendar'
import { invoicePath, otherTotals, shortAmount } from './invoices'

/** Mois passés montrés sur la molette avant aujourd'hui. */
const MONTHS = 5
const MAX_EVENTS = 12
const MAX_MARKS = 4

const euros = (value: number) => shortAmount(value)
const amountDue = ({ remainingTtc, currency }: OpenInvoice) => shortAmount(remainingTtc, currency)
const dayMonth = (date: string | Date) => formatDate(date, { day: 'numeric', month: 'long' })
const shortDay = (date: string) => formatDate(date, { day: 'numeric', month: 'short' })

interface HomeDeckInput {
  queue: HomeQueue | null
  /** Actions encore à traiter, dans l'ordre. */
  items: QueueItem[]
  total: number
  summary: string
  events: CalEvent[]
  worklist: WorklistResponse | null
  portfolio: PortfolioOverview | null
  money: HomeMoney | null
  pipeline: number | null
  /** Agenda et relances lus : sans eux, les jours à venir sembleraient vides. */
  scheduleKnown: boolean
  onDecide: (item: QueueItem, verdict: DecisionVerdict) => void
  onComplete: (item: QueueItem) => void
  onPostpone: (item: QueueItem) => void
}

export type HomeDeck = Record<
  'agenda' | 'actions' | 'vendre' | 'produire' | 'compter' | 'encaisser' | 'clients',
  Omit<DeckDomain, 'id' | 'label' | 'full' | 'status'>
>

/** Stops lus sur la molette : la fin de chaque mois récent, aujourd'hui, puis chaque rentrée attendue. */
function treasuryStops({ stops, today }: TreasuryChart, months: number): number[] {
  const monthEnds = new Map<string, number>()
  stops.slice(0, today).forEach((stop, i) => monthEnds.set(stop.date.slice(0, 7), i))
  monthEnds.delete(stops[today]!.date.slice(0, 7))
  return [...[...monthEnds.values()].slice(-months), ...stops.map((_, i) => i).slice(today)]
}

/** Mêmes données que les tuiles Bento, mises en lignes pour les accueils Platine et Aurore. */
export function useHomeDeck(input: HomeDeckInput): { deck: HomeDeck; hero: AuroreHero | null } {
  const { t } = useI18n()
  const titleOf = useEventTitle()
  const { items, total, summary, events, worklist, portfolio, money } = input
  const treasury = money?.treasury ?? null
  const chart = useMemo(() => (treasury ? buildChart(treasury) : null), [treasury])
  const now = new Date()
  const today = isoDay(now)
  const rank = (index: number, count: number) => `${index + 1}/${count}`

  const queueActions = (item: QueueItem): DeckAction[] => {
    const can = (action: QueueItem['actions'][number]) => item.actions.includes(action)
    const verdict = (id: DecisionVerdict): DeckAction => ({
      label: t(`home.queue.action.${id}`),
      onClick: () => input.onDecide(item, id),
    })
    const list: DeckAction[] = (['approve', 'improve', 'reject'] as const).filter(can).map(verdict)
    if (can('complete'))
      list.push({
        label: t('home.queue.action.complete'),
        ariaLabel: t('home.queue.action.completeAria', { title: item.title }),
        onClick: () => input.onComplete(item),
      })
    if (can('postpone'))
      list.push({
        label: t('home.deck.tomorrow'),
        ariaLabel: t('home.queue.action.postponeAria', { title: item.title }),
        onClick: () => input.onPostpone(item),
      })
    if (item.link)
      list.push({
        label: t('home.queue.action.open'),
        ariaLabel: t('home.queue.action.openAria', { title: item.title }),
        to: item.link,
      })
    return list
  }
  const queueEntry = (item: QueueItem, index: number, all: QueueItem[]): DeckEntry => ({
    id: item.id,
    title: item.title,
    detail: item.subtitle,
    value: item.overdue ? t('home.bento.actions.late') : item.dueAt ? shortDay(item.dueAt) : null,
    tone: item.overdue ? 'late' : item.kind === 'decision' ? 'review' : 'today',
    hub: rank(index, all.length),
    hubNote: t(`home.queue.kind.${item.kind}` as MessageKey),
    actions: queueActions(item),
  })

  const coming = events
    .filter(
      (event) => event.date > today || (event.date === today && (event.end ?? event.start ?? 1440) > minutesOf(now)),
    )
    .sort((a, b) => a.date.localeCompare(b.date) || (a.start ?? -1) - (b.start ?? -1))
    .slice(0, MAX_EVENTS)
  const eventEntry = (event: CalEvent): DeckEntry => {
    const day = event.date === today ? t('home.bento.agenda.today') : dayMonth(parseDay(event.date))
    const time = event.start === undefined ? null : hm(event.start)
    return {
      id: event.id,
      title: titleOf(event),
      detail: [event.sub, event.location, event.who].filter(Boolean).join(', '),
      value:
        event.date === today ? (time ?? day) : formatDate(parseDay(event.date), { weekday: 'short', day: 'numeric' }),
      tone: event.late ? 'late' : event.date === today ? 'today' : 'later',
      hub: time ?? formatDate(parseDay(event.date), { day: 'numeric', month: 'short' }),
      hubNote: day,
      actions: event.link ? [{ label: t('home.queue.action.open'), to: event.link }] : [],
    }
  }

  const leads = (['overdue', 'today', 'upcoming'] as const).flatMap((group) =>
    (worklist?.groups[group] ?? []).map((lead) => ({ lead, group })),
  )
  const leadEntry = (
    { lead, group }: { lead: Lead; group: 'overdue' | 'today' | 'upcoming' },
    i: number,
  ): DeckEntry => ({
    id: lead._id,
    title: lead.company || lead.contactName || '',
    detail: [lead.nextActionLabel, lead.contactName, lead.contactPhone].filter(Boolean).join(', '),
    value: lead.nextActionAt ? shortDay(lead.nextActionAt) : null,
    tone: group === 'overdue' ? 'late' : group === 'today' ? 'today' : 'later',
    hub: rank(i, leads.length),
    hubNote: t(`home.bento.sales.group.${group}`),
    actions: [{ label: t('home.bento.sales.openLead'), to: CRM_PATHS.lead(lead._id) }],
  })

  const projects = (portfolio?.items ?? []).filter((p) => p.status !== 'TERMINE').sort((a, b) => b.urgency - a.urgency)
  const projectEntry = (project: PortfolioItem): DeckEntry => {
    const late = project.overdueDays > 0
    const days = late ? project.overdueDays : project.daysToDue
    return {
      id: project._id,
      title: project.name,
      detail: [
        project.client?.name,
        project.endDate && t('home.bento.projects.delivery', { date: dayMonth(project.endDate) }),
      ]
        .filter(Boolean)
        .join(', '),
      value: `${project.progress} %`,
      tone: late ? 'late' : 'today',
      progress: project.progress,
      hub: days === null ? `${project.progress} %` : t('home.deck.days', { count: days }),
      hubNote: late
        ? t('home.deck.late')
        : days === null
          ? t('home.bento.projects.noDate')
          : t('home.deck.beforeDelivery'),
      actions: [{ label: t('home.bento.projects.openOne'), to: `/admin/projets/${project._id}` }],
    }
  }

  const balances = chart ? treasuryStops(chart, MONTHS) : []
  const balanceTitle = (index: number) => {
    const stop = chart!.stops[index]!
    if (index === chart!.today) return t('home.bento.bank.now')
    return t(stop.forecast ? 'home.bento.bank.expectedOn' : 'home.bento.bank.on', { date: dayMonth(stop.date) })
  }
  const balanceEntry = (index: number): DeckEntry => {
    const stop = chart!.stops[index]!
    const income = treasury!.receipts.find((receipt) => receipt.month === stop.date.slice(0, 7))
    const expected = stop.receipts ?? []
    return {
      id: String(index),
      title: balanceTitle(index),
      detail: stop.forecast
        ? expected.map((receipt) => `${receipt.label}, ${formatMoney(receipt.amount)}`).join(' ; ')
        : income && t('home.deck.income', { amount: euros(income.amount) }),
      value: euros(stop.balance),
      tone: stop.forecast ? 'review' : 'today',
      hub: euros(stop.balance),
      hubNote: t(stop.forecast ? 'home.deck.expected' : 'home.deck.inBank'),
      actions: [
        { label: t('home.bento.bank.open'), to: '/admin/comptabilite' },
        { label: t('home.bento.bank.vat'), to: '/admin/comptabilite/tva' },
      ],
    }
  }

  const invoices = money?.receivables?.invoices ?? []
  const requests = items.filter((item) => item.kind === 'request')
  const requestEntry = (item: QueueItem, i: number, all: QueueItem[]): DeckEntry => ({
    ...queueEntry(item, i, all),
    title: item.subtitle ?? item.title,
    detail: item.subtitle ? item.title : null,
    value: item.createdAt ? shortDay(item.createdAt) : null,
  })

  const deck: HomeDeck = {
    actions: {
      word: t('home.deck.word.actions'),
      summary,
      entries: items.map(queueEntry),
      empty: t('home.bento.actions.noneHint'),
    },
    agenda: {
      word: t('home.bento.agenda.title'),
      entries: coming.map(eventEntry),
      empty: t('home.deck.noEvent'),
    },
    vendre: {
      word: t('home.deck.word.vendre'),
      summary:
        input.pipeline === null ? undefined : t('home.bento.sales.pipeline', { amount: euros(input.pipeline) }) + '.',
      entries: leads.map(leadEntry),
      empty: t('home.bento.sales.empty'),
      links: [{ label: t('home.bento.sales.pipelineLink'), to: CRM_PATHS.pipeline }],
    },
    produire: {
      word: t('home.bento.projects.title'),
      summary: portfolio
        ? `${portfolio.pulse.late ? t('home.bento.projects.lateCount', { count: portfolio.pulse.late }) : t('home.bento.projects.onTrack')}.`
        : undefined,
      entries: projects.map(projectEntry),
      empty: t('home.bento.projects.empty'),
      links: [{ label: t('home.bento.projects.all'), to: '/admin/projets/clients' }],
    },
    compter: {
      word: t('home.deck.word.compter'),
      entries: balances.map(balanceEntry),
      initial: chart ? balances.indexOf(chart.today) : 0,
      empty: t('home.bento.bank.noMovement'),
      chart: (index) =>
        chart &&
        balances[index] !== undefined && (
          <div className="pt-courbe">
            <TreasuryLine chart={chart} cursor={chart.stops[balances[index]!]!.x} />
          </div>
        ),
    },
    encaisser: {
      word: t('home.bento.owed.title'),
      summary: money?.receivables
        ? `${t('home.deck.owedTotal', {
            amount: [euros(money.receivables.total), otherTotals(money.receivables)].filter(Boolean).join(', '),
          })}.`
        : undefined,
      entries: invoices.map((invoice) => ({
        id: invoice.id,
        title: invoice.clientName ?? invoice.number,
        detail: [
          invoice.clientName && invoice.number,
          invoice.dueAt
            ? invoice.overdue
              ? t('home.bento.owed.lateSince', { date: dayMonth(invoice.dueAt), count: invoice.daysLate })
              : t('home.bento.owed.dueOn', { date: dayMonth(invoice.dueAt) })
            : t('home.bento.owed.noDate'),
        ]
          .filter(Boolean)
          .join(', '),
        value: amountDue(invoice),
        tone: invoice.overdue ? ('late' as const) : ('today' as const),
        hub: amountDue(invoice),
        hubNote: invoice.overdue ? t('home.bento.actions.late') : t('home.deck.toCome'),
        actions: [{ label: t('home.deck.openInvoice'), to: invoicePath(invoice) }],
      })),
      empty: t('home.bento.owed.none'),
    },
    clients: {
      word: t('home.bento.clients.short'),
      entries: requests.map(requestEntry),
      empty: t('home.bento.clients.empty'),
      links: [{ label: t('home.bento.clients.all'), to: '/admin/demandes' }],
    },
  }

  // La file s'arrête à aujourd'hui ; la suite vient de l'agenda et des relances.
  const dueDates = [
    ...items.flatMap((item) => (item.dueAt ? [item.dueAt] : [])),
    ...events
      // Les décisions sont déjà dans la file.
      .filter((event) => event.date > today && event.kind !== 'decision')
      .map((event) => parseDay(event.date).toISOString()),
    ...(worklist?.groups.upcoming ?? []).flatMap((lead) => (lead.nextActionAt ? [lead.nextActionAt] : [])),
  ]
  const loadKey = dueDates.join()
  // La journée suffit comme repère : l'heure ne doit pas redessiner le rideau.
  const load = useMemo(
    () => (chart ? null : buildLoadChart(loadKey ? loadKey.split(',') : [], parseDay(today))),
    [chart, loadKey, today],
  )

  const receipts = treasury?.expected?.receipts
  const hero: AuroreHero | null =
    chart && treasury
      ? {
          chart,
          label: t('home.bento.bank.read'),
          heading: balanceTitle,
          figure: (index) => euros(chart.stops[index]!.balance),
          note: receipts?.length
            ? t('home.bento.bank.forecast', {
                amount: euros(chart.stops[chart.stops.length - 1]!.balance),
                date: dayMonth(receipts[receipts.length - 1]!.date),
              })
            : t(receipts ? 'home.bento.bank.noForecast' : 'home.bento.bank.hiddenForecast'),
          marks: chart.stops
            .filter((stop) => stop.receipts)
            .slice(0, MAX_MARKS)
            .map((stop) => ({
              x: stop.x,
              title: stop.receipts!.map((receipt) => receipt.label).join(', '),
              detail: `+ ${euros(stop.receipts!.reduce((sum, receipt) => sum + receipt.amount, 0))}`,
            })),
          axis: [
            ...treasuryStops(chart, chart.stops.length)
              // Une étiquette collée au bord serait coupée.
              .filter((index) => index < chart.today && chart.stops[index]!.x > 0.03)
              .map((index) => ({
                x: chart.stops[index]!.x,
                text: formatDate(chart.stops[index]!.date, { month: 'long' }),
              })),
            { x: chart.stops[chart.today]!.x, text: t('home.bento.agenda.today') },
          ],
        }
      : load && input.queue && input.scheduleKnown
        ? {
            chart: load,
            label: t('home.deck.readLoad'),
            heading: (index) =>
              index === load.today
                ? t('home.deck.waiting')
                : t('home.deck.dueOn', { date: dayMonth(load.stops[index]!.date) }),
            figure: (index) => formatNumber(index === load.today ? total : load.stops[index]!.balance),
            note: summary,
            marks: [],
            axis: load.stops
              .map((stop, i) => ({
                x: stop.x,
                text: i === load.today ? t('home.bento.agenda.today') : shortDay(stop.date),
              }))
              .filter((_, i) => i % 7 === 0),
          }
        : null

  return { deck, hero }
}
