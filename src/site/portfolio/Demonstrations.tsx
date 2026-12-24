import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DEMOS, FAMILLES, cheminDemo, cleDemo, jeuCapture, type Famille } from '../../content/demos'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { useFlip } from '../moteur/useFlip'

const NOMS_FAMILLES: Record<Famille, MessageKey> = {
  conseil: 'siteRealisations.conseilEtImmobilier',
  sante: 'siteRealisations.sante',
  creation: 'siteRealisations.creationEtArtisanat',
  vente: 'siteRealisations.productionEtVente',
  reservation: 'siteRealisations.reservationEtEvenements',
}

/** Les seize plateformes : des entreprises fictives, toujours présentées comme telles. */
const Demonstrations = () => {
  const { t } = useI18n()
  const [famille, setFamille] = useState<Famille | null>(null)
  const { liste, changer } = useFlip<HTMLUListElement>('li')
  const demos = DEMOS.filter((demo) => !famille || demo.famille === famille)
  return (
    <section className="demos sombre" id="plateformes" data-nuit aria-labelledby="t-plateformes">
      <div className="bloc">
        <div className="demos-tete">
          <h2 id="t-plateformes">{t('siteRealisations.seizePlateformesDeDemonstration')}</h2>
          <div className="chapo">
            <p>
              <strong>{t('siteRealisations.cesSeizeEntreprisesNExistentPas')}</strong>{' '}
              {t('siteRealisations.nousLesAvonsInventeesPourMontrer')}
            </p>
            <p>{t('siteRealisations.leursEcransFonctionnentEtRienN')}</p>
          </div>
        </div>
        <div className="filtres" role="group" aria-label={t('siteRealisations.filtrerLesPlateformesParMetier')}>
          <button type="button" aria-pressed={!famille} onClick={() => void changer(() => setFamille(null))}>
            {t('siteRealisations.tousLesMetiers')}
          </button>
          {FAMILLES.map((cle) => (
            <button
              key={cle}
              type="button"
              aria-pressed={famille === cle}
              onClick={() => void changer(() => setFamille(cle))}
            >
              {t(NOMS_FAMILLES[cle])}
            </button>
          ))}
        </div>
        <p className="vh" aria-live="polite">
          {demos.length} {t('siteRealisations.plateformesAffichees')}
        </p>
        <ul className={`demos-liste ${famille ? '' : 'complet'}`} ref={liste}>
          {demos.map((demo) => (
            <li key={demo.slug} data-flip-id={demo.slug}>
              <Link to={cheminDemo(demo.slug)}>
                <span className="demo-plaques" aria-hidden="true">
                  <img {...jeuCapture(demo, 'gestion')} sizes="(max-width: 900px) 84vw, 30vw" alt="" loading="lazy" />
                  <img {...jeuCapture(demo, 'site')} sizes="(max-width: 900px) 84vw, 30vw" alt="" loading="lazy" />
                </span>
                <h3>{t(cleDemo(demo.slug, 'metier'))}</h3>
                <p>{t(cleDemo(demo.slug, 'resume'))}</p>
                <small>
                  {demo.nom}
                  {t('siteRealisations.entrepriseFictive')}
                </small>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Demonstrations
