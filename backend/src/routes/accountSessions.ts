import express, { type NextFunction, type Request, type Response } from 'express'
import mongoose from 'mongoose'
import AuthSession, { hashSessionToken } from '../models/AuthSession.js'
import auth from '../middleware/auth.js'
import { readSessionCookie } from '../lib/session.js'
import { buildActorFromReq, recordAudit } from '../lib/audit/auditHelpers.js'

/**
 * « Sessions et appareils » côté web : sessions navigateur ouvertes sur le
 * compte, avec révocation unitaire ou globale. Les appareils de l'app native
 * ont leurs propres routes (/api/auth/mobile/devices) ; le même bloc les affiche.
 */
const router = express.Router()

function activeWebSessions(userId: string) {
  return {
    userId,
    deviceId: null,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }
}

function currentTokenHash(req: Request): string | null {
  const token = readSessionCookie(req.headers.cookie)
  return token ? hashSessionToken(token) : null
}

function audit(req: Request, summary: string, metadata: Record<string, unknown>) {
  return recordAudit({
    action: 'SESSION_REVOKED',
    actor: buildActorFromReq(req),
    entityType: 'AuthSession',
    entityId: typeof metadata.sessionId === 'string' ? metadata.sessionId : undefined,
    summary,
    extra: metadata,
  })
}

// GET /api/auth/sessions — sessions navigateur actives du compte.
router.get('/', auth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const current = currentTokenHash(req)
    const sessions = await AuthSession.find(activeWebSessions(req.user!.id))
      .select('tokenHash createdAt expiresAt userAgent ip impersonatorId')
      .sort({ createdAt: -1 })
      .lean()
    return res.json({
      sessions: sessions.map((session) => ({
        id: String(session._id),
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
        userAgent: session.userAgent || '',
        ip: session.ip || '',
        assisted: Boolean(session.impersonatorId),
        current: Boolean(current) && session.tokenHash === current,
      })),
    })
  } catch (err) {
    return next(err)
  }
})

// DELETE /api/auth/sessions/:id — ferme une autre session (la session courante se ferme par la déconnexion).
router.delete('/:id', auth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Identifiant invalide' })
    const session = await AuthSession.findOne({ _id: req.params.id, ...activeWebSessions(req.user!.id) })
      .select('tokenHash')
      .lean()
    if (!session) return res.status(404).json({ error: 'Session introuvable', code: 'SESSION_NOT_FOUND' })
    if (session.tokenHash === currentTokenHash(req)) {
      return res
        .status(400)
        .json({ error: 'Pour fermer cette session, utilisez la déconnexion', code: 'CURRENT_SESSION' })
    }
    await AuthSession.updateOne({ _id: session._id, revokedAt: null }, { $set: { revokedAt: new Date() } })
    await audit(req, 'Session navigateur fermée', { sessionId: String(session._id), scope: 'one' })
    return res.status(204).send()
  } catch (err) {
    return next(err)
  }
})

// POST /api/auth/sessions/revoke-others — ferme toutes les sessions navigateur sauf celle-ci.
router.post('/revoke-others', auth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const current = currentTokenHash(req)
    const result = await AuthSession.updateMany(
      { ...activeWebSessions(req.user!.id), ...(current ? { tokenHash: { $ne: current } } : {}) },
      { $set: { revokedAt: new Date() } },
    )
    const revoked = result.modifiedCount ?? 0
    if (revoked > 0) await audit(req, `${revoked} session(s) navigateur fermée(s)`, { scope: 'others', count: revoked })
    return res.json({ revoked })
  } catch (err) {
    return next(err)
  }
})

export default router
