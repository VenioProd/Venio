import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useI18n } from '../context/I18nContext'
import { ADMIN_ROLES } from '../lib/permissions'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/introuvable.css'

/** Sert aussi aux espaces privés : la mise en page du site public ne s'applique que sous son thème. */
export default function NotFound() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const { t } = useI18n()
  const prive = /^\/(admin|espace-client|commercial)(\/|$)/.test(pathname)
  useStylesDePage(...(prive ? [] : (['introuvable'] as const)))
  const contenu = (
    <>
      <Helmet>
        <title>{t('shell.notFound.title')}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1 style={prive ? { fontSize: 32, fontWeight: 600, textTransform: 'none' } : undefined}>
        {t('shell.notFound.title')}
      </h1>
      <p style={prive ? { fontWeight: 400 } : undefined}>{t('shell.notFound.description')}</p>
      <p style={prive ? { fontWeight: 400 } : undefined}>
        <Link className={prive ? undefined : 'btn'} to="/">
          {t('shell.notFound.home')}
        </Link>
      </p>
      {user && ADMIN_ROLES.includes(user.role) && (
        <p style={prive ? { fontWeight: 400 } : undefined}>
          <Link className={prive ? undefined : 'lien'} to="/admin">
            {t('shell.nav.adminHome')}
          </Link>
        </p>
      )}
    </>
  )
  if (prive) return <div style={{ maxWidth: 640, margin: '80px auto', padding: 24, fontWeight: 400 }}>{contenu}</div>
  return (
    <div className="bloc introuvable">
      <div className="introuvable-texte">{contenu}</div>
      <div className="introuvable-ecran" aria-hidden="true">
        <i className="p1" />
        <i className="p2" />
        <i className="p3" />
        <i className="p4" />
        <i className="trou" />
        <i className="p5" />
        <i className="tombee" />
      </div>
    </div>
  )
}
