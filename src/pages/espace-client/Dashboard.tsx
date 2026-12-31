import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import { usePortalStyle } from '../../context/ThemeContext'
import { formatDate, formatMoney } from '../../i18n/format'
import { listChangeRequests } from '../../services/changeRequests'
import { ACTIVE_CLIENT_STATUSES, CLIENT_STATUS_CONFIG } from './changeRequestStatus'
import { useClientResource } from './useClientResource'
import ClientBlockState from './ClientBlockState'
import DashboardDeck from './DashboardDeck'
import DashboardProjects from './DashboardProjects'
import { actionText, loadActions, loadDocuments, loadProjects, type Actions } from './dashboardData'
import './ClientPortal.css'
import '../../components/bento/bento.css'
import './Dashboard.css'

/** Première action en grand, sur la seule tuile claire de l'écran ; les suivantes en liste dessous. */
function NextActions({ actions }: { actions: Actions }) {
  const { t } = useI18n()
  const [expanded, setExpanded] = useState(false)
  const items = actions.data?.items ?? []
  if (actions.status !== 'ready' || !items.length)
    return (
      <section className="bt-tile client-home-action">
        {actions.status === 'ready' ? (
          <p className="bt-huge client-home-clear" role="status">
            {t('client.dashboard.clear')}
          </p>
        ) : (
          <ClientBlockState resource={actions} error="client.dashboard.todoError" />
        )}
      </section>
    )
  const { describe, labelOf } = actionText(t, actions.data?.checkedAt ?? 0)
  const [first, ...others] = items
  return (
    <section className="bt-tile bt-tile--act client-home-action">
      <h2>
        {t('client.dashboard.todoHeading')} <span className="bt-dim">{items.length}</span>
      </h2>
      <h3 className="bt-huge client-home-title">{first.title}</h3>
      <p className="bt-lead">{describe(first)}</p>
      <div className="bt-actions">
        <Link to={first.link} className="bt-btn bt-btn--main" aria-label={`${labelOf(first)} : ${first.title}`}>
          {labelOf(first)}
        </Link>
      </div>
      {others.length > 0 && (
        <ul className="bt-list client-home-others">
          {(expanded ? others : others.slice(0, 2)).map((item, index) => (
            <li key={item.link + index}>
              <Link to={item.link} aria-label={`${labelOf(item)} : ${item.title}`}>
                <span className="bt-list-t">
                  {item.title}
                  <small>{describe(item)}</small>
                </span>
                <b>{labelOf(item)}</b>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {others.length > 2 && (
        <button
          className="client-inline-link client-home-more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {t(expanded ? 'client.dashboard.less' : 'client.dashboard.more', { count: items.length })}
        </button>
      )}
    </section>
  )
}

/** Reste à régler sur les factures ouvertes ; absente pour un membre qui ne voit pas la facturation. */
function ToPay({ actions, canViewBilling }: { actions: Actions; canViewBilling: boolean }) {
  const { t } = useI18n()
  const invoices = (actions.data?.items ?? []).filter((item) => item.type === 'FACTURE_A_PAYER')
  if (actions.status !== 'ready' || (!invoices.length && !canViewBilling)) return null
  const total = invoices.reduce((sum, item) => sum + (item.amount ?? 0), 0)
  const next = formatDate(invoices.find((item) => item.dueAt)?.dueAt, { day: 'numeric', month: 'long' })
  return (
    <section className="bt-tile bt-tile--sky" data-state="mini">
      <h2>{t('client.dashboard.toPay')}</h2>
      <p className="bt-huge bt-figure">{formatMoney(total, 'EUR', { maximumFractionDigits: total % 1 ? 2 : 0 })}</p>
      <p className="bt-foot">
        {invoices.length ? next && t('client.dashboard.dueBefore', { date: next }) : t('client.dashboard.nothingToPay')}
      </p>
    </section>
  )
}

function OpenRequests() {
  const { t } = useI18n()
  const requests = useClientResource(listChangeRequests)
  const open = (requests.data?.changeRequests ?? []).filter((request) =>
    ACTIVE_CLIENT_STATUSES.includes(request.status),
  )
  return (
    <section className="bt-tile client-home-requests">
      <h2>{t('client.dashboard.openRequestsTitle')}</h2>
      <ClientBlockState resource={requests} error="client.dashboard.requestsError" />
      {requests.status === 'ready' && !open.length && <p className="bt-lead">{t('client.dashboard.requestsEmpty')}</p>}
      {requests.status === 'ready' && open.length > 0 && (
        <ul className="bt-list">
          {open.slice(0, 3).map((request) => (
            <li key={request._id}>
              <Link to={`/espace-client/demandes/${request._id}`}>
                <span className="bt-list-t">
                  {request.title}
                  <small>
                    {t(CLIENT_STATUS_CONFIG[request.status].labelKey)}
                    {request.project && `, ${request.project.name}`}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div className="bt-actions">
        <Link to="/espace-client/demandes" className="bt-btn">
          {t('client.dashboard.allRequests')}
        </Link>
      </div>
    </section>
  )
}

function RecentDocuments() {
  const { t } = useI18n()
  const documents = useClientResource(loadDocuments)
  const list = documents.data?.documents ?? []
  if (documents.status !== 'ready' || !list.length) return null
  return (
    <section className="bt-tile" data-state="mini">
      <h2>{t('client.project.tabDocuments')}</h2>
      <p className="bt-huge bt-figure">{list.length}</p>
      <p className="bt-foot">
        <Link to="/espace-client/documents" className="client-home-doc">
          {t('client.dashboard.lastDocument', { title: list[0].title })}
        </Link>
      </p>
    </section>
  )
}

function BentoDashboard() {
  const { t } = useI18n()
  const { user } = useAuth()
  const name = user?.name?.trim().split(/\s+/)[0]
  const actions = useClientResource(loadActions)
  const projects = useClientResource(loadProjects)
  const canViewBilling = !!projects.data?.projects?.some((project) => project.capabilities.canViewBilling)
  return (
    <div className="portal-container client-home">
      <header className="client-home-hello">
        <h1 className="bt-huge">
          {t('client.dashboard.greetingFallback')}
          {name && <span className="bt-dim"> {name}</span>}
        </h1>
        <Link to="/espace-client/demandes/nouvelle" className="portal-button">
          {t('client.crList.newRequest')}
        </Link>
      </header>
      <NextActions actions={actions} />
      <DashboardProjects resource={projects} />
      <div className="client-home-side">
        <ToPay actions={actions} canViewBilling={canViewBilling} />
        <RecentDocuments />
        <OpenRequests />
      </div>
    </div>
  )
}

export default function ClientDashboard() {
  const style = usePortalStyle()
  return style === 'bento' ? <BentoDashboard /> : <DashboardDeck style={style} />
}
