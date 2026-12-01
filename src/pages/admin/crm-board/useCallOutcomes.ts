import { useEffect, useState } from 'react'
import type { CallOutcome } from '../../../services/externalSales'
import { teamDesk } from './teamDeskApi'

/**
 * Résultats d'appel configurés (libellés et effets), lus une fois par session de page pour toutes les cartes du
 * pipeline. Liste vide tant qu'ils ne sont pas chargés ou si le poste d'appel n'est pas ouvert à l'utilisateur.
 */
let cached: Promise<CallOutcome[]> | null = null

export function loadCallOutcomes(): Promise<CallOutcome[]> {
  cached ??= teamDesk
    .settings()
    .then((settings) => (Array.isArray(settings?.outcomes) ? settings.outcomes : []))
    .catch(() => {
      cached = null
      return []
    })
  return cached
}

export function useCallOutcomes(): CallOutcome[] {
  const [outcomes, setOutcomes] = useState<CallOutcome[]>([])
  useEffect(() => {
    let live = true
    void loadCallOutcomes().then((list) => live && setOutcomes(list))
    return () => {
      live = false
    }
  }, [])
  return outcomes
}

/** Pour les tests : oublie les résultats chargés. */
export function resetCallOutcomesCache() {
  cached = null
}
