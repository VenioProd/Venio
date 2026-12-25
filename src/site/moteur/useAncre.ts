import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const lireAncre = (hash: string) => {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return '' // adresse mal formée, « #% » par exemple
  }
}

/** Une page chargée à la demande n'existe pas encore quand l'adresse porte une ancre : on l'attend. */
export function useAncre(actif: boolean) {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const id = actif ? lireAncre(hash) : ''
    if (!id) return
    let essais = 0
    let minuterie = 0
    const chercher = () => {
      const cible = document.getElementById(id)
      if (cible) cible.scrollIntoView?.()
      // Deuxième passage après la mise en page : les polices et les images déplacent la cible
      if (essais++ < 40 && !cible) minuterie = window.setTimeout(chercher, 75)
      else if (cible && essais < 41) {
        essais = 41
        // Le clavier et les lecteurs d'écran repartent de la section visée, comme avec une ancre ordinaire
        // (sauf si le visiteur a déjà ouvert le menu : le focus y reste).
        if (!document.activeElement?.closest('[role="dialog"], [role="alertdialog"]')) {
          if (cible.tabIndex < 0) cible.tabIndex = -1
          cible.focus({ preventScroll: true })
        }
        minuterie = window.setTimeout(chercher, 250)
      }
    }
    // Un visiteur qui fait défiler la page garde la main
    const laisser = () => window.clearTimeout(minuterie)
    window.addEventListener('wheel', laisser, { passive: true })
    window.addEventListener('touchmove', laisser, { passive: true })
    chercher()
    return () => {
      laisser()
      window.removeEventListener('wheel', laisser)
      window.removeEventListener('touchmove', laisser)
    }
    // `key` : suivre deux fois le même lien ramène deux fois à la section
  }, [actif, pathname, hash, key])
}
