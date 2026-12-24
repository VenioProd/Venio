import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import Icone from '../commun/Icone'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const Formules = () => {
  const { t } = useI18n()
  const section = useScene<HTMLElement>(async () => (await import('./formules.anim')).monterFormules)
  return (
    <section ref={section} className="formules" id="formules" aria-labelledby="t-formules">
      <div className="bloc formules-in">
        <div className="formules-tete">
          <h2 id="t-formules">{t('siteOffres.lesFonctionsQuiFontLaDifference')}</h2>
          <p className="gris">{t('siteOffres.cinqFormulesToutesSurDevis')}</p>
        </div>
        <div className="formules-liste">
          <article className="formule">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="f0">
                {t('siteOffres.vitrine')}
              </button>
            </h3>
            <div className="formule-corps" id="f0">
              <div>
                <p>{t('siteOffres.presenterVotreActiviteAvecSoin')}</p>
                <ul>
                  <li>{t('siteOffres.dessinOriginal')}</li>
                  <li>{t('siteOffres.versionMobile')}</li>
                  <li>{t('siteOffres.formulaireDeContact')}</li>
                </ul>
                <p className="devis">{t('siteOffres.surDevis')}</p>
                <Link
                  className="lien-formule"
                  to="/contact?besoin=site&formule=vitrine"
                  data-analytics-cta="formule_vitrine"
                >
                  {t('siteOffres.choisirCetteFormule')}
                  <span className="vh"> {t('siteOffres.vitrine')}</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="formule">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="f1">
                {t('siteOffres.essentiel')}
              </button>
            </h3>
            <div className="formule-corps" id="f1">
              <div>
                <p>{t('siteOffres.garderLaMainSurVosPages')}</p>
                <ul>
                  <li>{t('siteOffres.editionDesPages')}</li>
                  <li>{t('siteOffres.blogEtActualites')}</li>
                  <li>{t('siteOffres.referencement')}</li>
                </ul>
                <p className="devis">{t('siteOffres.surDevis')}</p>
                <Link
                  className="lien-formule"
                  to="/contact?besoin=site&formule=essentiel"
                  data-analytics-cta="formule_essentiel"
                >
                  {t('siteOffres.choisirCetteFormule')}
                  <span className="vh"> {t('siteOffres.essentiel')}</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="formule">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="f2">
                {t('siteOffres.business')}
              </button>
            </h3>
            <div className="formule-corps" id="f2">
              <div>
                <p>{t('siteOffres.suivreVosClientsEnLigne')}</p>
                <ul>
                  <li>{t('siteOffres.espaceClient2')}</li>
                  <li>{t('siteOffres.paiementEnLigne')}</li>
                  <li>{t('siteOffres.suiviDesVisites')}</li>
                </ul>
                <p className="devis">{t('siteOffres.surDevis')}</p>
                <Link
                  className="lien-formule"
                  to="/contact?besoin=site&formule=business"
                  data-analytics-cta="formule_business"
                >
                  {t('siteOffres.choisirCetteFormule')}
                  <span className="vh"> {t('siteOffres.business')}</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="formule">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="f3">
                {t('siteOffres.boutiqueEnLigne')}
              </button>
            </h3>
            <div className="formule-corps" id="f3">
              <div>
                <p>{t('siteOffres.gererUnCommerceEnLigneDe')}</p>
                <ul>
                  <li>{t('siteOffres.catalogueIllimite')}</li>
                  <li>{t('siteOffres.moyensDePaiementMultiples')}</li>
                  <li>{t('siteOffres.gestionDesStocks')}</li>
                </ul>
                <p className="devis">{t('siteOffres.surDevis')}</p>
                <Link
                  className="lien-formule"
                  to="/contact?besoin=site&formule=boutique"
                  data-analytics-cta="formule_boutique"
                >
                  {t('siteOffres.choisirCetteFormule')}
                  <span className="vh"> {t('siteOffres.boutiqueEnLigne')}</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="formule">
            <h3>
              <button type="button" aria-expanded="true" aria-controls="f4">
                {t('siteOffres.surMesure')}
              </button>
            </h3>
            <div className="formule-corps" id="f4">
              <div>
                <p>{t('siteOffres.reunirVotreTravailDansUnSeul')}</p>
                <ul>
                  <li>{t('siteOffres.fonctionsMetier')}</li>
                  <li>{t('siteOffres.connexionsAVosLogiciels')}</li>
                  <li>{t('siteOffres.accesParRole')}</li>
                </ul>
                <p className="devis">{t('siteOffres.surDevis')}</p>
                <Link
                  className="lien-formule"
                  to="/contact?besoin=outil&formule=mesure"
                  data-analytics-cta="formule_mesure"
                >
                  {t('siteOffres.choisirCetteFormule')}
                  <span className="vh"> {t('siteOffres.surMesure')}</span>
                </Link>
              </div>
            </div>
          </article>
        </div>
        <div className="ecran ui" aria-hidden="true">
          <div className="fenetre">
            <div className="barre">
              <i></i>
              <i></i>
              <i></i>
              <span>atelier-morel.exemple</span>
            </div>
            <div className="vues">
              <div className="mini m0 la">
                <div className="mi-nav">
                  <b>Atelier Morel</b>
                  <span>{t('siteOffres.realisations')}</span>
                  <span>{t('siteOffres.contact')}</span>
                </div>
                <p className="mi-titre">{t('siteOffres.desMeublesALaMesureDe')}</p>
                <Icone n="biblio" />
                <div className="mi-contact">
                  <b>{t('siteOffres.ecrivezNous')}</b>
                  <i></i>
                  <i></i>
                  <u>{t('siteOffres.envoyer')}</u>
                </div>
              </div>
              <div className="mini m1">
                <div className="mi-outils">
                  <b>{t('siteOffres.modifierLaPage')}</b>
                  <span>{t('siteOffres.titre')}</span>
                  <span>{t('siteOffres.image')}</span>
                  <span>{t('siteOffres.texte')}</span>
                  <u>{t('siteOffres.publier')}</u>
                </div>
                <p className="mi-titre edite">{t('siteOffres.uneBibliothequeSousLesToits')}</p>
                <Icone n="biblio" />
                <div className="mi-articles">
                  <span>
                    <b>{t('siteOffres.choisirUnChene')}</b>
                    <small>{t('siteOffres.n11Fevrier')}</small>
                  </span>
                  <span>
                    <b>{t('siteOffres.dansLAtelier')}</b>
                    <small>{t('siteOffres.n25Fevrier')}</small>
                  </span>
                </div>
              </div>
              <div className="mini m2">
                <div className="mi-nav">
                  <b>Atelier Morel</b>
                  <span>{t('siteOffres.monEspace')}</span>
                  <i className="av b">CV</i>
                </div>
                <div className="mi-suivi">
                  <small>{t('siteOffres.dossierD118')}</small>
                  <b>{t('siteOffres.bibliothequeSurMesure')}</b>
                  <ol>
                    <li className="f">{t('siteOffres.devis')}</li>
                    <li className="f">{t('siteOffres.dessin')}</li>
                    <li className="f">{t('siteOffres.atelier')}</li>
                    <li>{t('siteOffres.pose')}</li>
                  </ol>
                </div>
                <div className="mi-regler">
                  <small>{t('siteOffres.deuxiemeAcompte')}</small>
                  <b>2&nbsp;520&nbsp;€</b>
                  <u>{t('siteOffres.reglerEnLigne')}</u>
                </div>
                <div className="mi-visites">
                  <small>{t('siteOffres.visitesFevrier')}</small>
                  <p>
                    <i style={vars({ v: 0.42 })}></i>
                    <i style={vars({ v: 0.58 })}></i>
                    <i style={vars({ v: 0.74 })}></i>
                    <i style={vars({ v: 1 })}></i>
                  </p>
                </div>
              </div>
              <div className="mini m3">
                <div className="mi-nav">
                  <b>Atelier Morel</b>
                  <span>{t('siteOffres.boutique')}</span>
                  <u>{t('siteOffres.panier2')}</u>
                </div>
                <ul>
                  <li>
                    <Icone n="biblio" />
                    <b>{t('siteOffres.etagereIvry')}</b>
                    <small>680&nbsp;€</small>
                    <em>{t('siteOffres.n12EnStock')}</em>
                  </li>
                  <li>
                    <Icone n="table" />
                    <b>{t('siteOffres.tableMeudon')}</b>
                    <small>1&nbsp;240&nbsp;€</small>
                    <em>{t('siteOffres.n4EnStock')}</em>
                  </li>
                  <li>
                    <Icone n="tabouret" />
                    <b>{t('siteOffres.tabouretBercy')}</b>
                    <small>190&nbsp;€</small>
                    <em>{t('siteOffres.n31EnStock')}</em>
                  </li>
                  <li>
                    <Icone n="banc" />
                    <b>{t('siteOffres.bancVanves')}</b>
                    <small>420&nbsp;€</small>
                    <em>{t('siteOffres.n9EnStock')}</em>
                  </li>
                </ul>
              </div>
              <div className="mini m4">
                <div className="mi-rail">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <div className="mi-a">
                  <b>{t('siteOffres.releveDeCotes')}</b>
                  <svg viewBox="0 0 200 110">
                    <path d="M20 90V38l70-24h90v76z" fill="#eef1f8" stroke="#0c0e13" strokeWidth="2" />
                    <path d="M20 102h160M192 14v76" stroke="#1f4bff" strokeWidth="1.500" />
                    <text x="86" y="107" fontSize="10" fill="#1537c8" stroke="#fff" strokeWidth="4" paintOrder="stroke">
                      {t('siteOffres.n320M')}
                    </text>
                  </svg>
                </div>
                <div className="mi-b">
                  <b>{t('siteOffres.decoupe')}</b>
                  <p>
                    <i style={vars({ v: 0.8 })}></i>
                    <i style={vars({ v: 0.55 })}></i>
                    <i style={vars({ v: 0.3 })}></i>
                  </p>
                </div>
                <div className="mi-c">
                  <b>{t('siteOffres.acces')}</b>
                  <span>{t('siteOffres.atelier')}</span>
                  <span>{t('siteOffres.pose')}</span>
                  <span>{t('siteOffres.gestion')}</span>
                </div>
                <div className="mi-d">
                  <b>{t('siteOffres.comptabilite')}</b>
                  <span className="puce b">{t('siteOffres.reliee')}</span>
                </div>
              </div>
            </div>
          </div>
          <small className="mention">{t('siteOffres.donneesDIllustration')}</small>
        </div>
      </div>
    </section>
  )
}

export default Formules
