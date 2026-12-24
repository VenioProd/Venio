import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Faq from '../components/conversion/Faq'
import { HOME_FAQ } from '../content/faq'
import { useI18n } from '../context/I18nContext'
import { parLangue } from '../site/moteur/parLangue'
import Communication from '../site/accueil/Communication'
import Contrat from '../site/accueil/Contrat'
import Ouverture from '../site/accueil/Ouverture'
import RailRealisations from '../site/accueil/RailRealisations'
import Relais from '../site/accueil/Relais'
import SeizePlateformes from '../site/accueil/SeizePlateformes'
import Strategie from '../site/accueil/Strategie'
import Appel from '../site/commun/Appel'
import '../styles/assemblage/scene.css'
import '../styles/assemblage/accueil.css'

const Home = () => {
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.home.seoTitle')}
        description={t('pubHome.home.seoDescription')}
        keywords={t('pubHome.home.seoKeywords')}
      />
      <StructuredData type="home" />
      <Ouverture />
      <Strategie />
      <Communication />
      <Relais />
      <SeizePlateformes />
      <RailRealisations />
      <Contrat />
      <Faq items={HOME_FAQ} />
      <Appel titre={t('siteHome.commenconsParVotreEcranDeTravail')} suivi="accueil_fin">
        {t('siteHome.racontezNousCeQueVousFaites')}
      </Appel>
    </>
  )
}

export default parLangue(Home)
