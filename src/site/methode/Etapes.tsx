import { useScene } from '../moteur/useScene'
import { vars } from '../commun/vars'
import Etat from './Etat'
import { useI18n } from '../../context/I18nContext'

const ETAPES = [
  {
    nom: 'siteMethode.cadrer' as const,
    texte: 'siteMethode.nousDefinissonsCeQueLeProjet' as const,
    role: 'siteMethode.montrerCommentVousTravaillezEtDesigner' as const,
    livrables: [
      'siteMethode.noteDeCadrage' as const,
      'siteMethode.listeDesFonctionsParPriorite' as const,
      'siteMethode.calendrierPrevisionnel' as const,
    ],
  },
  {
    nom: 'siteMethode.concevoir' as const,
    texte: 'siteMethode.nousOrganisonsLesContenusEtDessinons' as const,
    role: 'siteMethode.verifierLesParcoursEtRassemblerLes' as const,
    livrables: [
      'siteMethode.planDesContenus' as const,
      'siteMethode.parcoursDesUtilisateurs' as const,
      'siteMethode.maquettesDesEcrans' as const,
    ],
  },
  {
    nom: 'siteMethode.construire' as const,
    texte: 'siteMethode.nousDevelopponsLesFonctionsEtLes' as const,
    role: 'siteMethode.fournirLesContenusEtLesAcces' as const,
    livrables: [
      'siteMethode.siteOuPlateformeFonctionnelle' as const,
      'siteMethode.connexionsAuxLogicielsPrevus' as const,
      'siteMethode.versionReserveeAuxEssais' as const,
    ],
  },
  {
    nom: 'siteMethode.recetter' as const,
    texte: 'siteMethode.nousVerifionsQueToutCeQui' as const,
    role: 'siteMethode.essayerLeSiteEnSituationEt' as const,
    livrables: [
      'siteMethode.listeDesVerifications' as const,
      'siteMethode.versionCorrigee' as const,
      'siteMethode.planDeMiseEnLigne' as const,
    ],
  },
  {
    nom: 'siteMethode.transmettre' as const,
    texte: 'siteMethode.nousMettonsLeSiteEnLigne' as const,
    role: 'siteMethode.verifierVosAccesEtRealiserLes' as const,
    livrables: [
      'siteMethode.accesAuSite' as const,
      'siteMethode.codeEtDocumentation' as const,
      'siteMethode.seanceDePriseEnMain' as const,
    ],
  },
]

/** La pile reste à l'écran ; l'étape lue fait lever sa plaque. */
const Etapes = () => {
  const { t } = useI18n()
  const racine = useScene<HTMLDivElement>(async () => (await import('./etapes.anim')).monterEtapes)
  return (
    <div className="bloc parcours" ref={racine} data-etape="1">
      <div className="pile-cadre" aria-hidden="true">
        <div className="pile">
          {ETAPES.map((etape, i) => (
            <div key={etape.nom} className={`plaque ${i ? '' : 'levee'}`} style={vars({ n: i })}>
              <Etat n={i + 1} />
            </div>
          ))}
        </div>
      </div>
      <ol className="parcours-etapes">
        {ETAPES.map((etape, i) => (
          <li key={etape.nom} className={i ? '' : 'active'}>
            <div className="etat-mobile" aria-hidden="true">
              <Etat n={i + 1} />
            </div>
            <h2>{t(etape.nom)}</h2>
            <p className="parcours-texte">{t(etape.texte)}</p>
            <h3>{t('siteMethode.votreRole')}</h3>
            <p className="gris">{t(etape.role)}</p>
            <h3>{t('siteMethode.livrables')}</h3>
            <ul>
              {etape.livrables.map((livrable) => (
                <li key={livrable}>{t(livrable)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Etapes
