import express, { type NextFunction, type Request, type Response } from 'express'
import multer from 'multer'
import { attachmentFileFilter, serveUploadedFile } from '../../lib/attachmentResponse.js'
import mongoose from 'mongoose'
import Project from '../../models/Project.js'
import { hasProjectAccess } from '../../lib/adminProjectAccess.js'
import path from 'path'
import crypto from 'node:crypto'
import fs from 'fs'
import auth from '../../middleware/auth.js'
import idempotentRequest from '../../middleware/idempotentRequest.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import InternalTicket from '../../models/InternalTicket.js'
import User from '../../models/User.js'
import { createNotification } from '../../lib/notifications.js'
import { sendTicketReplyEmail } from '../../lib/email.js'
import { syncUploadToNextcloud } from '../../lib/nextcloud.js'
import { applyTicketBulk, parseTicketBulkBody } from '../../lib/ticketBulk.js'
import { APP_PATHS } from '../../lib/appPaths.js'
import { sendServerError } from '../../lib/observability.js'

const router = express.Router()
router.use(auth)
router.use(requireAdmin)

const uploadsDir = path.resolve('uploads/tickets')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')
    // Deux envois simultanés du même fichier ne doivent pas partager un chemin : le rejeu écarte le doublon.
    cb(null, `${Date.now()}-${crypto.randomUUID()}-${safeName}`)
  },
})
const upload = multer({ storage, fileFilter: attachmentFileFilter, limits: { fileSize: 50 * 1024 * 1024 } })

