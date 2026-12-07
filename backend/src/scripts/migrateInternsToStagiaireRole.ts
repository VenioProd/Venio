import { pathToFileURL } from 'node:url'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from '../models/User.js'
import Intern from '../models/Intern.js'
import { recordAudit } from '../lib/audit/auditHelpers.js'
import { revokeUserSessions } from '../lib/session.js'

/**
 * Stagiaires et alternants créés avec le rôle ADMIN (audit sécurité du
 * 7 décembre 2026, S-02 / RBAC-01) : repasse ces comptes au rôle restreint
 * STAGIAIRE de la matrice RBAC.
 *
 * Simulation par défaut : rien n'est écrit sans `--apply`.
 *
 * Sont migrés uniquement les comptes qui réunissent les trois conditions :
 *   - rôle ADMIN ;
 *   - tag STAGIAIRE ou ALTERNANT ;
 *   - fiche Intern ACTIF.
 * Les comptes ADMIN tagués dont la fiche est terminée, annulée ou absente sont
 * listés « à vérifier » sans être modifiés : il peut s'agir d'un ancien
 * stagiaire embauché depuis comme administrateur.
 *
 * Idempotent : un compte migré n'est plus ADMIN, une seconde exécution ne le
 * retrouve pas. Chaque migration révoque les sessions du compte (ses droits
 * baissent) et laisse une entrée PERMISSION_CHANGED dans le journal d'audit.
 *
 *   npm --prefix backend run migrate:interns-role         # simulation
 *   npm --prefix backend run migrate:interns-role -- --apply
 */

export const INTERN_TAGS = ['STAGIAIRE', 'ALTERNANT'] as const

export interface InternRoleMigrationSummary {
  scanned: number
  migrated: number
  wouldMigrate: number
  toReview: Array<{ id: string; email: string; reason: string }>
}

export async function migrateInternsToStagiaireRole({
  apply = false,
  log = console.log,
}: { apply?: boolean; log?: (message: string) => void } = {}): Promise<InternRoleMigrationSummary> {
  log(`Mode : ${apply ? 'EXÉCUTION' : 'SIMULATION (aucune écriture, relancer avec --apply)'}`)
  const summary: InternRoleMigrationSummary = { scanned: 0, migrated: 0, wouldMigrate: 0, toReview: [] }

  const candidates = await User.find({ role: 'ADMIN', tags: { $in: [...INTERN_TAGS] } })
    .select('_id email name role tags grantedPermissions')
    .lean()

  for (const user of candidates) {
    summary.scanned += 1
    const fiche = await Intern.findOne({ userId: user._id }).select('status type').lean()
    if (!fiche || fiche.status !== 'ACTIF') {
      const reason = fiche ? `fiche ${fiche.status}` : 'aucune fiche Intern'
      summary.toReview.push({ id: String(user._id), email: user.email, reason })
      log(`À vérifier : ${user.email} (${reason}) — non modifié`)
      continue
    }

    const extra = user.grantedPermissions?.length
      ? ` ; dérogations conservées : ${user.grantedPermissions.join(', ')}`
      : ''
    if (!apply) {
      summary.wouldMigrate += 1
      log(`À migrer : ${user.email} (${(user.tags ?? []).join(', ')}) ADMIN → STAGIAIRE${extra}`)
      continue
    }

    // Filtre sur le rôle dans la mise à jour : sûr même si le compte change entre-temps.
    const updated = await User.updateOne(
      { _id: user._id, role: 'ADMIN' },
      { $set: { role: 'STAGIAIRE' }, $inc: { sessionVersion: 1 } },
    )
    if (updated.modifiedCount !== 1) continue
    await revokeUserSessions(String(user._id))
    await recordAudit({
      action: 'PERMISSION_CHANGED',
      actor: { type: 'SYSTEM', ip: '', userAgent: 'script:migrateInternsToStagiaireRole' },
      entityType: 'User',
      entityId: String(user._id),
      entityRef: user.email,
      summary: 'Stagiaire/alternant repassé au rôle STAGIAIRE (migration S-02)',
      before: { role: 'ADMIN' },
      after: { role: 'STAGIAIRE' },
    })
    summary.migrated += 1
    log(`Migré : ${user.email} ADMIN → STAGIAIRE${extra}`)
  }

  log(
    `Résumé : ${summary.scanned} comptes ADMIN tagués ; ${summary.migrated} migrés ; ${summary.wouldMigrate} à migrer ; ${summary.toReview.length} à vérifier${apply ? '' : ' (simulation)'}.`,
  )
  return summary
}

export async function main(): Promise<void> {
  dotenv.config()
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI manquant')
  await mongoose.connect(uri, { autoIndex: false, autoCreate: false })
  try {
    await migrateInternsToStagiaireRole({ apply: process.argv.includes('--apply') })
  } finally {
    await mongoose.disconnect()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().catch((error: unknown) => {
    console.error('Erreur fatale :', error)
    process.exitCode = 1
  })
}
