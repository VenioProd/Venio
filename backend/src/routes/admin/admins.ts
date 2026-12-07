import express, { Request, Response, NextFunction } from 'express'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import { body, validationResult } from 'express-validator'
import auth from '../../middleware/auth.js'
import { requireAdmin, requireAnyPermission, requirePermission } from '../../middleware/role.js'
import User from '../../models/User.js'
import { ADMIN_ROLES, PERMISSIONS, STAFF_ROLES, canManageRole } from '../../lib/permissions.js'
import type { UserRole } from '../../types/enums.js'
import { triggerAutomations } from '../../automation/trigger.js'
import { sendAdminCredentials, sendPasswordResetEmail } from '../../lib/email.js'
import { issuePasswordResetToken, invalidatePasswordResetTokens } from '../../lib/auth/passwordReset.js'
import { passwordPolicyError } from '../../lib/auth/passwordPolicy.js'
import { createNotification } from '../../lib/notifications.js'
import { notifySuperAdmins } from '../../lib/notifyHelpers.js'
import AuditLog from '../../models/AuditLog.js'
import { buildActorFromReq, recordAudit } from '../../lib/audit/auditHelpers.js'
import { readSessionCookie, revokeSession, revokeUserSessions, setSessionCookie } from '../../lib/session.js'
import { normalizeEntityList } from '../../lib/groupEntities.js'
import { appUrl, APP_PATHS } from '../../lib/appUrls.js'
import { normalizeAccountEmail } from '../../lib/accountEmail.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)

// L'équipe interne ; les commerciaux externes ont leur propre écran.
const adminFilter = { role: { $in: ADMIN_ROLES } }

async function countSuperAdmins(): Promise<number> {
  return User.countDocuments({ role: 'SUPER_ADMIN' })
}

const OUT_OF_RANK = { error: 'Ce compte est de rang supérieur au vôtre', code: 'ROLE_RANK_FORBIDDEN' }

router.get(
  '/',
  requireAnyPermission([PERMISSIONS.MANAGE_ADMINS, PERMISSIONS.VIEW_CRM, PERMISSIONS.MANAGE_QUALIOPI]),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await User.find(adminFilter).select('-passwordHash').sort({ createdAt: -1 })
      return res.json({ users })
    } catch (err) {
      return next(err)
    }
  },
)

