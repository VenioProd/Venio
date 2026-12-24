import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import Icone from '../commun/Icone'
import { useI18n } from '../../context/I18nContext'

const Relais = () => {
  const { t } = useI18n()
  const scene = useScene<HTMLDivElement>(async () => {
    const { monterRelais } = await import('./relais.anim')
    return (racine) =>
      monterRelais(racine, {
        etape: t('siteHome.devis'),
        merci: (prenom) => t('siteHome.merciPrenomVotreDemandeEstEnregistree', { prenom }),
      })
  })
  return (
    <section className="bloc relais" id="plateformes" aria-labelledby="t-plateformes">
      <div className="relais-tete">
        <h2 id="t-plateformes">{t('siteHome.votreActiviteALEcran')}</h2>
        <p className="chapo">
          <b>{t('siteHome.plateformesEtSites')}</b> {t('siteHome.duSitePublicALOutil')}
        </p>
      </div>
      <div className="relais-scene ui" ref={scene}>
        <div className="fenetre site">
          <div className="barre">
            <i></i>
            <i></i>
            <i></i>
            <span>atelier-morel.exemple</span>
          </div>
          <div className="site-corps">
            <div className="site-nav">
              <b>Atelier Morel</b>
              <span>{t('siteHome.realisations')}</span>
              <span>{t('siteHome.lAtelier')}</span>
              <span>{t('siteHome.contact')}</span>
            </div>
            <p className="site-titre">{t('siteHome.desMeublesALaMesureDe')}</p>
            <Icone n="biblio" className="site-image" />
            {/* Illustration : l'envoi reste sur la page, même si le module de la scène n'est pas (encore) chargé. */}
            <form className="demande" autoComplete="off" onSubmit={(event) => event.preventDefault()}>
              <label>
                {t('siteHome.votreNom')}
                <input name="nom" maxLength={28} required defaultValue="Inès Marchal" />
              </label>
              <label>
                {t('siteHome.votreProjet')}
                <input name="projet" maxLength={34} required defaultValue="Dressing sous pente" />
              </label>
              <button className="btn petit" type="submit">
                {t('siteHome.envoyerLaDemande')}
              </button>
              <p className="merci" role="status"></p>
            </form>
          </div>
        </div>
        <div className="fenetre outil">
          <div className="barre">
            <i></i>
            <i></i>
            <i></i>
            <span>outil.atelier-morel.exemple</span>
          </div>
          <div className="outil-corps">
            <div className="outil-tete">
              <b>{t('siteHome.dossiers')}</b>
              <span className="puce">
                <span data-ouverts>5</span>&nbsp;{t('siteHome.ouverts')}
              </span>
            </div>
            <ul className="lignes">
              <li>
                <span className="av">IM</span>
                <span>
                  <b>Inès Marchal</b>
                  <small>{t('siteHome.dressingSousPente')}</small>
                </span>
                <small className="ref">D-123</small>
                <i className="puce b">{t('siteHome.devis')}</i>
              </li>
              <li>
                <span className="av">HB</span>
                <span>
                  <b>Hôtel Belloy</b>
                  <small>{t('siteHome.comptoirDAccueil')}</small>
                </span>
                <small className="ref">D-121</small>
                <i className="puce">{t('siteHome.dessin')}</i>
              </li>
              <li>
                <span className="av">CA</span>
                <span>
                  <b>Cabinet Aubry</b>
                  <small>{t('siteHome.bureauxEtCloisons')}</small>
                </span>
                <small className="ref">D-119</small>
                <i className="puce">{t('siteHome.atelier')}</i>
              </li>
              <li>
                <span className="av">CV</span>
                <span>
                  <b>Claire Vasseur</b>
                  <small>{t('siteHome.bibliothequeSurMesure')}</small>
                </span>
                <small className="ref">D-118</small>
                <i className="puce">{t('siteHome.pose')}</i>
              </li>
              <li>
                <span className="av">KH</span>
                <span>
                  <b>Karim Haddad</b>
                  <small>{t('siteHome.cuisineEnChene')}</small>
                </span>
                <small className="ref">D-115</small>
                <i className="puce">{t('siteHome.pose')}</i>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="relais-pied">
        <small className="mention">{t('siteHome.donneesDIllustrationRienNEst')}</small>
        <Link className="btn" to="/services/sites" data-analytics-cta="accueil_plateformes">
          {t('siteHome.explorerUnePlateformeMetier')}
        </Link>
      </div>
    </section>
  )
}

export default Relais
