import type { Request, Response, NextFunction } from 'express'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import requireMfa from './mfa.js'
import User from '../models/User.js'

vi.mock('../models/User.js', () => ({
  default: {
    findById: vi.fn(),
  },
}))

function response() {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  }
  return res as unknown as Response & { status: ReturnType<typeof vi.fn>; json: ReturnType<typeof vi.fn> }
}

function findUser(twoFactorEnabled: boolean) {
  vi.mocked(User.findById).mockReturnValue({
    select: () => ({
      lean: () => Promise.resolve({ twoFactorEnabled }),
    }),
  } as any)
}

describe('requireMfa middleware', () => {
  // Ce module teste le mécanisme d'élévation lui-même : on l'arme explicitement,
  // l'instance étant livrée avec MFA_ENABLED=false.
  beforeAll(() => {
    process.env.MFA_ENABLED = 'true'
  })
  afterAll(() => {
    delete process.env.MFA_ENABLED
  })
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('laisse passer un compte sans 2FA quand la MFA obligatoire est désactivée', async () => {
    delete process.env.MFA_ENABLED
    findUser(false)
    const req = { user: { id: 'u1', role: 'SUPER_ADMIN' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).toHaveBeenCalledOnce()
    process.env.MFA_ENABLED = 'true'
  })

  it('exige l’élévation d’un compte avec 2FA même quand la MFA obligatoire est désactivée (S-05)', async () => {
    delete process.env.MFA_ENABLED
    findUser(true)
    const req = { user: { id: 'u1', role: 'SUPER_ADMIN' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(403)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'MFA_STEP_UP_REQUIRED' }))
    process.env.MFA_ENABLED = 'true'
  })

  it('accepte une élévation récente quand la MFA obligatoire est désactivée', async () => {
    delete process.env.MFA_ENABLED
    const req = { user: { id: 'u1', role: 'ADMIN', mfaVerifiedAt: Date.now() } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).toHaveBeenCalledOnce()
    expect(User.findById).not.toHaveBeenCalled()
    process.env.MFA_ENABLED = 'true'
  })

  it('allows non-privileged roles without 2FA and without a step-up claim', async () => {
    findUser(false)
    const req = { user: { id: 'u1', role: 'MANAGER' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).toHaveBeenCalledOnce()
  })

  it('requires step-up from a non-privileged role that enabled 2FA', async () => {
    findUser(true)
    const req = { user: { id: 'u1', role: 'MANAGER' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).not.toHaveBeenCalled()
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'MFA_STEP_UP_REQUIRED' }))
  })

  it('allows privileged roles with a recent step-up claim', async () => {
    const req = { user: { id: 'u1', role: 'SUPER_ADMIN', mfaVerifiedAt: Date.now() } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).toHaveBeenCalledOnce()
    expect(User.findById).not.toHaveBeenCalled()
  })

  it('requires step-up when MFA is configured but the claim is missing', async () => {
    findUser(true)
    const req = { user: { id: 'u1', role: 'ADMIN' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(403)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'MFA_STEP_UP_REQUIRED' }))
  })

  it('requires setup when MFA is not configured', async () => {
    findUser(false)
    const req = { user: { id: 'u1', role: 'SUPER_ADMIN' } } as Partial<Request> as Request
    const res = response()
    const next = vi.fn() as NextFunction

    await requireMfa(req, res, next)

    expect(next).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(403)
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'MFA_SETUP_REQUIRED' }))
  })
})
