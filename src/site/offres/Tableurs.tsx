import { useScene } from '../moteur/useScene'
import { useI18n } from '../../context/I18nContext'
const Tableurs = () => {
  const { t } = useI18n()
  const cadre = useScene<HTMLDivElement>(async () => (await import('./tableurs.anim')).monterTableurs)
  return (
    <section className="bloc tableurs" id="tableur" aria-labelledby="t-tableur">
      <h2 id="t-tableur">{t('siteOffres.leTableurAFaitSonTemps')}</h2>
      <div
        ref={cadre}
        className="fichiers ui"
        role="img"
        aria-label={t('siteOffres.troisFichiersDeTableurContiennentChacun')}
      >
        <div className="tableur t1">
          <p>{t('siteOffres.clients')}</p>
          <table>
            <tbody>
              <tr>
                <td>Cabinet Aubry</td>
                <td>Paris 9e</td>
              </tr>
              <tr>
                <td>Hôtel Belloy</td>
                <td>Paris 2e</td>
              </tr>
              <tr>
                <td>Karim Haddad</td>
                <td>Montreuil</td>
              </tr>
              <tr>
                <td>Inès Marchal</td>
                <td>Vincennes</td>
              </tr>
              <tr className="lu">
                <td data-c="nom">Claire Vasseur</td>
                <td data-c="ville">Paris 11e</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tableur t2">
          <p>{t('siteOffres.dossiers2')}</p>
          <table>
            <tbody>
              <tr>
                <td>D-115</td>
                <td>{t('siteOffres.cuisine')}</td>
                <td>14&nbsp;200&nbsp;€</td>
              </tr>
              <tr className="lu">
                <td>D-118</td>
                <td data-c="objet">{t('siteOffres.bibliotheque')}</td>
                <td data-c="montant">8&nbsp;400&nbsp;€</td>
              </tr>
              <tr>
                <td>D-119</td>
                <td>{t('siteOffres.bureaux')}</td>
                <td>9&nbsp;800&nbsp;€</td>
              </tr>
              <tr>
                <td>D-121</td>
                <td>{t('siteOffres.comptoir')}</td>
                <td>12&nbsp;600&nbsp;€</td>
              </tr>
              <tr>
                <td>D-123</td>
                <td>{t('siteOffres.dressing')}</td>
                <td>5&nbsp;200&nbsp;€</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="tableur t3">
          <p>{t('siteOffres.datesAJour')}</p>
          <table>
            <tbody>
              <tr>
                <td>Haddad</td>
                <td>{t('siteOffres.pose')}</td>
                <td>{t('siteOffres.n15Janv')}</td>
              </tr>
              <tr>
                <td>Belloy</td>
                <td>{t('siteOffres.dessin')}</td>
                <td>{t('siteOffres.n14Janv')}</td>
              </tr>
              <tr className="lu">
                <td>Vasseur</td>
                <td data-c="etape">{t('siteOffres.pose')}</td>
                <td data-c="date">{t('siteOffres.n14Janv')}</td>
              </tr>
              <tr>
                <td>Aubry</td>
                <td>{t('siteOffres.atelier')}</td>
                <td>{t('siteOffres.n13Janv')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="reunie panneau">
          <small>{t('siteOffres.uneSeuleFiche')}</small>
          <strong data-s="nom">Claire Vasseur</strong>
          <dl className="donnees">
            <div>
              <dt>{t('siteOffres.adresse')}</dt>
              <dd data-s="ville">Paris 11e</dd>
            </div>
            <div>
              <dt>{t('siteOffres.objet')}</dt>
              <dd data-s="objet">{t('siteOffres.bibliotheque')}</dd>
            </div>
            <div>
              <dt>{t('siteOffres.montant')}</dt>
              <dd data-s="montant">8&nbsp;400&nbsp;€</dd>
            </div>
            <div>
              <dt>{t('siteOffres.etape')}</dt>
              <dd data-s="etape">{t('siteOffres.pose')}</dd>
            </div>
            <div>
              <dt>{t('siteOffres.date')}</dt>
              <dd data-s="date">{t('siteOffres.n14Janv')}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="tableurs-pied">
        <small className="mention">{t('siteOffres.donneesDIllustration')}</small>
        <p className="chapo">{t('siteOffres.ilFautOuvrirPlusieursFichiersPour')}</p>
      </div>
    </section>
  )
}

export default Tableurs
