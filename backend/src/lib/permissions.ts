import type { UserRole, AdminRole, Permission } from '../types/enums.js'

export const ADMIN_ROLES: AdminRole[] = [
  'SUPER_ADMIN',
  'ADMIN',
  'MANAGER',
  'RH',
  'COMMERCIAL',
  'COMPTABLE',
  'VIEWER',
  'STAGIAIRE',
]

export const PERMISSIONS: Record<string, Permission> = {
  MANAGE_ADMINS: 'manage_admins',
  MANAGE_CLIENTS: 'manage_clients',
  VIEW_CRM: 'view_crm',
  MANAGE_CRM: 'manage_crm',
  VIEW_MESSAGING: 'view_messaging',
  SEND_MESSAGES: 'send_messages',
  MANAGE_CHANNELS: 'manage_channels',
  VIEW_PROJECTS: 'view_projects',
  EDIT_PROJECTS: 'edit_projects',
  VIEW_CONTENT: 'view_content',
  EDIT_CONTENT: 'edit_content',
  UPLOAD_PROJECT_DOCUMENTS: 'upload_project_documents',
  VIEW_PHASES: 'view_phases',
  MANAGE_PHASES: 'manage_phases',
  VIEW_BILLING: 'view_billing',
  MANAGE_BILLING: 'manage_billing',
  MANAGE_QUOTES: 'manage_quotes',
  MANAGE_TASKS: 'manage_tasks',
  VIEW_QUALIOPI: 'view_qualiopi',
  MANAGE_QUALIOPI: 'manage_qualiopi',
  VIEW_TICKETS: 'view_tickets',
  CREATE_TICKETS: 'create_tickets',
  MANAGE_TICKETS: 'manage_tickets',
  // ── Demandes de changement client ──
  VIEW_CHANGE_REQUESTS: 'view_change_requests',
  MANAGE_CHANGE_REQUESTS: 'manage_change_requests',
  // ── Comptabilité ──
  VIEW_ACCOUNTING: 'view_accounting',
  MANAGE_ACCOUNTING: 'manage_accounting',
  LOCK_ACCOUNTING: 'lock_accounting',
  VIEW_VAT: 'view_vat',
  MANAGE_VAT: 'manage_vat',
  EXPORT_FEC: 'export_fec',
  MANAGE_EXTERNAL_SOURCES: 'manage_external_sources',
  // ── Dev workspace ──
  VIEW_DEV: 'view_dev',
  MANAGE_DEV: 'manage_dev',
  SUBMIT_DEV_SUGGESTION: 'submit_dev_suggestion',
  // ── Espace beta tests ──
  VIEW_BETA: 'view_beta',
  MANAGE_BETA: 'manage_beta',
  // ── Education (workspace pédagogique type Notion) ──
  VIEW_EDUCATION: 'view_education',
  MANAGE_EDUCATION: 'manage_education',
  // ── Webhooks sortants ──
  VIEW_WEBHOOKS: 'view_webhooks',
  MANAGE_WEBHOOKS: 'manage_webhooks',
  // ── Commerciaux externes : tableau, réattribution, commissions ──
  MANAGE_EXTERNAL_SALES: 'manage_external_sales',
}

