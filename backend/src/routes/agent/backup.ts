import express, { type Request, type Response, type NextFunction } from 'express'
import { createBackup, listBackups } from '../../lib/backup.js'
import { requireScope } from './_middleware/auth.js'
import { respondError } from './_middleware/errors.js'

/**
 * Routes agent pour les backups MongoDB.
 *
 * Scopes :
 *   - read:backup     → liste des backups disponibles
 *   - manage:backup   → trigger un nouveau backup (mongodump)
 *
 * Restore : non exposé via API agent en V1 — c'est une opération
 * destructrice qui demande une intervention manuelle (l'admin doit
 * arrêter le service, valider la destination, etc.). Pour automatiser
 * un restore, utiliser un script CLI dédié.
 */

const router = express.Router()

router.get('/backup', requireScope('read:backup'), async (_req: Request, res: Response) => {
  const items = await listBackups()
  res.json({ items, total: items.length })
})

router.post(
  '/backup/trigger',
  requireScope('manage:backup'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await createBackup()
      if (!result.success) {
        // Message fixe : jamais la sortie de mongodump ni l'URI MongoDB.
        if (result.code === 'ALREADY_RUNNING') return respondError(res, 409, 'BACKUP_RUNNING', result.error)
        return respondError(res, 500, 'BACKUP_FAILED', result.error)
      }
      res.locals.audit = {
        entityType: 'Backup',
        summary: `Backup MongoDB déclenché → ${result.path}`,
        after: { path: result.path },
      }
      res.status(201).json({ ok: true, path: result.path, createdAt: new Date().toISOString() })
    } catch (err) {
      next(err)
    }
  },
)

export default router
