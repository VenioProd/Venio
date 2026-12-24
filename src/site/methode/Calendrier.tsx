import { useState } from 'react'
import { vars } from '../commun/vars'
import { useI18n } from '../../context/I18nContext'

const ETAPES = [
  'siteMethode.cadrer' as const,
  'siteMethode.concevoir' as const,
  'siteMethode.construire' as const,
  'siteMethode.recetter' as const,
  'siteMethode.transmettre' as const,
]

/** `allonge` : parts ajoutées à chaque étape. Des proportions d'illustration, jamais des durées. */
const CAUSES = [
  {
    nom: 'siteMethode.lesContenus' as const,
    texte: 'siteMethode.desTextesRestentAProduire' as const,
    allonge: [0, 2, 1, 0, 0],
  },
  {
    nom: 'siteMethode.lesValidations' as const,
    texte: 'siteMethode.plusieursPersonnesDoiventDonnerLeurAccord' as const,
    allonge: [1, 1, 0, 1, 0],
  },
  {
    nom: 'siteMethode.lesLogicielsExistants' as const,
    texte: 'siteMethode.chaqueConnexionDemandeDesEssais' as const,
    allonge: [0, 0, 2, 1, 0],
  },
  {
    nom: 'siteMethode.lesAjouts' as const,
    texte: 'siteMethode.uneFonctionDePlusPeutDecaler' as const,
    allonge: [0, 1, 3, 1, 0],
  },
]
const BASE = [3, 4, 6, 3, 4]
const TOTAL = 37.5

/** Chaque cause activée étire les étapes concernées et repousse la mise en ligne. */
const Calendrier = () => {
  const { t } = useI18n()
  const [actives, setActives] = useState<number[]>([0])
  const basculer = (i: number) =>
    setActives((avant) => (avant.includes(i) ? avant.filter((x) => x !== i) : [...avant, i]))
  const parts = BASE.map((base, etape) => base + actives.reduce((somme, i) => somme + CAUSES[i].allonge[etape], 0))
  return (
    <section className="bloc calendrier" aria-labelledby="t-calendrier">
      <h2 id="t-calendrier">{t('siteMethode.ceQuiFaitVarierLeCalendrier')}</h2>
      <div className="frise" aria-hidden="true">
        {ETAPES.map((etape, i) => (
          <div key={etape} className="frise-part" style={vars({ part: `${(parts[i] / TOTAL) * 100}%` })}>
            <span>{t(etape)}</span>
            {parts[i] > BASE[i] && <i style={vars({ ajout: `${((parts[i] - BASE[i]) / parts[i]) * 100}%` })} />}
          </div>
        ))}
        <div className="frise-fin">{t('siteMethode.miseEnLigne')}</div>
      </div>
      <ul className="causes">
        {CAUSES.map((cause, i) => (
          <li key={cause.nom}>
            <button type="button" aria-pressed={actives.includes(i)} onClick={() => basculer(i)}>
              {t(cause.nom)}
              <i aria-hidden="true" />
            </button>
            <p className="gris">{t(cause.texte)}</p>
          </li>
        ))}
      </ul>
      <p className="mention">{t('siteMethode.proportionsDIllustrationVotreCalendrierPrevisionnel')}</p>
    </section>
  )
}

export default Calendrier
