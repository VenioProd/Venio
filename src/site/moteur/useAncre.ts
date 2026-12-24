import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Une page chargée à la demande n'existe pas encore quand l'adresse porte une ancre : on l'attend. */
export function useAncre(actif: boolean) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (!actif || !id) return
    let essais = 0
    let minuterie = 0
    const chercher = () => {
      const cible = document.getElementById(id)
      if (cible) cible.scrollIntoView?.()
      // Deuxième passage après la mise en page : les polices et les images déplacent la cible
      if (essais++ < 40 && !cible) minuterie = window.setTimeout(chercher, 75)
      else if (cible && essais < 41) {
        essais = 41
        minuterie = window.setTimeout(chercher, 250)
      }
    }
    chercher()
    return () => window.clearTimeout(minuterie)
  }, [actif, pathname, hash])
}
