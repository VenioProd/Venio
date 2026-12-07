import express, { type Request, type Response, type NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import { body, param, validationResult } from 'express-validator'
import User from '../../models/User.js'
import { requireScope } from './_middleware/auth.js'
import { parsePagination, paginatedResponse } from './_middleware/pagination.js'
import { respondError } from './_middleware/errors.js'
import { revokeUserSessions } from '../../lib/session.js'
import { passwordPolicyError } from '../../lib/auth/passwordPolicy.js'
import { ADMIN_WILDCARD_SCOPE } from '../../lib/agent/scopes.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import { normalizeAccountEmail } from '../../lib/accountEmail.js'

/**
 * Routes agent pour la gestion des Users (admins + super-admins).
 *
 * Note : pour le périmètre CLIENT (User role=CLIENT), utiliser /crm/clients.
 * Ce module gère les comptes internes (ADMIN, SUPER_ADMIN, RH, VIEWER).
 *
 * 2FA — manipulation du second facteur d'un user. Très sensible : ne pas
 * exposer le secret TOTP dans les retours.
 *
 * Scopes :
 *   - read:users        → list + détail (admins)
 *   - write:users       → create, update, delete des comptes internes de rang
 *                          inférieur à ADMIN (MANAGER, RH, COMMERCIAL,
 *                          COMPTABLE, VIEWER, STAGIAIRE)
 *   - admin:*           → requis en plus pour créer, promouvoir, modifier ou
 *                          supprimer un compte ADMIN, ou accorder manage_admins
 *
 * Aucun token, même admin:*, ne crée ni ne promeut un SUPER_ADMIN, ni ne
 * modifie (mot de passe, rôle, activation, droits) ou supprime un compte
 * SUPER_ADMIN : ces opérations restent humaines (audit sécurité S-03).
 *   - read:2fa          → statut 2FA d'un user
 *   - manage:2fa        → désactiver le 2FA d'un user (un agent ne peut
 *                          PAS l'activer car ça demande un secret TOTP
 *                          validé par l'utilisateur)
 */

const router = express.Router()

const ADMIN_ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'RH', 'COMMERCIAL', 'COMPTABLE', 'VIEWER', 'STAGIAIRE'] as const

function emit(req: Request, res: Response): boolean {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    respondError(res, 400, 'VALIDATION_ERROR', errors.array()[0].msg, { errors: errors.array() })
    return true
  }
  return false
}

const ADMIN_AGENT_FIELDS = [
  '_id',
  'email',
  'role',
  'name',
  'title',
  'phone',
  'isActive',
  'twoFactorEnabled',
  'jobTitle',
  'grantedPermissions',
  'deniedPermissions',
  'locale',
  'colorTheme',
  'avatarUrl',
  'createdAt',
  'updatedAt',
].join(' ')

const PERMISSION_CATALOG = new Set<string>(Object.values(PERMISSIONS))

function isMasterToken(req: Request): boolean {
  return Boolean(req.agentToken?.scopes.includes(ADMIN_WILDCARD_SCOPE))
}

/** Seules les permissions du catalogue sont conservées. */
function catalogPermissions(value: unknown[]): string[] {
  return [...new Set(value.map(String).filter((p) => PERMISSION_CATALOG.has(p)))]
}

/**
 * Garde de rang pour l'API agent : renvoie true (et répond) si l'opération est
 * interdite. `roles` liste le rôle actuel du compte visé et/ou le rôle demandé.
 */
function refuseProtectedAccount(req: Request, res: Response, roles: Array<string | undefined>, granted?: string[]) {
  if (roles.includes('SUPER_ADMIN')) {
    respondError(
      res,
      403,
      'SUPER_ADMIN_PROTECTED',
      'Un compte SUPER_ADMIN ne se crée, ne se modifie et ne se supprime pas via l’API agent',
    )
    return true
  }
  if (!isMasterToken(req) && (roles.includes('ADMIN') || granted?.includes(PERMISSIONS.MANAGE_ADMINS))) {
    respondError(res, 403, 'INSUFFICIENT_SCOPE', 'Les comptes ADMIN et la permission manage_admins exigent admin:*', {
      required: [ADMIN_WILDCARD_SCOPE],
      granted: req.agentToken?.scopes ?? [],
      missing: [ADMIN_WILDCARD_SCOPE],
    })
    return true
  }
  return false
}

