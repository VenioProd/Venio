import express, { Request, Response, NextFunction } from 'express'
import mongoose from 'mongoose'
import auth from '../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import requireMfa from '../../middleware/mfa.js'
import AuditLog from '../../models/AuditLog.js'
import User from '../../models/User.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import {
  AUDIT_ACTION_META,
  AUDIT_FAMILY_LABELS,
  auditActionLabel,
  auditActionOptions,
  type AuditFamily,
} from '../../lib/audit/actionLabels.js'
import { buildActorFromReq, recordAudit } from '../../lib/audit/auditHelpers.js'
import { buildCsv } from '../../lib/accounting/csvExport.js'
import type { AuditAction } from '../../types/enums.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)
router.use(requirePermission(PERMISSIONS.MANAGE_ADMINS))

/** Plafond d'un export CSV : au-delà, l'export est tronqué et le signale. */
export const AUDIT_EXPORT_MAX_ROWS = 10_000

const actionValues = (): string[] => (AuditLog.schema.path('action') as unknown as { enumValues: string[] }).enumValues

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

class FilterError extends Error {}

/** Date `YYYY-MM-DD` ou ISO ; `endOfDay` étend une date seule à la fin de journée (UTC). */
function parseDate(raw: unknown, endOfDay: boolean): Date | null {
  if (typeof raw !== 'string' || !raw.trim()) return null
  const value = raw.trim()
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value)
  const date = new Date(dateOnly ? `${value}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z` : value)
  if (Number.isNaN(date.getTime())) throw new FilterError('Date invalide (AAAA-MM-JJ attendu)')
  return date
}

/**
 * Filtres communs à la liste et à l'export :
 * action (exacte) ou family, from/to (période), actor (nom ou e-mail, partiel),
 * userId (exact), email (compatibilité : e-mail enregistré, partiel).
 */
async function buildFilter(query: Record<string, unknown>): Promise<Record<string, unknown>> {
  const filter: Record<string, unknown> = {}
  const { action, family, actor, userId, email } = query as Record<string, string | undefined>

  if (action) {
    if (!actionValues().includes(action)) throw new FilterError('Action inconnue')
    filter.action = action
  } else if (family) {
    if (!(family in AUDIT_FAMILY_LABELS)) throw new FilterError('Famille d’actions inconnue')
    filter.action = {
      $in: Object.entries(AUDIT_ACTION_META)
        .filter(([, meta]) => meta.family === (family as AuditFamily))
        .map(([value]) => value),
    }
  }

  const from = parseDate(query.from, false)
  const to = parseDate(query.to, true)
  if (from && to && from > to) throw new FilterError('La date de début suit la date de fin')
  if (from || to) filter.createdAt = { ...(from ? { $gte: from } : {}), ...(to ? { $lte: to } : {}) }

  const or: Record<string, unknown>[] = []
  if (userId) {
    if (!mongoose.isValidObjectId(userId)) throw new FilterError('Auteur invalide')
    filter.userId = new mongoose.Types.ObjectId(userId)
  } else if (actor?.trim()) {
    const pattern = new RegExp(escapeRegex(actor.trim().slice(0, 120)), 'i')
    const users = await User.find({ $or: [{ name: pattern }, { email: pattern }] })
      .select('_id')
      .limit(200)
      .lean()
    or.push({ email: pattern })
    if (users.length) or.push({ userId: { $in: users.map((u) => u._id) } })
  }
  if (email?.trim()) filter.email = { $regex: escapeRegex(email.trim().slice(0, 120)), $options: 'i' }
  if (or.length) filter.$or = or
  return filter
}

function handleFilterError(err: unknown, res: Response, next: NextFunction) {
  if (err instanceof FilterError) return res.status(400).json({ error: err.message, code: 'INVALID_AUDIT_FILTER' })
  return next(err)
}

// GET /api/admin/audit/actions — actions journalisées (dérivées du modèle) et familles, libellés FR
router.get('/actions', (_req: Request, res: Response) => {
  res.json({
    actions: auditActionOptions(actionValues()),
    families: Object.entries(AUDIT_FAMILY_LABELS).map(([value, label]) => ({ value, label })),
  })
})

// GET /api/admin/audit — list audit logs (most recent first)
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = Math.min(Math.max(parseInt(String(req.query.limit)) || 50, 1), 200)
    const page = Math.max(parseInt(String(req.query.page)) || 1, 1)
    const filter = await buildFilter(req.query)

    const [logs, total] = await Promise.all([
      AuditLog.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('userId', 'name email role'),
      AuditLog.countDocuments(filter),
    ])

    return res.json({ logs, total, page, limit, pages: Math.max(1, Math.ceil(total / limit)) })
  } catch (err) {
    return handleFilterError(err, res, next)
  }
})

function metadataSummary(metadata: unknown): string {
  if (!metadata || typeof metadata !== 'object') return ''
  const m = metadata as Record<string, unknown>
  if (typeof m.summary === 'string' && m.summary) return m.summary
  return [m.entityType, m.entityRef ?? m.entityId].filter(Boolean).join(' ')
}

// GET /api/admin/audit/export — export CSV des entrées filtrées.
// Données sensibles (IP, e-mails, actions de sécurité) : même permission que la
// lecture, second facteur récent, et l'export lui-même est journalisé.
router.get('/export', requireMfa, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filter = await buildFilter(req.query)
    const docs = await AuditLog.find(filter)
      .sort({ createdAt: -1 })
      .limit(AUDIT_EXPORT_MAX_ROWS + 1)
      .populate('userId', 'name email role')
      .lean()
    const truncated = docs.length > AUDIT_EXPORT_MAX_ROWS
    const rows = docs.slice(0, AUDIT_EXPORT_MAX_ROWS)

    const csv = buildCsv(
      ['Date', 'Action', 'Code action', 'Auteur', 'E-mail', 'Rôle', 'IP', 'Navigateur', 'Détail'],
      rows.map((log) => {
        const user = log.userId as unknown as { name?: string; email?: string; role?: string } | null
        return [
          log.createdAt,
          auditActionLabel(log.action),
          log.action,
          user?.name ?? '',
          log.email || user?.email || '',
          user?.role ?? '',
          log.ip,
          log.userAgent,
          metadataSummary(log.metadata),
        ]
      }),
    )

    const actor = buildActorFromReq(req)
    await recordAudit({
      action: 'AUDIT_LOG_EXPORT' satisfies AuditAction,
      actor,
      entityType: 'AuditLog',
      summary: `Export CSV de ${rows.length} entrée(s) du journal d’audit${truncated ? ' (tronqué)' : ''}`,
      extra: {
        rows: rows.length,
        truncated,
        filters: Object.fromEntries(
          ['action', 'family', 'from', 'to', 'actor', 'userId', 'email']
            .filter((key) => typeof req.query[key] === 'string' && req.query[key])
            .map((key) => [key, String(req.query[key]).slice(0, 120)]),
        ),
      },
    })

    const stamp = new Date().toISOString().slice(0, 10)
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', `attachment; filename="journal-audit-${stamp}.csv"`)
    res.setHeader('X-Export-Truncated', truncated ? '1' : '0')
    res.setHeader('Cache-Control', 'no-store')
    return res.send(csv)
  } catch (err) {
    return handleFilterError(err, res, next)
  }
})

export default router
