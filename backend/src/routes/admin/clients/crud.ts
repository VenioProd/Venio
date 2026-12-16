import express, { Request, Response, NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { body, validationResult } from 'express-validator'
import { requirePermission } from '../../../middleware/role.js'
import { PERMISSIONS, ADMIN_ROLES } from '../../../lib/permissions.js'
import { sendAdminCredentials } from '../../../lib/email.js'
import { sendClientInvitation } from '../../../lib/clientInvitation.js'
import { triggerAutomations } from '../../../automation/trigger.js'
import User from '../../../models/User.js'
import { passwordPolicyError } from '../../../lib/auth/passwordPolicy.js'
import { invalidatePasswordResetTokens } from '../../../lib/auth/passwordReset.js'
import { createClientFolders, getClientCloudInfo } from '../../../lib/nextcloud.js'
import { ok, error, parsePagination, normalizeClientPayload, ensureClient, logActivity } from './helpers.js'
import { createNotification } from '../../../lib/notifications.js'
import { notifySuperAdmins } from '../../../lib/notifyHelpers.js'
import { revokeUserSessions } from '../../../lib/session.js'
import logger from '../../../lib/logger.js'
import { APP_PATHS } from '../../../lib/appPaths.js'
import { normalizeAccountEmail } from '../../../lib/accountEmail.js'
import { buildActorFromReq, recordAudit } from '../../../lib/audit/auditHelpers.js'
import { buildCsv } from '../../../lib/accounting/csvExport.js'
import { buildClientDataExport, ClientErasureError, eraseClientPersonalData } from '../../../lib/clientPrivacy.js'

const router = express.Router()

const clientSorts: Record<string, Record<string, 1 | -1>> = {
  updatedAt_desc: { updatedAt: -1 },
  updatedAt_asc: { updatedAt: 1 },
  createdAt_desc: { createdAt: -1 },
  createdAt_asc: { createdAt: 1 },
  name_asc: { name: 1 },
  status_asc: { status: 1, updatedAt: -1 },
  health_asc: { healthStatus: 1, updatedAt: -1 },
}

function clientListQuery(req: Request) {
  const { q, status, owner, health, sort = 'updatedAt_desc' } = req.query
  const filter: Record<string, unknown> = { role: 'CLIENT' }

  if (typeof q === 'string' && q.trim()) {
    const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
    filter.$or = [{ name: regex }, { companyName: regex }, { email: regex }]
  }
  if (typeof status === 'string' && status) filter.status = status
  if (typeof health === 'string' && health) filter.healthStatus = health

  if (req.user!.role !== 'SUPER_ADMIN') filter.ownerAdminId = req.user!.id
  if (owner === 'unassigned' || (typeof owner === 'string' && mongoose.isValidObjectId(owner))) {
    filter.$and = [{ ownerAdminId: owner === 'unassigned' ? null : owner }]
  }

  return {
    filter,
    sort: {
      ...(typeof sort === 'string' && Object.hasOwn(clientSorts, sort)
        ? clientSorts[sort]
        : clientSorts.updatedAt_desc),
      _id: 1 as const,
    },
  }
}

const csvStatuses: Record<string, string> = {
  PROSPECT: 'Prospect',
  ACTIF: 'Actif',
  EN_PAUSE: 'En pause',
  CLOS: 'Clos',
  ARCHIVE: 'Archivé',
}

const csvHealth: Record<string, string> = { BON: 'Bon', ATTENTION: 'Attention', CRITIQUE: 'Critique' }

async function exportClients(req: Request, res: Response, next: NextFunction) {
  try {
    const { filter, sort } = clientListQuery(req)
    if (req.method === 'POST') {
      const ids: unknown = req.body?.ids
      if (
        !Array.isArray(ids) ||
        !ids.length ||
        !ids.every((id) => typeof id === 'string' && mongoose.isObjectIdOrHexString(id))
      ) {
        return error(res, 400, 'Identifiants de comptes invalides')
      }
      filter._id = { $in: [...new Set(ids)] }
    }
    const clients = await User.find(filter)
      .select('name companyName email serviceType status healthStatus ownerAdminId')
      .populate<{ ownerAdminId: { name: string } | null }>('ownerAdminId', 'name')
      .sort(sort)
      .lean()

    const rows = clients.map((client) =>
      [
        client.name,
        client.companyName,
        client.email,
        client.serviceType,
        csvStatuses[client.status ?? ''] ?? client.status,
        csvHealth[client.healthStatus ?? ''] ?? client.healthStatus,
        client.ownerAdminId?.name ?? 'Non assigné',
      ].map((value) => (value && /^[\s]*[=+@-]|^[\t\r\n]/.test(value) ? `'${value}` : value)),
    )
    res.set('Cache-Control', 'no-store')
    return res
      .attachment('clients.csv')
      .type('text/csv')
      .send(buildCsv(['Nom', 'Entreprise', 'Email', 'Service', 'Statut', 'Santé', 'Responsable'], rows))
  } catch (err) {
    return next(err)
  }
}

router
  .route('/export.csv')
  .get(requirePermission(PERMISSIONS.MANAGE_CLIENTS), exportClients)
  .post(requirePermission(PERMISSIONS.MANAGE_CLIENTS), exportClients)

router.get(
  '/',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { filter, sort } = clientListQuery(req)
      const { page, limit, skip } = parsePagination(req.query as Record<string, unknown>)

      const [clients, total] = await Promise.all([
        User.find(filter)
          .select('-passwordHash')
          .populate('ownerAdminId', 'name email role')
          .sort(sort)
          .skip(skip)
          .limit(limit)
          .lean(),
        User.countDocuments(filter),
      ])

      return ok(
        res,
        { clients },
        {
          page,
          limit,
          total,
          totalPages: Math.max(Math.ceil(total / limit), 1),
        },
      )
    } catch (err) {
      return next(err)
    }
  },
)

