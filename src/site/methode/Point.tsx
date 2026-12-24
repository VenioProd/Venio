import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'

/** Le point hebdomadaire : trois feuillets qui se rangent en un seul compte rendu. */
const Point = () => {
  const { t } = useI18n()
  const scene = useScene<HTMLDivElement>(async () => (await import('./point.anim')).monterPoint)
  return (
    <section className="point sombre" data-nuit aria-labelledby="t-point">
      <div className="bloc point-in">
        <div>
          <h2 id="t-point">{t('siteMethode.pointDAvancementHebdomadaire')}</h2>
          <p className="chapo">{t('siteMethode.ceQuiEstFaitCeQui')}</p>
        </div>
        <div className="compte-rendu ui" ref={scene} aria-hidden="true">
          <div className="cr cr1">
            <b>{t('siteMethode.faitCetteSemaine')}</b>
            <span>{t('siteMethode.ficheDossierRelieeAuPlanning')}</span>
            <span>{t('siteMethode.importDesAnciensClients')}</span>
          </div>
          <div className="cr cr2">
            <b>{t('siteMethode.aDeciderAvecVous')}</b>
            <span>{t('siteMethode.quiPeutDeplacerUnePose')}</span>
            <em>{t('siteMethode.lAtelier')}</em>
            <em>{t('siteMethode.toutLeMonde')}</em>
          </div>
          <div className="cr cr3">
            <b>{t('siteMethode.laSemaineProchaine')}</b>
            <span>{t('siteMethode.espaceClientPremiereVersionAEssayer')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Point
