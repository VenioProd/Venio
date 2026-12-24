import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const Communication = () => {
  const { t } = useI18n()
  const agenda = useScene<HTMLDivElement>(async () => (await import('./communication.anim')).monterAgenda)
  return (
    <section className="communication" id="communication" aria-labelledby="t-communication">
      <div className="bloc com-tete">
        <h2 id="t-communication">{t('siteHome.unePlacePourChaqueMessage')}</h2>
        <div>
          <p className="chapo">
            <b>{t('siteHome.communication')}</b> {t('siteHome.nousChoisissonsLesSujetsEtLes')}
          </p>
          <dl className="faits">
            <div>
              <dt>{t('siteHome.livre')}</dt>
              <dd>{t('siteHome.unPlanUnCalendrierUneLigne')}</dd>
            </div>
          </dl>
          <div className="com-actions">
            <Link className="btn" to="/conseil-communication" data-analytics-cta="accueil_conseil">
              {t('siteHome.voirLesSixPrestations')}
            </Link>
            <Link className="btn contour" to="/contact?besoin=com" data-analytics-cta="accueil_communication">
              {t('siteHome.preparerMonPlanDeCommunication')}
            </Link>
          </div>
        </div>
      </div>
      <div className="bloc agenda ui" ref={agenda}>
        <div className="agenda-tete">
          <h3>
            {t('siteHome.fevrier')} <small>Atelier Morel</small>
          </h3>
          <div className="publics" role="group" aria-label={t('siteHome.choixDesPublics')}>
            <button type="button" data-public="" aria-pressed="true">
              {t('siteHome.tousLesPublics')}
            </button>
            <button type="button" data-public="particuliers" aria-pressed="false">
              {t('siteHome.particuliers')}
            </button>
            <button type="button" data-public="architectes" aria-pressed="false">
              {t('siteHome.architectes')}
            </button>
            <button type="button" data-public="commerces" aria-pressed="false">
              {t('siteHome.commerces')}
            </button>
          </div>
        </div>
        <ol className="mois">
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.lundi')}</span> 1
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.mardi')}</span> 2
            </span>
            <div className="contenu site" data-public="particuliers">
              <small>{t('siteHome.article')}</small>
              <b>{t('siteHome.uneBibliothequeSousLesToits')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.mercredi')}</span> 3
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.jeudi')}</span> 4
            </span>
            <div className="contenu reseaux" data-public="particuliers">
              <small>{t('siteHome.photos')}</small>
              <b>{t('siteHome.troisImagesDeLaPose')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.vendredi')}</span> 5
            </span>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.lundi')}</span> 8
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.mardi')}</span> 9
            </span>
            <div className="contenu lettre" data-public="architectes">
              <small>{t('siteHome.lettre')}</small>
              <b>{t('siteHome.lesDelaisDuPrintemps')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.mercredi')}</span> 10
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.jeudi')}</span> 11
            </span>
            <div className="contenu site" data-public="particuliers">
              <small>{t('siteHome.article')}</small>
              <b>{t('siteHome.choisirUnChene')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.vendredi')}</span> 12
            </span>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.lundi')}</span> 15
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.mardi')}</span> 16
            </span>
            <div className="contenu reseaux" data-public="commerces">
              <small>{t('siteHome.photos')}</small>
              <b>{t('siteHome.unComptoirPourLHotelBelloy')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.mercredi')}</span> 17
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.jeudi')}</span> 18
            </span>
            <div className="contenu lettre" data-public="architectes">
              <small>{t('siteHome.lettre')}</small>
              <b>{t('siteHome.nosPlansTypesATelecharger')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.vendredi')}</span> 19
            </span>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.lundi')}</span> 22
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.mardi')}</span> 23
            </span>
            <div className="contenu site" data-public="commerces">
              <small>{t('siteHome.article')}</small>
              <b>{t('siteHome.desRayonnagesDeLibrairie')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.mercredi')}</span> 24
            </span>
          </li>
          <li>
            <span className="date">
              <span>{t('siteHome.jeudi')}</span> 25
            </span>
            <div className="contenu reseaux" data-public="particuliers">
              <small>{t('siteHome.photos')}</small>
              <b>{t('siteHome.uneJourneeALAtelier')}</b>
            </div>
          </li>
          <li className="rien">
            <span className="date">
              <span>{t('siteHome.vendredi')}</span> 26
            </span>
          </li>
        </ol>
        <div className="mesure">
          <p>
            <b>{t('siteHome.mesureDesResultats')}</b>
            <span className="gris">
              <span data-visites>1&nbsp;320</span> {t('siteHome.visitesSurLeSiteEnFevrier')}
            </span>
          </p>
          <ul>
            <li>
              <span>{t('siteHome.site')}</span>
              <i style={vars({ v: 1 })}></i>
              <b data-m="site">640</b>
            </li>
            <li>
              <span>{t('siteHome.reseaux')}</span>
              <i style={vars({ v: 0.6406 })}></i>
              <b data-m="reseaux">410</b>
            </li>
            <li>
              <span>{t('siteHome.lettre')}</span>
              <i style={vars({ v: 0.4219 })}></i>
              <b data-m="lettre">270</b>
            </li>
          </ul>
        </div>
        <small className="mention">{t('siteHome.donneesDIllustration')}</small>
      </div>
    </section>
  )
}

export default Communication
