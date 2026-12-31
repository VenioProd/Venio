import { ApiError, apiFetch } from '../lib/api'
import type { User } from '../types/auth.types'

/** File d'actions de l'accueil — miroir de backend/src/lib/home/queue.ts. */
export const QUEUE_KINDS = ['decision', 'task', 'ticket', 'request', 'crm', 'dev'] as const
export type QueueKind = (typeof QUEUE_KINDS)[number]
export type QueuePriority = 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
export type QueueAction = 'approve' | 'improve' | 'reject' | 'complete' | 'postpone' | 'open'
export type DecisionVerdict = 'approve' | 'improve' | 'reject'

export interface QueueItem {
  id: string
  kind: QueueKind
  sourceId: string
  title: string
  subtitle: string | null
  priority: QueuePriority
  status: string
  dueAt: string | null
  slaDueAt: string | null
  overdue: boolean
  dueToday: boolean
  createdAt: string | null
  score: number
  link: string | null
  actions: QueueAction[]
  devModels?: Pick<
    import('./dev').DevCockpitIssueRef,
    'type' | 'createdByModel' | 'executionProfile' | 'modelRecommendations'
  >
  meta: Record<string, string | number | null>
}

export interface HomeQueue {
  items: QueueItem[]
  counts: Record<'all' | QueueKind, number>
  overdue: number
  dueToday: number
  kinds: QueueKind[]
  generatedAt: string
}

export async function getHomeQueue(): Promise<HomeQueue> {
  const page = (offset: number) => apiFetch<HomeQueue>(`/api/admin/home/queue?limit=200&offset=${offset}`)
  const first = await page(0)
  if (first.items.length >= first.counts.all) return first
  const items = new Map(first.items.map((item) => [item.id, item]))
  // Garder les filtres locaux complets, même au-delà de la limite d'une réponse.
  for (let offset = first.items.length; offset > 0 && offset < first.counts.all;) {
    const next = await page(offset)
    const previousSize = items.size
    for (const item of next.items) items.set(item.id, item)
    if (items.size === previousSize) break
    offset += next.items.length
  }
  return { ...first, items: Array.from(items.values()) }
}

export interface PendingVerdict {
  decisionId: string
  verdict: DecisionVerdict
  expectedUserId: string
  title: string
}

const UNLOAD_VERDICTS_KEY = 'venio.home.unloadVerdicts'

export function readUnloadVerdicts(): Record<string, PendingVerdict> {
  try {
    return JSON.parse(sessionStorage.getItem(UNLOAD_VERDICTS_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function storeUnloadVerdicts(values: Record<string, PendingVerdict>) {
  try {
    if (Object.keys(values).length) sessionStorage.setItem(UNLOAD_VERDICTS_KEY, JSON.stringify(values))
    else sessionStorage.removeItem(UNLOAD_VERDICTS_KEY)
  } catch {}
}

export async function decide(decisionId: string, verdict: DecisionVerdict, expectedUserId: string, keepalive = false) {
  const path = `/api/admin/decisions/${decisionId}/${verdict}`
  const body = JSON.stringify({ expectedUserId })
  if (keepalive) {
    const response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body,
      keepalive: true,
    })
    if (!response.ok) throw new Error(`Verdict HTTP ${response.status}`)
    return true
  }
  try {
    const { user } = await apiFetch<{ user: Pick<User, '_id'> }>('/api/auth/me', { cache: 'no-store' })
    if (user._id !== expectedUserId) return false
    await apiFetch(path, { method: 'POST', body })
    return true
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 401 || (error.payload as { code?: string } | null)?.code === 'DECIDER_CHANGED')
    )
      return false
    throw error
  }
}

/** Écrit statut ou échéance sur la tâche d'origine (projet ou perso). */
export function patchQueueTask(item: QueueItem, patch: { status?: 'TERMINE'; dueDate?: string }) {
  const projectId = item.meta.projectId
  const path =
    item.meta.source === 'PERSONAL' || !projectId
      ? `/api/admin/workspace/tasks/${item.sourceId}`
      : `/api/admin/projects/${projectId}/tasks/${item.sourceId}`
  return apiFetch(path, { method: 'PATCH', body: JSON.stringify(patch) })
}

/** Chiffres d'argent de l'accueil ; chaque bloc est `null` sans le droit correspondant. */
export interface OpenInvoice {
  id: string
  number: string
  projectId: string
  clientName: string | null
  dueAt: string | null
  remainingTtc: number
  currency: string
  daysLate: number
  overdue: boolean
}
export interface HomeReceivables {
  /** En euros. */
  total: number
  overdue: number
  /** Reste dû dans les autres devises ; absent d'un serveur pas encore à jour. */
  others?: { currency: string; total: number; overdue: number }[]
  invoices: OpenInvoice[]
}
export interface ExpectedReceipt {
  id: string
  date: string
  label: string
  amount: number
}
export interface HomeTreasury {
  balance: number
  points: { date: string; balance: number }[]
  receipts: { month: string; amount: number }[]
  movements: { id: string; date: string; label: string; amount: number }[]
  /** `null` pour qui ne voit pas les factures. */
  expected: { until: string; receipts: ExpectedReceipt[] } | null
}
export interface HomeMoney {
  receivables: HomeReceivables | null
  treasury: HomeTreasury | null
}

export const getHomeMoney = () => apiFetch<HomeMoney>('/api/admin/home/money')
