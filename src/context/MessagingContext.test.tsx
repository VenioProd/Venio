import { act, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

// Coque admin (audit perf F6/B9) : un seul socket par onglet, aucune conversation ouverte ni marquée lue d'office,
// pas de reconnexion au changement de conversation.

type Handler = (...args: unknown[]) => void
const sockets: FakeSocket[] = []
class FakeSocket {
  connected = false
  handlers = new Map<string, Set<Handler>>()
  emitted: Array<[string, unknown]> = []
  disconnect = vi.fn(() => {
    this.connected = false
  })
  on(event: string, handler: Handler) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(handler)
    return this
  }
  off(event: string, handler: Handler) {
    this.handlers.get(event)?.delete(handler)
    return this
  }
  emit(event: string, payload: unknown) {
    this.emitted.push([event, payload])
    return this
  }
  fire(event: string, ...args: unknown[]) {
    this.handlers.get(event)?.forEach((handler) => handler(...args))
  }
}
vi.mock('socket.io-client', () => ({
  io: vi.fn(() => {
    const socket = new FakeSocket()
    sockets.push(socket)
    return socket
  }),
}))

const api = vi.hoisted(() => ({
  fetchConversations: vi.fn(),
  fetchMessages: vi.fn(),
  markConversationRead: vi.fn(),
  sendMessage: vi.fn(),
  fetchNotifications: vi.fn(),
  fetchUnreadCount: vi.fn(),
}))
vi.mock('../services/messaging', () => ({
  fetchConversations: api.fetchConversations,
  fetchMessages: api.fetchMessages,
  markConversationRead: api.markConversationRead,
  sendMessage: api.sendMessage,
}))
vi.mock('../services/notifications', () => ({
  fetchNotifications: api.fetchNotifications,
  fetchUnreadCount: api.fetchUnreadCount,
  markAsRead: vi.fn(),
  markAllAsRead: vi.fn(),
}))
vi.mock('./AuthContext', () => ({
  useAuth: () => ({ user: { _id: 'me', role: 'ADMIN', name: 'Moi' } }),
}))
vi.mock('../lib/appBadge', () => ({ syncAppBadge: vi.fn() }))

import { MessagingProvider, useMessaging } from './MessagingContext'
import { NotificationProvider } from './NotificationContext'

const conversations = [
  { _id: 'c1', name: 'Un', unreadCount: 2 },
  { _id: 'c2', name: 'Deux', unreadCount: 1 },
]

let ctx: ReturnType<typeof useMessaging>
function Probe() {
  ctx = useMessaging()
  const unread = ctx.conversations.reduce((sum, item) => sum + (item.unreadCount || 0), 0)
  return <span data-testid="unread">{unread}</span>
}

function renderShell() {
  return render(
    <NotificationProvider>
      <MessagingProvider>
        <Probe />
      </MessagingProvider>
    </NotificationProvider>,
  )
}

beforeEach(async () => {
  // Laisse se fermer le socket partagé du test précédent (fermeture différée d'un tour).
  await new Promise((resolve) => setTimeout(resolve, 0))
  sockets.length = 0
  vi.clearAllMocks()
  api.fetchConversations.mockResolvedValue(conversations)
  api.fetchMessages.mockResolvedValue([])
  api.markConversationRead.mockResolvedValue(undefined)
  api.fetchNotifications.mockResolvedValue([])
  api.fetchUnreadCount.mockResolvedValue(0)
})

describe('MessagingProvider dans la coque admin', () => {
  it('charge la liste pour le badge sans ouvrir ni marquer lue aucune conversation', async () => {
    renderShell()
    await waitFor(() => expect(screen.getByTestId('unread').textContent).toBe('3'))
    expect(ctx.activeConversationId).toBeNull()
    expect(api.fetchMessages).not.toHaveBeenCalled()
    expect(api.markConversationRead).not.toHaveBeenCalled()
  })

  it('partage une seule connexion entre messagerie et notifications', async () => {
    renderShell()
    await waitFor(() => expect(api.fetchConversations).toHaveBeenCalled())
    expect(sockets).toHaveLength(1)
    expect(sockets[0].handlers.get('notification:new')?.size).toBe(1)
    expect(sockets[0].handlers.get('message:created')?.size).toBe(1)
  })

  it('change de conversation sans recréer le socket, en changeant de salon', async () => {
    renderShell()
    await waitFor(() => expect(api.fetchConversations).toHaveBeenCalled())
    act(() => ctx.setActiveConversationId('c1'))
    await waitFor(() => expect(api.markConversationRead).toHaveBeenCalledWith('c1'))
    act(() => ctx.setActiveConversationId('c2'))
    await waitFor(() => expect(api.markConversationRead).toHaveBeenCalledWith('c2'))

    expect(sockets).toHaveLength(1)
    expect(sockets[0].disconnect).not.toHaveBeenCalled()
    expect(sockets[0].emitted).toEqual(
      expect.arrayContaining([
        ['conversation:join', { conversationId: 'c1' }],
        ['conversation:leave', { conversationId: 'c1' }],
        ['conversation:join', { conversationId: 'c2' }],
      ]),
    )
  })

  it('un message reçu pour une conversation fermée compte comme non lu', async () => {
    renderShell()
    await waitFor(() => expect(screen.getByTestId('unread').textContent).toBe('3'))
    act(() => sockets[0].fire('message:created', { message: { _id: 'm1', conversation: 'c2', createdAt: 'now' } }))
    expect(screen.getByTestId('unread').textContent).toBe('4')
    expect(api.markConversationRead).not.toHaveBeenCalled()
  })

  it('ferme la connexion quand la coque est démontée', async () => {
    vi.useFakeTimers()
    try {
      const view = renderShell()
      view.unmount()
      vi.runAllTimers()
      expect(sockets).toHaveLength(1)
      expect(sockets[0].disconnect).toHaveBeenCalledOnce()
    } finally {
      vi.useRealTimers()
    }
  })
})
