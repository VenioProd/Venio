import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Menu, FolderKanban, FileText, UploadCloud, MessageSquarePlus } from 'lucide-react'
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
  ['/espace-client/fichiers', 'client.nav.sendFiles'],
  ['/espace-client/guide', 'shell.client.guide'],
  ['/espace-client/profil', 'shell.client.profile'],
  ['/espace-client/securite', 'security.title'],
  ['/espace-client/demandes', 'shell.client.requests'],
  ['/espace-client', 'shell.client.myProjects'],
]

const mobileLinks = [
  { to: '/espace-client', icon: FolderKanban, label: 'shell.client.tabProjects' },
  { to: '/espace-client/demandes', icon: MessageSquarePlus, label: 'shell.client.requests' },
  { to: '/espace-client/documents', icon: FileText, label: 'client.project.tabDocuments' },
  { to: '/espace-client/fichiers', icon: UploadCloud, label: 'client.nav.upload' },
] as const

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
          <span className="client-shell-brand">Venio</span>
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
        {mobileLinks.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/espace-client'}
            className={({ isActive }) =>
              'client-mobile-tab' +
              (isActive || (to === '/espace-client' && pathname.startsWith('/espace-client/projets/')) ? ' active' : '')
            }
          >
            <Icon size={20} aria-hidden />
            <span>{t(label)}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className={`client-mobile-tab${drawerOpen ? ' active' : ''}`}
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
        >
          <Menu size={20} aria-hidden />
          <span>{t('client.nav.menu')}</span>
        </button>
      </nav>
    </div>
  )
}

export default ClientShell