// Choisir le mot de passe ou l'email d'un compte client, c'est pouvoir s'y
// connecter : réservé au navigateur, comme les identifiants des comptes internes.
function refuseFromDevice(res: Response) {
  return error(res, 403, 'Cette action se fait depuis le navigateur.', 'BROWSER_SESSION_REQUIRED')
}

router.post(
  '/',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  body('companyName').trim().notEmpty().withMessage("Le nom de l'entreprise est requis"),
  body('name').trim().notEmpty().withMessage('Le nom est requis'),
  body('email').trim().isEmail().withMessage('Email invalide').customSanitizer(normalizeAccountEmail),
  body('password').isString().withMessage('Mot de passe requis'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() })
      }

      if (req.user!.deviceId) return refuseFromDevice(res)

      const { email, password, name } = req.body || {}
      const weakPassword = passwordPolicyError(password, { email, name })
      if (weakPassword) return error(res, 400, weakPassword.error, weakPassword.code)

      const normalizedEmail = normalizeAccountEmail(email)
      const existing = await User.findOne({ email: normalizedEmail })
      if (existing) {
        return error(res, 409, 'Email already exists', 'EMAIL_ALREADY_EXISTS')
      }

      const payload = normalizeClientPayload(req.body)

      // Auto-assign to self for non-SUPER_ADMIN
      if (req.user!.role !== 'SUPER_ADMIN' && !payload.ownerAdminId) {
        payload.ownerAdminId = req.user!.id
      }

      if (payload.ownerAdminId && !mongoose.isValidObjectId(payload.ownerAdminId)) {
        return error(res, 422, 'Invalid ownerAdminId', 'INVALID_OWNER')
      }

      if (payload.ownerAdminId) {
        const ownerUser = await User.findOne({ _id: payload.ownerAdminId, role: { $in: ADMIN_ROLES } })
        if (!ownerUser) {
          return error(res, 422, 'ownerAdminId must reference an admin account', 'INVALID_OWNER')
        }
      }

      const passwordHash = await bcrypt.hash(password, 10)

      const client = await User.create({
        email: normalizedEmail,
        passwordHash,
        role: 'CLIENT',
        name: String(name).trim(),
        ...payload,
      })

      await logActivity({
        clientId: client._id,
        actorId: req.user!.id,
        type: 'CLIENT_CREATED',
        label: 'Compte client créé',
        payload: { email: normalizedEmail },
      })

      // Create Nextcloud folders for the client (fire-and-forget)
      createClientFolders(client.companyName || client.name, client._id.toString()).catch((err: Error) => {
        logger.error({ data: err.message || err }, '[Nextcloud] Error creating client folders:')
      })

      // Trigger client onboarding sequence
      triggerAutomations(['onboarding.client_welcome_sequence'], {
        clientId: client._id.toString(),
        actorId: req.user!.id,
      })

      const fullClient = await User.findById(client._id)
        .select('-passwordHash')
        .populate('ownerAdminId', 'name email role')
        .lean()

      // Notif super admins (sauf créateur) + owner admin assigné
      notifySuperAdmins({
        type: 'CLIENT_CREATED',
        title: `Nouveau client`,
        message: `${client.companyName || client.name} créé`,
        link: APP_PATHS.adminClientAccount(client._id),
        metadata: { clientId: String(client._id) },
        excludeUserId: req.user!.id,
      }).catch(() => {})
      if (payload.ownerAdminId && String(payload.ownerAdminId) !== req.user!.id) {
        createNotification({
          recipient: payload.ownerAdminId,
          type: 'CLIENT_CREATED',
          title: `Client assigné à vous`,
          message: `${client.companyName || client.name}`,
          link: APP_PATHS.adminClientAccount(client._id),
          metadata: { clientId: String(client._id) },
        }).catch(() => {})
      }

      return ok(res, { client: fullClient }, null, 201)
    } catch (err) {
      return next(err)
    }
  },
)

