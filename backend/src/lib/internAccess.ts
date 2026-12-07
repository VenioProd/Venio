import User from '../models/User.js'

/** Étiquettes de l'ancien modèle « compte ADMIN + tag » (avant le rôle STAGIAIRE). */
export const LEGACY_INTERN_TAGS = ['STAGIAIRE', 'ALTERNANT'] as const

export interface InternAccessSubject {
  role?: string | null
  tags?: readonly string[] | null
}

/**
 * Vrai si le compte relève du périmètre restreint des stagiaires et alternants.
 *
 * La règle repose sur le rôle RBAC `STAGIAIRE`. Pendant la migration
 * (scripts/migrateInternsToStagiaireRole.ts), un compte `ADMIN` portant encore
 * l'étiquette `STAGIAIRE` ou `ALTERNANT` reste traité comme stagiaire : c'est
 * ainsi que l'ancien assistant les créait. Les autres rôles (MANAGER, RH…) qui
 * porteraient une étiquette restent régis par leur rôle.
 */
export function isRestrictedIntern(subject: InternAccessSubject | null | undefined): boolean {
  if (!subject) return false
  if (subject.role === 'STAGIAIRE') return true
  if (subject.role !== 'ADMIN') return false
  const tags = subject.tags ?? []
  return LEGACY_INTERN_TAGS.some((tag) => tags.includes(tag))
}

/** Lit rôle et étiquettes en base (le jeton peut être antérieur à une migration). */
export async function isRestrictedInternUser(userId: string): Promise<boolean> {
  const user = await User.findById(userId).select('role tags').lean<{ role?: string; tags?: string[] }>()
  return isRestrictedIntern(user)
}
