import { useState } from 'react'
import NewTabHint from '../../components/ui/NewTabHint'
import { PORTFOLIO_PROJECTS, type PortfolioCategory } from '../../content/portfolioProjects'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import Icone from '../commun/Icone'
import { useFlip } from '../moteur/useFlip'
import { useScene } from '../moteur/useScene'

type Filtre = 'all' | PortfolioCategory

const FILTRES: { cle: Filtre; nom: MessageKey }[] = [
  { cle: 'all', nom: 'pubHome.work.filterAll' },
  { cle: 'site', nom: 'pubHome.work.filterSites' },
  { cle: 'produit', nom: 'pubHome.work.filterProducts' },
]

/** Les réalisations réelles : chaque écran ouvre le site ou le logiciel en ligne. */
const Projets = () => {
  const { t } = useI18n()
  const [filtre, setFiltre] = useState<Filtre>('all')
  const section = useScene<HTMLElement>(async () => (await import('./mur.anim')).monterMur)
  const { liste, changer } = useFlip<HTMLUListElement>('li')
  const projets = PORTFOLIO_PROJECTS.filter(({ category }) => filtre === 'all' || category === filtre)
  return (
    <section className="projets" id="projets" aria-labelledby="t-projets" ref={section}>
      <div className="bloc projets-tete">
        <h2 id="t-projets">{t('siteRealisations.enLigneAujourdHui')}</h2>
        <div className="filtres" role="group" aria-label={t('pubHome.work.filtersLabel')}>
          {FILTRES.map(({ cle, nom }) => (
            <button
              key={cle}
              type="button"
              aria-pressed={filtre === cle}
              onClick={() => void changer(() => setFiltre(cle))}
            >
              {t(nom)}
            </button>
          ))}
        </div>
      </div>
      <div className="mur-cadre">
        <ul className={`bloc mur ${filtre === 'all' ? 'complet' : ''}`} ref={liste}>
          {projets.map((projet) => (
            <li key={projet.slug} data-flip-id={projet.slug}>
              <a
                className="mur-ecran"
                href={projet.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img src={projet.desktopImage} width="1440" height="900" alt="" decoding="async" />
              </a>
              <div className="mur-texte">
                <h3>{projet.title}</h3>
                <p className="mur-type">{projet.eyebrow}</p>
                <p className="gris">{projet.description}</p>
                <a className="lien" href={projet.url} target="_blank" rel="noopener noreferrer">
                  {projet.linkLabel}
                  <span className="vh"> {projet.title}</span>
                  <Icone n="externe" />
                  <NewTabHint />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projets
