import { useScene } from '../moteur/useScene'
import Icone from '../commun/Icone'
import { useI18n } from '../../context/I18nContext'

const DeuxVues = () => {
  const { t } = useI18n()
  const duo = useScene<HTMLDivElement>(async () => (await import('./deuxVues.anim')).monterDeuxVues)
  return (
    <section className="bloc entree" id="espace-client" aria-labelledby="t-entree">
      <div className="entree-texte">
        <h2 id="t-entree">{t('siteOffres.uneEntreeReserveeAVosClients')}</h2>
        <p className="chapo">{t('siteOffres.selonVosBesoinsChacunConsulteSon')}</p>
      </div>
      <div className="duo" ref={duo}>
        <div className="duo-cadre ui">
          <div className="vue equipe" aria-hidden="true">
            <div className="vue-tete">
              <b>{t('siteOffres.bibliothequeSurMesure')}</b>
              <span className="puce">D-118, C. Vasseur</span>
            </div>
            <div className="vue-corps">
              <Icone n="biblio" />
              <ul>
                <li>
                  <span>{t('siteOffres.pose')}</span>
                  <b>{t('siteOffres.jeudi148H30')}</b>
                </li>
                <li>
                  <span>{t('siteOffres.resteAEncaisser')}</span>
                  <b>2&nbsp;520&nbsp;€</b>
                </li>
                <li>
                  <span>{t('siteOffres.heuresPrevues')}</span>
                  <b>{t('siteOffres.n46H')}</b>
                </li>
                <li>
                  <span>{t('siteOffres.achatDuBois')}</span>
                  <b>1&nbsp;150&nbsp;€</b>
                </li>
              </ul>
              <div className="note">
                <small>{t('siteOffres.noteInterne')}</small>
                {t('siteOffres.prevoirDeuxPersonnesPourLaMontee')}
              </div>
            </div>
          </div>
          <div className="vue client" aria-hidden="true">
            <div className="vue-tete">
              <b>{t('siteOffres.votreBibliotheque')}</b>
              <span className="puce b">{t('siteOffres.bonjourClaire')}</span>
            </div>
            <div className="vue-corps">
              <Icone n="biblio" />
              <ul>
                <li>
                  <span>{t('siteOffres.pose')}</span>
                  <b>{t('siteOffres.jeudi148H30')}</b>
                </li>
                <li>
                  <span>{t('siteOffres.resteARegler')}</span>
                  <b>2&nbsp;520&nbsp;€</b>
                </li>
                <li>
                  <span>{t('siteOffres.votreDevis')}</span>
                  <b className="tl">{t('siteOffres.telecharger')}</b>
                </li>
                <li>
                  <span>{t('siteOffres.votrePlan')}</span>
                  <b className="tl">{t('siteOffres.telecharger')}</b>
                </li>
              </ul>
              <div className="payer">{t('siteOffres.reglerEnLigne')}</div>
            </div>
          </div>
          <i className="couture" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="m9 7-5 5 5 5M15 7l5 5-5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </i>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            step="1"
            aria-label={t('siteOffres.comparerLaVueDeLEquipe')}
          />
        </div>
        <div className="duo-pied">
          <span>{t('siteOffres.vueDeLEquipe')}</span>
          <small className="mention">{t('siteOffres.donneesDIllustration')}</small>
          <span>{t('siteOffres.vueDuClient')}</span>
        </div>
      </div>
    </section>
  )
}

export default DeuxVues
