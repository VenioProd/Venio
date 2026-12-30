import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useMessaging } from '../context/MessagingContext'
import { apiFetch } from '../lib/api'
import type { AdminNavigationId } from '../lib/adminNavigation'
import { hasPermission } from '../lib/permissions'
import type { MessageKey } from '../i18n'
import { useVisibleInterval } from './useVisibleInterval'

export type AdminBadges = Partial<Record<AdminNavigationId, { count: number; label: MessageKey }>>

/** Compteurs de la navigation, relus chaque minute tant que l'onglet est affiché. */
export function useAdminBadges(): AdminBadges {
  const { user } = useAuth()
  const { conversations } = useMessaging()
  const [decisions, setDecisions] = useState(0)
  const [requests, setRequests] = useState(0)
  const unread = useMemo(() => conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0), [conversations])
  const canDecide = user?.role === 'SUPER_ADMIN'
  const canQualify = hasPermission(user, 'view_change_requests')

  useVisibleInterval(
    async () => {
      try {
        const res = await apiFetch<{ decisions: unknown[] }>('/api/admin/decisions?status=PENDING')
        setDecisions(res?.decisions?.length ?? 0)
      } catch {
        /* Compteur non bloquant. */
      }
    },
    60_000,
    canDecide,
  )
  useVisibleInterval(
    async () => {
      try {
        const stats = await apiFetch<{ aTraiter: number }>('/api/admin/change-requests/stats')
        setRequests(stats?.aTraiter ?? 0)
      } catch {
        /* Compteur non bloquant. */
      }
    },
    60_000,
    canQualify,
    [user],
  )

  return {
    inbox: { count: unread, label: 'shell.nav.unreadMessages' },
    home: { count: canDecide ? decisions : 0, label: 'shell.nav.pendingDecisions' },
    requests: { count: canQualify ? requests : 0, label: 'shell.nav.requestsToQualify' },
  }
}
