import { useState } from 'react'
import type { CallOutcome } from '../../../services/externalSales'
import type { Lead } from '../../../types/crm.types'

/**
 * Code couleur des fiches donné par Raphael (1er déc. 2026) :
 * vert signé · orange peut-être / à rappeler · jaune pas de réponse, à rappeler · rouge a dit non ·
 * sans couleur jamais appelé · gris ne pas contacter.
 */
export type CallColor = 'green' | 'orange' | 'yellow' | 'red' | 'grey'

export function callColorOf(lead: Lead, outcomes: CallOutcome[]): CallColor | null {
  const outcome = outcomes.find((item) => item.value === lead.lastCallOutcome)
  if (lead.doNotContact || lead.doNotCall || outcome?.effect === 'DO_NOT_CALL') return 'grey'
  if (lead.status === 'WON') return 'green'
  if (lead.status === 'LOST' || outcome?.effect === 'LOST') return 'red'
  if (!lead.lastCallOutcome) return null
  // Résultat retiré des réglages : on sait seulement qu'un appel a eu lieu.
  if (!outcome) return 'orange'
  return outcome.reached ? 'orange' : 'yellow'
}

const STORAGE_KEY = 'venio.crm.rowColors'

/** Couleurs des fiches affichées ou non, retenu dans le navigateur ; affichées par défaut. */
export function useCallColors(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== 'off'
    } catch {
      return true
    }
  })
  const update = (next: boolean) => {
    setOn(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
    } catch {
      // Stockage indisponible : le choix vaut pour la page ouverte.
    }
  }
  return [on, update]
}
