import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'

const COUPES = [
  ['siteConseil.desComptesOuvertsSurChaqueReseau' as const, 'siteConseil.unReseauRegulierementAlimente' as const],
  ['siteConseil.unePlaquettePourToutesLesOffres' as const, 'siteConseil.uneFicheParBesoin' as const],
  ['siteConseil.lesVisitesDeToutesLesPages' as const, 'siteConseil.lesDemandesRecuesParOffre' as const],
]

/** Trois plaques qui se retournent : l'habitude au verso, le choix au recto. */
const Coupes = () => {
  const { t } = useI18n()
  const section = useScene<HTMLElement>(async () => (await import('./coupes.anim')).monterCoupes)
  return (
    <section className="coupes sombre" data-nuit aria-labelledby="t-coupes" ref={section}>
      <div className="bloc">
        <h2 id="t-coupes">{t('siteConseil.ceQueNousSimplifionsSouvent')}</h2>
        <ul>
          {COUPES.map(([avant, apres]) => (
            <li key={avant}>
              <p className="avant">
                <span className="vh">{t('siteConseil.avant')} </span>
                <s>{t(avant)}</s>
              </p>
              <div className="plaque">
                <p className="recto">
                  <span className="vh">{t('siteConseil.apres')} </span>
                  {t(apres)}
                </p>
                <p className="verso" aria-hidden="true">
                  {t(avant)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Coupes
