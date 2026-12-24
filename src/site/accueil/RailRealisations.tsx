import { Link } from 'react-router-dom'
import NewTabHint from '../../components/ui/NewTabHint'
import { PORTFOLIO_PROJECTS } from '../../content/portfolioProjects'
import Icone from '../commun/Icone'
import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'

/** Le site de Venio lui-même reste sur la page Réalisations : ici, on montre ce que les autres utilisent. */
const PROJETS = PORTFOLIO_PROJECTS.filter(({ slug }) => slug !== 'venio')

const RailRealisations = () => {
  const { t } = useI18n()
  const section = useScene<HTMLElement>(async () => (await import('./rail.anim')).monterRail)
  return (
    <section className="realisations" id="realisations" aria-labelledby="t-realisations" ref={section}>
      <div className="bloc rea-tete">
        <h2 id="t-realisations">{t('siteHome.desSitesAParcourirDesOutils')}</h2>
        <div>
          <p className="gris">{t('siteHome.chaqueEcranOuvreLeVraiSite')}</p>
          <div className="rea-boutons">
            <button type="button" data-sens="-1" aria-label={t('siteHome.realisationPrecedente')}>
              <Icone n="fleche" retourne />
            </button>
            <button type="button" data-sens="1" aria-label={t('siteHome.realisationSuivante')}>
              <Icone n="fleche" />
            </button>
          </div>
        </div>
      </div>
      <ul className="rail-rea">
        {PROJETS.map((projet) => (
          <li key={projet.slug}>
            <a href={projet.url} target="_blank" rel="noopener noreferrer">
              <span className="rea-ecrans">
                <span className="bureau">
                  <img src={projet.desktopImage} width="1440" height="900" alt="" loading="lazy" decoding="async" />
                </span>
                <span className="poche">
                  <img src={projet.mobileImage} width="390" height="844" alt="" loading="lazy" decoding="async" />
                </span>
              </span>
              <span className="rea-legende">
                <b>{projet.title}</b>
                <span>{projet.eyebrow}</span>
              </span>
              <NewTabHint />
            </a>
          </li>
        ))}
      </ul>
      <div className="bloc">
        <Link className="btn contour" to="/realisations">
          {t('siteHome.toutesLesRealisations')}
        </Link>
      </div>
    </section>
  )
}

export default RailRealisations