router.post(
  '/',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  body('email').isEmail().withMessage('Email invalide'),
  body('password').isString().withMessage('Mot de passe requis'),
  body('name').trim().notEmpty().withMessage('Le nom est requis'),
  body('isAssociate').optional().isBoolean({ strict: true }).withMessage('Statut associé invalide'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() })
      }

      const { email, password, name, role } = req.body || {}
      const weakPassword = passwordPolicyError(password, { email, name })
      if (weakPassword) return res.status(400).json(weakPassword)

      const normalizedEmail = normalizeAccountEmail(email)
      const existing = await User.findOne({ email: normalizedEmail })
      if (existing) {
        return res.status(409).json({ error: 'Email already exists' })
      }

      const nextRole = role ? role : 'ADMIN'
      if (!STAFF_ROLES.includes(nextRole)) {
        return res.status(400).json({ error: 'Invalid role' })
      }
      if (!canManageRole(req.user!.role, nextRole)) {
        return res.status(403).json(OUT_OF_RANK)
      }
      if (nextRole === 'SUPER_ADMIN') {
        const superAdminCount = await countSuperAdmins()
        if (superAdminCount > 0) {
          return res.status(409).json({ error: 'Super admin already exists' })
        }
      }

      // Fine-grained permission overrides (SUPER_ADMIN only)
      const allPermValues = Object.values(PERMISSIONS) as string[]
      let grantedPermissions: string[] = []
      let deniedPermissions: string[] = []
      // Périmètre CRM par entité du groupe (SUPER_ADMIN only) ; vide = aucune restriction.
      let crmEntities: string[] = []
      if (req.user!.role === 'SUPER_ADMIN') {
        if (Array.isArray(req.body.grantedPermissions)) {
          grantedPermissions = req.body.grantedPermissions.filter((p: string) => allPermValues.includes(p))
        }
        if (Array.isArray(req.body.deniedPermissions)) {
          deniedPermissions = req.body.deniedPermissions.filter((p: string) => allPermValues.includes(p))
        }
        crmEntities = normalizeEntityList(req.body.crmEntities)
      }

      const passwordHash = await bcrypt.hash(password, 10)
      const user = await User.create({
        email: normalizedEmail,
        passwordHash,
        role: nextRole,
        name,
        jobTitle: typeof req.body.jobTitle === 'string' ? req.body.jobTitle : '',
        title: typeof req.body.title === 'string' ? req.body.title.trim() : '',
        isAssociate: req.body.isAssociate === true,
        grantedPermissions,
        deniedPermissions,
        crmEntities,
      })
      if (user.isAssociate) {
        await recordAudit({
          action: 'PERMISSION_CHANGED',
          actor: buildActorFromReq(req),
          entityType: 'User',
          entityId: String(user._id),
          before: { isAssociate: false },
          after: { isAssociate: true },
        })
      }

      // Trigger internal user onboarding
      triggerAutomations(['onboarding.internal_user_setup'], { userId: user._id.toString(), actorId: req.user!.id })

      const safeUser = await User.findById(user._id).select('-passwordHash')

      // Notif aux super admins (audit / sécurité)
      notifySuperAdmins({
        type: 'ADMIN_CREATED',
        title: `Nouvel admin créé`,
        message: `${name} (${normalizedEmail}) — rôle : ${nextRole}`,
        link: APP_PATHS.adminTeam(),
        metadata: { userId: String(user._id), role: nextRole },
        excludeUserId: req.user!.id,
      }).catch(() => {})

      return res.status(201).json({ user: safeUser })
    } catch (err) {
      return next(err)
    }
  },
)

router.get(
  '/:userId',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await User.findById(req.params.userId).select('-passwordHash')
      if (!user || !STAFF_ROLES.includes(user.role as UserRole)) {
        return res.status(404).json({ error: 'Admin not found' })
      }
      return res.json({ user })
    } catch (err) {
      return next(err)
    }
  },
)

