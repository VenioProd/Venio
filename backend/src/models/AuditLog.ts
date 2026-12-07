import mongoose from 'mongoose'
import type { IAuditLog } from '../types/models/index.js'

const auditLogSchema = new mongoose.Schema<IAuditLog>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    email: { type: String, default: '' },
    action: {
      type: String,
      required: true,
      enum: [
        'LOGIN_SUCCESS',
        'LOGIN_FAILED',
        'LOGOUT',
        'IMPERSONATION_STARTED',
        'PASSWORD_CHANGED',
        'EMAIL_CHANGED',
        'PASSWORD_RESET',
        'PROFILE_UPDATED',
        'TOOL_ACCESS_VIEWED',
        'TOOL_ACCESS_CREATED',
        'TOOL_ACCESS_UPDATED',
        'TOOL_ACCESS_DELETED',
        'BRUTE_FORCE_DETECTED',
        'SUSPICIOUS_LOGIN',
        'PERMISSION_CHANGED',
        'ACCOUNT_LOCKED',
        'ACCOUNT_UNLOCKED',
        'MFA_ENABLED',
        'MFA_DISABLED',
        'MFA_STEP_UP',
        'MFA_RECOVERY_CODE_USED',
        // ── auth (VENIO-116/117) ──
        'MFA_RECOVERY_CODES_REGENERATED',
        'MFA_RESET_BY_ADMIN',
        // ── App native ──
        'MOBILE_DEVICE_REVOKED',
        'MOBILE_REFRESH_REUSE',
        // ── Comptabilité ──
        'BENEFICIARY_CREATE',
        'BENEFICIARY_UPDATE',
        'BENEFICIARY_ARCHIVE',
        'SHARE_TEMPLATE_CREATE',
        'SHARE_TEMPLATE_UPDATE',
        'SHARE_TEMPLATE_DELETE',
        'PROJECT_FINANCE_SAVE',
        'PROJECT_FINANCE_INVOICES_GENERATE',
        'BILLING_CREDIT_NOTE_CREATE',
        'PROJECT_PAYMENT_CREATE',
        'PROJECT_REFUND_CREATE',
        'SHARE_SETTLEMENT_CREATE',
        'SHARE_SETTLEMENT_REVERSE',
        'PROJECT_COST_CREATE',
        'ACCOUNTING_LINE_PROJECT_UPDATE',
        'PROJECT_SUBSCRIPTION_INVOICES_GENERATE',
        'PROJECT_SUBSCRIPTION_PERIOD_GENERATE',
        'SHARE_RULE_VERSION_CREATE',
        'ACCOUNTING_ENTRY_CREATE',
        'ACCOUNTING_ENTRY_UPDATE',
        'ACCOUNTING_ENTRY_VALIDATE',
        'ACCOUNTING_ENTRY_LOCK',
        'ACCOUNTING_ENTRY_DELETE',
        'ACCOUNTING_ENTRY_RESTORE',
        'FISCAL_YEAR_CLOSE',
        'FISCAL_YEAR_REOPEN',
        'VAT_DECLARATION_CREATE',
        'VAT_DECLARATION_SUBMIT',
        'VAT_DECLARATION_DELETE',
        'FEC_EXPORT',
        'LETTRAGE_APPLY',
        'LETTRAGE_REMOVE',
        'CHART_OF_ACCOUNTS_SEED',
        'CHART_OF_ACCOUNTS_DEACTIVATE',
        'BILLING_TO_ENTRY',
        'PAYMENT_TO_ENTRY',
        'EXTERNAL_SOURCE_CREATE',
        'EXTERNAL_SOURCE_UPDATE',
        'EXTERNAL_SOURCE_DELETE',
        'EXTERNAL_SOURCE_ROTATE',
        // ── API Agent ──
        'AGENT_TOKEN_CREATE',
        'AGENT_TOKEN_UPDATE',
        'AGENT_TOKEN_REVOKE',
        'AGENT_AUTH_SUCCESS',
        'AGENT_AUTH_FAIL',
        'AGENT_API_MUTATION',
        'SENSITIVE_ACTION_EXECUTED',
        // ── Pilotage ──
        'ARROW_PILOTAGE_UPDATE',
        // ── Propositions commerciales ──
        'QUOTE_PROPOSAL_VIEWED',
        'QUOTE_PROPOSAL_SIGNED',
        'QUOTE_PROPOSAL_EXPIRED',
        // ── Demandes de changement client ──
        'CHANGE_REQUEST_CREATED',
        'CHANGE_REQUEST_QUALIFIED',
        'CHANGE_REQUEST_REFUSED',
        'CHANGE_REQUEST_PLANNED',
        'CHANGE_REQUEST_STATUS_CHANGED',
        // ── Webhooks sortants ──
        'WEBHOOK_ENDPOINT_CREATE',
        'WEBHOOK_ENDPOINT_UPDATE',
        'WEBHOOK_ENDPOINT_DELETE',
        'WEBHOOK_ENDPOINT_ROTATE',
        'WEBHOOK_TEST_SENT',
        'WEBHOOK_DELIVERY_REPLAY',
        // ── Commerciaux externes ──
        'EXTERNAL_SALES_REASSIGN',
        'EXTERNAL_SALES_COMMISSIONS_PAID',
        // ── CRM : données personnelles (chantier 3D) ──
        'CRM_LEADS_EXPORT',
        'CRM_LEAD_PERSONAL_DATA_EXPORT',
        'CRM_LEAD_ANONYMIZE',
        'CRM_LEAD_UNSUBSCRIBE',
        'CRM_SUPPRESSION_ADD',
        'CRM_SUPPRESSION_REMOVE',
        // ── Fiches projets ──
        'PROJECT_SHEET_CREATE',
        'PROJECT_SHEET_UPDATE',
        'PROJECT_SHEET_DEMO_ACCESS_CREATE',
        'PROJECT_SHEET_DEMO_ACCESS_UPDATE',
        'PROJECT_SHEET_DEMO_ACCESS_DELETE',
        'PROJECT_SHEET_DEMO_ACCESS_REVEAL',
        // ── Dev Tracker : archivage des projets ──
        'DEV_PROJECT_ARCHIVED',
        'DEV_PROJECT_RESTORED',
        // ── Journal d'audit ──
        'AUDIT_LOG_EXPORT',
      ],
    },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
)

auditLogSchema.index({ userId: 1, createdAt: -1 })
auditLogSchema.index({ action: 1, createdAt: -1 })
auditLogSchema.index({ createdAt: -1 })
auditLogSchema.index({ 'metadata.tokenId': 1, createdAt: -1 })

export default mongoose.model<IAuditLog>('AuditLog', auditLogSchema)
