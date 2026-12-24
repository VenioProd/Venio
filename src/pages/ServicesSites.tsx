import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Faq from '../components/conversion/Faq'
import { SITES_FAQ } from '../content/faq'
import { useI18n } from '../context/I18nContext'
import { parLangue } from '../site/moteur/parLangue'
import Depot from '../site/offres/Depot'
import DeuxVues from '../site/offres/DeuxVues'
import Enfilade from '../site/offres/Enfilade'
import Formules from '../site/offres/Formules'
import Operations from '../site/offres/Operations'
import Tableurs from '../site/offres/Tableurs'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/plateformes.css'
import '../styles/assemblage/formules.css'

const ServicesSites = () => {
  useStylesDePage('sites')
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.sites.seoTitle')}
        description={t('pubHome.sites.seoDescription')}
        keywords={t('pubHome.sites.seoKeywords')}
      />
      <StructuredData type="service-sites" />
      <Enfilade />
      <Tableurs />
      <Operations />
      <DeuxVues />
      <Depot />
      <Formules />
      <section className="bloc suffit" aria-labelledby="t-apres">
        <h2 id="t-apres">{t('siteOffres.unSiteARefaireOuA')}</h2>
        <div>
          <p>{t('siteOffres.nousRefaisonsUnSiteExistantEn')}</p>
          <p className="gris suffit-note">{t('siteOffres.vousPouvezArreterCeServiceA')}</p>
        </div>
      </section>
      <section className="bloc suffit" aria-labelledby="t-suffit">
        <h2 id="t-suffit">{t('siteOffres.quandUnLogicielDuMarcheSuffit')}</h2>
        <div>
          <p>{t('siteOffres.siUnLogicielExistantSaitGerer')}</p>
          <Link to="/contact?besoin=flou" data-analytics-cta="sites_logiciel">
            {t('siteOffres.poserLaQuestionAVenio')}
          </Link>
        </div>
      </section>
      <Faq items={SITES_FAQ} />
      <section className="fin" aria-labelledby="t-fin">
        <div className="bloc">
          <h2 id="t-fin">{t('siteOffres.dessinonsVotrePremiereVersion')}</h2>
          <div>
            <p>{t('siteOffres.decrivezUneOperationCouranteEtLes')}</p>
            <Link className="btn" to="/contact?besoin=outil" data-analytics-cta="sites_fin">
              {t('siteOffres.decrireCetteOperation')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default parLangue(ServicesSites)
