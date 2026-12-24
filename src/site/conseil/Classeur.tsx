import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icone from '../commun/Icone'
import { vars } from '../commun/vars'
import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'

interface Prestation {
  nom: MessageKey
  texte: MessageKey
  livre: MessageKey
  inutile: MessageKey
  besoin: string
  feuillet: ReactNode
}

const Diagnostic = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.etatDesLieux')}</b>
      <ul className="f-tri">
        <li>
          {t('siteConseil.contratsDEntretien')} <span className="puce b">{t('siteConseil.enPremier')}</span>
        </li>
        <li>
          {t('siteConseil.annoncesLocales')} <span className="puce b">{t('siteConseil.onPoursuit')}</span>
        </li>
        <li>
          {t('siteConseil.regrouperLesInterventions')} <span className="puce b">{t('siteConseil.onPoursuit')}</span>
        </li>
        <li className="non">
          {t('siteConseil.prospectus')} <span className="puce">{t('siteConseil.onArrete')}</span>
        </li>
        <li className="non">
          {t('siteConseil.salonDeMars')} <span className="puce">{t('siteConseil.onArrete')}</span>
        </li>
      </ul>
    </>
  )
}

const Message = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.guideDeMessage')}</b>
      <p className="f-phrase">{t('siteConseil.nousFabriquonsDesTablesAvecVotre')}</p>
      <dl className="f-guide">
        <div>
          <dt>{t('siteConseil.pourQui')}</dt>
          <dd>{t('siteConseil.lesFamillesQuiRefontLeursSols')}</dd>
        </div>
        <div>
          <dt>{t('siteConseil.laPreuve')}</dt>
          <dd>{t('siteConseil.leCheneEstReleveTrieEt')}</dd>
        </div>
        <div>
          <dt>{t('siteConseil.onEvite')}</dt>
          <dd>
            <s>{t('siteConseil.solutionsInnovantes')}</s>
          </dd>
        </div>
      </dl>
    </>
  )
}

/** Deux semaines sur trois ont une parution : un rythme tenable. */
const PARUTIONS: Record<number, string> = { 1: 'a', 3: 'b', 7: 'c', 10: 'a', 13: 'b', 17: 'a', 18: 'c' }
const Plan = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.calendrierDeMars')}</b>
      <div className="f-mois">
        {Array.from({ length: 20 }, (_, i) => (
          <i key={i} className={PARUTIONS[i]} />
        ))}
      </div>
      <ul className="f-legende">
        <li className="a">{t('siteConseil.reseaux')}</li>
        <li className="b">{t('siteConseil.site')}</li>
        <li className="c">{t('siteConseil.lettre')}</li>
      </ul>
    </>
  )
}

const Contenus = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.modeleDePublication')}</b>
      <div className="f-photo">
        <Icone n="table" />
      </div>
      <p className="f-legende-photo">{t('siteConseil.leCheneDeCetteTableRetrouve')}</p>
      <ul className="f-sujets">
        <li>{t('siteConseil.avantApres')}</li>
        <li>{t('siteConseil.uneQuestionDeClient')}</li>
        <li>{t('siteConseil.unGesteDAtelier')}</li>
      </ul>
    </>
  )
}

const DEMANDES = [
  { nom: 'siteConseil.tablesSurMesure' as const, v: 0.92 },
  { nom: 'siteConseil.bibliotheques' as const, v: 0.64 },
  { nom: 'siteConseil.entretien' as const, v: 0.41 },
  { nom: 'siteConseil.petitesReparations' as const, v: 0.16 },
]
const Mesure = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.demandesRecuesParOffre')}</b>
      <ul className="f-barres">
        {DEMANDES.map(({ nom, v }) => (
          <li key={nom}>
            <span>{t(nom)}</span>
            <i style={vars({ v })} />
          </li>
        ))}
      </ul>
      <p className="f-note">{t('siteConseil.decisionDuMoisConsacrerDeuxPublications')}</p>
    </>
  )
}

const Marque = () => {
  const { t } = useI18n()
  return (
    <>
      <b className="f-titre">{t('siteConseil.guideDeMarque')}</b>
      <p className="f-enseigne">
        Atelier
        <br />
        Morel
      </p>
      <div className="f-teintes">
        <i />
        <i />
        <i />
        <i />
      </div>
      <dl className="f-guide">
        <div>
          <dt>{t('siteConseil.surLeDevis')}</dt>
          <dd>{t('siteConseil.atelierMorelMenuisiers')}</dd>
        </div>
        <div>
          <dt>{t('siteConseil.auTelephone')}</dt>
          <dd>{t('siteConseil.lAtelierBonjour')}</dd>
        </div>
      </dl>
    </>
  )
}