router.patch(
  '/:userId',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  body('isAssociate').optional().isBoolean({ strict: true }).withMessage('Statut associé invalide'),
  body('role').optional().isIn(STAFF_ROLES).withMessage('Rôle invalide'),
  body('password').optional().isString().withMessage('Mot de passe invalide'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() })
      }

      const { name, role, password } = req.body || {}
      const user = await User.findById(req.params.userId)
      if (!user || !STAFF_ROLES.includes(user.role as UserRole)) {
        return res.status(404).json({ error: 'Admin not found' })
      }
      // Rang : aucun changement (mot de passe, nom, droits…) sur un compte de rang supérieur.
      if (!canManageRole(req.user!.role, user.role)) {
        return res.status(403).json(OUT_OF_RANK)
      }
      const oldIsAssociate = user.isAssociate ?? false
      const oldRole = user.role
      const oldPermissions = JSON.stringify({
        granted: user.grantedPermissions || [],
        denied: user.deniedPermissions || [],
      })
      let revokeSessions = false

      if (role) {
        if (!STAFF_ROLES.includes(role)) {
          return res.status(400).json({ error: 'Invalid role' })
        }
        // Jamais de rôle au-dessus du sien, ni pour un autre ni pour soi.
        if (!canManageRole(req.user!.role, role)) {
          return res.status(403).json(OUT_OF_RANK)
        }
        if (role === 'SUPER_ADMIN' && user.role !== 'SUPER_ADMIN') {
          const superAdminCount = await countSuperAdmins()
          if (superAdminCount > 0) {
            return res.status(409).json({ error: 'Super admin already exists' })
          }
        }
        if (user.role === 'SUPER_ADMIN' && role !== 'SUPER_ADMIN') {
          const superAdminCount = await countSuperAdmins()
          if (superAdminCount <= 1) {
            return res.status(400).json({ error: 'Cannot downgrade the last super admin' })
          }
        }
        if (String(user._id) === req.user!.id && role !== 'SUPER_ADMIN') {
          return res.status(400).json({ error: 'Cannot remove your own admin management access' })
        }
        user.role = role
        revokeSessions = role !== oldRole
      }

      if (req.body.isAssociate !== undefined) user.isAssociate = req.body.isAssociate
      if (name !== undefined) user.name = name
      if (req.body.title !== undefined) (user as any).title = req.body.title
      if (password) {
        const weakPassword = passwordPolicyError(password, { email: user.email, name: name ?? user.name })
        if (weakPassword) return res.status(400).json(weakPassword)
        user.passwordHash = await bcrypt.hash(password, 10)
        user.passwordChangedAt = new Date()
        revokeSessions = true
        await invalidatePasswordResetTokens(user._id)
      }

      // Marquer comme stagiaire (SUPER_ADMIN only)
      if (req.body.markAsStagiaire !== undefined && req.user!.role === 'SUPER_ADMIN') {
        const Intern = (await import('../../models/Intern.js')).default
        if (req.body.markAsStagiaire === true) {
          // Ajouter le tag STAGIAIRE
          if (!user.tags) user.tags = []
          if (!user.tags.includes('STAGIAIRE')) user.tags.push('STAGIAIRE')

          // Creer la fiche Intern si elle n'existe pas
          const existing = await Intern.findOne({ userId: user._id })
          if (!existing) {
            const { type, poste, departement, dateDebut, dateFin, tuteur, ecole, formation, joursPresence } =
              req.body.internInfo || {}
            await Intern.create({
              userId: user._id,
              type: type && ['STAGIAIRE', 'ALTERNANT'].includes(type) ? type : 'STAGIAIRE',
              poste: poste || user.role || 'Stagiaire',
              departement: departement || '',
              dateDebut: dateDebut ? new Date(dateDebut) : new Date(),
              dateFin: dateFin ? new Date(dateFin) : new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
              tuteur: tuteur || null,
              ecole: ecole || '',
              formation: formation || '',
              joursPresence: Array.isArray(joursPresence)
                ? joursPresence
                : ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
              createdBy: req.user!.id,
            })
          } else if (req.body.internInfo) {
            // Mettre a jour la fiche existante
            const {
              type,
              poste,
              departement,
              dateDebut,
              dateFin,
              tuteur,
              ecole,
              formation,
              joursPresence,
              inclureEquipe,
            } = req.body.internInfo
            if (type && ['STAGIAIRE', 'ALTERNANT'].includes(type)) existing.type = type
            if (poste !== undefined) existing.poste = poste
            if (departement !== undefined) existing.departement = departement
            if (dateDebut !== undefined) existing.dateDebut = new Date(dateDebut)
            if (dateFin !== undefined) existing.dateFin = new Date(dateFin)
            if (tuteur !== undefined) existing.tuteur = tuteur || null
            if (ecole !== undefined) existing.ecole = ecole
            if (formation !== undefined) existing.formation = formation
            if (Array.isArray(joursPresence)) existing.joursPresence = joursPresence
            if (inclureEquipe !== undefined) existing.inclureEquipe = Boolean(inclureEquipe)
            if (existing.status === 'TERMINE' || existing.status === 'ANNULE') existing.status = 'ACTIF'
            await existing.save()
          }
        } else {
          // Retirer le tag STAGIAIRE
          user.tags = (user.tags || []).filter((t: string) => t !== 'STAGIAIRE')
          // Marquer la fiche Intern comme TERMINE
          const intern = await Intern.findOne({ userId: user._id })
          if (intern && intern.status === 'ACTIF') {
            intern.status = 'TERMINE'
            await intern.save()
          }
        }
      }

      // Fine-grained permission overrides (SUPER_ADMIN only)
      if (req.user!.role === 'SUPER_ADMIN') {
        const allPermValues = Object.values(PERMISSIONS) as string[]
        if (Array.isArray(req.body.grantedPermissions)) {
          user.grantedPermissions = req.body.grantedPermissions.filter((p: string) => allPermValues.includes(p))
        }
        if (Array.isArray(req.body.deniedPermissions)) {
          user.deniedPermissions = req.body.deniedPermissions.filter((p: string) => allPermValues.includes(p))
        }
        // Le périmètre est relu à chaque requête (lib/session) : pas de révocation de session nécessaire.
        if (Array.isArray(req.body.crmEntities)) user.crmEntities = normalizeEntityList(req.body.crmEntities)
      }
      if (req.body.jobTitle !== undefined) user.jobTitle = String(req.body.jobTitle)

      // Notif : changement de rôle (à l'utilisateur concerné + super admins)
      if (role && role !== oldRole) {
        if (String(user._id) !== req.user!.id) {
          createNotification({
            recipient: user._id,
            type: 'ADMIN_ROLE_CHANGED',
            title: `Votre rôle a été modifié`,
            message: `Nouveau rôle : ${role}`,
            link: APP_PATHS.adminProfile(),
            metadata: { from: oldRole, to: role },
          }).catch(() => {})
        }
        notifySuperAdmins({
          type: 'ADMIN_ROLE_CHANGED',
          title: `Rôle modifié : ${user.name || user.email}`,
          message: `${oldRole} → ${role}`,
          link: APP_PATHS.adminTeam(),
          metadata: { userId: String(user._id), from: oldRole, to: role },
          excludeUserId: req.user!.id,
        }).catch(() => {})
      }

      // Notif : changement de permissions
      const newPermissions = JSON.stringify({
        granted: user.grantedPermissions || [],
        denied: user.deniedPermissions || [],
      })
      if (oldPermissions !== newPermissions) revokeSessions = true
      if (revokeSessions) user.sessionVersion = (user.sessionVersion ?? 0) + 1
      await user.save()
      if (oldIsAssociate !== user.isAssociate) {
        await recordAudit({
          action: 'PERMISSION_CHANGED',
          actor: buildActorFromReq(req),
          entityType: 'User',
          entityId: String(user._id),
          before: { isAssociate: oldIsAssociate },
          after: { isAssociate: user.isAssociate },
        })
      }
      if (revokeSessions) await revokeUserSessions(user._id.toString())
      const safeUser = await User.findById(user._id).select('-passwordHash')
      if (oldPermissions !== newPermissions && String(user._id) !== req.user!.id) {
        createNotification({
          recipient: user._id,
          type: 'ADMIN_PERMISSIONS_CHANGED',
          title: `Vos permissions ont été modifiées`,
          message: `Un super admin a ajusté vos accès`,
          link: APP_PATHS.adminProfile(),
          metadata: { userId: String(user._id) },
        }).catch(() => {})
      }

      return res.json({ user: safeUser })
    } catch (err) {
      return next(err)
    }
  },
)