router.get(
  '/:id',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }

      const fullClient = await User.findById(client._id)
        .select('-passwordHash')
        .populate('ownerAdminId', 'name email role')
        .lean()
      return ok(res, { client: fullClient })
    } catch (err) {
      return next(err)
    }
  },
)

// Get Nextcloud cloud folder info for a client
router.get(
  '/:id/cloud',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }

      const cloudInfo = getClientCloudInfo(client.companyName || client.name, client._id.toString())
      return ok(res, { cloud: cloudInfo })
    } catch (err) {
      return next(err)
    }
  },
)

router.patch(
  '/:id',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  body('email').optional().trim().isEmail().withMessage('Email invalide').customSanitizer(normalizeAccountEmail),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() })
      }

      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }

      // L'email est l'identifiant : le changer, c'est pouvoir recevoir le lien
      // de réinitialisation du mot de passe à la place du client.
      if (req.user!.deviceId && (req.body?.password || req.body?.email !== undefined)) return refuseFromDevice(res)

      const payload: Record<string, any> = normalizeClientPayload(req.body || {})

      if (req.body?.email !== undefined) {
        const nextEmail = String(req.body.email || '')
          .toLowerCase()
          .trim()
        if (!nextEmail) {
          return error(res, 422, 'email cannot be empty', 'VALIDATION_ERROR')
        }
        const duplicate = await User.findOne({ email: nextEmail, _id: { $ne: client._id } })
        if (duplicate) {
          return error(res, 409, 'Email already exists', 'EMAIL_ALREADY_EXISTS')
        }
        payload.email = nextEmail
      }

      if (payload.ownerAdminId !== undefined) {
        if (req.user!.role !== 'SUPER_ADMIN') {
          return error(res, 403, 'Only SUPER_ADMIN can reassign owner', 'FORBIDDEN_OWNER_REASSIGN')
        }

        if (payload.ownerAdminId && !mongoose.isValidObjectId(payload.ownerAdminId)) {
          return error(res, 422, 'Invalid ownerAdminId', 'INVALID_OWNER')
        }

        if (payload.ownerAdminId) {
          const ownerUser = await User.findOne({ _id: payload.ownerAdminId, role: { $in: ADMIN_ROLES } })
          if (!ownerUser) {
            return error(res, 422, 'ownerAdminId must reference an admin account', 'INVALID_OWNER')
          }
        }
      }

      // Un mot de passe réécrit par l'admin doit invalider les sessions ouvertes,
      // comme le font /api/auth/change-password et /api/auth/reset-password.
      const passwordChanged = Boolean(req.body?.password)
      if (passwordChanged) {
        const weakPassword = passwordPolicyError(String(req.body.password), {
          email: req.body?.email ?? client.email,
          name: req.body?.name ?? client.name,
        })
        if (weakPassword) return error(res, 400, weakPassword.error, weakPassword.code)
        payload.passwordHash = await bcrypt.hash(String(req.body.password), 10)
        payload.passwordChangedAt = new Date()
        payload.sessionVersion = (client.sessionVersion ?? 0) + 1
      }

      const updated = await User.findByIdAndUpdate(client._id, payload, { new: true })
        .select('-passwordHash')
        .populate('ownerAdminId', 'name email role')
        .lean()

      if (passwordChanged) {
        await revokeUserSessions(client._id.toString())
        await invalidatePasswordResetTokens(client._id)
      }

      await logActivity({
        clientId: client._id,
        actorId: req.user!.id,
        type: 'CLIENT_UPDATED',
        label: 'Compte client modifié',
        payload: { fields: Object.keys(payload) },
      })

      return ok(res, { client: updated })
    } catch (err) {
      return next(err)
    }
  },
)

router.post(
  '/:id/archive',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return error(res, 403, 'Only SUPER_ADMIN can archive a client', 'FORBIDDEN_ARCHIVE')
      }

      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }

      client.status = 'ARCHIVE'
      client.archivedAt = new Date()
      await client.save()

      await logActivity({
        clientId: client._id,
        actorId: req.user!.id,
        type: 'CLIENT_ARCHIVED',
        label: 'Compte client archivé',
      })

      const safeClient = await User.findById(client._id)
        .select('-passwordHash')
        .populate('ownerAdminId', 'name email role')
        .lean()
      return ok(res, { client: safeClient })
    } catch (err) {
      return next(err)
    }
  },
)

