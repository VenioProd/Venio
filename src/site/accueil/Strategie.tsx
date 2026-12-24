import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const Strategie = () => {
  const { t } = useI18n()
  const tri = useScene<HTMLDivElement>(async () => (await import('./strategie.anim')).monterTri)
  return (
    <section className="bloc strategie" id="strategie" aria-labelledby="t-strategie">
      <div className="strategie-texte">
        <h2 id="t-strategie">{t('siteHome.lesDecisionsQuiPrecedentLeDessin')}</h2>
        <p className="chapo">
          <b>{t('siteHome.strategie')}</b> {t('siteHome.nousExaminonsVotreActiviteEtVotre')}
        </p>
        <dl className="faits">
          <div>
            <dt>{t('siteHome.livre')}</dt>
            <dd>{t('siteHome.unEtatDesLieuxEcritUn')}</dd>
          </div>
        </dl>
        <Link className="btn" to="/contact?besoin=flou" data-analytics-cta="accueil_diagnostic">
          {t('siteHome.demanderUnDiagnostic')}
        </Link>
      </div>
      <div className="tri ui" data-vue="decisions" ref={tri}>
        <div className="tri-tete">
          <span>
            <b>Atelier Morel</b>
            <small>{t('siteHome.etatDesLieuxDecembre')}</small>
          </span>
          <div className="bascule" role="group" aria-label={t('siteHome.choisirLaVue')}>
            <button type="button" data-vers="bilan" aria-pressed="false">
              {t('siteHome.toutPoser')}
            </button>
            <button type="button" data-vers="decisions" aria-pressed="true">
              {t('siteHome.decider')}
            </button>
          </div>
        </div>
        <div className="tri-plan">
          <span className="axe axe-y">{t('siteHome.effetSurLActivite')}</span>
          <span className="axe axe-x">{t('siteHome.effortAFournir')}</span>
          <svg className="seuil" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 82 100 26" fill="none" stroke="#1f4bff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <h3 className="tri-titre">{t('siteHome.aFaireDansLOrdre')}</h3>
          <ol className="tri-liste">
            <li className="idee" style={vars({ x: 4, y: 8 })}>
              <b>{t('siteHome.seConsacrerALAgencementSur')}</b>
              <small>{t('siteHome.janvier')}</small>
            </li>
            <li className="idee" style={vars({ x: 12, y: 34 })}>
              <b>{t('siteHome.annoncerLesDelaisDesLeDevis')}</b>
              <small>{t('siteHome.janvier')}</small>
            </li>
            <li className="idee" style={vars({ x: 35, y: 21 })}>
              <b>{t('siteHome.montrerLesChantiersTermines')}</b>
              <small>{t('siteHome.fevrier')}</small>
            </li>
            <li className="idee" style={vars({ x: 53, y: 6 })}>
              <b>{t('siteHome.reunirLesDossiersDansUnSeul')}</b>
              <small>{t('siteHome.mars')}</small>
            </li>
          </ol>
          <h3 className="tri-titre">{t('siteHome.ceQuOnArrete')}</h3>
          <ul className="tri-liste">
            <li className="idee non" style={vars({ x: 22, y: 80 })}>
              <b>{t('siteHome.lesPetitesReparations')}</b>
              <small>{t('siteHome.janvier')}</small>
            </li>
            <li className="idee non" style={vars({ x: 56, y: 70 })}>
              <b>{t('siteHome.leStandAuSalonDeMars')}</b>
              <small>{t('siteHome.mars')}</small>
            </li>
            <li className="idee non" style={vars({ x: 42, y: 55 })}>
              <b>{t('siteHome.laRemiseDeFinDAnnee')}</b>
              <small>{t('siteHome.decembre')}</small>
            </li>
          </ul>
        </div>
        <small className="mention">{t('siteHome.donneesDIllustration')}</small>
      </div>
    </section>
  )
}

export default Strategie