const ROLE_PERMISSIONS: Record<UserRole, Set<Permission>> = {
  SUPER_ADMIN: new Set(Object.values(PERMISSIONS)),
  ADMIN: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.MANAGE_CLIENTS,
    PERMISSIONS.VIEW_CRM,
    PERMISSIONS.MANAGE_CRM,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.MANAGE_CHANNELS,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.EDIT_PROJECTS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.EDIT_CONTENT,
    PERMISSIONS.MANAGE_PHASES,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.MANAGE_BILLING,
    PERMISSIONS.MANAGE_TASKS,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
    PERMISSIONS.VIEW_CHANGE_REQUESTS,
    PERMISSIONS.MANAGE_CHANGE_REQUESTS,
    PERMISSIONS.VIEW_ACCOUNTING,
    PERMISSIONS.MANAGE_ACCOUNTING,
    PERMISSIONS.VIEW_VAT,
    PERMISSIONS.MANAGE_VAT,
    PERMISSIONS.EXPORT_FEC,
    PERMISSIONS.VIEW_DEV,
    PERMISSIONS.MANAGE_DEV,
    PERMISSIONS.VIEW_BETA,
    PERMISSIONS.MANAGE_BETA,
  ]),
  // MANAGER = ADMIN sans manage_admins, lock_accounting, export_fec, manage_external_sources
  MANAGER: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.MANAGE_CLIENTS,
    PERMISSIONS.VIEW_CRM,
    PERMISSIONS.MANAGE_CRM,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.MANAGE_CHANNELS,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.EDIT_PROJECTS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.EDIT_CONTENT,
    PERMISSIONS.MANAGE_PHASES,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.MANAGE_BILLING,
    PERMISSIONS.MANAGE_TASKS,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
    PERMISSIONS.VIEW_CHANGE_REQUESTS,
    PERMISSIONS.MANAGE_CHANGE_REQUESTS,
    PERMISSIONS.VIEW_ACCOUNTING,
    PERMISSIONS.MANAGE_ACCOUNTING,
    PERMISSIONS.VIEW_VAT,
    PERMISSIONS.MANAGE_VAT,
    PERMISSIONS.VIEW_DEV,
    PERMISSIONS.MANAGE_DEV,
    PERMISSIONS.VIEW_BETA,
    PERMISSIONS.MANAGE_BETA,
  ]),
  COMPTABLE: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.VIEW_ACCOUNTING,
    PERMISSIONS.MANAGE_ACCOUNTING,
    PERMISSIONS.LOCK_ACCOUNTING,
    PERMISSIONS.VIEW_VAT,
    PERMISSIONS.MANAGE_VAT,
    PERMISSIONS.EXPORT_FEC,
    PERMISSIONS.MANAGE_EXTERNAL_SOURCES,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
  ]),
  RH: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.VIEW_QUALIOPI,
    PERMISSIONS.MANAGE_QUALIOPI,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
  ]),
  VIEWER: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
    PERMISSIONS.VIEW_CHANGE_REQUESTS,
    PERMISSIONS.VIEW_ACCOUNTING,
    PERMISSIONS.VIEW_VAT,
    PERMISSIONS.VIEW_DEV,
    PERMISSIONS.VIEW_BETA,
  ]),
  COMMERCIAL: new Set([
    PERMISSIONS.SUBMIT_DEV_SUGGESTION,
    PERMISSIONS.UPLOAD_PROJECT_DOCUMENTS,
    PERMISSIONS.MANAGE_QUOTES,
    PERMISSIONS.VIEW_CRM,
    PERMISSIONS.MANAGE_CRM,
    PERMISSIONS.MANAGE_CLIENTS,
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.MANAGE_TASKS,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
    PERMISSIONS.VIEW_CHANGE_REQUESTS,
  ]),
  // Le stagiaire consulte le CRM sans le modifier : ses leads passent par un
  // commercial ou un administrateur (audit CRM du 6 novembre 2026).
  STAGIAIRE: new Set([
    PERMISSIONS.VIEW_PROJECTS,
    PERMISSIONS.MANAGE_TASKS,
    PERMISSIONS.VIEW_CONTENT,
    PERMISSIONS.VIEW_PHASES,
    PERMISSIONS.VIEW_CRM,
    PERMISSIONS.VIEW_MESSAGING,
    PERMISSIONS.SEND_MESSAGES,
    PERMISSIONS.VIEW_TICKETS,
    PERMISSIONS.CREATE_TICKETS,
  ]),
  // Le commercial externe n'atteint aucune route admin : son espace a ses
  // propres routes (/api/commercial), cloisonnées par lib/externalSales.ts.
  COMMERCIAL_EXTERNE: new Set<Permission>(),
  CLIENT: new Set<Permission>(),
  // Agents (API Bearer tokens) n'héritent d'aucune permission par rôle ;
  // leurs accès sont contrôlés par les scopes de l'AgentToken.
  AGENT: new Set<Permission>(),
}

