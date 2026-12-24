import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import Icone from '../commun/Icone'
import { useI18n } from '../../context/I18nContext'

/** Premier écran et scène d'assemblage : au défilement, cinq modules forment une plateforme complète. */
const Ouverture = () => {
  const { t } = useI18n()
  const racine = useScene<HTMLElement>(async () => {
    const { monterScene } = await import('./scene')
    return (section) =>
      monterScene(section, {
        aVenir: t('siteHome.aVenir'),
        enCours: t('siteHome.enCours'),
        termine: t('siteHome.termine'),
        datePose: t('siteHome.jeudi148H30'),
        revoir: t('siteHome.revoirLaSequence'),
      })
  })
  return (
    <section className="ouverture" id="haut" aria-labelledby="titre" ref={racine}>
      <div className="bloc ouverture-texte">
        <h1 id="titre">
          <span>{t('siteHome.unePlateformeALaMesure')}</span> <span>{t('siteHome.deVotreMetier')}</span>
        </h1>
        <div className="ouverture-bas">
          <p>{t('siteHome.venioConseilEtStudioAParis')}</p>
          <div className="ouverture-actions">
            <Link className="btn" to="/contact?besoin=outil" data-analytics-cta="accueil_plateforme">
              {t('siteHome.decrireMaFuturePlateforme')}
            </Link>
            <Link className="btn contour" to="/realisations">
              {t('siteHome.voirLesRealisations')}
            </Link>
          </div>
        </div>
      </div>

      <div className="piste">
        <div className="scene sombre" data-nuit>
          <div className="fond-noir" aria-hidden="true"></div>
          <div className="monde ui" role="img" aria-label={t('siteHome.plateformeDIllustrationDUnAtelier')}>
            <div className="plaque">
              <i className="tranche"></i>
              <i className="tranche"></i>
              <i className="tranche"></i>
              <div className="plaque-face">
                <div className="rail">
                  <Icone n="biblio" />
                  <i className="actif">
                    <Icone n="i-dossiers" />
                  </i>
                  <i>
                    <Icone n="i-clients" />
                  </i>
                  <i>
                    <Icone n="i-planning" />
                  </i>
                  <i>
                    <Icone n="i-paiements" />
                  </i>
                </div>
                <div className="entete">
                  <div className="entete-titre">
                    <b>Atelier Morel</b>
                    <small>{t('siteHome.mardi12Janvier')}</small>
                  </div>
                  <dl>
                    <div>
                      <dt>{t('siteHome.dossiersOuverts')}</dt>
                      <dd>5</dd>
                    </div>
                    <div>
                      <dt>{t('siteHome.posesCetteSemaine')}</dt>
                      <dd>2</dd>
                    </div>
                    <div>
                      <dt>{t('siteHome.resteAEncaisser')}</dt>
                      <dd data-reste>25&nbsp;420&nbsp;€</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <small className="illus">{t('siteHome.donneesDIllustration')}</small>
            </div>

            <div className="mod mod-clients" data-mod="clients">
              <div className="mod-in">
                <div className="mod-tete">
                  <b>{t('siteHome.clients')}</b>
                  <span className="puce">6</span>
                </div>
                <div className="recherche">
                  <Icone n="loupe" />
                  <span className="frappe"></span>
                  <span className="invite">{t('siteHome.rechercherUnClient')}</span>
                </div>
                <ul className="liste-clients">
                  <li>
                    <span className="av">CA</span>
                    <span>
                      <b>Cabinet Aubry</b>
                      <small>{t('siteHome.bureauxEtCloisons')}</small>
                    </span>
                  </li>
                  <li>
                    <span className="av">HB</span>
                    <span>
                      <b>Hôtel Belloy</b>
                      <small>{t('siteHome.comptoirDAccueil')}</small>
                    </span>
                  </li>
                  <li className="l-haddad">
                    <span className="av">KH</span>
                    <span>
                      <b>Karim Haddad</b>
                      <small>{t('siteHome.cuisineEnChene')}</small>
                    </span>
                  </li>
                  <li>
                    <span className="av">IM</span>
                    <span>
                      <b>Inès Marchal</b>
                      <small>{t('siteHome.dressingSousPente')}</small>
                    </span>
                  </li>
                  <li>
                    <span className="av">LT</span>
                    <span>
                      <b>Librairie Tournesol</b>
                      <small>{t('siteHome.rayonnages')}</small>
                    </span>
                  </li>
                  <li className="l-vasseur">
                    <span className="av b">CV</span>
                    <span>
                      <b>Claire Vasseur</b>
                      <small>{t('siteHome.bibliothequeSurMesure')}</small>
                    </span>
                  </li>
                </ul>
                <div className="fiches">
                  <div className="fiche f-haddad">
                    <div className="fiche-nom">
                      <span className="av n">KH</span>
                      <b>Karim Haddad</b>
                    </div>
                    <dl>
                      <div>
                        <dt>{t('siteHome.adresse')}</dt>
                        <dd>Montreuil</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.dossier')}</dt>
                        <dd>D-115</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.montant')}</dt>
                        <dd>14&nbsp;200&nbsp;€</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.prochaineDate')}</dt>
                        <dd>{t('siteHome.vendredi15')}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="fiche f-vasseur">
                    <div className="fiche-nom">
                      <span className="av b">CV</span>
                      <b>Claire Vasseur</b>
                    </div>
                    <dl>
                      <div>
                        <dt>{t('siteHome.adresse')}</dt>
                        <dd>Paris 11e</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.dossier')}</dt>
                        <dd>D-118</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.montant')}</dt>
                        <dd>8&nbsp;400&nbsp;€</dd>
                      </div>
                      <div>
                        <dt>{t('siteHome.prochaineDate')}</dt>
                        <dd>{t('siteHome.jeudi14')}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="mod mod-dossiers" data-mod="dossiers">
              <div className="mod-in">
                <div className="mod-tete">
                  <b>{t('siteHome.dossiers')}</b>
                  <span className="puce">{t('siteHome.n5Ouverts')}</span>
                </div>
                <div className="colonnes">
                  <div className="col">
                    <p>
                      {t('siteHome.devis')} <span>1</span>
                    </p>
                    <div className="carte">
                      <small>D-123</small>
                      <b>{t('siteHome.dressingSousPente')}</b>
                      <em>
                        <span className="av">IM</span>
                        <span className="qui">I. Marchal</span>
                      </em>
                      <i>
                        {t('siteHome.reste')} <span>5&nbsp;200&nbsp;€</span>
                      </i>
                    </div>
                  </div>
                  <div className="col">
                    <p>
                      {t('siteHome.dessin')} <span data-n="dessin">1</span>
                    </p>
                    <div className="carte">
                      <small>D-121</small>
                      <b>{t('siteHome.comptoirDAccueil')}</b>
                      <em>
                        <span className="av">HB</span>
                        <span className="qui">H. Belloy</span>
                      </em>
                      <i>
                        {t('siteHome.reste')} <span>7&nbsp;560&nbsp;€</span>
                      </i>
                    </div>
                  </div>
                  <div className="col">
                    <p>
                      {t('siteHome.atelier')} <span data-n="atelier">1</span>
                    </p>
                    <div className="carte">
                      <small>D-119</small>
                      <b>{t('siteHome.bureauxEtCloisons')}</b>
                      <em>
                        <span className="av">CA</span>
                        <span className="qui">C. Aubry</span>
                      </em>
                      <i>
                        {t('siteHome.reste')} <span>5&nbsp;880&nbsp;€</span>
                      </i>
                    </div>
                  </div>
                  <div className="col">
                    <p>
                      {t('siteHome.pose')} <span data-n="pose">2</span>
                    </p>
                    <div className="carte">
                      <small>D-115</small>
                      <b>{t('siteHome.cuisineEnChene')}</b>
                      <em>
                        <span className="av">KH</span>
                        <span className="qui">K. Haddad</span>
                      </em>
                      <i>
                        {t('siteHome.reste')} <span>4&nbsp;260&nbsp;€</span>
                      </i>
                    </div>
                    <div className="carte carte-v">
                      <small>D-118</small>
                      <b>{t('siteHome.bibliotheque')}</b>
                      <em>
                        <span className="av b">CV</span>
                        <span className="qui">C. Vasseur</span>
                      </em>
                      <i>
                        {t('siteHome.reste')} <span data-reste-v>2&nbsp;520&nbsp;€</span>
                      </i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mod mod-planning" data-mod="planning">
              <div className="mod-in">
                <div className="mod-tete">
                  <b>{t('siteHome.planning')}</b>
                  <span className="puce">{t('siteHome.n11Au15Janvier')}</span>
                </div>
                <div className="semaine">
                  <div className="jour">
                    <p>
                      {t('siteHome.lun')} <b>11</b>
                    </p>
                    <span className="ev">
                      <b>{t('siteHome.cotes')}</b>H. Belloy<i>{t('siteHome.n9H')}</i>
                    </span>
                    <span className="ev">
                      <b>{t('siteHome.devis')}</b>I. Marchal<i>{t('siteHome.n14H')}</i>
                    </span>
                  </div>
                  <div className="jour auj">
                    <p>
                      {t('siteHome.mar')} <b>12</b>
                    </p>
                    <span className="ev haut2">
                      <b>{t('siteHome.atelier')}</b>C. Vasseur
                    </span>
                  </div>
                  <div className="jour">
                    <p>
                      {t('siteHome.mer')} <b>13</b>
                    </p>
                    <span className="ev haut2">
                      <b>{t('siteHome.atelier')}</b>C. Aubry
                    </span>
                  </div>
                  <div className="jour">
                    <p>
                      {t('siteHome.jeu')} <b>14</b>
                    </p>
                    <span className="ev ev-v">
                      <b>{t('siteHome.pose')}</b>C. Vasseur<i>{t('siteHome.n8H30')}</i>
                    </span>
                    <span className="ev">
                      <b>{t('siteHome.dessin')}</b>H. Belloy<i>{t('siteHome.n14H')}</i>
                    </span>
                  </div>
                  <div className="jour">
                    <p>
                      {t('siteHome.ven')} <b>15</b>
                    </p>
                    <span className="ev haut2 ev-p">
                      <b>{t('siteHome.pose')}</b>K. Haddad<i>{t('siteHome.n8H30')}</i>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mod mod-espace" data-mod="espace">
              <div className="mod-in">
                <div className="tel-haut">
                  <span>9:41</span>
                  <i></i>
                  <span className="tel-pile"></span>
                </div>
                <div className="tel-corps">
                  <small>Atelier Morel</small>
                  <b className="tel-titre">{t('siteHome.bonjourClaire')}</b>
                  <div className="tel-objet">
                    <Icone n="biblio" />
                    <span>
                      <b>{t('siteHome.bibliotheque')}</b>
                      <small>{t('siteHome.dossierD118')}</small>
                    </span>
                  </div>
                  <div className="etapes">
                    <ol>
                      <li>
                        <b>{t('siteHome.devis')}</b>
                        <small>{t('siteHome.signe')}</small>
                      </li>
                      <li>
                        <b>{t('siteHome.dessin')}</b>
                        <small>{t('siteHome.valide')}</small>
                      </li>
                      <li className="e-atelier">
                        <b>{t('siteHome.atelier')}</b>
                        <small>{t('siteHome.termine')}</small>
                      </li>
                      <li className="e-pose">
                        <b>{t('siteHome.pose')}</b>
                        <small>{t('siteHome.jeudi148H302')}</small>
                      </li>
                    </ol>
                    <i className="jauge">
                      <i></i>
                    </i>
                  </div>
                  <div className="regler">
                    <small>{t('siteHome.deuxiemeAcompte')}</small>
                    <b>2&nbsp;520&nbsp;€</b>
                    <span className="bt bt-avant">{t('siteHome.regler')}</span>
                    <span className="bt bt-apres">
                      <Icone n="coche" />
                      {t('siteHome.regle')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mod mod-paiements" data-mod="paiements">
              <div className="mod-in">
                <div className="mod-tete">
                  <b>{t('siteHome.paiements')}</b>
                  <span className="puce">{t('siteHome.janvier')}</span>
                </div>
                <p className="total" data-total>
                  15&nbsp;740&nbsp;€
                </p>
                <div className="reglements">
                  <ul>
                    <li className="r-neuf">
                      <span>
                        <b>Claire Vasseur</b>
                        <small>{t('siteHome.n12Janvier')}</small>
                      </span>
                      <span className="lien">
                        <i className="puce b">D-118</i>
                      </span>
                      <b>2&nbsp;520&nbsp;€</b>
                    </li>
                    <li>
                      <span>
                        <b>Karim Haddad</b>
                        <small>{t('siteHome.n8Janvier')}</small>
                      </span>
                      <span className="lien">
                        <i className="puce vide">{t('siteHome.aRelier')}</i>
                        <i className="puce b">D-115</i>
                      </span>
                      <b>4&nbsp;260&nbsp;€</b>
                    </li>
                    <li>
                      <span>
                        <b>Hôtel Belloy</b>
                        <small>{t('siteHome.n6Janvier')}</small>
                      </span>
                      <span className="lien">
                        <i className="puce vide">{t('siteHome.aRelier')}</i>
                        <i className="puce b">D-121</i>
                      </span>
                      <b>5&nbsp;040&nbsp;€</b>
                    </li>
                    <li>
                      <span>
                        <b>Cabinet Aubry</b>
                        <small>{t('siteHome.n5Janvier')}</small>
                      </span>
                      <span className="lien">
                        <i className="puce vide">{t('siteHome.aRelier')}</i>
                        <i className="puce b">D-119</i>
                      </span>
                      <b>3&nbsp;920&nbsp;€</b>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <svg className="curseur" viewBox="0 0 24 24">
              <path
                d="M5 3l13.500 8.200-6 1.400-3 5.700z"
                fill="#0c0e13"
                stroke="#fff"
                strokeWidth="1.500"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <ul className="legendes">
            <li>
              <h2>{t('siteHome.clients')}</h2>
              <p>{t('siteHome.uneFicheParInterlocuteur')}</p>
            </li>
            <li>
              <h2>{t('siteHome.dossiers')}</h2>
              <p>{t('siteHome.chacunRelieASonClient')}</p>
            </li>
            <li>
              <h2>{t('siteHome.planning')}</h2>
              <p>{t('siteHome.chaqueEcheanceASaPlace')}</p>
            </li>
            <li>
              <h2>{t('siteHome.espaceClient')}</h2>
              <p>{t('siteHome.vosClientsSuiventLeurDossier')}</p>
            </li>
            <li>
              <h2>{t('siteHome.paiements')}</h2>
              <p>{t('siteHome.reliesAuxDossiers')}</p>
            </li>
            <li className="finale">
              <h2>{t('siteHome.votrePlateforme')}</h2>
              <p>{t('siteHome.toutSurUnSeulEcran')}</p>
            </li>
          </ul>
          <div className="reperes" role="group" aria-label={t('siteHome.parcourirLaDemonstration')}></div>
        </div>
      </div>
    </section>
  )
}

export default Ouverture