router.delete(
  '/:userId',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await User.findById(req.params.userId)
      if (!user || !STAFF_ROLES.includes(user.role as UserRole)) {
        return res.status(404).json({ error: 'Admin not found' })
      }

      if (String(user._id) === req.user!.id) {
        return res.status(400).json({ error: 'Cannot delete your own account' })
      }
      if (!canManageRole(req.user!.role, user.role)) {
        return res.status(403).json(OUT_OF_RANK)
      }

      if (user.role === 'SUPER_ADMIN') {
        const superAdminCount = await countSuperAdmins()
        if (superAdminCount <= 1) {
          return res.status(400).json({ error: 'Cannot delete the last super admin' })
        }
      }

      await revokeUserSessions(user._id.toString())
      await user.deleteOne()
      return res.json({ success: true })
    } catch (err) {
      return next(err)
    }
  },
)

// Send credentials by email
router.post(
  '/:userId/send-credentials',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { password } = req.body || {}
      if (!password) {
        return res.status(400).json({ error: 'Le mot de passe est requis pour envoyer les identifiants.' })
      }
      const user = await User.findById(req.params.userId)
      if (!user || !STAFF_ROLES.includes(user.role as UserRole)) {
        return res.status(404).json({ error: 'Admin not found' })
      }
      if (!canManageRole(req.user!.role, user.role)) {
        return res.status(403).json(OUT_OF_RANK)
      }
      const result = await sendAdminCredentials({
        to: user.email,
        name: user.name,
        email: user.email,
        password,
      })
      if (!result.sent) {
        return res.status(500).json({ error: result.error || "Erreur lors de l'envoi de l'email." })
      }
      return res.json({ success: true })
    } catch (err) {
      return next(err)
    }
  },
)

