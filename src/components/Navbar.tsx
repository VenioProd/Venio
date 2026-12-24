import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Shield, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useI18n } from '../context/I18nContext'
import type { MessageKey } from '../i18n'
import { isAdminRole } from '../lib/permissions'
import Icone from '../site/commun/Icone'
import Sprite from '../site/commun/Sprite'
import { vars } from '../site/commun/vars'
import ThemeToggle from './ThemeToggle'
import LanguageSwitch from './LanguageSwitch'

const NotificationBell = lazy(() => import('./admin/NotificationBell'))

/** En dessous de cette largeur, les liens passent dans le menu plein écran. */
const LARGEUR_MENU = 1100

const LIENS = [
  { to: '/conseil-communication', label: 'siteCommun.nav.conseil' },
  { to: '/services/sites', label: 'siteCommun.nav.sites' },
  { to: '/realisations', label: 'siteCommun.nav.realisations' },
  { to: '/methode', label: 'siteCommun.nav.methode' },
  { to: '/a-propos', label: 'siteCommun.nav.apropos' },
] as const satisfies readonly { to: string; label: MessageKey }[]

/** Une section `[data-nuit]` passe-t-elle sous la barre ? */
const surNuit = (hauteur: number) =>
  Array.from(document.querySelectorAll('[data-nuit]')).some((section) => {
    const { top, bottom } = section.getBoundingClientRect()
    return top <= hauteur / 2 && bottom > hauteur / 2
  })

const Navbar = () => {
  const [ouvert, setOuvert] = useState(false)
  const [nuit, setNuit] = useState(false)
  const menuId = useId()
  const barre = useRef<HTMLElement>(null)
  const tiroir = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const { user } = useAuth()
  const { t } = useI18n()
  const admin = Boolean(user && isAdminRole(user.role))
  const actif = (to: string) => pathname === to || pathname.startsWith(`${to}/`)
  const fermer = () => setOuvert(false)

  // La barre prend la couleur de la section qui passe dessous.
  useEffect(() => {
    let prevu = 0
    const teinter = () => {
      prevu = 0
      setNuit(surNuit(barre.current?.offsetHeight ?? 68))
    }
    const demander = () => {
      if (!prevu) prevu = requestAnimationFrame(teinter)
    }
    demander()
    // Les pages arrivent à la demande : la hauteur du document signale leur affichage.
    const observateur = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(demander)
    observateur?.observe(document.body)
    window.addEventListener('scroll', demander, { passive: true })
    window.addEventListener('resize', demander)
    return () => {
      cancelAnimationFrame(prevu)
      observateur?.disconnect()
      window.removeEventListener('scroll', demander)
      window.removeEventListener('resize', demander)
    }
  }, [pathname])

  // Menu plein écran : défilement bloqué, focus retenu, Échap ferme, le focus revient au bouton.
  useEffect(() => {
    if (!ouvert) return
    const retour = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { style } = document.documentElement
    const defilement = style.overflow
    style.overflow = 'hidden'
    tiroir.current?.querySelector<HTMLElement>('button, a[href]')?.focus()
    const auClavier = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOuvert(false)
      if (event.key !== 'Tab') return
      const cibles = tiroir.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!cibles?.length) return
      const premier = cibles[0]
      const dernier = cibles[cibles.length - 1]
      if (event.shiftKey && document.activeElement === premier) {
        event.preventDefault()
        dernier.focus()
      } else if (!event.shiftKey && document.activeElement === dernier) {
        event.preventDefault()
        premier.focus()
      }
    }
    const auRedimensionnement = () => {
      if (window.innerWidth > LARGEUR_MENU) setOuvert(false)
    }
    window.addEventListener('keydown', auClavier)
    window.addEventListener('resize', auRedimensionnement)
    return () => {
      style.overflow = defilement
      window.removeEventListener('keydown', auClavier)
      window.removeEventListener('resize', auRedimensionnement)
      retour?.focus()
    }
  }, [ouvert])

  const outilsAdmin = (surClic?: () => void) =>
    admin && (
      <div className="nav-admin">
        <Suspense fallback={null}>
          <NotificationBell onNavigate={surClic} />
        </Suspense>
        <ThemeToggle />
      </div>
    )

  return (
    <>
      <Sprite />
      <header className={`nav${nuit ? ' nuit' : ''}`} ref={barre}>
        <div className="bloc nav-in">
          <Link to="/" className="logo" aria-label={t('siteCommun.nav.logo')}>
            <Icone n="v" />
            Venio
          </Link>
          <nav className="nav-liens" aria-label={t('siteCommun.nav.principale')}>
            {LIENS.map(({ to, label }) => (
              <Link key={to} to={to} aria-current={actif(to) ? 'page' : undefined}>
                {t(label)}
              </Link>
            ))}
          </nav>
          <div className="nav-outils">
            {outilsAdmin()}
            <Link
              to="/espace-client"
              className="nav-outil"
              aria-label={t('nav.clientPortal')}
              title={t('nav.clientPortal')}
            >
              <UserRound size={19} aria-hidden="true" />
            </Link>
            <Link to="/admin" className="nav-outil" aria-label={t('nav.admin')} title={t('nav.administration')}>
              <Shield size={19} aria-hidden="true" />
            </Link>
            <span className="nav-langue">
              <LanguageSwitch />
            </span>
          </div>
          <Link to="/contact" className="btn petit nav-appel" data-analytics-cta="nav_decrire_besoin">
            {t('siteCommun.nav.appel')}
          </Link>
          <button
            type="button"
            className="nav-menu"
            onClick={() => setOuvert(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={ouvert}
            aria-controls={menuId}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 8.5h18M3 15.5h18" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
      </header>

      {ouvert && (
        <div
          className="tiroir sombre"
          id={menuId}
          ref={tiroir}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
        >
          <div className="bloc tiroir-tete">
            <Link to="/" className="logo" aria-label={t('siteCommun.nav.logo')} onClick={fermer}>
              <Icone n="v" />
              Venio
            </Link>
            <button type="button" className="tiroir-fermer" onClick={fermer} aria-label={t('nav.closeMenu')}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5.5 5.5 13 13m0-13-13 13" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
          <nav className="bloc tiroir-liens" aria-label={t('siteCommun.nav.principale')}>
            {LIENS.map(({ to, label }, i) => (
              <Link key={to} to={to} style={vars({ i })} aria-current={actif(to) ? 'page' : undefined} onClick={fermer}>
                {t(label)}
                <Icone n="fleche" />
              </Link>
            ))}
          </nav>
          <div className="bloc tiroir-pied">
            <Link to="/contact" className="btn" onClick={fermer} data-analytics-cta="menu_decrire_besoin">
              {t('siteCommun.nav.appel')}
            </Link>
            <div className="tiroir-outils">
              <Link to="/espace-client" onClick={fermer}>
                <UserRound size={18} aria-hidden="true" />
                {t('nav.clientPortal')}
              </Link>
              <Link to="/admin" onClick={fermer}>
                <Shield size={18} aria-hidden="true" />
                {t('nav.admin')}
              </Link>
              {outilsAdmin(fermer)}
              <LanguageSwitch />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
