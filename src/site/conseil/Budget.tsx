import { useEffect, useRef, useState } from 'react'
import { vars } from '../commun/vars'
import { reduit } from '../moteur/outils'
import { useI18n } from '../../context/I18nContext'

/** Parts d'un budget d'illustration ; `arret` marque ce que le diagnostic propose de couper. */
const DEPENSES = [
  { nom: 'siteConseil.siteEtReferencement' as const, part: 26 },
  { nom: 'siteConseil.salonDeMars' as const, part: 20, arret: true },
  { nom: 'siteConseil.annoncesLocales' as const, part: 18 },
  { nom: 'siteConseil.prospectus' as const, part: 14, arret: true },
  { nom: 'siteConseil.photosDeChantier' as const, part: 12 },
  { nom: 'siteConseil.lettreAuxClients' as const, part: 10 },
]
const PROPOSES = DEPENSES.flatMap((depense, i) => (depense.arret ? [i] : []))

/** Un budget en pièces : ce qu'on arrête tombe de la barre, et ce qui reste prend la place. */
const Budget = () => {
  const { t } = useI18n()
  const [arretes, setArretes] = useState<number[]>(PROPOSES)
  const touche = useRef(false)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function' || reduit()) return
    setArretes([])
    const minuteries = PROPOSES.map((indice, rang) =>
      window.setTimeout(
        () => {
          if (!touche.current) setArretes((avant) => [...avant, indice])
        },
        1500 + rang * 1100,
      ),
    )
    return () => minuteries.forEach((minuterie) => window.clearTimeout(minuterie))
  }, [])
  const basculer = (indice: number) => {
    touche.current = true
    setArretes((avant) => (avant.includes(indice) ? avant.filter((i) => i !== indice) : [...avant, indice]))
  }
  const libere = arretes.reduce((total, i) => total + DEPENSES[i].part, 0)
  return (
    <div className="budget ui">
      <div className="budget-tete">
        <b>{t('siteConseil.budgetDeCommunication')}</b>
        <span aria-live="polite">{t('siteConseil.partAReplacer', { part: libere })}</span>
      </div>
      <div className="budget-barre" role="group" aria-label={t('siteConseil.depensesAPoursuivreOuAArreter')}>
        {DEPENSES.map(({ nom, part }, i) => {
          const arrete = arretes.includes(i)
          return (
            <button
              key={nom}
              type="button"
              className={arrete ? 'arrete' : ''}
              aria-pressed={!arrete}
              style={vars({ part })}
              onClick={() => basculer(i)}
            >
              <b>{t(nom)}</b>
              <small>{arrete ? t('siteConseil.onArrete') : t('siteConseil.onPoursuit')}</small>
            </button>
          )
        })}
      </div>
      <p className="mention">{t('siteConseil.donneesDIllustrationTouchezUneDepense')}</p>
    </div>
  )
}

export default Budget
