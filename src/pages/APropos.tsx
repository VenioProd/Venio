import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import Faq from '../components/conversion/Faq'
import NewTabHint from '../components/ui/NewTabHint'
import { APROPOS_FAQ } from '../content/faq'
import { PORTFOLIO_PROJECTS } from '../content/portfolioProjects'
import { useI18n } from '../context/I18nContext'
import { parLangue } from '../site/moteur/parLangue'
import GrandV from '../site/apropos/GrandV'
import Appel from '../site/commun/Appel'
import Icone from '../site/commun/Icone'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/apropos.css'

const CONVICTIONS = [
  {
    titre: 'siteApropos.uneRecommandationDoitPermettreDeChoisir' as const,
    texte: 'siteApropos.nousExpliquonsPourquoiPoursuivreUneDepense' as const,
  },
  {
    titre: 'siteApropos.vosContenusDeterminentLaFormeDu' as const,
    texte: 'siteApropos.nousPartonsDesQuestionsDeVos' as const,
  },
  {
    titre: 'siteApropos.unLogicielExistantPeutSuffire' as const,
    texte: 'siteApropos.nousRegardonsDAbordSiLe' as const,
  },
  {
    titre: 'siteApropos.vousDevezPouvoirChangerDePrestataire' as const,
    texte: 'siteApropos.nousDocumentonsLeCodeEtVous' as const,
  },
]

const POLES = [
  {
    nom: 'Decisio',
    texte: 'siteApropos.laCommunicationDesProfessionnelsDuDroit' as const,
    lien: 'https://decisio.paris',
  },
  {
    nom: 'Creatio',
    texte: 'siteApropos.desSupportsDeCoursPourLes' as const,
    lien: 'https://creatio.paris',
  },
  {
    nom: 'Formatio',
    texte: 'siteApropos.desParcoursDeFormationProfessionnelle' as const,
    lien: 'https://formatio.paris',
  },
]

const LOGICIELS = PORTFOLIO_PROJECTS.filter(({ slug }) => slug === 'yumi' || slug === 'jiraya')

const APropos = () => {
  useStylesDePage('apropos')
  const { t } = useI18n()
  return (
    <>
      <SEO
        title={t('pubHome.about.seoTitle')}
        description={t('pubHome.about.seoDescription')}
        keywords={t('pubHome.about.seoKeywords')}
      />
      <StructuredData type="apropos" />
      <section className="apropos-tete" aria-labelledby="titre">
        <div className="bloc">
          <div className="apropos-texte">
            <h1 id="titre">{t('siteApropos.venioConseilEtStudioWebA')}</h1>
            <p className="chapo">{t('siteApropos.nousConseillonsLesEntreprisesSurLeur')}</p>
          </div>
          <GrandV />
        </div>
      </section>

      <section className="convictions sombre" data-nuit aria-labelledby="t-choix">
        <div className="bloc">
          <h2 id="t-choix">{t('siteApropos.nosChoixDeTravail')}</h2>
          <ul>
            {CONVICTIONS.map(({ titre, texte }) => (
              <li key={titre}>
                <h3>{t(titre)}</h3>
                <p>{t(texte)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bloc maison" aria-labelledby="t-maison">
        <h2 id="t-maison">{t('siteApropos.lesLogicielsQueNousDevelopponsPour')}</h2>
        <div className="maison-paire">
          {LOGICIELS.map((projet) => (
            <article key={projet.slug}>
              <div className="maison-ecran">
                <img src={projet.desktopImage} width="1440" height="900" alt="" loading="lazy" />
              </div>
              <h3>{projet.title}</h3>
              <p className="gris">{projet.description}</p>
              <a className="lien" href={projet.url} target="_blank" rel="noopener noreferrer">
                {projet.linkLabel}
                <span className="vh"> {projet.title}</span>
                <Icone n="externe" />
                <NewTabHint />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="poles" id="poles" aria-labelledby="t-poles">
        <div className="bloc">
          <div className="poles-tete">
            <h2 id="t-poles">{t('siteApropos.lesPolesSpecialisesDeVenio')}</h2>
            <p className="chapo">{t('siteApropos.consacresAuxMetiersDuDroitEt')}</p>
          </div>
          <ul>
            {POLES.map(({ nom, texte, lien }) => (
              <li key={nom}>
                <a href={lien} target="_blank" rel="noopener noreferrer">
                  <b>{nom}</b>
                  <span>{t(texte)}</span>
                  <Icone n="externe" />
                  <NewTabHint />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={APROPOS_FAQ} />
      <Appel titre={t('siteApropos.faisonsConnaissance')} suivi="apropos_fin">
        {t('siteApropos.presentezNousVotreEntrepriseEnQuelques')}
      </Appel>
    </>
  )
}

export default parLangue(APropos)
