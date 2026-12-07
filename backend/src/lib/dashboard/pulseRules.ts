export type PulseStatus = 'ok' | 'warn' | 'bad'

export interface PulseCheck {
  id: string
  label: string
  status: PulseStatus
  detail?: string
}

/** État réel de la dernière sauvegarde (lib/dashboard/systemSignals.ts). */
export interface PulseBackupState {
  lastSuccessAt: Date | null
  lastFailureAt: Date | null
  lastFailureMessage?: string | null
}

export interface PulseContext {
  /** CA facturé HT de la période (lib/dashboard/revenue.ts). */
  monthlyCA: number
  /** Objectif proratisé à la période ; null si l'agence n'en a défini aucun. */
  caObjective: number | null
  pipelinePrev30: number
  pipelineCurrent: number
  hotLeadsNeglected: number // count of hot leads sans contact > 7d
  adminLoads: Array<{ name: string; total: number }>
  briefsP1Overdue: number
  backup: PulseBackupState
  /** Indicateurs Qualiopi en retard ; null si le référentiel Qualiopi n'est pas utilisé. */
  qualiopiOverdue: number | null
  now?: Date
}

const pct = (n: number, d: number) => (d === 0 ? 0 : (n / d) * 100)

/** Sauvegarde quotidienne à 01:00 : une marge de 2 h avant d'alerter. */
export const BACKUP_OK_HOURS = 26
export const BACKUP_WARN_HOURS = 50

type Rule = (c: PulseContext) => PulseCheck | null

const formatShort = (d: Date) =>
  d.toLocaleString('fr-FR', {
    timeZone: 'Europe/Paris',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

const RULES: Rule[] = [
  (c) => {
    const label = 'CA sur trajectoire'
    if (c.caObjective === null || c.caObjective <= 0)
      return { id: 'ca-on-track', label, status: 'warn', detail: 'objectif non défini' }
    const p = pct(c.monthlyCA, c.caObjective)
    const detail = `${Math.round(p)}% obj`
    if (p >= 70) return { id: 'ca-on-track', label, status: 'ok', detail }
    if (p >= 40) return { id: 'ca-on-track', label, status: 'warn', detail }
    return { id: 'ca-on-track', label, status: 'bad', detail }
  },
  (c) => {
    const delta = c.pipelineCurrent - c.pipelinePrev30
    const p = c.pipelinePrev30 ? (delta / c.pipelinePrev30) * 100 : 0
    if (p > 0)
      return { id: 'pipeline-growing', label: 'Pipeline en croissance', status: 'ok', detail: `+${p.toFixed(0)}%` }
    if (p === 0) return { id: 'pipeline-growing', label: 'Pipeline en croissance', status: 'warn', detail: 'stable' }
    return { id: 'pipeline-growing', label: 'Pipeline en croissance', status: 'bad', detail: `${p.toFixed(0)}%` }
  },
  (c) => {
    if (c.hotLeadsNeglected === 0) return { id: 'hot-leads-followup', label: 'Leads chauds suivis', status: 'ok' }
    if (c.hotLeadsNeglected <= 3)
      return {
        id: 'hot-leads-followup',
        label: 'Leads chauds suivis',
        status: 'warn',
        detail: `${c.hotLeadsNeglected} sans contact 7j+`,
      }
    return {
      id: 'hot-leads-followup',
      label: 'Leads chauds suivis',
      status: 'bad',
      detail: `${c.hotLeadsNeglected} sans contact 7j+`,
    }
  },
  (c) => {
    const overloaded = c.adminLoads.filter((a) => a.total > 10)
    if (overloaded.length === 0) return { id: 'team-balanced', label: 'Charge équipe équilibrée', status: 'ok' }
    if (overloaded.length === 1)
      return {
        id: 'team-balanced',
        label: 'Charge équipe équilibrée',
        status: 'warn',
        detail: `${overloaded[0].name} à ${overloaded[0].total} tâches`,
      }
    return {
      id: 'team-balanced',
      label: 'Charge équipe équilibrée',
      status: 'bad',
      detail: `${overloaded.length} admins surchargés`,
    }
  },
  (c) => {
    if (c.briefsP1Overdue === 0) return { id: 'briefs-p1-on-time', label: 'Briefs P1 dans les temps', status: 'ok' }
    if (c.briefsP1Overdue === 1)
      return { id: 'briefs-p1-on-time', label: 'Briefs P1 dans les temps', status: 'warn', detail: '1 dépassé' }
    return {
      id: 'briefs-p1-on-time',
      label: 'Briefs P1 dans les temps',
      status: 'bad',
      detail: `${c.briefsP1Overdue} dépassés`,
    }
  },
  (c) => {
    const label = 'Sauvegarde OK'
    const { lastSuccessAt, lastFailureAt, lastFailureMessage } = c.backup
    // Un échec plus récent que la dernière réussite l'emporte, quel que soit l'âge de celle-ci.
    if (lastFailureAt && (!lastSuccessAt || lastFailureAt > lastSuccessAt))
      return {
        id: 'backup-success',
        label,
        status: 'bad',
        detail: `échec le ${formatShort(lastFailureAt)}${lastFailureMessage ? ` : ${lastFailureMessage}` : ''}`,
      }
    if (!lastSuccessAt) return { id: 'backup-success', label, status: 'bad', detail: 'aucune sauvegarde trouvée' }
    const ageH = ((c.now ?? new Date()).getTime() - lastSuccessAt.getTime()) / 3_600_000
    const detail = `il y a ${Math.max(0, Math.round(ageH))} h`
    if (ageH <= BACKUP_OK_HOURS) return { id: 'backup-success', label, status: 'ok', detail }
    if (ageH <= BACKUP_WARN_HOURS) return { id: 'backup-success', label, status: 'warn', detail }
    return { id: 'backup-success', label, status: 'bad', detail }
  },
  (c) => {
    // Sans référentiel Qualiopi en base, aucun voyant plutôt qu'un vert factice.
    if (c.qualiopiOverdue === null) return null
    const label = 'Qualiopi à jour'
    if (c.qualiopiOverdue === 0) return { id: 'qualiopi-compliant', label, status: 'ok' }
    return {
      id: 'qualiopi-compliant',
      label,
      status: c.qualiopiOverdue > 3 ? 'bad' : 'warn',
      detail: `${c.qualiopiOverdue} indicateur${c.qualiopiOverdue > 1 ? 's' : ''} en retard`,
    }
  },
]

export async function evaluatePulseRules(ctx: PulseContext): Promise<PulseCheck[]> {
  return RULES.map((r) => r(ctx)).filter((check): check is PulseCheck => check !== null)
}