/** Droit d'accès et portabilité (RGPD art. 15 et 20) : export JSON de ce que l'application détient sur le client. */
router.get(
  '/:id/personal-data',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const client = await ensureClient(req.params.id as string, req)
      if (!client) return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      const data = await buildClientDataExport(client._id)
      if (!data) return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      await recordAudit({
        action: 'CLIENT_PERSONAL_DATA_EXPORT',
        actor: buildActorFromReq(req),
        entityType: 'User',
        entityId: String(client._id),
        entityRef: client.companyName || client.name,
        summary: 'Export des données personnelles d’un client',
      })
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="client-${String(client._id)}-donnees-personnelles.json"`,
      )
      return res.json(data)
    } catch (err) {
      return next(err)
    }
  },
)

/**
 * Droit à l'effacement (RGPD art. 17) : anonymisation d'un client archivé. Réservé au SUPER_ADMIN, avec
 * `{ confirm: true }` : l'opération ne se défait pas. Factures, projets et documents restent (obligations légales).
 */
router.post(
  '/:id/erase',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return error(res, 403, 'Seul un super-administrateur efface les données d’un client', 'FORBIDDEN_ERASE')
      }
      if (req.body?.confirm !== true) {
        return error(res, 400, 'Confirmation requise : { "confirm": true }', 'CONFIRMATION_REQUIRED')
      }
      const client = await ensureClient(req.params.id as string, req)
      if (!client) return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      const ref = client.companyName || `client ${String(client._id)}`
      const result = await eraseClientPersonalData(client._id)
      await recordAudit({
        action: 'CLIENT_ANONYMIZE',
        actor: buildActorFromReq(req),
        entityType: 'User',
        entityId: String(client._id),
        entityRef: ref,
        summary: 'Effacement des données personnelles d’un client',
        extra: { deleted: result.deleted },
      })
      return ok(res, result)
    } catch (err) {
      if (err instanceof ClientErasureError) return error(res, err.status, err.message, err.code)
      return next(err)
    }
  },
)

router.post(
  '/:id/reactivate',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.role !== 'SUPER_ADMIN') {
        return error(res, 403, 'Only SUPER_ADMIN can reactivate a client', 'FORBIDDEN_REACTIVATE')
      }

      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }

      client.status = 'ACTIF'
      client.archivedAt = null
      await client.save()

      await logActivity({
        clientId: client._id,
        actorId: req.user!.id,
        type: 'CLIENT_REACTIVATED',
        label: 'Compte client réactivé',
      })

      const safeClient = await User.findById(client._id)
        .select('-passwordHash')
        .populate('ownerAdminId', 'name email role')
        .lean()
      return ok(res, { client: safeClient })
    } catch (err) {
      return next(err)
    }
  },
)

// Invitation d'activation : le client choisit lui-même son mot de passe
// (lien à usage unique, 7 jours). Sert aux comptes issus du CRM et au renvoi.
router.post(
  '/:id/send-invitation',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.user!.deviceId) return refuseFromDevice(res)
      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return error(res, 404, 'Client not found', 'CLIENT_NOT_FOUND')
      }
      const result = await sendClientInvitation(client)
      if (!result.sent) {
        return result.reason === 'NO_EMAIL'
          ? error(res, 422, 'Renseignez l’email du client avant de l’inviter.', 'CLIENT_EMAIL_MISSING')
          : error(res, 502, result.error || 'L’invitation n’a pas pu être envoyée.', 'INVITATION_NOT_SENT')
      }
      return ok(res, { sent: true, expiresAt: result.expiresAt })
    } catch (err) {
      return next(err)
    }
  },
)

// Reset password and/or send credentials by email
router.post(
  '/:id/send-credentials',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Un courriel officiel avec un mot de passe choisi par l'expéditeur
      // ferait un hameçonnage parfait depuis un appareil volé.
      if (req.user!.deviceId) return refuseFromDevice(res)
      const { password } = req.body || {}
      if (!password) {
        return res.status(400).json({ error: 'Le mot de passe est requis.' })
      }
      const client = await ensureClient(req.params.id as string, req)
      if (!client) {
        return res.status(404).json({ error: 'Client not found' })
      }
      const result = await sendAdminCredentials({
        to: client.email,
        name: client.name,
        email: client.email,
        password,
      })
      if (!result.sent) {
        return res.status(500).json({ error: result.error || "Erreur lors de l'envoi." })
      }
      return res.json({ success: true })
    } catch (err) {
      return next(err)
    }
  },
)

export default router
