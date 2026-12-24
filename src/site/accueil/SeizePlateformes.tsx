import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FACES, DEMOS, cheminDemo, cleDemo, jeuCapture, ouvrirDemo } from '../../content/demos'
import { useI18n } from '../../context/I18nContext'
import '../../styles/assemblage/seize.css'

const NOMS_FACES = {
  site: 'siteHome.leSite' as const,
  client: 'siteHome.lEspaceClient' as const,
  gestion: 'siteHome.laGestion' as const,
}

/**
 * Seize métiers à choisir : les trois faces de la plateforme viennent s'emboîter devant le visiteur.
 * Seules les captures du métier choisi sont chargées.
 */
const SeizePlateformes = () => {
  const { t } = useI18n()
  const [actif, setActif] = useState(1)
  const demo = DEMOS[actif]
  return (
    <section className="seize sombre" id="essayer" data-nuit aria-labelledby="t-seize">
      <div className="bloc seize-tete">
        <h2 id="t-seize">{t('siteHome.seizeMetiersSeizePlateformesAOuvrir')}</h2>
        <p className="chapo">{t('siteHome.lesEntreprisesSontFictivesLesEcrans')}</p>
      </div>
      <div className="bloc seize-in">
        <div className="seize-metiers" role="group" aria-label={t('siteHome.choisirUnMetier')}>
          {DEMOS.map(({ slug }, i) => (
            <button key={slug} type="button" aria-pressed={i === actif} onClick={() => setActif(i)}>
              {t(cleDemo(slug, 'metier'))}
            </button>
          ))}
        </div>
        <div className="seize-scene">
          <div className="seize-pile" key={demo.slug}>
            {FACES.map((face) => (
              <a
                key={face}
                className={`seize-face ${face}`}
                href={ouvrirDemo(demo.slug, face)}
                aria-label={`${t(NOMS_FACES[face])}, ${demo.nom}`}
              >
                <img {...jeuCapture(demo, face)} sizes="(max-width: 900px) 80vw, 44vw" alt="" loading="lazy" />
                <span aria-hidden="true">{t(NOMS_FACES[face])}</span>
              </a>
            ))}
          </div>
          <div className="seize-pied" aria-live="polite">
            <p>
              <b>{demo.nom}</b> <small>{t('siteHome.entrepriseFictive')}</small>
            </p>
            <p className="gris">{t(cleDemo(demo.slug, 'resume'))}</p>
            <div className="seize-actions">
              <Link className="btn" to={cheminDemo(demo.slug)}>
                {t('siteHome.decouvrirCettePlateforme')}
              </Link>
              <Link className="btn contour" to="/realisations#plateformes">
                {t('siteHome.voirLesSeize')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SeizePlateformes
