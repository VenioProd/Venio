import express, { Request, Response, NextFunction } from 'express'
import auth from '../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import { createBackup, listBackups } from '../../lib/backup.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)

// GET /api/admin/backups — List available backups
router.get(
  '/',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const backups = await listBackups()
      return res.json({ backups })
    } catch (err) {
      return next(err)
    }
  },
)

// POST /api/admin/backups — Trigger a manual backup
router.post(
  '/',
  requirePermission(PERMISSIONS.MANAGE_ADMINS),
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await createBackup()
      if (!result.success) {
        // Message fixe : jamais la sortie de mongodump ni l'URI MongoDB.
        const status = result.code === 'ALREADY_RUNNING' ? 409 : 500
        return res.status(status).json({ error: result.error, code: result.code })
      }
      return res.json({ success: true, path: result.path, sizeMB: result.sizeMB })
    } catch (err) {
      return next(err)
    }
  },
)

export default router
