import { useState, useEffect, useCallback } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import AdminSidebar, { ADMIN_NAV_ICONS } from './AdminSidebar'
import AdminCommandPalette from './AdminCommandPalette'
import AdminTopNav from './AdminTopNav'
import PushPermissionPrompt from './PushPermissionPrompt'
import { useAuth } from '../context/AuthContext'
import { MessagingProvider } from '../context/MessagingContext'
import { trackAdminEvent } from '../lib/adminAnalytics'
import {
  getMobileNavigation,
  getNavigationLabel,
  getVisibleAdminNavigation,
  isAdminNavigationActive,
  getCommandPaletteItems,
} from '../lib/adminNavigation'
import { useI18n } from '../context/I18nContext'
import { NotificationProvider } from '../context/NotificationContext'
import { useAdminBadges } from '../hooks/useAdminBadges'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import './AdminShell.css'

interface AdminShellInnerProps {
  mobileDrawerOpen: boolean
  setMobileDrawerOpen: (v: boolean) => void
  paletteOpen: boolean
  onPaletteOpen: () => void
  onPaletteClose: () => void
}

// Composant interne pour accéder au MessagingContext (qui est fourni par le parent AdminShell)
const AdminShellInner = ({
  mobileDrawerOpen,
  setMobileDrawerOpen,
  paletteOpen,
  onPaletteOpen,
  onPaletteClose,
}: AdminShellInnerProps) => {
  const badges = useAdminBadges()
  const { user } = useAuth()
  const { t } = useI18n()
  const unreadTotal = badges.inbox?.count ?? 0
  const mobileItems = getMobileNavigation(user)

  const location = useLocation()
  const currentItem = getVisibleAdminNavigation(user).find((item) => isAdminNavigationActive(item, location.pathname))
  const currentModule = getCommandPaletteItems(user)
    .filter((item) => item.kind === 'module' && location.pathname.startsWith(item.to))
    .sort((a, b) => b.to.length - a.to.length)[0]
  const pageTitle = currentItem
    ? getNavigationLabel(currentItem)
    : location.pathname === '/admin/profil'
      ? t('shell.nav.profile')
      : location.pathname === '/admin/mon-releve'
        ? t('shell.nav.statement')
        : currentModule?.label
  // Titre de l'onglet = rubrique courante (A11Y-05) ; une page de détail peut le préciser.
  useDocumentTitle(pageTitle || t('shell.nav.adminHome'), 0)

  return (
    <div className="admin-shell">
      <a className="admin-shell-skip" href="#admin-main">
        {t('shell.nav.skip')}
      </a>
      <AdminSidebar
        badges={badges}
        onPaletteOpen={onPaletteOpen}
        drawerOpen={mobileDrawerOpen}
        onDrawerClose={() => setMobileDrawerOpen(false)}
      />
      <div className="admin-shell-body">
        <AdminTopNav badges={badges} pageTitle={pageTitle} onPaletteOpen={onPaletteOpen} />
        <main id="admin-main" className="admin-shell-main" tabIndex={-1}>
          <PushPermissionPrompt variant="admin" />
          <Outlet />
        </main>
      </div>

      {/* Bottom tab bar mobile admin */}
      <nav className="admin-mobile-nav" aria-label={t('shell.nav.mobileAria')}>
        {mobileItems.map((item) => {
          const Icon = ADMIN_NAV_ICONS[item.id]
          const active = isAdminNavigationActive(item, location.pathname)
          return (
            <Link
              key={item.id}
              to={item.screen}
              aria-current={active ? 'page' : undefined}
              className={`admin-mobile-tab${active ? ' active' : ''}`}
              onClick={() => trackAdminEvent('admin_navigation_selected', item.id)}
            >
              <span className="admin-mobile-tab-icon">
                <Icon size={20} aria-hidden />
                {item.id === 'inbox' && unreadTotal > 0 && (
                  <span className="admin-mobile-badge" aria-label={t('shell.nav.unreadTab', { count: unreadTotal })}>
                    {unreadTotal > 9 ? '9+' : unreadTotal}
                  </span>
                )}
              </span>
              <span>{getNavigationLabel(item)}</span>
            </Link>
          )
        })}
        <button
          type="button"
          className={`admin-mobile-tab${mobileDrawerOpen || (currentItem && !mobileItems.some((item) => item.id === currentItem.id)) ? ' active' : ''}`}
          onClick={() => setMobileDrawerOpen(true)}
          aria-label={t('shell.nav.openFullNav')}
          aria-haspopup="dialog"
          aria-expanded={mobileDrawerOpen}
        >
          <Menu size={22} aria-hidden />
          <span>{t('shell.nav.more')}</span>
        </button>
      </nav>
      {paletteOpen && <AdminCommandPalette onClose={onPaletteClose} />}
    </div>
  )
}

const AdminShell = () => {
  useEffect(() => {
    document.body.classList.add('admin-system-theme')
    return () => document.body.classList.remove('admin-system-theme')
  }, [])
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)

  const openPalette = useCallback(() => {
    setMobileDrawerOpen(false)
    setPaletteOpen(true)
    trackAdminEvent('admin_palette_opened', 'search')
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const target = e.target as HTMLElement | null
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable) return
        e.preventDefault()
        openPalette()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openPalette])

  return (
    <NotificationProvider>
      <MessagingProvider>
        <AdminShellInner
          mobileDrawerOpen={mobileDrawerOpen}
          setMobileDrawerOpen={setMobileDrawerOpen}
          paletteOpen={paletteOpen}
          onPaletteOpen={openPalette}
          onPaletteClose={() => setPaletteOpen(false)}
        />
      </MessagingProvider>
    </NotificationProvider>
  )
}

export default AdminShell
