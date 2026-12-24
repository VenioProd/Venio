import { useI18n } from '../../context/I18nContext'
/** Les cinq états du même écran, de la liste d'intentions à l'outil remis. Purement décoratifs. */
const Avancement = () => (
  <i className="barres">
    <u />
    <u />
    <u />
    <u />
  </i>
)

const Etat = ({ n }: { n: number }) => {
  const { t } = useI18n()
  return (
    <div className={`feuille f${n} ui`}>
      {n === 1 && (
        <>
          <b>{t('siteMethode.premiereVersion')}</b>
          <span className="oui">{t('siteMethode.clients')}</span>
          <span className="oui">{t('siteMethode.dossiers')}</span>
          <span className="oui">{t('siteMethode.planning')}</span>
          <span className="tard">{t('siteMethode.stockPlusTard')}</span>
        </>
      )}
      {n === 2 && (
        <>
          <i className="t" />
          <i className="l" />
          <span>
            <i />
            <i />
            <i />
          </span>
          <i className="z" />
          <i className="z c" />
        </>
      )}
      {n === 3 && (
        <>
          <div className="moitie">
            <small>D-118</small>
            <b>{t('siteMethode.bibliothequeSurMesure')}</b>
            <Avancement />
          </div>
          <code>
            {"dossier.etape = 'pose'"}
            <br />
            {'planning.ajouter(dossier)'}
            <br />
            {'client.prevenir(dossier)'}
          </code>
        </>
      )}
      {n === 4 && (
        <>
          <small>D-118</small>
          <b>{t('siteMethode.bibliothequeSurMesure')}</b>
          <Avancement />
          <span className="v">{t('siteMethode.changerDEtape')}</span>
          <span className="v">{t('siteMethode.deplacerUneDate')}</span>
          <span className="x">{t('siteMethode.afficherLAdresseDePose')}</span>
        </>
      )}
      {n === 5 && (
        <>
          <small>D-118</small>
          <b>{t('siteMethode.bibliothequeSurMesure')}</b>
          <Avancement />
          <span className="adr">
            {t('siteMethode.poseJeudi148H30')}
            <br />
            Paris 11e
          </span>
          <span className="cle">{t('siteMethode.accesCodeDocumentation')}</span>
        </>
      )}
    </div>
  )
}

export default Etat
