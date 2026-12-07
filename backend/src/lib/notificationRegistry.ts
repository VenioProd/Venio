import type { NotificationType, UserRole } from '../types/enums.js'
import { NOTIFICATION_TYPE_VALUES } from '../types/notificationTypes.js'
import { ADMIN_ROLES } from './permissions.js'

export type NotificationChannel = 'inApp' | 'push' | 'email'

/**
 * Public d'un type de notification, pour filtrer les préférences par rôle :
 * un client ne voit pas les types CRM ni les webhooks.
 *  - `client`  : comptes clients seulement
 *  - `project` : équipe interne et clients (vie d'un projet)
 *  - `staff`   : équipe interne (rôles d'administration)
 *  - `sales`   : équipe interne et commerciaux externes (CRM, devis)
 *  - `admins`  : SUPER_ADMIN et ADMIN (webhooks, beta)
 */
export type NotificationAudience = 'client' | 'project' | 'staff' | 'sales' | 'admins'

export interface NotificationTypeMeta {
  /** Libellé français, affiché à la place du nom technique. */
  label: string
  /** Libellé anglais, utilisé quand la langue du compte est l'anglais. */
  labelEn: string
  audience: NotificationAudience
  /**
   * Canaux que l'utilisateur peut régler pour ce type. Vide : type non réglable,
   * toujours délivré (alertes système, sécurité). `email` n'apparaît que si un
   * e-mail est effectivement envoyé pour ce type (lib/email/notificationEmail.ts).
   */
  channels: readonly NotificationChannel[]
}

const WEB: readonly NotificationChannel[] = ['inApp', 'push']
const ALL: readonly NotificationChannel[] = ['inApp', 'push', 'email']
const EMAIL_ONLY: readonly NotificationChannel[] = ['email']
const NONE: readonly NotificationChannel[] = []

/**
 * Registre des types de notification. `Record<NotificationType, …>` impose une
 * entrée — donc un libellé français — pour chaque type de la liste unique.
 */
