import express, { type NextFunction, type Request, type Response } from 'express'
import auth from '../../middleware/auth.js'
import { requirePermission } from '../../middleware/role.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import CrmSettings from '../../models/CrmSettings.js'
import { auditSettingsChange } from '../../lib/audit/settingsAudit.js'

/**
 * Garde-fou monté devant `PATCH /api/admin/crm/settings` (routes/admin/crm.ts,
 * qui garde l'écriture) :
 *  - valide les réglages sans contrôle jusqu'ici : motifs de perte,
 *    interrupteurs du planificateur, délai de relance des factures ;
 *  - journalise chaque modification réussie avec la liste des champs modifiés
 *    (purge RGPD, annonce d'enregistrement, destinataires de rapports…).
 * Les droits sont vérifiés ici aussi, pour ne rien valider ni lire avant eux ;
 * la règle « administrateur du CRM » reste appliquée par la route elle-même.
 */
const router = express.Router()

export const LOST_REASONS_MAX = 30
export const LOST_REASON_LABEL_MAX = 60

/** Interrupteurs lus par lib/crmScheduler.ts. */
export const SCHEDULER_BOOLEAN_SETTINGS = [
  'invoiceRemindersEnabled',
  'taskRemindersEnabled',
  'projectNotificationsEnabled',
  'briefRemindersEnabled',
  'clientHealthAutoUpdate',
] as const

export function validateLostReasons(value: unknown): { ok: true; value: string[] } | { ok: false; error: string } {
  if (!Array.isArray(value) || !value.every((v) => typeof v === 'string')) {
    return { ok: false, error: 'lostReasons : liste de motifs attendue' }
  }
  const seen = new Set<string>()
  const reasons: string[] = []
  for (const raw of value) {
    const label = raw.trim()
    if (!label || seen.has(label.toLowerCase())) continue
    if (label.length > LOST_REASON_LABEL_MAX) {
      return {
        ok: false,
        error: `lostReasons : « ${label.slice(0, 20)}… » dépasse ${LOST_REASON_LABEL_MAX} caractères`,
      }
    }
    seen.add(label.toLowerCase())
    reasons.push(label)
  }
  if (!reasons.length) return { ok: false, error: 'lostReasons : au moins un motif est attendu' }
  if (reasons.length > LOST_REASONS_MAX) {
    return { ok: false, error: `lostReasons : ${LOST_REASONS_MAX} motifs au maximum` }
  }
  return { ok: true, value: reasons }
}

router.patch(
  '/',
  auth,
  requirePermission(PERMISSIONS.MANAGE_CRM),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updates = (req.body || {}) as Record<string, unknown>

      if (updates.lostReasons !== undefined) {
        const check = validateLostReasons(updates.lostReasons)
        if (!check.ok) return res.status(400).json({ error: check.error, field: 'lostReasons' })
        updates.lostReasons = check.value
      }
      for (const key of SCHEDULER_BOOLEAN_SETTINGS) {
        if (updates[key] !== undefined && typeof updates[key] !== 'boolean') {
          return res.status(400).json({ error: `${key} : booléen attendu`, field: key })
        }
      }
      if (updates.invoiceReminderDays !== undefined) {
        const days = updates.invoiceReminderDays
        if (typeof days !== 'number' || !Number.isInteger(days) || days < 1 || days > 90) {
          return res
            .status(400)
            .json({ error: 'invoiceReminderDays : entier de 1 à 90 jours', field: 'invoiceReminderDays' })
        }
      }

      const before = await CrmSettings.findOne().lean()
      res.on('finish', () => {
        if (res.statusCode >= 400) return
        void CrmSettings.findOne()
          .lean()
          .then((after) =>
            auditSettingsChange(req, {
              action: 'CRM_SETTINGS_UPDATED',
              entityType: 'CrmSettings',
              entityId: after?._id ? String(after._id) : undefined,
              before,
              after,
            }),
          )
          .catch(() => {})
      })
      return next()
    } catch (err) {
      return next(err)
    }
  },
)

export default router
