import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Faq from '../components/conversion/Faq'
import { CONSEIL_FAQ } from '../content/faq'
import { useI18n } from '../context/I18nContext'
import { parLangue } from '../site/moteur/parLangue'
import Appel from '../site/commun/Appel'
import Icone from '../site/commun/Icone'
import Budget from '../site/conseil/Budget'
import Classeur from '../site/conseil/Classeur'
import Coupes from '../site/conseil/Coupes'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/conseil.css'

const ConseilCommunication = () => {
  useStylesDePage('conseil')
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.advice.seoTitle')}
        description={t('pubHome.advice.seoDescription')}
        keywords={t('pubHome.advice.seoKeywords')}
      />
      <StructuredData type="conseil-communication" />
      <section className="bloc conseil-tete" aria-labelledby="titre">
        <h1 id="titre">{t('siteConseil.choisirCeQuiMeriteVotreBudget')}</h1>
        <div className="conseil-intro">
          <p className="chapo">{t('siteConseil.nousExaminonsVosDepensesDeCommunication')}</p>
          <Link className="btn" to="/contact?besoin=com" data-analytics-cta="conseil_hero_besoin">
            {t('siteConseil.decrireMonBesoin')}
          </Link>
        </div>
        <Budget />
      </section>
      <Classeur />
      <Coupes />
      <section className="bloc aussi" id="et-aussi" aria-labelledby="t-aussi">
        <h2 id="t-aussi">{t('siteConseil.quandLeConseilMenePlusLoin')}</h2>
        <ul>
          <li>
            <Link to="/contact?besoin=marque" data-analytics-cta="conseil_job_marque">
              <b>{t('siteConseil.unNomUneIdentite')}</b>
              <span>{t('siteConseil.leNomLeLogoEtLeurs')}</span>
              <Icone n="fleche" />
            </Link>
          </li>
          <li>
            <Link to="/contact?besoin=outil" data-analytics-cta="conseil_job_outil">
              <b>{t('siteConseil.unOutilAVotreMesure')}</b>
              <span>{t('siteConseil.lEspaceClientLePlanningOu')}</span>
              <Icone n="fleche" />
            </Link>
          </li>
          <li>
            <Link to="/services/sites" data-analytics-cta="conseil_vers_sites">
              <b>{t('siteConseil.unSiteQuiDitLaMeme')}</b>
              <span>{t('siteConseil.ecritDepuisLeDebutSansModele')}</span>
              <Icone n="fleche" />
            </Link>
          </li>
        </ul>
      </section>
      <Faq items={CONSEIL_FAQ} />
      <Appel titre={t('siteConseil.montrezNousOuPartVotreBudget')} vers="/contact?besoin=com" suivi="conseil_fin">
        {t('siteConseil.citezDeuxOuTroisActionsEn')}
      </Appel>
    </>
  )
}

export default parLangue(ConseilCommunication)