// POST /api/admin/admins/:userId/reset-link — generate a password reset link and send it by email
router.post(
  '/:userId/reset-link',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Seul le Super Admin peut générer un lien de réinitialisation' })
      }

      const user = await User.findById(req.params.userId)
      if (!user) {
        return res.status(404).json({ error: 'Utilisateur introuvable' })
      }

      // Jeton persistant (1 h, usage unique) ; les liens précédents sont invalidés.
      const { token } = await issuePasswordResetToken(user._id)

      const resetUrl = appUrl(
        STAFF_ROLES.includes(user.role as UserRole)
          ? APP_PATHS.adminPasswordReset(token)
          : APP_PATHS.clientPasswordReset(token),
      )

      const emailResult = await sendPasswordResetEmail({ to: user.email, name: user.name, resetUrl })

      return res.json({ resetUrl, emailSent: emailResult.sent })
    } catch (err) {
      return next(err)
    }
  },
)

// POST /api/admin/admins/:userId/resend-credentials — generate new temp password and send credentials by email
router.post(
  '/:userId/resend-credentials',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Seul le Super Admin peut renvoyer les identifiants' })
      }

      const user = await User.findById(req.params.userId)
      if (!user || !STAFF_ROLES.includes(user.role as UserRole)) {
        return res.status(404).json({ error: 'Administrateur introuvable' })
      }

      const tempPassword = crypto.randomBytes(6).toString('hex') // 12 chars hex
      user.passwordHash = await bcrypt.hash(tempPassword, 10)
      user.passwordChangedAt = new Date()
      user.sessionVersion = (user.sessionVersion ?? 0) + 1
      await user.save()
      await revokeUserSessions(user._id.toString())
      await invalidatePasswordResetTokens(user._id)

      const result = await sendAdminCredentials({
        to: user.email,
        name: user.name,
        email: user.email,
        password: tempPassword,
      })
      if (!result.sent) {
        return res.status(500).json({ error: result.error || "Erreur lors de l'envoi de l'email." })
      }

      return res.json({ success: true })
    } catch (err) {
      return next(err)
    }
  },
)

// POST /api/admin/admins/impersonate/:userId — SUPER_ADMIN only
router.post(
  '/impersonate/:userId',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Seul le Super Admin peut utiliser cette fonctionnalité' })
      }

      const target = await User.findById(req.params.userId)
      if (!target) {
        return res.status(404).json({ error: 'Utilisateur introuvable' })
      }

      if (!target.isActive || target.status === 'ARCHIVE') {
        return res.status(403).json({ error: 'Cet utilisateur ne peut pas être impersonné.' })
      }

      // This intentionally replaces the current session. Opening an impersonation
      // in another tab would share a cookie jar and silently switch the original
      // administrator too; returning a URL token is not an acceptable workaround.
      await revokeSession(readSessionCookie(req.headers.cookie))
      await setSessionCookie(res, target._id.toString(), {
        impersonatorId: req.user!.id,
        impersonation: true,
      })
      AuditLog.create({
        userId: target._id,
        email: target.email,
        action: 'IMPERSONATION_STARTED',
        ip: req.headers['x-forwarded-for'] || req.ip || '',
        userAgent: req.headers['user-agent'] || '',
        metadata: { impersonatorId: req.user!.id, impersonatorEmail: req.user!.email, targetRole: target.role },
      }).catch(() => {})

      return res.json({ user: { _id: target._id, email: target.email, name: target.name, role: target.role } })
    } catch (err) {
      return next(err)
    }
  },
)

export default router