const PRESTATIONS: Prestation[] = [
  {
    nom: 'siteConseil.diagnostic' as const,
    texte: 'siteConseil.vosDepensesRapprocheesDesDemandesRecues' as const,
    livre: 'siteConseil.unEtatDesLieuxEcrit' as const,
    inutile: 'siteConseil.vousVoulezSeulementFaireConfirmerVos' as const,
    besoin: 'flou',
    feuillet: <Diagnostic />,
  },
  {
    nom: 'siteConseil.positionnement' as const,
    texte: 'siteConseil.aQuiVotreOffreSAdresse' as const,
    livre: 'siteConseil.unGuideDeMessage' as const,
    inutile: 'siteConseil.vousHesitezEncoreSurCeQue' as const,
    besoin: 'com',
    feuillet: <Message />,
  },
  {
    nom: 'siteConseil.planDeCommunication' as const,
    texte: 'siteConseil.desSupportsEtUnRythmeAdaptes' as const,
    livre: 'siteConseil.unPlanEtSonCalendrier' as const,
    inutile: 'siteConseil.personneChezVousNADeux' as const,
    besoin: 'com',
    feuillet: <Plan />,
  },
  {
    nom: 'siteConseil.contenusEtReseaux' as const,
    texte: 'siteConseil.desSujetsTiresDeVosRealisations' as const,
    livre: 'siteConseil.uneLigneEditorialeEtDesModeles' as const,
    inutile: 'siteConseil.vousNAvezEncoreNiTravail' as const,
    besoin: 'com',
    feuillet: <Contenus />,
  },
  {
    nom: 'siteConseil.acquisitionEtMesure' as const,
    texte: 'siteConseil.lesVisitesEtLesDemandesIssues' as const,
    livre: 'siteConseil.unTableauDeSuiviMensuel' as const,
    inutile: 'siteConseil.votreSiteNeFaitPasEncore' as const,
    besoin: 'com',
    feuillet: <Mesure />,
  },
  {
    nom: 'siteConseil.marque' as const,
    texte: 'siteConseil.votreNomEtVotreManiereDe' as const,
    livre: 'siteConseil.unGuideDUtilisationDeVotre' as const,
    inutile: 'siteConseil.laDifficulteVientDeLaNegociation' as const,
    besoin: 'marque',
    feuillet: <Marque />,
  },
]

/** Six prestations, six documents : chacun arrive à plat dans la perspective et se pose sur la pile. */
const Classeur = () => {
  const { t } = useI18n()
  const section = useScene<HTMLElement>(async () => (await import('./classeur.anim')).monterClasseur)
  return (
    <section className="classeur" id="prestations" aria-labelledby="t-prestations" ref={section}>
      <div className="bloc">
        <h2 id="t-prestations">{t('siteConseil.chaqueMissionPeutEtreConfieeSeparement')}</h2>
        <div className="classeur-in">
          {PRESTATIONS.map(({ nom, texte, livre, inutile, besoin, feuillet }, i) => (
            <article key={nom} style={vars({ i, rang: i + 1 })}>
              <div className="prestation">
                <h3>{t(nom)}</h3>
                <p className="gris">{t(texte)}</p>
                <dl className="faits">
                  <div>
                    <dt>{t('siteConseil.livre')}</dt>
                    <dd>{t(livre)}</dd>
                  </div>
                  <div>
                    <dt>{t('siteConseil.inutileSi')}</dt>
                    <dd>{t(inutile)}</dd>
                  </div>
                </dl>
                <Link
                  className="lien"
                  to={`/contact?besoin=${besoin}`}
                  data-analytics-cta={`conseil_prestation_${i + 1}`}
                >
                  {t('siteConseil.enParler')}
                  <span className="vh"> ({t(nom)})</span>
                </Link>
              </div>
              <div className="feuillet-place" aria-hidden="true">
                <div className="feuillet ui">
                  <span className="onglet">{t(nom)}</span>
                  {feuillet}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mention">{t('siteConseil.documentsDIllustrationDUnAtelier')}</p>
      </div>
    </section>
  )
}

export default Classeur