/** Comptes gérés depuis l'écran Équipe : l'équipe interne et les commerciaux externes. */
export const STAFF_ROLES: UserRole[] = [...ADMIN_ROLES, 'COMMERCIAL_EXTERNE']

/**
 * Rang hiérarchique des rôles, pour la gestion des comptes de l'équipe.
 * Règle : on n'agit que sur un compte de rang inférieur ou égal au sien, et on
 * n'attribue jamais un rôle de rang supérieur au sien. Le super-admin est seul
 * à son rang : aucun autre compte ne peut le modifier, le supprimer ou le créer.
 */
const ROLE_RANK: Record<UserRole, number> = {
  SUPER_ADMIN: 100,
  ADMIN: 80,
  MANAGER: 60,
  RH: 40,
  COMMERCIAL: 40,
  COMPTABLE: 40,
  VIEWER: 20,
  STAGIAIRE: 20,
  COMMERCIAL_EXTERNE: 10,
  CLIENT: 0,
  AGENT: 0,
}

export function roleRank(role: string | undefined | null): number {
  return role && role in ROLE_RANK ? ROLE_RANK[role as UserRole] : 0
}

/** L'acteur peut-il agir sur un compte de ce rôle (ou attribuer ce rôle) ? */
export function canManageRole(actorRole: string | undefined | null, targetRole: string | undefined | null): boolean {
  if (!actorRole || !targetRole) return false
  if (targetRole === 'SUPER_ADMIN') return actorRole === 'SUPER_ADMIN'
  return roleRank(actorRole) >= roleRank(targetRole)
}

export function isAdminRole(role: UserRole): role is AdminRole {
  return (ADMIN_ROLES as string[]).includes(role)
}

/**
 * Un user "interne" est soit un admin humain (SUPER_ADMIN, ADMIN, RH, VIEWER),
 * soit un agent système (AGENT). Utilisé par la messagerie interne pour
 * autoriser à la fois les humains internes et les agents externes à
 * envoyer/lire des messages. N'octroie AUCUNE permission admin par lui-même.
 */
export function isInternalRole(role: UserRole): boolean {
  return isAdminRole(role) || role === 'AGENT'
}

export function hasPermission(role: UserRole, permission: Permission): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role]
  if (!rolePermissions) return false
  return rolePermissions.has(permission)
}

export function getPermissionsForRole(role: UserRole): Permission[] {
  const rolePermissions = ROLE_PERMISSIONS[role]
  if (!rolePermissions) return []
  return Array.from(rolePermissions)
}

export function resolvePermissions(
  role: UserRole,
  grantedPermissions: string[],
  deniedPermissions: string[],
): Permission[] {
  if (role === 'SUPER_ADMIN') return Object.values(PERMISSIONS) as Permission[]
  // An API agent is authorized exclusively by its PAT scopes, never by the
  // human-admin RBAC matrix nor by ad-hoc permission grants.
  if (role === 'AGENT') return []
  // Un octroi ponctuel ne doit pas ouvrir une route admin à un externe.
  if (role === 'COMMERCIAL_EXTERNE') return []
  const base = new Set(getPermissionsForRole(role))
  for (const p of grantedPermissions) base.add(p as Permission)
  for (const p of deniedPermissions) base.delete(p as Permission)
  return Array.from(base)
}

export function hasPermissionResolved(
  role: UserRole,
  permission: Permission,
  grantedPermissions: string[],
  deniedPermissions: string[],
): boolean {
  if (role === 'SUPER_ADMIN') return true
  const perms = resolvePermissions(role, grantedPermissions, deniedPermissions)
  return perms.includes(permission)
}

export function isInternalCrmMember(user: {
  role: UserRole
  isActive?: boolean
  grantedPermissions?: string[]
  deniedPermissions?: string[]
}): boolean {
  return (
    user.isActive !== false &&
    isAdminRole(user.role) &&
    hasPermissionResolved(user.role, PERMISSIONS.VIEW_CRM, user.grantedPermissions ?? [], user.deniedPermissions ?? [])
  )
}