function sanitizeAdminForAgent(user: unknown): Record<string, unknown> {
  const source = user as Record<string, unknown>
  const safe: Record<string, unknown> = {}
  for (const key of ADMIN_AGENT_FIELDS.split(' ')) {
    if (source[key] !== undefined) safe[key] = source[key]
  }
  return safe
}

// ───────────────────────────────────────────────────────────────────────────
// Users (admins seulement — clients = /crm/clients)
// ───────────────────────────────────────────────────────────────────────────

router.get('/users', requireScope('read:users'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const pag = parsePagination(req)
    const filter: Record<string, unknown> = { role: { $in: ADMIN_ROLES } }
    if (typeof req.query.role === 'string' && (ADMIN_ROLES as readonly string[]).includes(req.query.role)) {
      filter.role = req.query.role
    }
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const regex = new RegExp(req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
      filter.$or = [{ name: regex }, { email: regex }]
    }
    const [items, total] = await Promise.all([
      User.find(filter).select(ADMIN_AGENT_FIELDS).sort({ createdAt: -1 }).skip(pag.skip).limit(pag.limit).lean(),
      User.countDocuments(filter),
    ])
    res.json(paginatedResponse(items, pag, total))
  } catch (err) {
    next(err)
  }
})

router.get('/users/:id', requireScope('read:users'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const user = await User.findById(req.params.id).select(ADMIN_AGENT_FIELDS).lean()
    if (!user) return respondError(res, 404, 'NOT_FOUND', 'User introuvable')
    res.json(user)
  } catch (err) {
    next(err)
  }
})

