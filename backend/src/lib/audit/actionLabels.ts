import type { AuditAction } from '../../types/enums.js'

// ─────────────────────────────────────────────────────────────
// Libellés français et familles des actions du journal d'audit.
// Le type Record<AuditAction, …> impose un libellé pour chaque action ;
// un test vérifie l'alignement avec l'énumération du modèle AuditLog.
// ─────────────────────────────────────────────────────────────

export type AuditFamily =
  'auth' | 'security' | 'tools' | 'accounting' | 'agent' | 'crm' | 'commercial' | 'projects' | 'webhooks' | 'system'

export const AUDIT_FAMILY_LABELS: Record<AuditFamily, string> = {
  auth: 'Connexion et compte',
  security: 'Sécurité et droits',
  tools: 'Coffre d’outils',
  accounting: 'Comptabilité et facturation',
  agent: 'API agent',
  crm: 'CRM et données personnelles',
  commercial: 'Commercial et devis',
  projects: 'Projets et demandes clients',
  webhooks: 'Webhooks sortants',
  system: 'Système',
}

export const AUDIT_ACTION_META: Record<AuditAction, { label: string; family: AuditFamily }> = {
  LOGIN_SUCCESS: { label: 'Connexion réussie', family: 'auth' },
  LOGIN_FAILED: { label: 'Connexion échouée', family: 'auth' },
  LOGOUT: { label: 'Déconnexion', family: 'auth' },
  PASSWORD_CHANGED: { label: 'Mot de passe modifié', family: 'auth' },
  EMAIL_CHANGED: { label: 'Adresse e-mail modifiée', family: 'auth' },
  EMAIL_CHANGE_REQUESTED: { label: 'Changement d’adresse e-mail demandé', family: 'auth' },
  PASSWORD_RESET: { label: 'Mot de passe réinitialisé', family: 'auth' },
  PROFILE_UPDATED: { label: 'Profil modifié', family: 'auth' },
  MOBILE_DEVICE_REVOKED: { label: 'Appareil mobile révoqué', family: 'auth' },
  MOBILE_REFRESH_REUSE: { label: 'Réutilisation d’un jeton mobile', family: 'security' },
  CRM_SETTINGS_UPDATED: { label: 'Réglages du CRM modifiés', family: 'crm' },
  COMPANY_SETTINGS_UPDATED: { label: 'Paramètres de l’agence et de la comptabilité modifiés', family: 'accounting' },
  NOTIFICATION_PREFERENCES_UPDATED: { label: 'Préférences de notification modifiées', family: 'auth' },
  AUTOMATION_SETTINGS_UPDATED: { label: 'Réglages d’une automatisation modifiés', family: 'system' },
  INTERN_SETTINGS_UPDATED: { label: 'Destinataires des rapports de stagiaires modifiés', family: 'system' },
  SESSION_REVOKED: { label: 'Session révoquée', family: 'auth' },

  IMPERSONATION_STARTED: { label: 'Connexion en tant qu’un autre compte', family: 'security' },
  BRUTE_FORCE_DETECTED: { label: 'Attaque par force brute détectée', family: 'security' },
  SUSPICIOUS_LOGIN: { label: 'Connexion suspecte', family: 'security' },
  PERMISSION_CHANGED: { label: 'Droits modifiés', family: 'security' },
  ACCOUNT_LOCKED: { label: 'Compte verrouillé', family: 'security' },
  ACCOUNT_UNLOCKED: { label: 'Compte déverrouillé', family: 'security' },
  MFA_ENABLED: { label: 'Double authentification activée', family: 'security' },
  MFA_DISABLED: { label: 'Double authentification désactivée', family: 'security' },
  MFA_STEP_UP: { label: 'Vérification renforcée (2FA)', family: 'security' },
  MFA_RECOVERY_CODE_USED: { label: 'Code de secours 2FA utilisé', family: 'security' },
  MFA_RECOVERY_CODES_REGENERATED: { label: 'Codes de secours 2FA régénérés', family: 'security' },
  MFA_RESET_BY_ADMIN: { label: '2FA réinitialisée par un administrateur', family: 'security' },
  SENSITIVE_ACTION_EXECUTED: { label: 'Action sensible exécutée', family: 'security' },

  TOOL_ACCESS_VIEWED: { label: 'Accès outil consulté', family: 'tools' },
  TOOL_ACCESS_CREATED: { label: 'Accès outil créé', family: 'tools' },
  TOOL_ACCESS_UPDATED: { label: 'Accès outil modifié', family: 'tools' },
  TOOL_ACCESS_DELETED: { label: 'Accès outil supprimé', family: 'tools' },

  BENEFICIARY_CREATE: { label: 'Bénéficiaire créé', family: 'accounting' },
  BENEFICIARY_UPDATE: { label: 'Bénéficiaire modifié', family: 'accounting' },
  BENEFICIARY_ARCHIVE: { label: 'Bénéficiaire archivé', family: 'accounting' },
  SHARE_TEMPLATE_CREATE: { label: 'Modèle de répartition créé', family: 'accounting' },
  SHARE_TEMPLATE_UPDATE: { label: 'Modèle de répartition modifié', family: 'accounting' },
  SHARE_TEMPLATE_DELETE: { label: 'Modèle de répartition supprimé', family: 'accounting' },
  PROJECT_FINANCE_SAVE: { label: 'Finances projet enregistrées', family: 'accounting' },
  PROJECT_FINANCE_INVOICES_GENERATE: { label: 'Factures d’échéancier générées', family: 'accounting' },
  BILLING_CREDIT_NOTE_CREATE: { label: 'Avoir créé', family: 'accounting' },
  PROJECT_PAYMENT_CREATE: { label: 'Encaissement enregistré', family: 'accounting' },
  PROJECT_REFUND_CREATE: { label: 'Remboursement enregistré', family: 'accounting' },
  SHARE_SETTLEMENT_CREATE: { label: 'Règlement de parts créé', family: 'accounting' },
  SHARE_SETTLEMENT_REVERSE: { label: 'Règlement de parts annulé', family: 'accounting' },
  PROJECT_COST_CREATE: { label: 'Coût projet ajouté', family: 'accounting' },
  ACCOUNTING_LINE_PROJECT_UPDATE: { label: 'Ligne comptable rattachée à un projet', family: 'accounting' },
  PROJECT_SUBSCRIPTION_INVOICES_GENERATE: { label: 'Factures d’abonnement générées', family: 'accounting' },
  PROJECT_SUBSCRIPTION_PERIOD_GENERATE: { label: 'Période d’abonnement générée', family: 'accounting' },
  SHARE_RULE_VERSION_CREATE: { label: 'Version de règle de partage créée', family: 'accounting' },
  ACCOUNTING_ENTRY_CREATE: { label: 'Écriture comptable créée', family: 'accounting' },
  ACCOUNTING_ENTRY_UPDATE: { label: 'Écriture comptable modifiée', family: 'accounting' },
  ACCOUNTING_ENTRY_VALIDATE: { label: 'Écriture comptable validée', family: 'accounting' },
  ACCOUNTING_ENTRY_LOCK: { label: 'Écriture comptable verrouillée', family: 'accounting' },
  ACCOUNTING_ENTRY_DELETE: { label: 'Écriture comptable supprimée', family: 'accounting' },
  ACCOUNTING_ENTRY_RESTORE: { label: 'Écriture comptable restaurée', family: 'accounting' },
  FISCAL_YEAR_CLOSE: { label: 'Exercice clôturé', family: 'accounting' },
  FISCAL_YEAR_REOPEN: { label: 'Exercice rouvert', family: 'accounting' },
  VAT_DECLARATION_CREATE: { label: 'Déclaration de TVA créée', family: 'accounting' },
  VAT_DECLARATION_SUBMIT: { label: 'Déclaration de TVA déposée', family: 'accounting' },
  VAT_DECLARATION_DELETE: { label: 'Déclaration de TVA supprimée', family: 'accounting' },
  FEC_EXPORT: { label: 'Export FEC', family: 'accounting' },
  LETTRAGE_APPLY: { label: 'Lettrage appliqué', family: 'accounting' },
  LETTRAGE_REMOVE: { label: 'Lettrage retiré', family: 'accounting' },
  CHART_OF_ACCOUNTS_SEED: { label: 'Plan comptable initialisé', family: 'accounting' },
  CHART_OF_ACCOUNTS_DEACTIVATE: { label: 'Compte comptable désactivé', family: 'accounting' },
  BILLING_TO_ENTRY: { label: 'Facture passée en écriture', family: 'accounting' },
  PAYMENT_TO_ENTRY: { label: 'Paiement passé en écriture', family: 'accounting' },
  EXTERNAL_SOURCE_CREATE: { label: 'Source externe créée', family: 'accounting' },
  EXTERNAL_SOURCE_UPDATE: { label: 'Source externe modifiée', family: 'accounting' },
  EXTERNAL_SOURCE_DELETE: { label: 'Source externe supprimée', family: 'accounting' },
  EXTERNAL_SOURCE_ROTATE: { label: 'Secret de source externe renouvelé', family: 'accounting' },

  AGENT_TOKEN_CREATE: { label: 'Jeton agent créé', family: 'agent' },
  AGENT_TOKEN_UPDATE: { label: 'Jeton agent modifié', family: 'agent' },
  AGENT_TOKEN_REVOKE: { label: 'Jeton agent révoqué', family: 'agent' },
  AGENT_AUTH_SUCCESS: { label: 'Authentification agent réussie', family: 'agent' },
  AGENT_AUTH_FAIL: { label: 'Authentification agent refusée', family: 'agent' },
  AGENT_API_MUTATION: { label: 'Modification par un agent', family: 'agent' },

  ARROW_PILOTAGE_UPDATE: { label: 'Pilotage Arrow modifié', family: 'projects' },
  QUOTE_PROPOSAL_VIEWED: { label: 'Proposition commerciale consultée', family: 'commercial' },
  QUOTE_PROPOSAL_SIGNED: { label: 'Proposition commerciale signée', family: 'commercial' },
  QUOTE_PROPOSAL_EXPIRED: { label: 'Proposition commerciale expirée', family: 'commercial' },
  EXTERNAL_SALES_REASSIGN: { label: 'Commercial externe réaffecté', family: 'commercial' },
  EXTERNAL_SALES_COMMISSIONS_PAID: { label: 'Commissions commerciales payées', family: 'commercial' },

  CHANGE_REQUEST_CREATED: { label: 'Demande client créée', family: 'projects' },
  CHANGE_REQUEST_QUALIFIED: { label: 'Demande client qualifiée', family: 'projects' },
  CHANGE_REQUEST_REFUSED: { label: 'Demande client refusée', family: 'projects' },
  CHANGE_REQUEST_PLANNED: { label: 'Demande client planifiée', family: 'projects' },
  CHANGE_REQUEST_STATUS_CHANGED: { label: 'Statut de demande client modifié', family: 'projects' },
  PROJECT_SHEET_CREATE: { label: 'Fiche projet créée', family: 'projects' },
  PROJECT_SHEET_UPDATE: { label: 'Fiche projet modifiée', family: 'projects' },
  PROJECT_SHEET_DEMO_ACCESS_CREATE: { label: 'Accès de démo créé', family: 'projects' },
  PROJECT_SHEET_DEMO_ACCESS_UPDATE: { label: 'Accès de démo modifié', family: 'projects' },
  PROJECT_SHEET_DEMO_ACCESS_DELETE: { label: 'Accès de démo supprimé', family: 'projects' },
  PROJECT_SHEET_DEMO_ACCESS_REVEAL: { label: 'Accès de démo révélé', family: 'projects' },
  DEV_PROJECT_ARCHIVED: { label: 'Projet dev archivé', family: 'projects' },
  DEV_PROJECT_RESTORED: { label: 'Projet dev restauré', family: 'projects' },

  WEBHOOK_ENDPOINT_CREATE: { label: 'Endpoint webhook créé', family: 'webhooks' },
  WEBHOOK_ENDPOINT_UPDATE: { label: 'Endpoint webhook modifié', family: 'webhooks' },
  WEBHOOK_ENDPOINT_DELETE: { label: 'Endpoint webhook supprimé', family: 'webhooks' },
  WEBHOOK_ENDPOINT_ROTATE: { label: 'Secret webhook renouvelé', family: 'webhooks' },
  WEBHOOK_TEST_SENT: { label: 'Webhook de test envoyé', family: 'webhooks' },
  WEBHOOK_DELIVERY_REPLAY: { label: 'Livraison webhook rejouée', family: 'webhooks' },

  CRM_LEADS_EXPORT: { label: 'Export des leads', family: 'crm' },
  CRM_LEAD_PERSONAL_DATA_EXPORT: { label: 'Export des données personnelles d’un lead', family: 'crm' },
  CRM_LEAD_ANONYMIZE: { label: 'Lead anonymisé', family: 'crm' },
  CLIENT_PERSONAL_DATA_EXPORT: { label: 'Export des données personnelles d’un client', family: 'crm' },
  CLIENT_ANONYMIZE: { label: 'Client anonymisé (effacement RGPD)', family: 'crm' },
  CRM_LEAD_UNSUBSCRIBE: { label: 'Lead désabonné', family: 'crm' },
  PROSPECTING_EMAILS_APPROVE: { label: 'E-mails de prospection approuvés', family: 'crm' },
  CRM_SUPPRESSION_ADD: { label: 'Ajout à la liste d’opposition', family: 'crm' },
  CRM_SUPPRESSION_REMOVE: { label: 'Retrait de la liste d’opposition', family: 'crm' },

  AUDIT_LOG_EXPORT: { label: 'Export du journal d’audit', family: 'system' },
}

export interface AuditActionOption {
  value: AuditAction
  label: string
  family: AuditFamily
  familyLabel: string
}

/** Actions journalisées dans l'ordre de l'énumération du modèle, avec libellé et famille. */
export function auditActionOptions(enumValues: readonly string[]): AuditActionOption[] {
  return enumValues.map((value) => {
    const meta = AUDIT_ACTION_META[value as AuditAction] ?? { label: value, family: 'system' as const }
    return {
      value: value as AuditAction,
      label: meta.label,
      family: meta.family,
      familyLabel: AUDIT_FAMILY_LABELS[meta.family],
    }
  })
}

export function auditActionLabel(action: string): string {
  return AUDIT_ACTION_META[action as AuditAction]?.label ?? action
}
