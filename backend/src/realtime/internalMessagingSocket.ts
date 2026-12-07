import type { Server as HttpServer } from 'http'
import { Server, type Socket } from 'socket.io'
import { z } from 'zod'
import type { JwtPayload } from '../types/express.js'
import { isAdminRole } from '../lib/permissions.js'
import { authenticateSessionWithAccount, readSessionCookie } from '../lib/session.js'
import logger from '../lib/logger.js'
import { canAccessConversation, createMessage, markConversationRead } from '../services/internalMessaging.js'
import { sessionRoom, setIo, userRoom } from './ioSingleton.js'

// ─────────────────────────────────────────────────────────────
// Validation des charges socket.io.
//
// Les gestionnaires déstructuraient leur charge sans contrôle : une charge
// `null` ou absente levait un TypeError (synchrone : exception non
// interceptée ; asynchrone : promesse rejetée non gérée) qui pouvait faire
// tomber le processus, à la portée de tout compte admin connecté. Chaque
// événement passe désormais par `on()` : charge validée (zod), accusé de
// réception appelé seulement s'il s'agit bien d'une fonction, et toute erreur
// du gestionnaire interceptée.
// ─────────────────────────────────────────────────────────────

const objectId = z.string().regex(/^[a-f\d]{24}$/i)
const conversationPayload = z.object({ conversationId: objectId })
const messagePayload = z.object({
  conversationId: objectId,
  content: z.string().max(20_000),
  parentMessage: z.union([objectId, z.literal('')]).nullish(),
})

type Ack = (payload: Record<string, unknown>) => void
const INVALID = { ok: false, error: 'Charge invalide' }

function safeAck(ack: Ack | undefined, payload: Record<string, unknown>): void {
  try {
    ack?.(payload)
  } catch {
    // un accusé de réception défaillant ne doit jamais remonter
  }
}

function on<S extends z.ZodType>(
  socket: Socket,
  event: string,
  schema: S,
  handler: (data: z.infer<S>, ack?: Ack) => unknown,
): void {
  socket.on(event, (...args: unknown[]) => {
    const last = args[args.length - 1]
    const ack = typeof last === 'function' ? (last as Ack) : undefined
    const parsed = schema.safeParse(args[0])
    if (!parsed.success) {
      safeAck(ack, INVALID)
      return
    }
    Promise.resolve()
      .then(() => handler(parsed.data, ack))
      .catch((err: unknown) => {
        logger.warn({ event, detail: (err as Error)?.message?.slice(0, 200) }, '[socket] gestionnaire en échec')
        safeAck(ack, { ok: false, error: 'Erreur interne' })
      })
  })
}

/** Gestionnaires d'une connexion de messagerie interne (exporté pour les tests). */
export function registerMessagingHandlers(io: Server, socket: Socket, user: JwtPayload, sessionId?: string): void {
  socket.join(userRoom(user.id))
  // Salon de la session : sa révocation ferme ce socket (lib/session.ts, audit S-16).
  if (sessionId) socket.join(sessionRoom(sessionId))

  on(socket, 'conversation:join', conversationPayload, async ({ conversationId }, ack) => {
    try {
      if (!(await canAccessConversation(conversationId, user))) {
        safeAck(ack, { ok: false, error: 'Forbidden' })
        return
      }
      socket.join(`conversation:${conversationId}`)
      safeAck(ack, { ok: true })
    } catch (err) {
      safeAck(ack, { ok: false, error: (err as Error).message })
    }
  })

  on(socket, 'conversation:leave', conversationPayload, ({ conversationId }) => {
    socket.leave(`conversation:${conversationId}`)
  })

  on(socket, 'message:new', messagePayload, async (payload, ack) => {
    try {
      const message = await createMessage(user, payload.conversationId, {
        content: payload.content,
        parentMessage: payload.parentMessage || null,
      })
      io.to(`conversation:${payload.conversationId}`).emit('message:created', { message })
      safeAck(ack, { ok: true, message })
    } catch (err) {
      safeAck(ack, { ok: false, error: (err as Error).message })
    }
  })

  on(socket, 'message:read', conversationPayload, async ({ conversationId }) => {
    try {
      await markConversationRead(user, conversationId)
      io.to(`conversation:${conversationId}`).emit('message:read', {
        conversationId,
        userId: user.id,
        readAt: new Date().toISOString(),
      })
    } catch {
      // Ignore transient socket read failures; REST endpoint remains source of truth.
    }
  })

  // Indicateur de saisie relayé seulement dans une conversation que ce socket a
  // rejointe, donc dont l'accès a été vérifié à `conversation:join` (audit S-16) :
  // sinon tout compte pouvait l'émettre dans n'importe quelle conversation dont il
  // connaissait l'identifiant. Aucun accès base à chaque frappe.
  const joined = (conversationId: string) => socket.rooms.has(`conversation:${conversationId}`)

  on(socket, 'typing:start', conversationPayload, ({ conversationId }) => {
    if (!joined(conversationId)) return
    socket
      .to(`conversation:${conversationId}`)
      .emit('typing:start', { conversationId, userId: user.id, name: user.name })
  })

  on(socket, 'typing:stop', conversationPayload, ({ conversationId }) => {
    if (!joined(conversationId)) return
    socket.to(`conversation:${conversationId}`).emit('typing:stop', { conversationId, userId: user.id })
  })

  socket.broadcast.emit('presence:update', { userId: user.id, status: 'online' })
  socket.on('disconnect', () => {
    socket.broadcast.emit('presence:update', { userId: user.id, status: 'offline' })
  })
}

export function initInternalMessagingSocket(server: HttpServer, origin: string) {
  const io = new Server(server, {
    cors: {
      origin,
      credentials: true,
    },
    path: '/socket.io',
  })

  setIo(io)

  io.use(async (socket, next) => {
    const token = readSessionCookie(socket.handshake.headers.cookie)
    if (!token) return next(new Error('Unauthorized'))
    try {
      const session = await authenticateSessionWithAccount(token)
      if (!session) return next(new Error('Unauthorized'))
      if (!isAdminRole(session.payload.role)) return next(new Error('Forbidden'))
      socket.data.user = session.payload
      socket.data.sessionId = session.sessionId
      return next()
    } catch {
      return next(new Error('Unauthorized'))
    }
  })

  io.on('connection', (socket) => {
    registerMessagingHandlers(io, socket, socket.data.user as JwtPayload, socket.data.sessionId as string)
  })

  return io
}
