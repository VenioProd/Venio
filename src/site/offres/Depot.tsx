import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'
const Depot = () => {
  const { t } = useI18n()
  const depot = useScene<HTMLDivElement>(async () => (await import('./depot.anim')).monterDepot)
  return (
    <section className="code sombre" id="code" data-nuit aria-labelledby="t-code">
      <div className="bloc code-in">
        <div>
          <h2 id="t-code">{t('siteOffres.leCodeFaitPartieDeLa')}</h2>
          <p className="chapo">{t('siteOffres.nousVousRemettonsLeCodeEt')}</p>
        </div>
        <div className="depot ui" ref={depot}>
          <div className="arbre">
            <p>atelier-morel</p>
            <ul aria-hidden="true">
              <li>{t('siteOffres.clients')}</li>
              <li>{t('siteOffres.dossiers')}</li>
              <li>{t('siteOffres.planning')}</li>
              <li>{t('siteOffres.espaceClient')}</li>
              <li>{t('siteOffres.paiements')}</li>
            </ul>
            <p>{t('siteOffres.documentation')}</p>
            <div role="group" aria-label={t('siteOffres.lireLaDocumentation')}>
              <button type="button" aria-pressed="true">
                {t('siteOffres.installer')}
              </button>
              <button type="button" aria-pressed="false">
                {t('siteOffres.ajouterUneEtape')}
              </button>
              <button type="button" aria-pressed="false">
                {t('siteOffres.reglerLesAcces')}
              </button>
            </div>
          </div>
          <div className="lecture">
            <article>
              <h3>{t('siteOffres.installer')}</h3>
              <p>{t('siteOffres.copiezLeDossierSurVotreServeur')}</p>
              <pre>{`npm install
npm run verifier`}</pre>
            </article>
            <article hidden>
              <h3>{t('siteOffres.ajouterUneEtape')}</h3>
              <p>{t('siteOffres.lesEtapesDUnDossierSont')}</p>
              <pre>{`etapes = [
  'Devis', 'Dessin',
  'Atelier', 'Pose'
]`}</pre>
            </article>
            <article hidden>
              <h3>{t('siteOffres.reglerLesAcces')}</h3>
              <p>{t('siteOffres.chaqueRoleDeclareCeQuIl')}</p>
              <pre>{`client:  dossiers.lesSiens
atelier: dossiers, planning
gestion: tout`}</pre>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Depot
