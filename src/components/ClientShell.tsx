import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Menu, FolderKanban, BookOpen, User, HelpCircle } from 'lucide-react'
import ClientSidebar from './ClientSidebar'
import PushPermissionPrompt from './PushPermissionPrompt'
import LanguageSelect from './LanguageSelect'
import { useI18n } from '../context/I18nContext'
import type { MessageKey } from '../i18n'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import './ClientShell.css'

/** Titre de rubrique de l'espace client (A11Y-05) ; une page de détail peut le préciser. */
const CLIENT_TITLES: [prefix: string, key: MessageKey][] = [
  ['/espace-client/documents', 'shell.client.myDocuments'],
  ['/espace-client/fichiers', 'shell.client.yourFiles'],
  ['/espace-client/guide', 'shell.client.guide'],
  ['/espace-client/profil', 'shell.client.profile'],
  ['/espace-client/securite', 'security.title'],
  ['/espace-client/demandes', 'shell.client.requests'],
  ['/espace-client', 'shell.client.myProjects'],
]

const ClientShell = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { t } = useI18n()
  const { pathname } = useLocation()
  const titleKey = CLIENT_TITLES.find(([prefix]) => pathname.startsWith(prefix))?.[1]
  useDocumentTitle(titleKey ? `${t(titleKey)} · ${t('nav.clientPortal')}` : t('nav.clientPortal'), 0)

  return (
    <div className="client-shell">
      <a className="skip-link" href="#client-main">
        {t('a11y.skipToContent')}
      </a>
      <ClientSidebar drawerOpen={drawerOpen} onDrawerClose={() => setDrawerOpen(false)} />
      <div className="client-shell-body">
        <header className="client-shell-topbar">
          <button
            type="button"
            className="client-shell-burger"
            onClick={() => setDrawerOpen(true)}
            aria-label={t('shell.nav.openMenu')}
            aria-expanded={drawerOpen}
          >
            <Menu size={20} aria-hidden />
          </button>
          <span className="client-shell-kicker">{t('nav.clientPortal')}</span>
          <LanguageSelect compact />
        </header>
        <main id="client-main" className="client-shell-main" tabIndex={-1}>
          <PushPermissionPrompt variant="client" />
          <Outlet />
        </main>
      </div>

      {/* Bottom tab bar mobile espace client */}
      <nav className="client-mobile-nav" aria-label={t('shell.client.mobileNavAria')}>
        <NavLink to="/espace-client" end className={({ isActive }) => `client-mobile-tab${isActive ? ' active' : ''}`}>
          <FolderKanban size={22} aria-hidden />
          <span>{t('shell.client.tabProjects')}</span>
        </NavLink>
        <NavLink
          to="/espace-client/guide"
          className={({ isActive }) => `client-mobile-tab${isActive ? ' active' : ''}`}
        >
          <BookOpen size={22} aria-hidden />
          <span>{t('shell.client.guide')}</span>
        </NavLink>
        <NavLink
          to="/espace-client/profil"
          className={({ isActive }) => `client-mobile-tab${isActive ? ' active' : ''}`}
        >
          <User size={22} aria-hidden />
          <span>{t('shell.client.profile')}</span>
        </NavLink>
        <button
          type="button"
          className={`client-mobile-tab${drawerOpen ? ' active' : ''}`}
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
        >
          <HelpCircle size={22} aria-hidden />
          <span>{t('shell.client.tabSupport')}</span>
        </button>
      </nav>
    </div>
  )
}

export default ClientShell
