import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import AuroreDeck, { type AuroreHero } from '../../components/deck/AuroreDeck'
import PlatineDeck from '../../components/deck/PlatineDeck'
import BentoList from '../../components/bento/BentoList'
import type { DeckAction, DeckDomain, DeckEntry } from '../../components/deck/types'
import { buildProgressChart } from '../../components/bento/treasuryChart'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import type { PortalStyle } from '../../context/ThemeContext'
import type { MessageKey } from '../../i18n'
import { formatDate, formatMoney, formatPercent } from '../../i18n/format'
import { listChangeRequests } from '../../services/changeRequests'
import type { ClientProject } from '../../types/project.types'
import ClientBlockState from './ClientBlockState'
import DashboardProjects from './DashboardProjects'
import { ACTIVE_CLIENT_STATUSES, CLIENT_STATUS_CONFIG } from './changeRequestStatus'
import { actionText, daysToDelivery, loadActions, loadDocuments, loadProjects, shortMoney } from './dashboardData'
import { useClientResource } from './useClientResource'

const dayMonth = (date?: string | null) => formatDate(date, { day: 'numeric', month: 'long' })
const shortDay = (date?: string | null) => formatDate(date, { day: 'numeric', month: 'short' })

/** Accueil de l'espace client dans les thèmes Platine et Aurore : mêmes données que les tuiles Bento. */
export default function DashboardDeck({ style }: { style: Exclude<PortalStyle, 'bento'> }) {
  const { t } = useI18n()
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const actions = useClientResource(loadActions)
  const projects = useClientResource(loadProjects)
  const requests = useClientResource(listChangeRequests)
  const documents = useClientResource(loadDocuments)

  const now = projects.data?.checkedAt ?? 0
  const items = actions.data?.items ?? []
  const text = actionText(t, actions.data?.checkedAt ?? 0)
  const newRequest: DeckAction = { label: t('client.crList.newRequest'), to: '/espace-client/demandes/nouvelle' }

  const todo = items.map((item, i): DeckEntry => {
    const late = text.isOverdue(item)
    return {
      id: item.link + i,
      title: item.title,
      detail: text.describe(item),
      value: item.dueAt ? shortDay(item.dueAt) : null,
      tone: late ? 'late' : 'today',
      hub: `${i + 1}/${items.length}`,
      hubNote: item.project?.name,
      actions: [{ label: text.labelOf(item), ariaLabel: `${text.labelOf(item)} : ${item.title}`, to: item.link }],
    }
  })

  const projectEntry = (project: ClientProject): DeckEntry => {
    const url = `/espace-client/projets/${project._id}`
    const days = daysToDelivery(project, now)
    const progress = project.clientProgress
    const list: DeckAction[] = [
      { label: t('home.bento.projects.openOne'), to: url },
      { label: t('client.project.tabMessages'), to: `${url}?tab=messages` },
      { label: t('client.project.tabDocuments'), to: `${url}?tab=documents` },
    ]
    if (project.capabilities.canViewBilling)
      list.push({ label: t('client.dashboard.billingLink'), to: `${url}/facturation` })
    const percent = progress === null ? null : formatPercent(progress / 100)
    return {
      id: project._id,
      title: project.name,
      detail:
        (days !== null && t('home.bento.projects.delivery', { date: dayMonth(project.endDate) })) ||
        project.summary ||
        project.description,
      value: percent,
      progress: progress ?? undefined,
      tone: project.status === 'EN_COURS' ? 'today' : 'later',
      hub: days !== null ? t('home.bento.projects.daysLeft', { count: days }) : (percent ?? '…'),
      hubNote: days !== null ? t('home.deck.beforeDelivery') : t('client.dashboard.progress'),
      actions: list,
    }
  }
  const projectList = projects.data?.projects ?? []

  const open = (requests.data?.changeRequests ?? []).filter((request) =>
    ACTIVE_CLIENT_STATUSES.includes(request.status),
  )
  const invoices = items.flatMap((item, i) =>
    item.type === 'FACTURE_A_PAYER' ? [{ ...todo[i]!, amount: item.amount ?? 0, currency: item.currency }] : [],
  )
  // Un membre ne reçoit pas les factures à payer : ne pas lui dire que tout est réglé.
  const isOwner = projectList.some((project) => project.capabilities.canManageMembers)
  const files = documents.data?.documents ?? []

  const status = (
    resource: { status: 'loading' | 'ready' | 'error'; reload: () => Promise<void> },
    error: MessageKey,
  ) => (resource.status === 'ready' ? undefined : <ClientBlockState resource={resource} error={error} />)

  const domains: DeckDomain[] = [
    {
      id: 'actions',
      label: t('client.dashboard.todoHeading'),
      word: t('client.dashboard.todoHeading'),
      entries: todo,
      empty: t('client.dashboard.clear'),
      status: status(actions, 'client.dashboard.todoError'),
      links: [newRequest],
      full: todo.length > 0 && (
        <>
          <h2>{t('client.dashboard.todoHeading')}</h2>
          <BentoList
            rows={todo.map(({ id, title, detail, value, actions: [open] }) => ({
              id,
              title,
              detail,
              value,
              to: open!.to,
            }))}
          />
        </>
      ),
    },
    {
      id: 'projets',
      label: t('client.dashboard.projectsTitle'),
      word: t('home.bento.projects.title'),
      entries: projectList.map(projectEntry),
      empty: t('client.dashboard.emptyBody'),
      status: status(projects, 'client.dashboard.loadError'),
      full: <DashboardProjects resource={projects} />,
    },
    {
      id: 'demandes',
      label: t('client.dashboard.openRequestsTitle'),
      word: t('home.bento.clients.short'),
      entries: open.map((request, i) => ({
        id: request._id,
        title: request.title,
        detail: [t(CLIENT_STATUS_CONFIG[request.status].labelKey), request.project?.name].filter(Boolean).join(', '),
        value: shortDay(request.updatedAt),
        tone: 'today',
        hub: `${i + 1}/${open.length}`,
        hubNote: t(CLIENT_STATUS_CONFIG[request.status].labelKey),
        actions: [
          { label: t('home.bento.clients.openOne'), to: `/espace-client/demandes/${request._id}` },
          { label: t('client.dashboard.allRequests'), to: '/espace-client/demandes' },
          newRequest,
        ],
      })),
      empty: t('client.dashboard.requestsEmpty'),
      status: status(requests, 'client.dashboard.requestsError'),
      links: [newRequest, { label: t('client.dashboard.allRequests'), to: '/espace-client/demandes' }],
    },
  ]
  if (actions.status === 'ready' && (invoices.length || isOwner))
    domains.push({
      id: 'factures',
      label: t('client.dashboard.toPay'),
      word: t('client.deck.invoices'),
      entries: invoices.map(({ amount, currency, ...invoice }) => ({
        ...invoice,
        hub: shortMoney(amount, currency),
        hubNote: t('client.deck.due'),
        value: formatMoney(amount, currency),
      })),
      empty: t('client.dashboard.nothingToPay'),
    })
  if (files.length)
    domains.push({
      id: 'documents',
      label: t('client.project.tabDocuments'),
      word: t('client.project.tabDocuments'),
      entries: files.slice(0, 8).map((file, i) => ({
        id: file.id,
        title: file.title,
        value: shortDay(file.date),
        tone: 'later',
        hub: `${i + 1}/${files.length}`,
        hubNote: t('client.project.tabDocuments'),
        actions: [{ label: t('client.deck.openDocuments'), to: '/espace-client/documents' }],
      })),
      empty: '',
    })

  const view = params.get('vue')
  const show = (id: string | null, full = false) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (id && (full || id !== 'actions')) next.set('vue', id)
        else next.delete('vue')
        if (full) next.set('plein', '1')
        else next.delete('plein')
        return next
      },
      { replace: !full },
    )

  // Le rideau raconte le premier projet en cours dont l'avancement et la livraison sont connus.
  const hero = useMemo<AuroreHero | null>(() => {
    for (const project of projects.data?.projects ?? []) {
      const days = daysToDelivery(project, now)
      const progress = project.clientProgress
      if (days === null || progress === null) continue
      const chart = buildProgressChart(
        { start: project.startDate ?? project.createdAt, end: project.endDate, progress },
        now,
      )
      if (!chart) continue
      const [start, today, delivery] = chart.stops
      return {
        chart,
        label: project.name,
        heading: (stop) => (stop === 1 ? project.name : `${project.name}, ${dayMonth(chart.stops[stop]!.date)}`),
        figure: (stop) =>
          stop === 1
            ? t('home.bento.projects.daysLeft', { count: days })
            : formatPercent(chart.stops[stop]!.balance / 100),
        note: `${t('client.dashboard.deliveryOn', { date: dayMonth(project.endDate) })}. ${t('client.dashboard.progressDone', { percent: formatPercent(progress / 100) })}.`,
        marks: [],
        axis: [
          { x: start!.x, text: shortDay(start!.date) },
          { x: today!.x, text: t('home.bento.agenda.today') },
          { x: delivery!.x - 0.05, text: shortDay(delivery!.date) },
        ],
      }
    }
    return null
  }, [projects.data, now, t])

  const name = user?.name?.trim().split(/\s+/)[0]
  const greeting = [t('client.dashboard.greetingFallback'), name].filter(Boolean).join(' ')
  return (
    <div className="portal-container client-home-deck">
      {style === 'platine' ? (
        <PlatineDeck
          domains={domains}
          current={view ?? 'actions'}
          full={params.has('plein')}
          onDomain={(id) => show(id)}
          onFull={(full) => show(view, full)}
        />
      ) : (
        <AuroreDeck
          hero={hero}
          title={greeting}
          domains={domains}
          // Le détail nomme déjà le projet.
          next={todo[0] ? { ...todo[0], hubNote: undefined } : null}
          opened={view}
          onOpen={(id) => show(id, Boolean(id))}
        />
      )}
    </div>
  )
}
