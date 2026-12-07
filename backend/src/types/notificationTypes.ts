/**
 * Liste unique des types de notification.
 *
 * Elle alimente à la fois le type TypeScript `NotificationType` (types/enums.ts)
 * et l'énumération du modèle Mongoose `Notification` : un type émis par le code
 * qui n'est pas ici ne compile plus, et un type d'ici est toujours accepté en
 * base. Avant cette liste, l'énumération du modèle n'en comptait qu'une
 * trentaine : les autres notifications échouaient à la validation, en silence
 * (les appelants ignorent l'erreur). Le registre des métadonnées (libellé,
 * public, canaux) est dans lib/notificationRegistry.ts.
 */
export const NOTIFICATION_TYPE_VALUES = [
  // ── Tâches ──
  'TASK_ASSIGNED',
  'TASK_UPDATED',
  'TASK_REMINDER',
  'TASK_OVERDUE',
  'TASK_ALERT',
  // ── Projets ──
  'PROJECT_UPDATE',
  'PROJECT_ALERT',
  'PROJECT_RISK',
  'PROJECT_ITEM_CREATED',
  'PROJECT_ITEM_VALIDATED',
  'DOCUMENT_ADDED',
  'DELIVERABLE_ADDED',
  'PHASE_VALIDATION_REQUESTED',
  'PHASE_VALIDATED',
  'PHASE_REVISION_REQUESTED',
  // ── Tickets ──
  'TICKET_CREATED',
  'TICKET_REPLY',
  'TICKET_STATUS_CHANGED',
  'TICKET_ASSIGNED',
  'TICKET_SLA',
  // ── Demandes de changement client ──
  'CHANGE_REQUEST_CREATED',
  'CHANGE_REQUEST_REPLY',
  'CHANGE_REQUEST_QUALIFIED',
  'CHANGE_REQUEST_QUOTE_SENT',
  'CHANGE_REQUEST_DELIVERED',
  'CHANGE_REQUEST_PLANNED',
  'CLIENT_FILE_UPLOADED',
  // ── Messagerie et équipe ──
  'INTERNAL_MESSAGE',
  'MESSAGE_UNREAD',
  'TEAM_UPDATE',
  // ── Décisions ──
  'DECISION_SUBMITTED',
  'DECISION_APPROVED',
  'DECISION_REJECTED',
  'DECISION_IMPROVEMENT',
  // ── Stagiaires ──
  'INTERN_CREATED',
  'INTERN_REPORT_SUBMITTED',
  'INTERN_REPORT_UPDATED',
  'INTERN_REPORT_REMINDER',
  'INTERN_CONVENTION_ADDED',
  'INTERN_CREDENTIALS_SENT',
  // ── Projets internes ──
  'INTERNAL_PROJECT_CREATED',
  'INTERNAL_MISSION_ASSIGNED',
  'INTERNAL_MISSION_REVIEW_REQUESTED',
  'INTERNAL_MISSION_VALIDATED',
  'INTERNAL_MISSION_FILE_ADDED',
  // ── Facturation ──
  'BILLING_QUOTE_CREATED',
  'BILLING_INVOICE_CREATED',
  'BILLING_DOCUMENT_SENT',
  'BILLING_DOCUMENT_PAID',
  'BILLING_SUMMARY',
  'INVOICE_OVERDUE',
  'INVOICE_CRITICAL',
  // ── Devis et CRM ──
  'QUOTE_PROPOSAL_SENT',
  'QUOTE_PROPOSAL_VIEWED',
  'QUOTE_PROPOSAL_SIGNED',
  'LEAD_FOLLOW_UP_DUE',
  'CRM_LEAD_CREATED',
  'CRM_LEAD_ASSIGNED',
  'CRM_LEAD_READY_TO_CLOSE',
  'CRM_LEAD_STATUS_CHANGED',
  'CRM_LEAD_CONVERTED',
  'CRM_ALERT',
  'CRM_FOLLOWUP',
  'ESCALATION',
  // ── Clients ──
  'CLIENT_CREATED',
  'CLIENT_NOTE_ADDED',
  'CLIENT_HEALTH',
  'ONBOARDING',
  // ── Briefs ──
  'BRIEF_ASSIGNED',
  'BRIEF_STATUS_CHANGED',
  'BRIEF_REMINDER',
  // ── Espace dev et beta ──
  'DEV_ISSUE_ASSIGNED',
  'DEV_ISSUE_STATUS_CHANGED',
  'DEV_SUGGESTION_SUBMITTED',
  'DEV_SUGGESTION_STATUS_CHANGED',
  'BETA_BLOCKING_FEEDBACK',
  // ── Qualiopi ──
  'QUALIOPI_INDICATOR_UPDATED',
  'QUALIOPI_QUESTIONNAIRE_RECEIVED',
  'QUALIOPI_PROGRESS',
  'QUALIOPI_OVERDUE',
  // ── Ressources et accès ──
  'TOOL_ACCESS_GRANTED',
  'RESOURCE_REQUESTED',
  'RESOURCE_PUBLISHED',
  // ── Sécurité et administration ──
  'ADMIN_CREATED',
  'ADMIN_ROLE_CHANGED',
  'ADMIN_PERMISSIONS_CHANGED',
  'TWO_FACTOR_ENABLED',
  'TWO_FACTOR_DISABLED',
  'AGENT_TOKEN_CREATED',
  'AGENT_TOKEN_REVOKED',
  'SENSITIVE_ACTION_EXECUTED',
  'SECURITY_ALERT',
  // ── Système, rapports et automatisations ──
  'SYSTEM_ALERT',
  'AUTOMATION',
  'NEXTCLOUD_ARCHIVE',
  'ANALYTICS_REPORT',
  'WEEKLY_REPORT',
  'DAILY_DIGEST',
  // ── Webhooks sortants ──
  'WEBHOOK_ENDPOINT_DISABLED',
  'WEBHOOK_TEST',
] as const

export type NotificationTypeValue = (typeof NOTIFICATION_TYPE_VALUES)[number]
