// Charges socket.io malformées : avant validation, `({ conversationId }) => …`
// levait un TypeError sur une charge null (exception non interceptée dans les
// gestionnaires synchrones, promesse rejetée dans les asynchrones), de quoi
// faire tomber le processus. Elles sont désormais refusées proprement.
import { EventEmitter } from 'events'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../services/internalMessaging.js', () => ({
  canAccessConversation: vi.fn(async () => true),
  createMessage: vi.fn(async () => ({ _id: 'm1' })),
  markConversationRead: vi.fn(async () => undefined),
}))

import type { Server, Socket } from 'socket.io'
import { registerMessagingHandlers } from '../realtime/internalMessagingSocket.js'
import { canAccessConversation, createMessage } from '../services/internalMessaging.js'

const CONV = '64b7f0c2a1b2c3d4e5f60718'

function fakeSocket() {
  const emitter = new EventEmitter()
  const rooms = new Set<string>()
  const relayed: unknown[][] = []
  const socket = Object.assign(emitter, {
    rooms,
    join: (room: string) => rooms.add(room),
    leave: (room: string) => rooms.delete(room),
    to: () => ({ emit: (...args: unknown[]) => relayed.push(args) }),
    broadcast: { emit: vi.fn() },
  })
  const io = { to: () => ({ emit: vi.fn() }) }
  registerMessagingHandlers(
    io as unknown as Server,
    socket as unknown as Socket,
    {
      id: 'u1',
      name: 'Admin',
      role: 'ADMIN',
    } as never,
  )
  return { socket: emitter, rooms, relayed }
}

const flush = () => new Promise((r) => setTimeout(r, 10))
let rejections: unknown[] = []
const onRejection = (reason: unknown) => rejections.push(reason)

beforeEach(() => {
  rejections = []
  vi.clearAllMocks()
  process.on('unhandledRejection', onRejection)
})
afterEach(() => {
  process.off('unhandledRejection', onRejection)
})

describe('socket de messagerie interne : charges malformées', () => {
  const events = [
    'conversation:join',
    'conversation:leave',
    'message:new',
    'message:read',
    'typing:start',
    'typing:stop',
  ]
  const bad = [null, undefined, 'texte', 42, {}, { conversationId: { $ne: null } }, { conversationId: 'pas-un-id' }]

  it.each(events)('%s ne lève rien et ne rejette rien sur une charge invalide', async (event) => {
    const { socket, relayed } = fakeSocket()
    for (const payload of bad) {
      const ack = vi.fn()
      expect(() => socket.emit(event, payload, ack)).not.toThrow()
      // Accusé de réception non fonction : ignoré, sans TypeError.
      expect(() => socket.emit(event, payload, 'pas une fonction')).not.toThrow()
      await flush()
      if (ack.mock.calls.length) expect(ack).toHaveBeenCalledWith({ ok: false, error: 'Charge invalide' })
    }
    expect(rejections).toEqual([])
    expect(relayed).toEqual([])
    expect(canAccessConversation).not.toHaveBeenCalled()
    expect(createMessage).not.toHaveBeenCalled()
  })

  it('accepte une charge valide', async () => {
    const { socket, rooms, relayed } = fakeSocket()
    const ack = vi.fn()
    socket.emit('conversation:join', { conversationId: CONV }, ack)
    await flush()
    expect(ack).toHaveBeenCalledWith({ ok: true })
    expect(rooms.has(`conversation:${CONV}`)).toBe(true)

    socket.emit('typing:start', { conversationId: CONV })
    await flush()
    expect(relayed).toEqual([['typing:start', { conversationId: CONV, userId: 'u1', name: 'Admin' }]])

    const ackMsg = vi.fn()
    socket.emit('message:new', { conversationId: CONV, content: 'Bonjour', parentMessage: '' }, ackMsg)
    await flush()
    expect(ackMsg).toHaveBeenCalledWith({ ok: true, message: { _id: 'm1' } })
  })

  it('ne relaie pas la saisie dans une conversation non rejointe ou refusée (S-16)', async () => {
    const { socket, relayed } = fakeSocket()
    socket.emit('typing:start', { conversationId: CONV })
    socket.emit('typing:stop', { conversationId: CONV })
    await flush()
    expect(relayed).toEqual([])

    vi.mocked(canAccessConversation).mockResolvedValueOnce(false)
    const ack = vi.fn()
    socket.emit('conversation:join', { conversationId: CONV }, ack)
    await flush()
    expect(ack).toHaveBeenCalledWith({ ok: false, error: 'Forbidden' })
    socket.emit('typing:start', { conversationId: CONV })
    await flush()
    expect(relayed).toEqual([])

    socket.emit('conversation:join', { conversationId: CONV }, vi.fn())
    await flush()
    socket.emit('typing:stop', { conversationId: CONV })
    socket.emit('conversation:leave', { conversationId: CONV })
    socket.emit('typing:start', { conversationId: CONV })
    await flush()
    expect(relayed).toEqual([['typing:stop', { conversationId: CONV, userId: 'u1' }]])
  })

  it('une erreur du service est renvoyée dans l’accusé, sans rejet non géré', async () => {
    vi.mocked(canAccessConversation).mockRejectedValueOnce(new Error('base indisponible'))
    const { socket } = fakeSocket()
    const ack = vi.fn(() => {
      throw new Error('accusé défaillant')
    })
    socket.emit('conversation:join', { conversationId: CONV }, ack)
    await flush()
    expect(ack).toHaveBeenCalledWith({ ok: false, error: 'base indisponible' })
    expect(rejections).toEqual([])
  })
})
