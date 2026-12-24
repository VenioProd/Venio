import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScene } from '../moteur/useScene'
import Icone from '../commun/Icone'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const ONGLETS = [
  'siteOffres.ficheClient',
  'siteOffres.dossier',
  'siteOffres.planning2',
  'siteOffres.tableauDeBord',
] as const

const Enfilade = () => {
  const { t } = useI18n()
  const [choix, setChoix] = useState(0)
  // Le visiteur peut choisir avant l'arrivée du module : la visite guidée ne doit pas défaire son choix
  const touche = useRef(false)
  const section = useScene<HTMLElement>(async () => {
    const { monterEnfilade } = await import('./enfilade.anim')
    return (racine) => monterEnfilade(racine, setChoix, touche)
  })
  // Rang de chaque écran dans la pile : 0 devant, 3 au fond
  const rang = (ecran: number) => {
    const d = (ecran - choix + ONGLETS.length) % ONGLETS.length
    return { ...vars({ d }), zIndex: ONGLETS.length - d }
  }
  return (
    <section ref={section} className="tete sombre" id="haut" data-nuit aria-labelledby="titre">
      <div className="tete-texte">
        <h1 id="titre">{t('siteOffres.votreMetierEcranParEcran')}</h1>
        <p>{t('siteOffres.desSitesEtDesPlateformesSur')}</p>
        <Link className="btn" to="/contact?besoin=outil" data-analytics-cta="sites_ouverture">
          {t('siteOffres.decrireLesFonctionsDontJAi')}
        </Link>
      </div>
      <div className="enfilade">
        <div className="pile ui" role="img" aria-label={t('siteOffres.quatreEcransDIllustrationPourUn')}>
          <div className="ec panneau" style={rang(0)}>
            <div className="ec-tete">
              <span className="av b">CV</span>
              <b>Claire Vasseur</b>
              <span className="puce">{t('siteOffres.cliente')}</span>
            </div>
            <div className="ec-2">
              <dl className="donnees">
                <div>
                  <dt>{t('siteOffres.adresse')}</dt>
                  <dd>Paris 11e</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.courriel')}</dt>
                  <dd>claire@vasseur.exemple</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.dossier')}</dt>
                  <dd>D-118</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.accesClient')}</dt>
                  <dd>{t('siteOffres.ouvert')}</dd>
                </div>
              </dl>
              <ol className="fil-temps">
                <li>
                  <b>{t('siteOffres.deuxiemeAcompte2520')}</b>
                  <small>{t('siteOffres.n12Janvier')}</small>
                </li>
                <li>
                  <b>{t('siteOffres.dessinValide')}</b>
                  <small>{t('siteOffres.n2Decembre')}</small>
                </li>
                <li>
                  <b>{t('siteOffres.premierAcompte3360')}</b>
                  <small>{t('siteOffres.n4Novembre')}</small>
                </li>
                <li>
                  <b>{t('siteOffres.devisSigne')}</b>
                  <small>{t('siteOffres.n3Novembre')}</small>
                </li>
              </ol>
            </div>
          </div>
          <div className="ec panneau" style={rang(1)}>
            <div className="ec-tete">
              <b>{t('siteOffres.d118BibliothequeSurMesure')}</b>
              <span className="puce b">{t('siteOffres.pose')}</span>
            </div>
            <div className="ec-pas">
              <span>{t('siteOffres.devis')}</span>
              <span>{t('siteOffres.dessin')}</span>
              <span>{t('siteOffres.atelier')}</span>
              <span>{t('siteOffres.pose')}</span>
            </div>
            <div className="ec-2">
              <Icone n="biblio" className="ec-dessin" />
              <dl className="donnees">
                <div>
                  <dt>{t('siteOffres.montant')}</dt>
                  <dd>8&nbsp;400&nbsp;€</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.regle')}</dt>
                  <dd>5&nbsp;880&nbsp;€</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.reste')}</dt>
                  <dd>2&nbsp;520&nbsp;€</dd>
                </div>
                <div>
                  <dt>{t('siteOffres.pose')}</dt>
                  <dd>{t('siteOffres.jeudi148H30')}</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="ec panneau" style={rang(2)}>
            <div className="ec-tete">
              <b>{t('siteOffres.semaineDu11Janvier')}</b>
              <span className="puce">{t('siteOffres.n2Poses')}</span>
            </div>
            <div className="ec-sem">
              <div>
                <p>{t('siteOffres.lun11')}</p>
                <span>
                  <b>{t('siteOffres.cotes')}</b>H. Belloy
                </span>
                <span>
                  <b>{t('siteOffres.devis')}</b>I. Marchal
                </span>
              </div>
              <div>
                <p>{t('siteOffres.mar12')}</p>
                <span className="g2">
                  <b>{t('siteOffres.atelier')}</b>C. Vasseur
                </span>
              </div>
              <div>
                <p>{t('siteOffres.mer13')}</p>
                <span className="g2">
                  <b>{t('siteOffres.atelier')}</b>C. Aubry
                </span>
              </div>
              <div>
                <p>{t('siteOffres.jeu14')}</p>
                <span className="bl">
                  <b>{t('siteOffres.pose')}</b>C. Vasseur
                </span>
                <span>
                  <b>{t('siteOffres.dessin')}</b>H. Belloy
                </span>
              </div>
              <div>
                <p>{t('siteOffres.ven15')}</p>
                <span className="g2 nr">
                  <b>{t('siteOffres.pose')}</b>K. Haddad
                </span>
              </div>
            </div>
          </div>
          <div className="ec panneau" style={rang(3)}>
            <div className="ec-tete">
              <b>{t('siteOffres.tableauDeBord')}</b>
              <span className="puce">{t('siteOffres.mardi12Janvier')}</span>
            </div>
            <div className="ec-tb">
              <div>
                <small>{t('siteOffres.resteAEncaisser')}</small>
                <strong>25&nbsp;420&nbsp;€</strong>
              </div>
              <div>
                <small>{t('siteOffres.encaisseEnJanvier')}</small>
                <strong>15&nbsp;740&nbsp;€</strong>
              </div>
              <div>
                <small>{t('siteOffres.dossiersOuverts')}</small>
                <strong>5</strong>
              </div>
            </div>
            <ul className="ec-barres">
              <li>
                <span>Hôtel Belloy</span>
                <i style={vars({ v: 1 })}></i>
                <b>7&nbsp;560&nbsp;€</b>
              </li>
              <li>
                <span>Cabinet Aubry</span>
                <i style={vars({ v: 0.778 })}></i>
                <b>5&nbsp;880&nbsp;€</b>
              </li>
              <li>
                <span>Inès Marchal</span>
                <i style={vars({ v: 0.688 })}></i>
                <b>5&nbsp;200&nbsp;€</b>
              </li>
              <li>
                <span>Karim Haddad</span>
                <i style={vars({ v: 0.563 })}></i>
                <b>4&nbsp;260&nbsp;€</b>
              </li>
              <li className="v">
                <span>Claire Vasseur</span>
                <i style={vars({ v: 0.333 })}></i>
                <b>2&nbsp;520&nbsp;€</b>
              </li>
            </ul>
          </div>
        </div>
        <div className="onglets" role="group" aria-label={t('siteOffres.choisirUnEcran')}>
          {ONGLETS.map((nom, i) => (
            <button
              key={nom}
              type="button"
              aria-pressed={i === choix}
              onClick={() => {
                touche.current = true
                setChoix(i)
              }}
            >
              {t(nom)}
            </button>
          ))}
        </div>
        <small className="mention">{t('siteOffres.donneesDIllustration')}</small>
      </div>
    </section>
  )
}

export default Enfilade
