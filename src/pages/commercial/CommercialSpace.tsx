import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useI18n, type MessageKey } from '../../context/I18nContext'
import LanguageSelect from '../../components/LanguageSelect'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import '../espace-client/ClientPortal.css'
import '../admin/AdminPortal.css'
import './CommercialSpace.css'

const TABS: { to: string; labelKey: MessageKey; end: boolean }[] = [
  { to: '/commercial', labelKey: 'commercial.tab.leads', end: true },
  { to: '/commercial/calls', labelKey: 'commercial.calls.title', end: false },
  { to: '/commercial/rapports-scripts', labelKey: 'callScriptReport.tab', end: false },
  { to: '/commercial/clients', labelKey: 'commercial.tab.clients', end: false },
  { to: '/commercial/commissions', labelKey: 'commercial.tab.commissions', end: false },
]

// Une fiche lead reste sous l'onglet « Mes leads ».
const isLeadPath = (pathname: string) => pathname.startsWith('/commercial/leads/')

/** Coque de l’espace commercial externe. */
const CommercialSpace = () => {
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const activeTab =
    TABS.filter((tab) => (tab.end ? pathname === tab.to || isLeadPath(pathname) : pathname.startsWith(tab.to))).sort(
      (a, b) => b.to.length - a.to.length,
    )[0] ?? TABS[0]
  useDocumentTitle(`${t(activeTab.labelKey)} · ${t('commercial.shell.kicker')}`, 0)

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="commercial-space">
      <a className="skip-link" href="#commercial-main">
        {t('a11y.skipToContent')}
      </a>
      <header className="commercial-topbar">
        <div className="commercial-topbar-title">
          <span className="commercial-kicker">{t('commercial.shell.kicker')}</span>
          <strong>{user?.name}</strong>
        </div>
        <div className="commercial-topbar-actions">
          <LanguageSelect compact />
          <button type="button" className="portal-button secondary" onClick={handleLogout}>
            {t('commercial.shell.logout')}
          </button>
        </div>
      </header>
      <main id="commercial-main" className="commercial-main" tabIndex={-1}>
        <nav className="admin-tabs commercial-tabs" aria-label={t('commercial.shell.nav')}>
          {TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) => `admin-tab${isActive || (tab.end && isLeadPath(pathname)) ? ' active' : ''}`}
            >
              {t(tab.labelKey)}
            </NavLink>
          ))}
        </nav>
        <Outlet />
      </main>
    </div>
  )
}

export default CommercialSpace
