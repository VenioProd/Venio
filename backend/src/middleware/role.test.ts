import type { Request, Response, NextFunction } from 'express'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { requireAdmin } from './role.js'
import User from '../models/User.js'

vi.mock('../models/User.js', () => ({
  default: {
    findById: vi.fn(),
    updateOne: vi.fn().mockResolvedValue({ modifiedCount: 1 }),
  },
}))

function response() {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  }
  return res as unknown as Response & { status: ReturnType<typeof vi.fn>; json: ReturnType<typeof vi.fn> }
}

// Le compte est lu une fois par requête, en lean (lib/authAccount.ts).
function leanUser(user: Record<string, unknown>) {
  return { select: () => ({ lean: () => Promise.resolve(user) }) } as any
}

function req(overrides: Partial<Request> = {}) {
  return {
    originalUrl: '/api/admin/users',
    user: { id: 'u1', role: 'SUPER_ADMIN' },
    ...overrides,
  } as Partial<Request> as Request
}

describe('admin MFA enrollment gate', () => {
  // Le portail d'enrôlement n'existe que MFA armée : on l'active pour ce module.
  beforeAll(() => {
    process.env.MFA_ENABLED = 'true'
  })
  afterAll(() => {
    delete process.env.MFA_ENABLED
  })
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("n'impose aucun enrôlement quand la MFA est désactivée globalement", async () => {
    delete process.env.MFA_ENABLED
    const res = response()
    const next = vi.fn() as NextFunction

    await requireAdmin(req(), res, next)

    expect(next).toHaveBeenCalledOnce()
    expect(User.findById).not.toHaveBeenCalled()
    process.env.MFA_ENABLED = 'true'
  })

  it('sets a grace deadline and allows the first privileged request after rollout', async () => {
    vi.mocked(User.findById).mockReturnValue(leanUser({ twoFactorEnabled: false, mfaGraceUntil: null }))
    const res = response()
    const next = vi.fn() as NextFunction
    const request = req()

    await requireAdmin(request, res, next)

    expect(next).toHaveBeenCalledOnce()
    expect(request.authAccount?.mfaGraceUntil).toBeInstanceOf(Date)
    // Écriture conditionnelle : un délai déjà posé (requête concurrente) n'est pas repoussé.
    expect(User.updateOne).toHaveBeenCalledOnce()
    expect(User.updateOne).toHaveBeenCalledWith(
      { _id: 'u1', mfaGraceUntil: null },
      { $set: { mfaGraceUntil: expect.any(Date) } },
    )
  })

  it('blocks privileged admins after the setup grace expires', async () => {
    vi.mocked(User.findById).mockReturnValue(
      leanUser({ twoFactorEnabled: false, mfaGraceUntil: new Date(Date.now() - 1000) }),
    )
    const res = response()
    const next = vi.fn() as NextFunction

    await requireAdmin(req(), res, next)

    expect(next).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(403)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'MFA_SETUP_REQUIRED' }))
  })

  it('always allows enrollment endpoints so expired users can configure MFA', async () => {
    const res = response()
    const next = vi.fn() as NextFunction

    await requireAdmin(req({ originalUrl: '/api/admin/2fa/setup' }), res, next)

    expect(next).toHaveBeenCalledOnce()
    expect(User.findById).not.toHaveBeenCalled()
  })
})