export const NOTIFICATION_REGISTRY: Record<NotificationType, NotificationTypeMeta> = {
  TASK_ASSIGNED: { label: 'Tâche assignée', labelEn: 'Task assigned', audience: 'staff', channels: ALL },
  TASK_UPDATED: { label: 'Mise à jour de tâche', labelEn: 'Task updated', audience: 'staff', channels: WEB },
  TASK_REMINDER: {
    label: 'Rappel d’échéance de tâche',
    labelEn: 'Task due reminder',
    audience: 'staff',
    channels: ALL,
  },
  TASK_OVERDUE: { label: 'Tâche en retard', labelEn: 'Task overdue', audience: 'staff', channels: NONE },
  TASK_ALERT: { label: 'Alerte sur les tâches', labelEn: 'Task alert', audience: 'staff', channels: NONE },

  PROJECT_UPDATE: { label: 'Annonce de projet', labelEn: 'Project update', audience: 'project', channels: ALL },
  PROJECT_ALERT: { label: 'Alerte projet', labelEn: 'Project alert', audience: 'staff', channels: NONE },
  PROJECT_RISK: { label: 'Projet à risque', labelEn: 'Project at risk', audience: 'staff', channels: NONE },
  PROJECT_ITEM_CREATED: {
    label: 'Élément de projet ajouté',
    labelEn: 'Project item added',
    audience: 'project',
    channels: NONE,
  },
  PROJECT_ITEM_VALIDATED: {
    label: 'Élément de projet validé',
    labelEn: 'Project item approved',
    audience: 'project',
    channels: NONE,
  },
  DOCUMENT_ADDED: { label: 'Document ajouté', labelEn: 'Document added', audience: 'project', channels: ALL },
  DELIVERABLE_ADDED: { label: 'Livrable ajouté', labelEn: 'Deliverable added', audience: 'project', channels: NONE },
  PHASE_VALIDATION_REQUESTED: {
    label: 'Validation d’étape attendue',
    labelEn: 'Stage awaiting approval',
    audience: 'project',
    channels: WEB,
  },
  PHASE_VALIDATED: { label: 'Étape validée', labelEn: 'Stage approved', audience: 'project', channels: WEB },
  PHASE_REVISION_REQUESTED: {
    label: 'Retouches demandées',
    labelEn: 'Changes requested',
    audience: 'project',
    channels: WEB,
  },

  TICKET_CREATED: { label: 'Nouveau ticket', labelEn: 'New ticket', audience: 'project', channels: WEB },
  TICKET_REPLY: { label: 'Réponse à un ticket', labelEn: 'Ticket reply', audience: 'project', channels: ALL },
  TICKET_STATUS_CHANGED: {
    label: 'Statut de ticket modifié',
    labelEn: 'Ticket status changed',
    audience: 'project',
    channels: NONE,
  },
  TICKET_ASSIGNED: { label: 'Ticket assigné', labelEn: 'Ticket assigned', audience: 'staff', channels: NONE },
  TICKET_SLA: { label: 'Délai de ticket dépassé', labelEn: 'Ticket SLA breached', audience: 'staff', channels: NONE },

  CHANGE_REQUEST_CREATED: {
    label: 'Nouvelle demande de changement',
    labelEn: 'New change request',
    audience: 'staff',
    channels: WEB,
  },
  CHANGE_REQUEST_REPLY: {
    label: 'Réponse à une demande de changement',
    labelEn: 'Change request reply',
    audience: 'project',
    channels: WEB,
  },
  CHANGE_REQUEST_QUALIFIED: {
    label: 'Demande de changement qualifiée',
    labelEn: 'Change request qualified',
    audience: 'project',
    channels: WEB,
  },
  CHANGE_REQUEST_QUOTE_SENT: {
    label: 'Devis d’une demande de changement',
    labelEn: 'Change request quote',
    audience: 'project',
    channels: WEB,
  },
  CHANGE_REQUEST_DELIVERED: {
    label: 'Demande de changement livrée',
    labelEn: 'Change request delivered',
    audience: 'project',
    channels: WEB,
  },
  CHANGE_REQUEST_PLANNED: {
    label: 'Demande de changement planifiée',
    labelEn: 'Change request scheduled',
    audience: 'project',
    channels: WEB,
  },
  CLIENT_FILE_UPLOADED: {
    label: 'Fichier déposé par un client',
    labelEn: 'Client file uploaded',
    audience: 'staff',
    channels: WEB,
  },

  INTERNAL_MESSAGE: { label: 'Messagerie interne', labelEn: 'Internal messaging', audience: 'staff', channels: WEB },
  MESSAGE_UNREAD: { label: 'Messages non lus', labelEn: 'Unread messages', audience: 'staff', channels: NONE },
  TEAM_UPDATE: { label: 'Nouvelle de l’équipe', labelEn: 'Team update', audience: 'staff', channels: NONE },

  DECISION_SUBMITTED: { label: 'Décision soumise', labelEn: 'Decision submitted', audience: 'staff', channels: NONE },
  DECISION_APPROVED: { label: 'Décision approuvée', labelEn: 'Decision approved', audience: 'staff', channels: NONE },
  DECISION_REJECTED: { label: 'Décision refusée', labelEn: 'Decision rejected', audience: 'staff', channels: NONE },
  DECISION_IMPROVEMENT: {
    label: 'Décision à améliorer',
    labelEn: 'Decision needs work',
    audience: 'staff',
    channels: NONE,
  },

  INTERN_CREATED: { label: 'Stagiaire ajouté', labelEn: 'Intern added', audience: 'staff', channels: NONE },
  INTERN_REPORT_SUBMITTED: {
    label: 'Rapport de stagiaire soumis',
    labelEn: 'Intern report submitted',
    audience: 'staff',
    channels: ALL,
  },
  INTERN_REPORT_UPDATED: {
    label: 'Rapport de stagiaire validé',
    labelEn: 'Intern report reviewed',
    audience: 'staff',
    channels: ALL,
  },
  INTERN_REPORT_REMINDER: {
    label: 'Rappel de rapport d’activité',
    labelEn: 'Activity report reminder',
    audience: 'staff',
    channels: EMAIL_ONLY,
  },
  INTERN_CONVENTION_ADDED: {
    label: 'Convention de stage ajoutée',
    labelEn: 'Internship agreement added',
    audience: 'staff',
    channels: NONE,
  },
  INTERN_CREDENTIALS_SENT: {
    label: 'Accès stagiaire envoyés',
    labelEn: 'Intern credentials sent',
    audience: 'staff',
    channels: NONE,
  },

  INTERNAL_PROJECT_CREATED: {
    label: 'Projet interne créé',
    labelEn: 'Internal project created',
    audience: 'staff',
    channels: NONE,
  },
  INTERNAL_MISSION_ASSIGNED: {
    label: 'Mission interne assignée',
    labelEn: 'Internal assignment',
    audience: 'staff',
    channels: ALL,
  },
  INTERNAL_MISSION_REVIEW_REQUESTED: {
    label: 'Relecture de mission demandée',
    labelEn: 'Assignment review requested',
    audience: 'staff',
    channels: ALL,
  },
  INTERNAL_MISSION_VALIDATED: {
    label: 'Mission interne validée',
    labelEn: 'Assignment approved',
    audience: 'staff',
    channels: NONE,
  },
  INTERNAL_MISSION_FILE_ADDED: {
    label: 'Fichier de mission ajouté',
    labelEn: 'Assignment file added',
    audience: 'staff',
    channels: NONE,
  },

  BILLING_QUOTE_CREATED: { label: 'Devis créé', labelEn: 'Quote created', audience: 'staff', channels: NONE },
  BILLING_INVOICE_CREATED: { label: 'Facture créée', labelEn: 'Invoice created', audience: 'staff', channels: NONE },
  BILLING_DOCUMENT_SENT: {
    label: 'Facture ou devis envoyé',
    labelEn: 'Invoice or quote sent',
    audience: 'project',
    channels: WEB,
  },
  BILLING_DOCUMENT_PAID: { label: 'Facture payée', labelEn: 'Invoice paid', audience: 'staff', channels: NONE },
  BILLING_SUMMARY: { label: 'Synthèse de facturation', labelEn: 'Billing summary', audience: 'staff', channels: NONE },
  INVOICE_OVERDUE: { label: 'Facture en retard', labelEn: 'Invoice overdue', audience: 'staff', channels: NONE },
  INVOICE_CRITICAL: { label: 'Impayé critique', labelEn: 'Critical unpaid invoice', audience: 'staff', channels: NONE },

  QUOTE_PROPOSAL_SENT: { label: 'Devis à signer', labelEn: 'Quote to sign', audience: 'client', channels: WEB },
  QUOTE_PROPOSAL_VIEWED: { label: 'Devis consulté', labelEn: 'Quote viewed', audience: 'sales', channels: WEB },
  QUOTE_PROPOSAL_SIGNED: { label: 'Devis signé', labelEn: 'Quote signed', audience: 'sales', channels: WEB },
  LEAD_FOLLOW_UP_DUE: { label: 'Relance à effectuer', labelEn: 'Follow-up due', audience: 'sales', channels: WEB },
  CRM_LEAD_CREATED: { label: 'Nouveau lead', labelEn: 'New lead', audience: 'sales', channels: WEB },
  CRM_LEAD_ASSIGNED: { label: 'Lead assigné', labelEn: 'Lead assigned', audience: 'sales', channels: ALL },
  CRM_LEAD_READY_TO_CLOSE: {
    label: 'Lead prêt à closer',
    labelEn: 'Lead ready to close',
    audience: 'sales',
    channels: WEB,
  },
  CRM_LEAD_STATUS_CHANGED: {
    label: 'Statut de lead modifié',
    labelEn: 'Lead status changed',
    audience: 'sales',
    channels: NONE,
  },
  CRM_LEAD_CONVERTED: {
    label: 'Lead converti en client',
    labelEn: 'Lead converted',
    audience: 'sales',
    channels: NONE,
  },
  CRM_ALERT: { label: 'Alerte CRM', labelEn: 'CRM alert', audience: 'sales', channels: NONE },
  CRM_FOLLOWUP: {
    label: 'Rappels commerciaux (leads froids, actions en retard, devis)',
    labelEn: 'Sales reminders',
    audience: 'sales',
    channels: ALL,
  },
  ESCALATION: { label: 'Escalade', labelEn: 'Escalation', audience: 'staff', channels: ALL },

  CLIENT_CREATED: { label: 'Client créé', labelEn: 'Client created', audience: 'staff', channels: NONE },
  CLIENT_NOTE_ADDED: { label: 'Note client ajoutée', labelEn: 'Client note added', audience: 'staff', channels: NONE },
  CLIENT_HEALTH: { label: 'Santé client', labelEn: 'Client health', audience: 'staff', channels: NONE },
  ONBOARDING: { label: 'Accueil d’un client', labelEn: 'Client onboarding', audience: 'project', channels: NONE },

  BRIEF_ASSIGNED: { label: 'Brief assigné', labelEn: 'Brief assigned', audience: 'staff', channels: ALL },
  BRIEF_STATUS_CHANGED: {
    label: 'Statut de brief modifié',
    labelEn: 'Brief status changed',
    audience: 'staff',
    channels: NONE,
  },
  BRIEF_REMINDER: {
    label: 'Rappel d’échéance de brief',
    labelEn: 'Brief due reminder',
    audience: 'staff',
    channels: ALL,
  },

  DEV_ISSUE_ASSIGNED: { label: 'Ticket dev assigné', labelEn: 'Dev issue assigned', audience: 'staff', channels: NONE },
  DEV_ISSUE_STATUS_CHANGED: {
    label: 'Statut de ticket dev modifié',
    labelEn: 'Dev issue status changed',
    audience: 'staff',
    channels: NONE,
  },
  DEV_SUGGESTION_SUBMITTED: {
    label: 'Suggestion soumise',
    labelEn: 'Suggestion submitted',
    audience: 'staff',
    channels: NONE,
  },
  DEV_SUGGESTION_STATUS_CHANGED: {
    label: 'Suggestion mise à jour',
    labelEn: 'Suggestion updated',
    audience: 'staff',
    channels: NONE,
  },
  BETA_BLOCKING_FEEDBACK: {
    label: 'Retour bloquant en beta',
    labelEn: 'Blocking beta feedback',
    audience: 'admins',
    channels: WEB,
  },

  QUALIOPI_INDICATOR_UPDATED: {
    label: 'Indicateur Qualiopi mis à jour',
    labelEn: 'Qualiopi indicator updated',
    audience: 'staff',
    channels: NONE,
  },
  QUALIOPI_QUESTIONNAIRE_RECEIVED: {
    label: 'Questionnaire Qualiopi reçu',
    labelEn: 'Qualiopi questionnaire received',
    audience: 'staff',
    channels: NONE,
  },
  QUALIOPI_PROGRESS: { label: 'Avancement Qualiopi', labelEn: 'Qualiopi progress', audience: 'staff', channels: NONE },
  QUALIOPI_OVERDUE: {
    label: 'Indicateur Qualiopi en retard',
    labelEn: 'Qualiopi overdue',
    audience: 'staff',
    channels: NONE,
  },

  TOOL_ACCESS_GRANTED: {
    label: 'Accès à un outil accordé',
    labelEn: 'Tool access granted',
    audience: 'staff',
    channels: NONE,
  },
  RESOURCE_REQUESTED: { label: 'Ressource demandée', labelEn: 'Resource requested', audience: 'staff', channels: NONE },
  RESOURCE_PUBLISHED: {
    label: 'Ressource publiée',
    labelEn: 'Resource published',
    audience: 'staff',
    channels: EMAIL_ONLY,
  },

  ADMIN_CREATED: { label: 'Membre ajouté', labelEn: 'Member added', audience: 'staff', channels: NONE },
  ADMIN_ROLE_CHANGED: { label: 'Rôle modifié', labelEn: 'Role changed', audience: 'staff', channels: NONE },
  ADMIN_PERMISSIONS_CHANGED: {
    label: 'Droits modifiés',
    labelEn: 'Permissions changed',
    audience: 'staff',
    channels: NONE,
  },
  TWO_FACTOR_ENABLED: {
    label: 'Double authentification activée',
    labelEn: 'Two-factor enabled',
    audience: 'project',
    channels: NONE,
  },
  TWO_FACTOR_DISABLED: {
    label: 'Double authentification désactivée',
    labelEn: 'Two-factor disabled',
    audience: 'project',
    channels: NONE,
  },
  AGENT_TOKEN_CREATED: {
    label: 'Jeton d’agent créé',
    labelEn: 'Agent token created',
    audience: 'admins',
    channels: NONE,
  },
  AGENT_TOKEN_REVOKED: {
    label: 'Jeton d’agent révoqué',
    labelEn: 'Agent token revoked',
    audience: 'admins',
    channels: NONE,
  },
  SENSITIVE_ACTION_EXECUTED: {
    label: 'Action sensible exécutée',
    labelEn: 'Sensitive action executed',
    audience: 'admins',
    channels: NONE,
  },
  SECURITY_ALERT: { label: 'Alerte de sécurité', labelEn: 'Security alert', audience: 'admins', channels: NONE },

  SYSTEM_ALERT: { label: 'Alerte système', labelEn: 'System alert', audience: 'admins', channels: NONE },
  AUTOMATION: { label: 'Automatisation', labelEn: 'Automation', audience: 'staff', channels: NONE },
  NEXTCLOUD_ARCHIVE: { label: 'Archivage Nextcloud', labelEn: 'Nextcloud archive', audience: 'staff', channels: NONE },
  ANALYTICS_REPORT: { label: 'Rapport d’analyse', labelEn: 'Analytics report', audience: 'staff', channels: NONE },
  WEEKLY_REPORT: { label: 'Rapport hebdomadaire', labelEn: 'Weekly report', audience: 'staff', channels: ALL },
  DAILY_DIGEST: { label: 'Synthèse quotidienne', labelEn: 'Daily digest', audience: 'staff', channels: NONE },

  WEBHOOK_ENDPOINT_DISABLED: {
    label: 'Webhook désactivé',
    labelEn: 'Webhook disabled',
    audience: 'admins',
    channels: WEB,
  },
  WEBHOOK_TEST: { label: 'Test de webhook', labelEn: 'Webhook test', audience: 'admins', channels: WEB },
}