// Serve uploaded files
router.get('/files/:filename', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const filename = req.params.filename as string
    const filter: Record<string, unknown> = {
      $or: [{ attachments: { $elemMatch: { filename } } }, { 'replies.attachments': { $elemMatch: { filename } } }],
    }
    if (req.user!.role !== 'SUPER_ADMIN') filter.authorId = req.user!.id

    const ticket = await InternalTicket.exists(filter)
    if (!ticket) return res.status(404).json({ error: 'Fichier introuvable' })

    const filePath = path.resolve(uploadsDir, filename)
    if (!filePath.startsWith(uploadsDir)) return res.status(403).json({ error: 'Access denied' })
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Fichier introuvable' })
    return serveUploadedFile(res, filePath, filename)
  } catch (err) {
    return sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// GET /api/admin/tickets — active tickets only (not archived)
router.get('/', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const { status, category, priority, project } = req.query
    const filter: Record<string, unknown> = { isArchived: { $ne: true } }
    if (project !== undefined) {
      if (typeof project !== 'string' || !mongoose.isObjectIdOrHexString(project)) {
        return res.status(400).json({ error: 'Projet invalide' })
      }
      filter.project = project
    }
    if (status) filter.status = status
    if (category) filter.category = category
    if (priority) filter.priority = priority

    // Non-SUPER_ADMIN ne voit que ses propres tickets
    if (user.role !== 'SUPER_ADMIN') {
      filter.authorId = user.id
    }

    const tickets = await InternalTicket.find(filter).sort({ createdAt: -1 })
    const authorIds = [...new Set(tickets.map((t) => t.authorId.toString()))]
    const authors = await User.find({ _id: { $in: authorIds } }).select('_id avatarUrl')
    const avatarMap: Record<string, string> = {}
    authors.forEach((u) => {
      avatarMap[u._id.toString()] = u.avatarUrl || ''
    })
    const enriched = tickets.map((t) => ({
      ...t.toObject(),
      authorAvatarUrl: avatarMap[t.authorId.toString()] || '',
    }))
    res.json(enriched)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// GET /api/admin/tickets/stats
router.get('/stats', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const authorFilter = user.role !== 'SUPER_ADMIN' ? { authorId: user.id } : {}
    const [open, inProgress, total] = await Promise.all([
      InternalTicket.countDocuments({ status: 'OUVERT', isArchived: { $ne: true }, ...authorFilter }),
      InternalTicket.countDocuments({ status: 'EN_COURS', isArchived: { $ne: true }, ...authorFilter }),
      InternalTicket.countDocuments({ isArchived: { $ne: true }, ...authorFilter }),
    ])
    res.json({ open, inProgress, total })
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// GET /api/admin/tickets/archived — archived tickets
router.get('/archived', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const filter: Record<string, unknown> = { isArchived: true }
    if (user.role !== 'SUPER_ADMIN') {
      filter.authorId = user.id
    }
    const tickets = await InternalTicket.find(filter).sort({ archivedAt: -1 })
    res.json(tickets)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// GET /api/admin/tickets/kpi — KPI stats
router.get('/kpi', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const { period } = req.query // 'week' | 'month' | 'all'
    const now = new Date()
    let since: Date

    if (period === 'week') {
      since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    } else if (period === 'month') {
      since = new Date(now.getFullYear(), now.getMonth(), 1)
    } else {
      since = new Date(0)
    }

    const user = (req as any).user
    const baseFilter: Record<string, unknown> = { createdAt: { $gte: since } }
    if (user.role !== 'SUPER_ADMIN') {
      baseFilter.authorId = user.id
    }
    const allTickets = await InternalTicket.find(baseFilter)

    const totalCreated = allTickets.length
    const archived = allTickets.filter((t) => t.isArchived).length
    const resolved = allTickets.filter((t) => t.status === 'RESOLU' || t.status === 'FERME').length
    const open = allTickets.filter((t) => t.status === 'OUVERT' && !t.isArchived).length
    const inProgress = allTickets.filter((t) => t.status === 'EN_COURS' && !t.isArchived).length

    // Par catégorie
    const byCategory: Record<string, number> = { QUESTION: 0, DEMANDE: 0, PROBLEME: 0 }
    allTickets.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + 1
    })

    // Par priorité
    const byPriority: Record<string, number> = { BASSE: 0, NORMALE: 0, HAUTE: 0, URGENTE: 0 }
    allTickets.forEach((t) => {
      byPriority[t.priority] = (byPriority[t.priority] || 0) + 1
    })

    // Total réponses
    const totalReplies = allTickets.reduce((sum, t) => sum + t.replies.length, 0)

    // Temps moyen de première réponse (en heures)
    const responseTimes: number[] = []
    allTickets.forEach((t) => {
      if (t.replies.length > 0) {
        const created = new Date(t.createdAt).getTime()
        const firstReply = new Date(t.replies[0].createdAt).getTime()
        responseTimes.push((firstReply - created) / (1000 * 60 * 60))
      }
    })
    const avgResponseTime =
      responseTimes.length > 0
        ? Math.round((responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length) * 10) / 10
        : null

    // Taux de résolution
    const resolutionRate = totalCreated > 0 ? Math.round((resolved / totalCreated) * 100) : 0

    // Top auteurs
    const authorMap: Record<string, number> = {}
    allTickets.forEach((t) => {
      authorMap[t.authorName] = (authorMap[t.authorName] || 0) + 1
    })
    const topAuthors = Object.entries(authorMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))

    res.json({
      totalCreated,
      archived,
      resolved,
      open,
      inProgress,
      byCategory,
      byPriority,
      totalReplies,
      avgResponseTime,
      resolutionRate,
      topAuthors,
    })
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// GET /api/admin/tickets/:id
router.get('/:id', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const ticket = await InternalTicket.findById(req.params.id)
    if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })

    // Non-SUPER_ADMIN ne peut accéder qu'à ses propres tickets
    // (retourne 403 et non 404 pour éviter l'info leak)
    if (user.role !== 'SUPER_ADMIN' && ticket.authorId.toString() !== user.id) {
      return res.status(403).json({ error: 'Accès refusé' })
    }

    const replyAuthorIds = ticket.replies.map((r) => r.authorId.toString())
    const allAuthorIds = [...new Set([ticket.authorId.toString(), ...replyAuthorIds])]
    const authors = await User.find({ _id: { $in: allAuthorIds } }).select('_id avatarUrl')
    const avatarMap: Record<string, string> = {}
    authors.forEach((u) => {
      avatarMap[u._id.toString()] = u.avatarUrl || ''
    })

    const ticketObj = ticket.toObject() as unknown as Record<string, unknown>
    ticketObj.authorAvatarUrl = avatarMap[ticket.authorId.toString()] || ''
    ticketObj.replies = ticket.replies.map((r) => {
      const reply = r as unknown as { toObject?: () => Record<string, unknown> }
      return {
        ...(typeof reply.toObject === 'function' ? reply.toObject() : r),
        authorAvatarUrl: avatarMap[r.authorId.toString()] || '',
      }
    })
    res.json(ticketObj)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// POST /api/admin/tickets — create ticket
router.post(
  '/',
  requirePermission(PERMISSIONS.CREATE_TICKETS),
  upload.array('files', 10),
  async (req: Request, res: Response) => {
    try {
      const user = (req as any).user
      const { title, message, category, priority, project } = req.body
      if (!message) return res.status(400).json({ error: 'Message requis' })
      if (project !== undefined) {
        if (typeof project !== 'string' || !mongoose.isObjectIdOrHexString(project)) {
          return res.status(400).json({ error: 'Projet invalide' })
        }
        if (!(await Project.exists({ _id: project }))) return res.status(404).json({ error: 'Projet introuvable' })
        if (!(await hasProjectAccess(user, project))) return res.status(403).json({ error: 'Accès refusé' })
      }

      // Auto-générer le titre si non fourni
      const CATEGORY_LABELS_GEN: Record<string, string> = {
        QUESTION: 'Question',
        DEMANDE: 'Demande',
        PROBLEME: 'Probleme',
      }
      const cat = category || 'QUESTION'
      const autoTitle =
        title ||
        `${CATEGORY_LABELS_GEN[cat] || cat} — ${message.slice(0, 50).trim()}${message.length > 50 ? '...' : ''}`

      const files = (req.files as Express.Multer.File[]) || []
      const attachments = files.map((f) => ({
        filename: f.filename,
        originalName: f.originalname,
        mimetype: f.mimetype,
        size: f.size,
      }))

      const ticket = await InternalTicket.create({
        project,
        title: autoTitle,
        message,
        category: cat,
        priority: priority || 'NORMALE',
        authorId: user.id,
        authorName: user.name,
        attachments,
      })

      files.forEach((f) => syncUploadToNextcloud(f, 'tickets', ticket._id.toString()))

      const superAdmins = await User.find({ role: 'SUPER_ADMIN' }).select('_id')
      const CATEGORY_LABELS: Record<string, string> = { QUESTION: 'Question', DEMANDE: 'Demande', PROBLEME: 'Probleme' }
      const catLabel = CATEGORY_LABELS[ticket.category] || ticket.category
      for (const admin of superAdmins) {
        if (admin._id.toString() === user.id) continue
        createNotification({
          recipient: admin._id,
          type: 'TICKET_CREATED',
          title: `Nouveau ticket : ${ticket.title}`,
          message: `${user.name} a cree un ticket (${catLabel})`,
          link: '/admin/tickets',
          metadata: { ticketId: String(ticket._id), ticketTitle: ticket.title, actorName: user.name },
        }).catch(() => {})
      }

      res.status(201).json(ticket)
    } catch (err) {
      sendServerError(req, res, err, { error: 'Erreur serveur' })
    }
  },
)

// POST /api/admin/tickets/:id/reply
router.post(
  '/:id/reply',
  requirePermission(PERMISSIONS.MANAGE_TICKETS),
  // Avant l'upload et le rejeu : une réponse enregistrée ne doit pas survivre à la perte du rôle.
  (req: Request, res: Response, next: NextFunction) => {
    if (req.user!.role !== 'SUPER_ADMIN')
      return res.status(403).json({ error: 'Seuls les super admins peuvent repondre' })
    return next()
  },
  upload.array('files', 10),
  idempotentRequest,
  async (req: Request, res: Response) => {
    try {
      const user = (req as any).user

      const { message } = req.body
      if (!message) return res.status(400).json({ error: 'Message requis' })

      const ticket = await InternalTicket.findById(req.params.id)
      if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })

      const files = (req.files as Express.Multer.File[]) || []
      const attachments = files.map((f) => ({
        filename: f.filename,
        originalName: f.originalname,
        mimetype: f.mimetype,
        size: f.size,
      }))

      ticket.replies.push({ authorId: user.id, authorName: user.name, message, attachments, createdAt: new Date() })
      if (ticket.status === 'OUVERT') ticket.status = 'EN_COURS'
      await ticket.save()

      if (ticket.authorId.toString() !== user.id) {
        // Notification on-site
        createNotification({
          recipient: ticket.authorId,
          type: 'TICKET_REPLY',
          title: `Reponse a votre ticket : ${ticket.title}`,
          message: `${user.name} a repondu a votre ticket`,
          link: '/admin/tickets',
        }).catch(() => {})

        // Notification email
        const author = await User.findById(ticket.authorId).select('email name')
        if (author?.email) {
          sendTicketReplyEmail({
            to: author.email,
            authorName: author.name || ticket.authorName,
            replierName: user.name,
            ticketTitle: ticket.title,
            replyMessage: message,
          }).catch(() => {})
        }
      }

      res.json(ticket)
    } catch (err) {
      sendServerError(req, res, err, { error: 'Erreur serveur' })
    }
  },
)

