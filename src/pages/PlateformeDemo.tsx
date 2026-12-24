import { Link, Navigate, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import StructuredData from '../components/StructuredData'
import {
  DEMOS,
  FACES,
  cheminDemo,
  cleDemo,
  jeuCapture,
  ouvrirDemo,
  ouvrirSignature,
  trouverDemo,
  type Face,
} from '../content/demos'
import { useI18n } from '../context/I18nContext'
import type { MessageKey } from '../i18n'
import Appel from '../site/commun/Appel'
import Icone from '../site/commun/Icone'
import { useScene } from '../site/moteur/useScene'
import { useStylesDePage } from '../site/moteur/useStylesDePage'
import '../styles/assemblage/portfolio.css'
import '../styles/assemblage/plateforme.css'

const NOMS: Record<Face, MessageKey> = {
  site: 'siteRealisations.leSite',
  client: 'siteRealisations.lEspaceClient',
  gestion: 'siteRealisations.laGestion',
}
const OUVRIR: Record<Face, MessageKey> = {
  site: 'siteRealisations.ouvrirLeSite',
  client: 'siteRealisations.ouvrirLEspaceClient',
  gestion: 'siteRealisations.ouvrirLaGestion',
}

/** Page d'une plateforme de démonstration. Montée avec `key={slug}` : chaque plateforme repart du début. */
const Plateforme = ({ slug }: { slug: string }) => {
  useStylesDePage('realisations', 'plateforme')
  const { t } = useI18n()
  const scene = useScene<HTMLDivElement>(
    async () => (await import('../site/portfolio/assemblage.anim')).monterAssemblage,
  )
  const demo = trouverDemo(slug)
  if (!demo) return <Navigate to="/realisations#plateformes" replace />
  const rang = DEMOS.indexOf(demo)
  const voisines = [DEMOS[(rang + DEMOS.length - 1) % DEMOS.length], DEMOS[(rang + 1) % DEMOS.length]]
  const metier = t(cleDemo(slug, 'metier'))
  return (
    <>
      <SEO
        title={t('siteRealisations.metierPlateformeDeDemonstrationVenio', { metier })}
        description={t('siteRealisations.titreResumeEntrepriseFictiveDemonstrationConcue', {
          titre: t(cleDemo(slug, 'titre')),
          resume: t(cleDemo(slug, 'resume')),
        })}
        image={demo.captures.signature[1440]}
      />
      <StructuredData
        type="demo"
        fil={[
          { nom: t('siteCommun.nav.realisations'), chemin: '/realisations' },
          { nom: `${metier}, ${demo.nom}`, chemin: cheminDemo(slug) },
        ]}
      />
      <section className="bloc pf-tete" aria-labelledby="titre">
        <nav aria-label={t('siteRealisations.filDAriane')}>
          <Link to="/realisations#plateformes">
            <Icone n="fleche" retourne />
            {t('siteRealisations.lesSeizePlateformes')}
          </Link>
        </nav>
        <h1 id="titre">{t(cleDemo(slug, 'titre'))}</h1>
        <div className="pf-intro">
          <p className="pf-fictif">
            <b>{metier}.</b> {demo.nom} {t('siteRealisations.estUneEntrepriseFictive')}
          </p>
          <p className="chapo">{t(cleDemo(slug, 'chapo'))}</p>
        </div>
        <div className="pf-boutons">
          {FACES.map((face, i) => (
            <a
              key={face}
              className={`btn ${i ? 'contour' : ''}`}
              href={ouvrirDemo(slug, face)}
              data-analytics-cta={`demo_${slug}_${face}`}
            >
              {t(OUVRIR[face])}
            </a>
          ))}
        </div>
      </section>
      <div className="pf-scene" ref={scene} aria-hidden="true">
        <div className="pf-plan">
          {FACES.map((face) => (
            <figure key={face} className={face}>
              <img {...jeuCapture(demo, face)} sizes="(max-width: 900px) 90vw, 60vw" alt="" />
            </figure>
          ))}
        </div>
      </div>

      <section className="bloc pf-resout" aria-labelledby="t-resout">
        <h2 id="t-resout">{t('siteRealisations.ceQueLOutilResout')}</h2>
        <ul>
          {(['r1', 'r2', 'r3'] as const).map((r) => (
            <li key={r}>
              <h3>{t(cleDemo(slug, `${r}T`))}</h3>
              <p className="gris">{t(cleDemo(slug, `${r}P`))}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pf-signature sombre" data-nuit aria-labelledby="t-signature">
        <div className="bloc">
          <div className="pf-signature-tete">
            <h2 id="t-signature">{t(cleDemo(slug, 'sigT'))}</h2>
            <div>
              <p className="chapo">{t(cleDemo(slug, 'sigP'))}</p>
              <a className="btn" href={ouvrirSignature(demo)} data-analytics-cta={`demo_${slug}_signature`}>
                {t('siteRealisations.essayerCetteVue')}
              </a>
            </div>
          </div>
          <img
            {...jeuCapture(demo, 'signature')}
            sizes="(max-width: 900px) 92vw, 1360px"
            alt={t('siteRealisations.captureVueNom', { vue: t(cleDemo(slug, 'sigT')), nom: demo.nom })}
            loading="lazy"
          />
        </div>
      </section>

      <section className="bloc pf-faces" aria-labelledby="t-faces">
        <h2 id="t-faces">{t('siteRealisations.troisEntreesLesMemesInformations')}</h2>
        {FACES.map((face) => (
          <article key={face} className={face}>
            <a className="pf-capture" href={ouvrirDemo(slug, face)} tabIndex={-1} aria-hidden="true">
              <img {...jeuCapture(demo, face)} sizes="(max-width: 900px) 92vw, 800px" alt="" loading="lazy" />
            </a>
            <div>
              <h3>{t(NOMS[face])}</h3>
              <p className="gris">{t(cleDemo(slug, face))}</p>
              <a className="lien" href={ouvrirDemo(slug, face)} data-analytics-cta={`demo_${slug}_${face}_bas`}>
                {t(OUVRIR[face])}
                <Icone n="fleche" />
              </a>
            </div>
          </article>
        ))}
        <article className="mobile">
          <div className="pf-telephone">
            <img
              src={demo.captures.mobile[390]}
              width="390"
              height="844"
              alt={t('siteRealisations.captureSurTelephoneNom', { nom: demo.nom })}
              loading="lazy"
            />
          </div>
          <div>
            <h3>{t('siteRealisations.auCreuxDeLaMain')}</h3>
            <p className="gris">{t('siteRealisations.chaqueEcranAEteRedessinePour')}</p>
          </div>
        </article>
      </section>

      <nav className="bloc pf-voisines" aria-label={t('siteRealisations.autresPlateformes')}>
        {voisines.map((voisine, i) => (
          <Link key={voisine.slug} to={cheminDemo(voisine.slug)}>
            <span>{i ? t('siteRealisations.suivante') : t('siteRealisations.precedente')}</span>
            <b>{t(cleDemo(voisine.slug, 'metier'))}</b>
          </Link>
        ))}
      </nav>
      <Appel titre={t('siteRealisations.etDansVotreMetier')} vers="/contact?besoin=outil" suivi={`demo_${slug}_fin`}>
        {t('siteRealisations.ditesNousCeQueCetteDemonstration')}
      </Appel>
    </>
  )
}

const PlateformeDemo = () => {
  const { slug = '' } = useParams()
  return <Plateforme key={slug} slug={slug} />
}

export default PlateformeDemo
