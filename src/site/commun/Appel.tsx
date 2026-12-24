import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'

interface Props {
  titre: string
  children: ReactNode
  bouton?: string
  vers?: string
  suivi: string
}

/** Fin de page : l'écran attend les modules du visiteur. Les emplacements vides se rangent autour de la brique. */
const Appel = ({ titre, children, bouton, vers = '/contact', suivi }: Props) => {
  const { t } = useI18n()
  const cadre = useScene<HTMLDivElement>(async () => (await import('./appel.anim')).monterAppel)
  return (
    <section className="bloc appel" aria-labelledby="t-appel">
      <div className="cadre-vide" ref={cadre}>
        {['v1', 'v2', 'v3', 'v4', 'v5'].map((place) => (
          <i key={place} className={`place ${place}`} aria-hidden="true" />
        ))}
        <div className="appel-texte">
          <h2 id="t-appel">{titre}</h2>
          <p>{children}</p>
          <Link className="btn" to={vers} data-analytics-cta={suivi}>
            {bouton ?? t('siteCommun.nav.appel')}
          </Link>
          <ul>
            <li>{t('siteCommun.sansEngagement')}</li>
            <li>{t('siteCommun.reponseSous48HOuvrees')}</li>
            <li>{t('siteCommun.propositionEcrite')}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Appel
