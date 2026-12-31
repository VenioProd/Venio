import type { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import { apiFetch } from '../../lib/api'
import { listClientActionItems, listClientDocuments } from '../../services/clientVault'
import type { ClientActionItem, ClientActionItemType } from '../../types/clientVault.types'
import type { ClientProject } from '../../types/project.types'
import type { useClientResource } from './useClientResource'

export const DAY = 86_400_000

export const loadProjects = async () => ({
  ...(await apiFetch<{ projects: ClientProject[] }>('/api/projects')),
  checkedAt: Date.now(),
})
export const loadActions = async () => ({ ...(await listClientActionItems()), checkedAt: Date.now() })
export const loadDocuments = () => listClientDocuments()

export type ProjectList = ReturnType<typeof useClientResource<Awaited<ReturnType<typeof loadProjects>>>>
export type Actions = ReturnType<typeof useClientResource<Awaited<ReturnType<typeof loadActions>>>>

const ACTIONS: Record<ClientActionItemType, MessageKey> = {
  DEVIS_A_SIGNER: 'client.dashboard.reviewQuote',
  FACTURE_A_PAYER: 'client.dashboard.reviewInvoice',
  ETAPE_A_VALIDER: 'client.dashboard.reviewStep',
  DEMANDE_A_CONFIRMER: 'client.dashboard.reviewDelivery',
}

/** Contexte et bouton d'une action attendue du client. */
export function actionText(t: ReturnType<typeof useI18n>['t'], checkedAt: number) {
  const isOverdue = (item: ClientActionItem) => !!item.dueAt && Date.parse(item.dueAt) < checkedAt
  return {
    isOverdue,
    describe: (item: ClientActionItem) => {
      const due = formatDate(item.dueAt, { day: 'numeric', month: 'long' })
      const deadline =
        due && t(isOverdue(item) ? 'client.dashboard.overdue' : 'client.dashboard.dueBefore', { date: due })
      return [item.project?.name, item.detail, deadline].filter(Boolean).join('. ')
    },
    labelOf: (item: ClientActionItem) => t(ACTIONS[item.type] ?? 'client.dashboard.todoView'),
  }
}

/** Jours avant livraison ; `null` sans date, ou si elle est passée : l'équipe la recale avec le client avant de l'annoncer. */
export function daysToDelivery(project: ClientProject, now: number): number | null {
  if (project.status !== 'EN_COURS' || !project.endDate) return null
  const days = Math.ceil((Date.parse(project.endDate) - now) / DAY)
  return days >= 0 ? days : null
}
