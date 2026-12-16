import type { ProjectAccessRole } from '../../lib/projectAccess.js'

export function projectCapabilities(role: ProjectAccessRole) {
  const isOwner = role === 'OWNER'
  const canEdit = isOwner || role === 'EDITOR'
  return {
    canApprovePhase: isOwner,
    canRequestRevision: canEdit,
    canSendMessage: canEdit,
    canViewBilling: true,
    canManageMembers: isOwner,
  }
}