export const ALL_NOTIFICATION_TYPES: readonly NotificationType[] = NOTIFICATION_TYPE_VALUES

/** Types réglables dans les préférences (au moins un canal). */
export const CONFIGURABLE_NOTIFICATION_TYPES: NotificationType[] = NOTIFICATION_TYPE_VALUES.filter(
  (type) => NOTIFICATION_REGISTRY[type].channels.length > 0,
)

export function isChannelConfigurable(type: NotificationType, channel: NotificationChannel): boolean {
  return NOTIFICATION_REGISTRY[type]?.channels.includes(channel) ?? false
}

const STAFF = new Set<string>(ADMIN_ROLES)

/** Le rôle fait-il partie du public de ce type ? */
export function audienceIncludes(audience: NotificationAudience, role: UserRole | string): boolean {
  switch (audience) {
    case 'client':
      return role === 'CLIENT'
    case 'project':
      return role === 'CLIENT' || STAFF.has(role)
    case 'staff':
      return STAFF.has(role)
    case 'sales':
      return STAFF.has(role) || role === 'COMMERCIAL_EXTERNE'
    case 'admins':
      return role === 'SUPER_ADMIN' || role === 'ADMIN'
  }
}

/** Types proposés dans les préférences d'un rôle donné. */
export function configurableTypesForRole(role: UserRole | string): NotificationType[] {
  return CONFIGURABLE_NOTIFICATION_TYPES.filter((type) => audienceIncludes(NOTIFICATION_REGISTRY[type].audience, role))
}

export function notificationTypeLabel(type: NotificationType, language: 'fr' | 'en' = 'fr'): string {
  const meta = NOTIFICATION_REGISTRY[type]
  if (!meta) return type
  return language === 'en' ? meta.labelEn : meta.label
}
