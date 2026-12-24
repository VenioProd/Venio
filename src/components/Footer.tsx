import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import Icone from '../site/commun/Icone'
import NewTabHint from './ui/NewTabHint'

const POLES = [
  { nom: 'Decisio', href: 'https://decisio.paris' },
  { nom: 'Creatio', href: 'https://creatio.paris' },
  { nom: 'Formatio', href: 'https://formatio.paris' },
]

const Footer = () => {
  const { t } = useI18n()
  return (
    <footer className="pied sombre" data-nuit>
      <div className="bloc">
        <div className="pied-haut">
          <p>{t('siteCommun.pied.phrase')}</p>
          <nav aria-label={t('siteCommun.pied.offres')}>
            <h2>{t('siteCommun.pied.offres')}</h2>
            <ul>
              <li>
                <Link to="/conseil-communication">{t('siteCommun.pied.conseil')}</Link>
              </li>
              <li>
                <Link to="/services/sites">{t('siteCommun.nav.sites')}</Link>
              </li>
              <li>
                <Link to="/services/sites#formules">{t('siteCommun.pied.formules')}</Link>
              </li>
              <li>
                <Link to="/realisations">{t('siteCommun.nav.realisations')}</Link>
              </li>
              <li>
                <Link to="/realisations#plateformes">{t('siteCommun.pied.plateformes')}</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={t('siteCommun.pied.studio')}>
            <h2>{t('siteCommun.pied.studio')}</h2>
            <ul>
              <li>
                <Link to="/methode">{t('siteCommun.nav.methode')}</Link>
              </li>
              <li>
                <Link to="/a-propos">{t('siteCommun.nav.apropos')}</Link>
              </li>
              {POLES.map(({ nom, href }) => (
                <li key={nom}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {nom}
                    <Icone n="externe" />
                    <NewTabHint />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t('siteCommun.pied.contact')}>
            <h2>{t('siteCommun.pied.contact')}</h2>
            <ul>
              <li>
                <Link to="/contact">{t('siteCommun.nav.appel')}</Link>
              </li>
              <li>
                <a href="mailto:contact@venio.paris">contact@venio.paris</a>
              </li>
              <li>
                <a href="https://instagram.com/venio.paris" target="_blank" rel="noopener noreferrer">
                  Instagram
                  <Icone n="externe" />
                  <NewTabHint />
                </a>
              </li>
              <li>
                <Link to="/espace-client">{t('nav.clientPortal')}</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="pied-logo" aria-hidden="true">
          <Icone n="v" />
          Venio
        </div>
        <ul className="pied-legal">
          <li>{t('siteCommun.pied.droits', { year: new Date().getFullYear() })}</li>
          <li>
            <Link to="/legal">{t('pubHome.footer.legal')}</Link>
          </li>
          <li>
            <Link to="/cgu">{t('pubHome.footer.terms')}</Link>
          </li>
          <li>
            <Link to="/cgv">{t('pubHome.footer.sales')}</Link>
          </li>
          <li>
            <Link to="/confidentialite">{t('pubHome.footer.privacy')}</Link>
          </li>
          <li>
            <Link to="/accessibilite">{t('a11y.footer.accessibility')}</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
