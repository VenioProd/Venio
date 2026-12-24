import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import { useI18n } from '../context/I18nContext'
import Appel from '../site/commun/Appel'
import Demonstrations from '../site/portfolio/Demonstrations'
import Projets from '../site/portfolio/Projets'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/portfolio.css'

const Realisations = () => {
  useStylesDePage('realisations')
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.work.seoTitle')}
        description={t('pubHome.work.seoDescription')}
        keywords={t('pubHome.work.seoKeywords')}
      />
      <StructuredData type="realisations" />
      <section className="bloc rea-ouverture" aria-labelledby="titre">
        <h1 id="titre">{t('siteRealisations.lesProjetsRealisesParVenio')}</h1>
        <div>
          <p className="chapo">{t('siteRealisations.desSitesDesLogicielsEtDes')}</p>
          <p className="rea-sommaire">
            <a href="#projets">{t('siteRealisations.neufRealisationsEnLigne')}</a>
            <a href="#plateformes">{t('siteRealisations.seizePlateformesDeDemonstration')}</a>
          </p>
        </div>
      </section>
      <Projets />
      <Demonstrations />
      <Appel titre={t('siteRealisations.votreMetierASaPlaceIci')} suivi="realisations_fin">
        {t('siteRealisations.decrivezUneTacheQuiVousPrend')}
      </Appel>
    </>
  )
}

export const CaseStudyDetail = () => <Realisations />

export default Realisations
