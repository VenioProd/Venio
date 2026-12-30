import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { LogOut, Plus, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useI18n } from '../context/I18nContext'
import type { AdminBadges } from '../hooks/useAdminBadges'
import { trackAdminEvent } from '../lib/adminAnalytics'
import { ADMIN_MODULE_PATHS } from '../lib/adminHubRoutes'
import {
  HOME_PATH,
  getActiveZone,
  getAdminNavigationLabel,
  getCommandPaletteItems,
  getVisibleNavigationZones,
  getZoneHref,
  getZoneLabel,
  getZoneTile,
  isAdminNavigationActive,
} from '../lib/adminNavigation'
import AdminNavBadge from './AdminNavBadge'
import AutoBreadcrumb from './AutoBreadcrumb'
import LanguageSelect from './LanguageSelect'
import ThemeToggle from './ThemeToggle'
import TopMenu from './TopMenu'
import UserAvatar from './UserAvatar'
import NotificationBell from './admin/NotificationBell'

interface AdminTopNavProps {
  badges: AdminBadges
  pageTitle?: string
  onPaletteOpen: () => void
}

/**
 * Barre du haut : les domaines, puis les modules du domaine affiché. Un onglet
 * de domaine ouvre l'accueil sur sa tuile agrandie ; ses modules restent à un clic.
 */
const AdminTopNav = ({ badges, pageTitle, onPaletteOpen }: AdminTopNavProps) => {
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const zones = getVisibleNavigationZones(user)
  const onHome = pathname === HOME_PATH
  const activeId = getActiveZone(user, pathname, params.get('vue'))
  const active = zones.find((zone) => zone.id === activeId)
  const overview = active && getZoneTile(active.id, user) ? getZoneHref(active, user) : null
  const quickActions = getCommandPaletteItems(user).filter((item) => item.kind === 'action')

  return (
    <header className="admin-shell-topbar">
      <div className="admin-top-row">
        <Link to={HOME_PATH} className="top-brand" aria-label={t('shell.nav.adminHome')}>
          Venio
        </Link>
        <nav className="top-tabs" aria-label={t('shell.nav.domains')}>
          {zones.map((zone) => (
            <Link
              key={zone.id}
              to={getZoneHref(zone, user)}
              aria-current={zone.id === activeId ? 'true' : undefined}
              onClick={() => trackAdminEvent('admin_navigation_selected', zone.id)}
            >
              {getZoneLabel(zone.id)}
              {zone.id !== activeId &&
                zone.items.map((item) => <AdminNavBadge key={item.id} badge={badges[item.id]} />)}
            </Link>
          ))}
        </nav>
        <span className="admin-shell-mobile-title">{pageTitle}</span>
        <div className="admin-shell-top-actions">
          <button
            type="button"
            className="admin-top-search"
            aria-label={t('shell.palette.quickSearch')}
            onClick={onPaletteOpen}
          >
            <Search size={18} aria-hidden />
            <span>{t('shell.palette.searchTrigger')}</span>
            <kbd>⌘K</kbd>
          </button>
          {quickActions.length > 0 && (
            <TopMenu
              className="admin-shell-create"
              summary={
                <>
                  <Plus size={18} aria-hidden />
                  {t('shell.nav.create')}
                </>
              }
            >
              <nav aria-label={t('shell.nav.create')}>
                {quickActions.map((action) => (
                  <Link
                    key={action.id}
                    to={action.to}
                    onClick={() => trackAdminEvent('admin_palette_selected', action.id)}
                  >
                    {action.label}
                  </Link>
                ))}
              </nav>
            </TopMenu>
          )}
          <NotificationBell />
          <TopMenu
            className="top-account"
            label={t('shell.nav.accountMenu')}
            summary={<UserAvatar name={user?.name || user?.email || '?'} avatarUrl={user?.avatarUrl} size={36} />}
          >
            <p className="top-account-name">
              {user?.name || user?.email || t('shell.nav.userFallback')}
              {user?.jobTitle && <small>{user.jobTitle}</small>}
            </p>
            <nav aria-label={t('shell.nav.accountMenu')}>
              <Link to="/admin/profil">{t('shell.nav.profile')}</Link>
              <Link to="/admin/mon-releve">{t('shell.nav.statement')}</Link>
              {user?.role === 'SUPER_ADMIN' && (
                <>
                  <Link to={ADMIN_MODULE_PATHS.subsidiaries}>{t('shell.navItem.subsidiaries')}</Link>
                  <Link to={ADMIN_MODULE_PATHS.dashboard}>{t('shell.nav.portfolio')}</Link>
                </>
              )}
              <Link to="/admin/guide">{t('shell.navItem.guide')}</Link>
            </nav>
            <div className="top-preferences">
              <ThemeToggle />
              <LanguageSelect compact />
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout()
                navigate('/admin/login')
              }}
            >
              <LogOut size={18} aria-hidden />
              {t('shell.nav.logoutTitle')}
            </button>
          </TopMenu>
        </div>
      </div>
      <div className="admin-top-sub">
        {active && (
          <nav aria-label={getZoneLabel(active.id)}>
            {overview && (
              <Link to={overview} aria-current={onHome ? 'page' : undefined}>
                {t('shell.nav.overview')}
              </Link>
            )}
            {active.items.map((item) => (
              <Link
                key={item.id}
                to={item.screen}
                aria-current={!(onHome && overview) && isAdminNavigationActive(item, pathname) ? 'page' : undefined}
                onClick={() => trackAdminEvent('admin_navigation_selected', item.id)}
              >
                {getAdminNavigationLabel(item)}
                <AdminNavBadge badge={badges[item.id]} />
              </Link>
            ))}
          </nav>
        )}
        {!onHome && (
          <div className="admin-shell-breadcrumb">
            <AutoBreadcrumb />
          </div>
        )}
      </div>
    </header>
  )
}

export default AdminTopNav
