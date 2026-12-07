import type { Server } from 'socket.io'
import logger from '../lib/logger.js'

let _io: Server | null = null

export function setIo(io: Server): void {
  _io = io
}

export function getIo(): Server | null {
  return _io
}

/** Salon de tous les sockets d'un compte. */
export function userRoom(userId: string): string {
  return `user:${userId}`
}

/** Salon des sockets ouverts avec une session navigateur donnée (AuthSession). */
export function sessionRoom(sessionId: string): string {
  return `session:${sessionId}`
}

/**
 * Ferme les sockets ouverts avec ces sessions (audit S-16) : une session
 * révoquée ne doit plus recevoir ni émettre de messages en temps réel. La
 * session n'est contrôlée qu'à la poignée de main ; sans cette coupure, le
 * socket survivrait à la déconnexion. Sans serveur Socket.IO (tests, scripts),
 * ne fait rien.
 */
export function disconnectSessionSockets(sessionIds: Iterable<unknown>): void {
  const rooms = [...sessionIds].map((id) => sessionRoom(String(id)))
  if (!_io || !rooms.length) return
  try {
    _io.in(rooms).disconnectSockets(true)
  } catch (err) {
    logger.warn({ detail: (err as Error)?.message?.slice(0, 200) }, '[socket] coupure des sessions en échec')
  }
}

/** Ferme tous les sockets d'un compte (révocation de toutes ses sessions). */
export function disconnectUserSockets(userId: string): void {
  if (!_io) return
  try {
    _io.in(userRoom(userId)).disconnectSockets(true)
  } catch (err) {
    logger.warn({ detail: (err as Error)?.message?.slice(0, 200) }, '[socket] coupure du compte en échec')
  }
}
