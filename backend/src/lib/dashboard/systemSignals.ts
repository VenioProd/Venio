// ─────────────────────────────────────────────────────────────
// Signaux système lus en base pour le pilotage : état réel de la dernière
// sauvegarde et indicateurs Qualiopi en retard.
// ─────────────────────────────────────────────────────────────

import AutomationLog from '../../automation/models/AutomationLog.js'
import QualiopiCriterion from '../../models/QualiopiCriterion.js'
import { BACKUP_ERROR_MESSAGES, isBackupRunning, listBackups, type BackupErrorCode } from '../backup.js'

export const BACKUP_AUTOMATION_KEY = 'infra.auto_backup'

export interface BackupState {
  /** Dernière sauvegarde réussie : archive la plus récente, ou exécution planifiée réussie. */
  lastSuccessAt: Date | null
  /** Dernier échec de la sauvegarde planifiée. */
  lastFailureAt: Date | null
  lastFailureMessage: string | null
  latest: { name: string; date: Date; sizeMB: number } | null
  count: number
  running: boolean
}

/** Traduit le message d'erreur enregistré par infra.auto_backup (`BACKUP_FAILED:<CODE>`) en message fixe. */
export function backupFailureMessage(errorMessage: string | null | undefined): string | null {
  if (!errorMessage) return null
  const code = /BACKUP_FAILED:([A-Z_]+)/.exec(errorMessage)?.[1] as BackupErrorCode | undefined
  if (code && BACKUP_ERROR_MESSAGES[code]) return BACKUP_ERROR_MESSAGES[code]
  return 'La sauvegarde planifiée a échoué (voir les journaux du serveur).'
}

export async function getBackupState(): Promise<BackupState> {
  const [backups, lastSuccessLog, lastFailureLog] = await Promise.all([
    listBackups(),
    AutomationLog.findOne({ automationKey: BACKUP_AUTOMATION_KEY, status: 'SUCCESS' })
      .sort({ startedAt: -1 })
      .select('startedAt finishedAt')
      .lean(),
    AutomationLog.findOne({ automationKey: BACKUP_AUTOMATION_KEY, status: { $in: ['FAILED', 'DEAD_LETTER'] } })
      .sort({ startedAt: -1 })
      .select('startedAt finishedAt errorMessage')
      .lean(),
  ])
  const latest = backups[0] ?? null
  const logSuccessAt = lastSuccessLog ? (lastSuccessLog.finishedAt ?? lastSuccessLog.startedAt) : null
  const candidates = [latest?.date ?? null, logSuccessAt].filter((d): d is Date => d instanceof Date)
  const lastSuccessAt = candidates.length ? new Date(Math.max(...candidates.map((d) => d.getTime()))) : null
  return {
    lastSuccessAt,
    lastFailureAt: lastFailureLog ? (lastFailureLog.finishedAt ?? lastFailureLog.startedAt) : null,
    lastFailureMessage: backupFailureMessage(lastFailureLog?.errorMessage),
    latest,
    count: backups.length,
    running: isBackupRunning(),
  }
}

/**
 * Indicateurs et sous-éléments Qualiopi à faire ou en cours dont l'échéance est
 * passée (même règle que le job qualiopi.overdue_indicators). `null` si aucun
 * critère Qualiopi n'existe : le référentiel n'est alors pas utilisé.
 */
export async function countQualiopiOverdue(now: Date = new Date()): Promise<number | null> {
  const open = ['A_FAIRE', 'EN_COURS']
  const [row] = await QualiopiCriterion.aggregate<{ criteria: number; overdue: number }>([
    {
      $project: {
        overdue: {
          $sum: {
            $map: {
              input: { $ifNull: ['$indicators', []] },
              as: 'ind',
              in: {
                $add: [
                  {
                    $cond: [
                      {
                        $and: [
                          { $in: ['$$ind.status', open] },
                          { $ne: [{ $ifNull: ['$$ind.endDate', null] }, null] },
                          { $lt: ['$$ind.endDate', now] },
                        ],
                      },
                      1,
                      0,
                    ],
                  },
                  {
                    $size: {
                      $filter: {
                        input: { $ifNull: ['$$ind.subElements', []] },
                        as: 'sub',
                        cond: {
                          $and: [
                            { $in: ['$$sub.status', open] },
                            { $ne: [{ $ifNull: ['$$sub.dueDate', null] }, null] },
                            { $lt: ['$$sub.dueDate', now] },
                          ],
                        },
                      },
                    },
                  },
                ],
              },
            },
          },
        },
      },
    },
    { $group: { _id: null, criteria: { $sum: 1 }, overdue: { $sum: '$overdue' } } },
  ])
  if (!row || row.criteria === 0) return null
  return row.overdue
}
