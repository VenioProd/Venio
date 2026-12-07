// Audit S-16 : la session n'était contrôlée qu'à la poignée de main du socket.
// Une session révoquée (déconnexion, « Sessions et appareils », changement de
// mot de passe) gardait son socket ouvert. Chaque révocation ferme désormais
// les sockets de la session, ou de tout le compte.
import { EventEmitter } from 'events'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import bcrypt from 'bcryptjs'
import type { Server, Socket } from 'socket.io'
import authRoutes from '../routes/auth.js'
import User from '../models/User.js'
import { createSession } from '../lib/session.js'
import { setIo } from '../realtime/ioSingleton.js'
import { registerMessagingHandlers } from '../realtime/internalMessagingSocket.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const app = express()
app.use(express.json())
app.use('/api/auth', authRoutes)

const disconnectSockets = vi.fn()
const ioIn = vi.fn((_rooms: string | string[]) => ({ disconnectSockets }))

let seq = 0
async function makeAdmin(password = 'x') {
  seq += 1
  return User.create({
    email: `socket${seq}@example.test`,
    name: 'Socket',
    role: 'ADMIN',
    passwordHash: password === 'x' ? 'x' : await bcrypt.hash(password, 4),
  })
}
const cookieOf = (token: string) => `venio_session=${token}`
const sessionIdOf = async (token: string) => {
  const { default: AuthSession, hashSessionToken } = await import('../models/AuthSession.js')
  const session = await AuthSession.findOne({ tokenHash: hashSessionToken(token) }).lean()
  return String(session!._id)
}
/** Salons dont les sockets ont été fermés, à plat. */
const closedRooms = () => ioIn.mock.calls.flatMap(([rooms]) => (Array.isArray(rooms) ? rooms : [rooms]))

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  vi.clearAllMocks()
  setIo({ in: ioIn } as unknown as Server)
})
afterEach(() => setIo(null as unknown as Server))

describe('révocation de session et sockets temps réel (S-16)', () => {
  it('la déconnexion ferme les sockets de la session courante seulement', async () => {
    const user = await makeAdmin()
    const current = await createSession(String(user._id))
    await createSession(String(user._id))
    const id = await sessionIdOf(current.token)

    await request(app).post('/api/auth/logout').set('Cookie', cookieOf(current.token)).expect(204)

    expect(closedRooms()).toEqual([`session:${id}`])
    expect(disconnectSockets).toHaveBeenCalledWith(true)
  })

  it('fermer une autre session depuis « Sessions et appareils » coupe ses sockets', async () => {
    const user = await makeAdmin()
    const current = await createSession(String(user._id))
    const other = await createSession(String(user._id))
    const otherId = await sessionIdOf(other.token)

    await request(app).delete(`/api/auth/sessions/${otherId}`).set('Cookie', cookieOf(current.token)).expect(204)

    expect(closedRooms()).toEqual([`session:${otherId}`])
  })

  it('« fermer les autres sessions » coupe leurs sockets, pas celui de la session courante', async () => {
    const user = await makeAdmin()
    const current = await createSession(String(user._id))
    const a = await createSession(String(user._id))
    const b = await createSession(String(user._id))
    const ids = [await sessionIdOf(a.token), await sessionIdOf(b.token)]

    const res = await request(app).post('/api/auth/sessions/revoke-others').set('Cookie', cookieOf(current.token))
    expect(res.status).toBe(200)
    expect(res.body.revoked).toBe(2)

    expect(closedRooms().sort()).toEqual(ids.map((id) => `session:${id}`).sort())
    expect(closedRooms()).not.toContain(`session:${await sessionIdOf(current.token)}`)
  })

  it('le changement de mot de passe coupe tous les sockets du compte', async () => {
    const user = await makeAdmin('Ancien-mot-de-passe-42!')
    const current = await createSession(String(user._id))

    await request(app)
      .post('/api/auth/change-password')
      .set('Cookie', cookieOf(current.token))
      .send({ currentPassword: 'Ancien-mot-de-passe-42!', newPassword: 'Nouveau-Mot-de-passe-solide-2026!' })
      .expect(200)

    expect(closedRooms()).toContain(`user:${user._id}`)
  })

  it('sans serveur Socket.IO, la révocation fonctionne quand même', async () => {
    setIo(null as unknown as Server)
    const user = await makeAdmin()
    const current = await createSession(String(user._id))
    await request(app).post('/api/auth/logout').set('Cookie', cookieOf(current.token)).expect(204)
    expect(ioIn).not.toHaveBeenCalled()
  })
})

describe('salons d’un socket de messagerie', () => {
  it('rejoint le salon du compte et celui de sa session', () => {
    const rooms = new Set<string>()
    const socket = Object.assign(new EventEmitter(), {
      rooms,
      join: (room: string) => rooms.add(room),
      leave: (room: string) => rooms.delete(room),
      to: () => ({ emit: vi.fn() }),
      broadcast: { emit: vi.fn() },
    })
    registerMessagingHandlers(
      { to: () => ({ emit: vi.fn() }) } as unknown as Server,
      socket as unknown as Socket,
      { id: 'u1', name: 'Admin', role: 'ADMIN' } as never,
      's1',
    )
    expect([...rooms].sort()).toEqual(['session:s1', 'user:u1'])
  })
})
