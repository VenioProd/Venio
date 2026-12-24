import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'
const Contrat = () => {
  const { t } = useI18n()
  const section = useScene<HTMLElement>(async () => (await import('./contrat.anim')).monterContrat)
  return (
    <section ref={section} className="contrat sombre" id="contrat" data-nuit aria-labelledby="t-contrat">
      <div className="bloc">
        <h2 id="t-contrat">{t('siteHome.ceQueGarantitVotreContrat')}</h2>
        <ul>
          <li>
            <h3>{t('siteHome.leCodeVousAppartient')}</h3>
            <p>{t('siteHome.vousPouvezConfierLaSuiteA')}</p>
            <div className="g g-code ui" aria-hidden="true">
              <span className="g-lieu">
                <i></i>
                <small>Venio</small>
              </span>
              <span className="g-lieu">
                <i></i>
                <small>{t('siteHome.chezVous')}</small>
              </span>
              <span className="g-lot">
                <b>{t('siteHome.votreCode')}</b>
                <small>{t('siteHome.etSaDocumentation')}</small>
              </span>
            </div>
          </li>
          <li>
            <h3>{t('siteHome.aucunModelePrefabrique')}</h3>
            <p>{t('siteHome.laDispositionDesPagesDecouleDe')}</p>
            <div className="g g-plan" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
          </li>
          <li>
            <h3>{t('siteHome.aucuneLimiteDOutil')}</h3>
            <p>{t('siteHome.nousEcrivonsAussiLesFonctionsQui')}</p>
            <div className="g g-fonctions ui" aria-hidden="true">
              <span>{t('siteHome.clients')}</span>
              <span>{t('siteHome.dossiers')}</span>
              <span>{t('siteHome.planning')}</span>
              <span className="neuf">{t('siteHome.releveDeCotes')}</span>
              <span className="neuf">{t('siteHome.decoupeDuBois')}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Contrat
