import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Faq from '../components/conversion/Faq'
import { METHODE_FAQ } from '../content/faq'
import { useI18n } from '../context/I18nContext'
import { parLangue } from '../site/moteur/parLangue'
import Appel from '../site/commun/Appel'
import Calendrier from '../site/methode/Calendrier'
import Etapes from '../site/methode/Etapes'
import Point from '../site/methode/Point'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/methode-etats.css'
import '../styles/assemblage/methode.css'

const Methode = () => {
  useStylesDePage('methode')
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.method.seoTitle')}
        description={t('pubHome.method.seoDescription')}
        keywords={t('pubHome.method.seoKeywords')}
      />
      <StructuredData type="method" />
      <section className="bloc methode-tete" aria-labelledby="titre">
        <h1 id="titre">{t('siteMethode.duPremierEchangeALaLivraison')}</h1>
        <p className="chapo">{t('siteMethode.vousSavezQuandIntervenirEtCe')}</p>
      </section>
      <Etapes />
      <Point />
      <Calendrier />
      <Faq items={METHODE_FAQ} />
      <Appel titre={t('siteMethode.commenconsParLeCadrage')} suivi="methode_fin">
        {t('siteMethode.racontezNousUneJourneeDeTravail')}
      </Appel>
    </>
  )
}

export default parLangue(Methode)