router.post(
  '/users',
  requireScope('write:users'),
  body('email').isEmail(),
  body('name').isString().trim().isLength({ min: 1 }),
  body('role').isIn(ADMIN_ROLES as unknown as string[]),
  body('password').optional().isString(),
  async (req: Request, res: Response, next: NextFunction) => {
    if (emit(req, res)) return
    try {
      const grantedPermissions = Array.isArray(req.body.grantedPermissions)
        ? catalogPermissions(req.body.grantedPermissions)
        : []
      const deniedPermissions = Array.isArray(req.body.deniedPermissions)
        ? catalogPermissions(req.body.deniedPermissions)
        : []
      if (refuseProtectedAccount(req, res, [req.body.role], grantedPermissions)) return
      const email = normalizeAccountEmail(req.body.email)
      const existing = await User.findOne({ email })
      if (existing) {
        return respondError(res, 409, 'EMAIL_ALREADY_EXISTS', `Email ${email} déjà utilisé`)
      }
      if (typeof req.body.password === 'string') {
        const weakPassword = passwordPolicyError(req.body.password, { email, name: req.body.name })
        if (weakPassword) return respondError(res, 400, weakPassword.code, weakPassword.error)
      }
      // Si pas de password fourni, on en génère un aléatoire — le user devra
      // utiliser le flux de reset password (UI admin) pour le définir.
      const rawPwd =
        typeof req.body.password === 'string'
          ? req.body.password
          : `agent-pwd-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
      const passwordHash = await bcrypt.hash(rawPwd, 10)
      const user = await User.create({
        email,
        passwordHash,
        name: String(req.body.name).trim(),
        role: req.body.role,
        title: typeof req.body.title === 'string' ? req.body.title : '',
        jobTitle: typeof req.body.jobTitle === 'string' ? req.body.jobTitle : '',
        grantedPermissions,
        deniedPermissions,
      })
      const safe = await User.findById(user._id).select(ADMIN_AGENT_FIELDS).lean()
      res.locals.audit = {
        entityType: 'User',
        entityId: String(user._id),
        entityRef: user.email,
        summary: `Création user ${user.email} (${user.role})`,
        after: safe,
      }
      res.status(201).json(safe)
    } catch (err) {
      next(err)
    }
  },
)

router.patch('/users/:id', requireScope('write:users'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const user = await User.findById(req.params.id)
    if (!user) return respondError(res, 404, 'NOT_FOUND', 'User introuvable')
    if (!(ADMIN_ROLES as readonly string[]).includes(user.role)) {
      return respondError(res, 422, 'NOT_ADMIN', 'Cet endpoint ne gère que les comptes admin (CLIENT → /crm/clients)')
    }
    const requestedRole = typeof req.body.role === 'string' ? req.body.role : undefined
    const requestedGrants = Array.isArray(req.body.grantedPermissions)
      ? catalogPermissions(req.body.grantedPermissions)
      : undefined
    if (refuseProtectedAccount(req, res, [user.role, requestedRole], requestedGrants)) return
    const before = sanitizeAdminForAgent(user.toObject())
    const oldRole = user.role
    const oldIsActive = user.isActive
    const oldPermissions = JSON.stringify({
      granted: user.grantedPermissions ?? [],
      denied: user.deniedPermissions ?? [],
    })
    let revokeSessions = false

    const stringFields = ['name', 'title', 'phone']
    for (const f of stringFields) {
      if (typeof req.body[f] === 'string') {
        ;(user as unknown as Record<string, string>)[f] = req.body[f]
      }
    }
    if (typeof req.body.role === 'string' && (ADMIN_ROLES as readonly string[]).includes(req.body.role)) {
      user.role = req.body.role as typeof user.role
    }
    if (requestedGrants) {
      user.grantedPermissions = requestedGrants
    }
    if (Array.isArray(req.body.deniedPermissions)) {
      user.deniedPermissions = catalogPermissions(req.body.deniedPermissions)
    }
    if (typeof req.body.jobTitle === 'string') {
      user.jobTitle = req.body.jobTitle
    }
    if (typeof req.body.isActive === 'boolean') user.isActive = req.body.isActive
    if (typeof req.body.password === 'string') {
      const weakPassword = passwordPolicyError(req.body.password, { email: user.email, name: user.name })
      if (weakPassword) return respondError(res, 400, weakPassword.code, weakPassword.error)
      user.passwordHash = await bcrypt.hash(req.body.password, 10)
      user.passwordChangedAt = new Date()
      revokeSessions = true
    }
    const newPermissions = JSON.stringify({
      granted: user.grantedPermissions ?? [],
      denied: user.deniedPermissions ?? [],
    })
    if (user.role !== oldRole || user.isActive !== oldIsActive || oldPermissions !== newPermissions) {
      revokeSessions = true
    }
    if (revokeSessions) user.sessionVersion = (user.sessionVersion ?? 0) + 1
    await user.save()
    if (revokeSessions) await revokeUserSessions(user._id.toString())
    const safe = await User.findById(user._id).select(ADMIN_AGENT_FIELDS).lean()
    res.locals.audit = {
      entityType: 'User',
      entityId: String(user._id),
      entityRef: user.email,
      summary: `Modification user ${user.email}`,
      before,
      after: safe,
    }
    res.json(safe)
  } catch (err) {
    next(err)
  }
})

router.delete('/users/:id', requireScope('write:users'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const user = await User.findById(req.params.id)
    if (!user) return respondError(res, 404, 'NOT_FOUND', 'User introuvable')
    if (!(ADMIN_ROLES as readonly string[]).includes(user.role)) {
      return respondError(res, 422, 'NOT_ADMIN', 'Cet endpoint ne gère que les comptes admin (CLIENT → /crm/clients)')
    }
    // Un SUPER_ADMIN n'est jamais supprimé par un agent (le dernier encore moins).
    if (refuseProtectedAccount(req, res, [user.role])) return
    const before = sanitizeAdminForAgent(user.toObject())
    await revokeUserSessions(user._id.toString())
    await User.deleteOne({ _id: user._id })
    res.locals.audit = {
      entityType: 'User',
      entityId: String(user._id),
      entityRef: user.email,
      summary: `Suppression user ${user.email}`,
      before,
    }
    res.json({ ok: true, deletedId: String(user._id) })
  } catch (err) {
    next(err)
  }
})

// ───────────────────────────────────────────────────────────────────────────
// 2FA — lecture du statut + désactivation (l'activation reste manuelle)
// ───────────────────────────────────────────────────────────────────────────

router.get('/users/:id/2fa', requireScope('read:2fa'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    const user = await User.findById(req.params.id).select('email twoFactorEnabled').lean()
    if (!user) return respondError(res, 404, 'NOT_FOUND', 'User introuvable')
    res.json({
      userId: String(user._id),
      email: user.email,
      twoFactorEnabled: Boolean(user.twoFactorEnabled),
    })
  } catch (err) {
    next(err)
  }
})

router.post('/users/:id/2fa/disable', requireScope('manage:2fa'), param('id').isMongoId(), async (req, res, next) => {
  if (emit(req, res)) return
  try {
    // Agent PATs cannot satisfy an interactive MFA step-up. Keeping this
    // endpoint would create a bypass around mandatory MFA.
    return respondError(
      res,
      403,
      'MFA_STEP_UP_REQUIRED',
      'La désactivation MFA doit être effectuée par l’utilisateur avec une vérification MFA interactive.',
    )
  } catch (err) {
    next(err)
  }
})

export default router
