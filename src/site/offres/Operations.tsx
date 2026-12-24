import { useScene } from '../moteur/useScene'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const Operations = () => {
  const { t } = useI18n()
  const outil = useScene<HTMLDivElement>(async () => {
    const { monterOperations } = await import('./operations.anim')
    return (racine) =>
      monterOperations(racine, {
        aucun: t('siteOffres.aucunReglement'),
        evenements: {
          devis: t('siteOffres.devis'),
          cotes: t('siteOffres.cotes'),
          dessin: t('siteOffres.dessin'),
          atelier: t('siteOffres.atelier'),
          pose: t('siteOffres.pose'),
        },
        dates: [
          t('siteOffres.n6Janvier'),
          t('siteOffres.n5Janvier'),
          t('siteOffres.n4Novembre'),
          t('siteOffres.n12Janvier'),
          t('siteOffres.n9Octobre'),
          t('siteOffres.n8Janvier'),
        ],
      })
  })
  return (
    <section className="operations" id="outil" aria-labelledby="t-outil">
      <div className="bloc">
        <div className="op-tete">
          <h2 id="t-outil">{t('siteOffres.unOutilQuiReunitLesOperations')}</h2>
          <p className="chapo">{t('siteOffres.lesConnexionsPrevuesAvecVosLogiciels')}</p>
        </div>
        <div className="op ui" ref={outil}>
          <div className="op-liste" role="group" aria-label={t('siteOffres.choisirUnDossier')}>
            <button type="button" data-d="D-123" aria-pressed="false">
              <small>D-123</small>
              <b>{t('siteOffres.dressingSousPente')}</b>
              <span>Inès Marchal</span>
            </button>
            <button type="button" data-d="D-121" aria-pressed="false">
              <small>D-121</small>
              <b>{t('siteOffres.comptoirDAccueil')}</b>
              <span>Hôtel Belloy</span>
            </button>
            <button type="button" data-d="D-119" aria-pressed="false">
              <small>D-119</small>
              <b>{t('siteOffres.bureauxEtCloisons')}</b>
              <span>Cabinet Aubry</span>
            </button>
            <button type="button" data-d="D-118" aria-pressed="true">
              <small>D-118</small>
              <b>{t('siteOffres.bibliotheque')}</b>
              <span>Claire Vasseur</span>
            </button>
            <button type="button" data-d="D-115" aria-pressed="false">
              <small>D-115</small>
              <b>{t('siteOffres.cuisineEnChene')}</b>
              <span>Karim Haddad</span>
            </button>
          </div>
          <div className="op-vues" aria-live="polite">
            <div className="panneau op-fiche">
              <small>{t('siteOffres.client')}</small>
              <strong data-o="nom">Claire Vasseur</strong>
              <span data-o="ville">Paris 11e</span>
              <div className="op-pas">
                <span>{t('siteOffres.devis')}</span>
                <span>{t('siteOffres.dessin')}</span>
                <span>{t('siteOffres.atelier')}</span>
                <span className="ici">{t('siteOffres.pose')}</span>
              </div>
            </div>
            <div className="panneau op-paie">
              <small>{t('siteOffres.reglements')}</small>
              <strong data-o="regle">5&nbsp;880&nbsp;€</strong>
              <span>
                {t('siteOffres.sur')} <span data-o="montant">8&nbsp;400&nbsp;€</span>
              </span>
              <i className="op-jauge">
                <i style={vars({ v: 0.7 })}></i>
              </i>
              <ul data-o="versements">
                <li>
                  <span>{t('siteOffres.n4Novembre')}</span>
                  <b>3&nbsp;360&nbsp;€</b>
                </li>
                <li>
                  <span>{t('siteOffres.n12Janvier')}</span>
                  <b>2&nbsp;520&nbsp;€</b>
                </li>
              </ul>
            </div>
            <div className="panneau op-sem">
              <small>{t('siteOffres.planningSemaineDu11Janvier')}</small>
              <div>
                <div>
                  <p>{t('siteOffres.lun')}</p>
                </div>
                <div>
                  <p>{t('siteOffres.mar')}</p>
                  <span>{t('siteOffres.atelier')}</span>
                </div>
                <div>
                  <p>{t('siteOffres.mer')}</p>
                </div>
                <div>
                  <p>{t('siteOffres.jeu')}</p>
                  <span>{t('siteOffres.pose')}</span>
                </div>
                <div>
                  <p>{t('siteOffres.ven')}</p>
                </div>
              </div>
            </div>
            <div className="op-liens">
              <span>{t('siteOffres.comptabilite')}</span>
              <span>{t('siteOffres.messagerie')}</span>
              <span>{t('siteOffres.agenda')}</span>
              <small>{t('siteOffres.reliesAuDossier')}</small>
            </div>
          </div>
        </div>
        <small className="mention">{t('siteOffres.donneesDIllustration')}</small>
      </div>
    </section>
  )
}

export default Operations