// PATCH /api/admin/tickets/:id/mark-read — l'auteur marque comme lu → ferme + archive
router.patch('/:id/mark-read', requirePermission(PERMISSIONS.VIEW_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const ticket = await InternalTicket.findById(req.params.id)
    if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })

    // Seul l'auteur du ticket peut marquer comme lu
    if (ticket.authorId.toString() !== user.id) {
      return res.status(403).json({ error: 'Non autorise' })
    }

    // Seulement si le ticket a des réponses et n'est pas déjà archivé
    if (ticket.replies.length > 0 && !ticket.isArchived) {
      ticket.status = 'FERME'
      ticket.isArchived = true
      ticket.archivedAt = new Date()
      await ticket.save()
    }

    res.json(ticket)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// PATCH /api/admin/tickets/:id/status
router.patch('/:id/status', requirePermission(PERMISSIONS.MANAGE_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    if (user.role !== 'SUPER_ADMIN')
      return res.status(403).json({ error: 'Seuls les super admins peuvent changer le statut' })

    const { status } = req.body
    if (!['OUVERT', 'EN_COURS', 'RESOLU', 'FERME'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide' })
    }

    const ticket = await InternalTicket.findByIdAndUpdate(req.params.id, { status }, { new: true })
    if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })

    // Notif à l'auteur du ticket
    if (ticket.authorId && String(ticket.authorId) !== user.id) {
      createNotification({
        recipient: ticket.authorId,
        type: 'TICKET_STATUS_CHANGED',
        title: `Ticket "${ticket.title || 'sans titre'}" — ${status}`,
        message: `Statut mis à jour par ${user.name || user.email}`,
        link: APP_PATHS.adminTickets(),
        metadata: { ticketId: String(ticket._id), status },
      }).catch(() => {})
    }

    res.json(ticket)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// PATCH /api/admin/tickets/:id/archive — archive a closed ticket (SUPER_ADMIN)
router.patch('/:id/archive', requirePermission(PERMISSIONS.MANAGE_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    if (user.role !== 'SUPER_ADMIN') return res.status(403).json({ error: 'Seuls les super admins peuvent archiver' })

    const ticket = await InternalTicket.findById(req.params.id)
    if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })

    ticket.isArchived = true
    ticket.archivedAt = new Date()
    if (ticket.status !== 'FERME') ticket.status = 'FERME'
    await ticket.save()
    res.json(ticket)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// PATCH /api/admin/tickets/:id/unarchive — restore an archived ticket (SUPER_ADMIN)
router.patch('/:id/unarchive', requirePermission(PERMISSIONS.MANAGE_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    if (user.role !== 'SUPER_ADMIN') return res.status(403).json({ error: 'Forbidden' })

    const ticket = await InternalTicket.findByIdAndUpdate(
      req.params.id,
      { isArchived: false, archivedAt: null },
      { new: true },
    )
    if (!ticket) return res.status(404).json({ error: 'Ticket introuvable' })
    res.json(ticket)
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

// POST /api/admin/tickets/bulk — { ids, action: delete|archive|unarchive|update, patch?: { status } }
// Mêmes droits que les routes unitaires : MANAGE_TICKETS et SUPER_ADMIN.
router.post(
  '/bulk',
  requirePermission(PERMISSIONS.MANAGE_TICKETS),
  idempotentRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = req.user!
      if (user.role !== 'SUPER_ADMIN') {
        return res.status(403).json({ error: 'Seuls les super admins peuvent agir en masse sur les tickets' })
      }
      const parsed = parseTicketBulkBody(req.body)
      if (!parsed.ok) return res.status(400).json({ error: parsed.error })
      const result = await applyTicketBulk(parsed, {
        uploadsDir,
        actor: { id: user.id, name: user.name, email: user.email },
      })
      return res.json(result)
    } catch (err) {
      return next(err)
    }
  },
)

// DELETE /api/admin/tickets/:id
router.delete('/:id', requirePermission(PERMISSIONS.MANAGE_TICKETS), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    if (user.role !== 'SUPER_ADMIN') return res.status(403).json({ error: 'Seuls les super admins peuvent supprimer' })

    const ticket = await InternalTicket.findById(req.params.id)
    if (ticket) {
      const allFiles = [...ticket.attachments, ...ticket.replies.flatMap((r) => r.attachments || [])]
      for (const f of allFiles) {
        const filePath = path.join(uploadsDir, f.filename)
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
      }
    }

    await InternalTicket.findByIdAndDelete(req.params.id)
    res.json({ ok: true })
  } catch (err) {
    sendServerError(req, res, err, { error: 'Erreur serveur' })
  }
})

export default router
