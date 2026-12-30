import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  getVisibleNavigationZones,
  getAdminNavigationLabel,
  getZoneLabel,
  isAdminNavigationActive,
  type AdminNavigationId,
} from '../lib/adminNavigation'
import { useI18n } from '../context/I18nContext'
import { trackAdminEvent } from '../lib/adminAnalytics'
import {
  LayoutDashboard,
  TrendingUp,
  Target,
  FolderKanban,
  Receipt,
  Users,
  Calendar,
  BookOpen,
  GitBranch,
  GraduationCap,
  Inbox,
  ShieldCheck,
  MessageSquare,
  LogOut,
  Search,
  ChevronDown,
  Building2,
  X,
  type LucideIcon,
} from 'lucide-react'
import UserAvatar from './UserAvatar'
import AdminNavBadge from './AdminNavBadge'
import type { AdminBadges } from '../hooks/useAdminBadges'
import { ADMIN_MODULE_PATHS } from '../lib/adminHubRoutes'
import { useModalA11y } from '../hooks/useModalA11y'
import './AdminSidebar.css'

export const ADMIN_NAV_ICONS: Record<AdminNavigationId, LucideIcon> = {
  home: LayoutDashboard,
  inbox: MessageSquare,
  analytics: TrendingUp,
  crm: Target,
  projects: FolderKanban,
  requests: Inbox,
  calendar: Calendar,
  dev: GitBranch,
  resources: BookOpen,
  accounting: Receipt,
  team: Users,
  training: GraduationCap,
  system: ShieldCheck,
}

export interface AdminSidebarProps {
  badges: AdminBadges
  onPaletteOpen?: () => void
  drawerOpen?: boolean
  onDrawerClose?: () => void
}

/** Navigation complète en feuille plein écran, pour le mobile (l'ordinateur a `AdminTopNav`). */
const AdminSidebar = ({ badges, onPaletteOpen, drawerOpen = false, onDrawerClose }: AdminSidebarProps) => {
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  const location = useLocation()
  const [workspaceOpen, setWorkspaceOpen] = useState(false)
  const drawerRef = useRef<HTMLElement>(null)
  const drawerCloseRef = useRef<HTMLButtonElement>(null)
  const previousPath = useRef(location.pathname)
  useModalA11y(drawerOpen, drawerRef, drawerCloseRef)

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname
      onDrawerClose?.()
      setWorkspaceOpen(false)
    }
  }, [location.pathname, onDrawerClose])

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDrawerClose?.()
    }
    const onResize = () => {
      if (window.innerWidth >= 768) onDrawerClose?.()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [drawerOpen, onDrawerClose])

  if (!drawerOpen) return null

  const navSections = getVisibleNavigationZones(user).map((zone) => (
    <section key={zone.id} className="admin-sb-section" aria-label={getZoneLabel(zone.id)}>
      <h2 className="admin-sb-section-label">{getZoneLabel(zone.id)}</h2>
      {zone.items.map((item) => {
        const Icon = ADMIN_NAV_ICONS[item.id]
        const active = isAdminNavigationActive(item, location.pathname)
        return (
          <Link
            key={item.id}
            to={item.screen}
            aria-current={active ? 'page' : undefined}
            className={`admin-sb-item${active ? ' active' : ''}`}
            onClick={() => {
              trackAdminEvent('admin_navigation_selected', item.id)
              onDrawerClose?.()
            }}
          >
            <Icon size={20} className="admin-sb-icon" aria-hidden />
            <span className="admin-sb-label">{getAdminNavigationLabel(item)}</span>
            <AdminNavBadge badge={badges[item.id]} />
          </Link>
        )
      })}
    </section>
  ))

  const brand = (
    <button
      type="button"
      className="admin-sb-brand"
      onClick={() => navigate('/admin/mon-espace')}
      aria-label={t('shell.nav.adminHome')}
    >
      <span className="admin-sb-logo" aria-hidden>
        V
      </span>
      <span className="admin-sb-label">Venio</span>
    </button>
  )
  const userCard = (
    <Link className="admin-sb-user" to="/admin/profil" aria-label={t('shell.nav.profile')} onClick={onDrawerClose}>
      <UserAvatar
        name={user?.name || user?.email || '?'}
        avatarUrl={user?.avatarUrl}
        size={32}
        className="admin-sb-avatar"
      />
      <span className="admin-sb-user-info">
        <span className="admin-sb-user-name">{user?.name || user?.email || t('shell.nav.userFallback')}</span>
        <span className="admin-sb-user-role">{user?.jobTitle || user?.role}</span>
      </span>
    </Link>
  )
  const search = (
    <button
      type="button"
      className="admin-sb-search"
      aria-label={t('shell.palette.quickSearch')}
      onClick={onPaletteOpen}
    >
      <Search size={16} aria-hidden />
      <span className="admin-sb-label">{t('shell.palette.searchTrigger')}</span>
      <kbd>⌘K</kbd>
    </button>
  )
  const workspace = (
    <div className="admin-sb-workspace">
      {user?.role === 'SUPER_ADMIN' ? (
        <>
          <button
            type="button"
            className="admin-sb-workspace-trigger"
            aria-label={t('shell.nav.workspace')}
            aria-expanded={workspaceOpen}
            aria-controls="admin-workspace-options"
            onClick={() => setWorkspaceOpen((open) => !open)}
          >
            <Building2 size={16} aria-hidden />
            <span className="admin-sb-label">{t('shell.nav.workspace')}</span>
            <ChevronDown size={14} className="admin-sb-label" aria-hidden />
          </button>
          {workspaceOpen && (
            <div id="admin-workspace-options" className="admin-sb-workspace-options">
              <Link to={ADMIN_MODULE_PATHS.subsidiaries} onClick={onDrawerClose}>
                {t('shell.navItem.subsidiaries')}
              </Link>
              <Link to={ADMIN_MODULE_PATHS.dashboard} onClick={onDrawerClose}>
                {t('shell.nav.portfolio')}
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="admin-sb-workspace-trigger">
          <Building2 size={16} aria-hidden />
          <span className="admin-sb-label">{t('shell.nav.workspace')}</span>
        </div>
      )}
    </div>
  )

  return createPortal(
    <aside
      ref={drawerRef}
      className="admin-sb-drawer"
      aria-label={t('shell.nav.mobileAria')}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
    >
      <div className="admin-sb-drawer-header">
        {brand}
        <span>{t('shell.nav.more')}</span>
        <button
          ref={drawerCloseRef}
          type="button"
          className="admin-sb-drawer-close"
          onClick={onDrawerClose}
          aria-label={t('shell.nav.closeMenu')}
        >
          <X size={20} aria-hidden />
        </button>
      </div>
      <div className="admin-sb-drawer-tools">
        {workspace}
        {search}
      </div>
      <nav className="admin-sb-drawer-body" aria-label={t('shell.nav.mobileAria')}>
        {navSections}
      </nav>
      <div className="admin-sb-drawer-footer">
        {userCard}
        <Link to="/admin/guide" onClick={onDrawerClose}>
          {t('shell.navItem.guide')}
        </Link>
        <Link to="/admin/mon-releve" onClick={onDrawerClose}>
          {t('shell.nav.statement')}
        </Link>
        <button
          type="button"
          className="admin-sb-logout"
          onClick={async () => {
            await logout()
            navigate('/admin/login')
          }}
        >
          <LogOut size={16} aria-hidden />
          {t('auth.logout')}
        </button>
      </div>
    </aside>,
    document.body,
  )
}
export default AdminSidebar
