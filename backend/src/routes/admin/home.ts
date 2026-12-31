import express, { type Request, type Response, type NextFunction } from 'express'
import auth from '../../middleware/auth.js'
import { requireAdmin } from '../../middleware/role.js'
import { PERMISSIONS, hasPermissionResolved } from '../../lib/permissions.js'
import { readableProjectIds } from '../../lib/adminProjectAccess.js'
import { leadScopeFilter } from '../../lib/crmScope.js'
import { buildHomeQueue, clampQueueLimit, type QueueKind } from '../../lib/home/queue.js'
import { bankMovements, bankSeries, expectedReceipts } from '../../lib/home/money.js'
import { openInvoices, sumRemaining, type OpenInvoice } from '../../lib/dashboard/revenue.js'
import User from '../../models/User.js'
import type { Permission, UserRole } from '../../types/enums.js'

/**
 * Accueil admin.
 *
 * GET /api/admin/home/queue — file d'actions unifiée. Chaque source n'est
 * incluse que si l'utilisateur y a accès par sa route d'origine :
 *   - décisions          : super-admin (seul habilité à trancher)
 *   - tâches en retard   : les siennes (tâches projet assignées + tâches perso),
 *                          bornées aux projets lisibles
 *   - tickets            : view_tickets ; un non-super-admin ne voit que les siens
 *   - demandes clients   : view_change_requests, projets lisibles
 *   - relances CRM       : view_crm, périmètre CRM, relances qui lui reviennent
 *   - revue dev          : view_dev, issues IN_REVIEW dont il n'est pas l'assigné
 */

const router = express.Router()
router.use(auth)
router.use(requireAdmin)

/** Reste dû par devise, l'euro d'abord : des montants en devises différentes ne s'additionnent pas. */
function remainingByCurrency(invoices: OpenInvoice[]) {
  const currencies = [...new Set(['EUR', ...invoices.map((invoice) => invoice.currency)])]
  return currencies.map((currency) => {
    const own = invoices.filter((invoice) => invoice.currency === currency)
    return { currency, total: sumRemaining(own), overdue: sumRemaining(own.filter((invoice) => invoice.overdue)) }
  })
}

/** Droits effectifs du compte (rôle, droits accordés, droits retirés). */
async function permissionCheck(req: Request) {
  const user = req.user!
  const account = await User.findById(user.id).select('grantedPermissions deniedPermissions').lean()
  return (p: Permission) =>
    hasPermissionResolved(user.role as UserRole, p, account?.grantedPermissions ?? [], account?.deniedPermissions ?? [])
}

/**
 * GET /api/admin/home/money : les deux tuiles d'argent de l'accueil.
 *   - `receivables` : factures à encaisser, projets lisibles (view_billing)
 *   - `treasury`    : solde des comptes de banque, passé et attendu (view_accounting) ;
 *                     `expected` est `null` sans view_billing
 * Sans le droit correspondant, la valeur est `null`.
 */
router.get('/money', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const now = new Date()
    const can = await permissionCheck(req)
    const canBill = can(PERMISSIONS.VIEW_BILLING)
    const canAccount = can(PERMISSIONS.VIEW_ACCOUNTING)
    const [invoices, series, movements] = await Promise.all([
      canBill ? readableProjectIds(req.user!).then((ids) => openInvoices(now, ids)) : null,
      canAccount ? bankSeries(now) : null,
      canAccount ? bankMovements(now) : null,
    ])
    const [euros, ...others] = remainingByCurrency(invoices ?? [])
    res.json({
      receivables: invoices && {
        total: euros!.total,
        overdue: euros!.overdue,
        others,
        invoices: invoices.sort(
          (a, b) => Number(b.overdue) - Number(a.overdue) || (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999'),
        ),
      },
      treasury: series && { ...series, movements, expected: invoices && expectedReceipts(invoices, now) },
    })
  } catch (err) {
    next(err)
  }
})

router.get('/queue', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = req.user!
    const role = user.role as UserRole
    const can = await permissionCheck(req)

    const kinds = new Set<QueueKind>(['task'])
    if (role === 'SUPER_ADMIN') kinds.add('decision')
    if (can(PERMISSIONS.VIEW_TICKETS)) kinds.add('ticket')
    if (can(PERMISSIONS.VIEW_CHANGE_REQUESTS)) kinds.add('request')
    if (can(PERMISSIONS.VIEW_CRM)) kinds.add('crm')
    if (can(PERMISSIONS.VIEW_DEV)) kinds.add('dev')

    const queue = await buildHomeQueue({
      kinds,
      userId: user.id,
      projectIds: await readableProjectIds(user),
      ownTicketsOnly: role !== 'SUPER_ADMIN',
      leadFilter: {
        $and: [leadScopeFilter(req), { $or: [{ assignedTo: user.id }, { assignedTo: null, createdBy: user.id }] }],
      },
      canDecide: role === 'SUPER_ADMIN',
      canManageTasks: can(PERMISSIONS.MANAGE_TASKS),
      limit: clampQueueLimit(req.query.limit),
      offset: Math.max(0, Math.trunc(Number(req.query.offset) || 0)),
    })
    res.json(queue)
  } catch (err) {
    next(err)
  }
})

export default router
