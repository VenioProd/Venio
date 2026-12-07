// Point d'entrée des e-mails : `import { sendWelcomeEmail } from '../../lib/email.js'`.
//
// Chaque fonction d'envoi passe par `routeEmail` (./notificationEmail.ts), qui
// la classe « transactionnelle » (toujours envoyée) ou « notification »
// (soumise à la préférence Email du destinataire). N'importez pas les gabarits
// de ./templates directement : vous contourneriez la préférence.

import { routeEmail } from './notificationEmail.js'
import * as auth from './templates/auth.js'
import * as billing from './templates/billing.js'
import * as project from './templates/project.js'
import * as task from './templates/task.js'
import * as brief from './templates/brief.js'
import * as crm from './templates/crm.js'
import * as report from './templates/report.js'
import * as ticket from './templates/ticket.js'
import * as contact from './templates/contact.js'
import * as artosera from './templates/artosera.js'

// ── Transactionnels : toujours envoyés ──
export const sendAdminCredentials = routeEmail('sendAdminCredentials', auth.sendAdminCredentials)
export const sendEmailChangedNotice = routeEmail('sendEmailChangedNotice', auth.sendEmailChangedNotice)
export const sendEmailChangeConfirmation = routeEmail('sendEmailChangeConfirmation', auth.sendEmailChangeConfirmation)
export const sendEmailChangeRequestedNotice = routeEmail(
  'sendEmailChangeRequestedNotice',
  auth.sendEmailChangeRequestedNotice,
)
export const sendTestEmail = routeEmail('sendTestEmail', auth.sendTestEmail)
export const sendPasswordResetEmail = routeEmail('sendPasswordResetEmail', auth.sendPasswordResetEmail)
export const sendWelcomeEmail = routeEmail('sendWelcomeEmail', auth.sendWelcomeEmail)
export const sendClientActivationEmail = routeEmail('sendClientActivationEmail', auth.sendClientActivationEmail)
export const sendInvoiceEmail = routeEmail('sendInvoiceEmail', billing.sendInvoiceEmail)
export const sendInvoiceReminderEmail = routeEmail('sendInvoiceReminderEmail', billing.sendInvoiceReminderEmail)
export const sendQuoteAvailableEmail = routeEmail('sendQuoteAvailableEmail', billing.sendQuoteAvailableEmail)
export const sendContactReceiptEmail = routeEmail('sendContactReceiptEmail', contact.sendContactReceiptEmail)
export const sendArtoseraDevisEmail = routeEmail('sendArtoseraDevisEmail', artosera.sendArtoseraDevisEmail)
export const artoseraDevisBcc = artosera.artoseraDevisBcc

// ── Notifications : soumises à la préférence « Email » du destinataire ──
export const sendClientProjectUpdateEmail = routeEmail(
  'sendClientProjectUpdateEmail',
  project.sendClientProjectUpdateEmail,
)
export const sendProjectStatusEmail = routeEmail('sendProjectStatusEmail', project.sendProjectStatusEmail)
export const sendProjectStartEmail = routeEmail('sendProjectStartEmail', project.sendProjectStartEmail)
export const sendProjectCompleteEmail = routeEmail('sendProjectCompleteEmail', project.sendProjectCompleteEmail)
export const sendDeliverableNotificationEmail = routeEmail(
  'sendDeliverableNotificationEmail',
  project.sendDeliverableNotificationEmail,
)
export const sendInternalProjectAssignedEmail = routeEmail(
  'sendInternalProjectAssignedEmail',
  project.sendInternalProjectAssignedEmail,
)
export const sendInternalMissionAssignedEmail = routeEmail(
  'sendInternalMissionAssignedEmail',
  project.sendInternalMissionAssignedEmail,
)
export const sendStepReviewRequestEmail = routeEmail('sendStepReviewRequestEmail', project.sendStepReviewRequestEmail)
export const sendResourcePublishedEmail = routeEmail('sendResourcePublishedEmail', project.sendResourcePublishedEmail)
export const sendTaskAssignedEmail = routeEmail('sendTaskAssignedEmail', task.sendTaskAssignedEmail)
export const sendTaskReminderEmail = routeEmail('sendTaskReminderEmail', task.sendTaskReminderEmail)
export const sendBriefAssignedEmail = routeEmail('sendBriefAssignedEmail', brief.sendBriefAssignedEmail)
export const sendBriefReminderEmail = routeEmail('sendBriefReminderEmail', brief.sendBriefReminderEmail)
export const sendLeadAssignmentEmail = routeEmail('sendLeadAssignmentEmail', crm.sendLeadAssignmentEmail)
export const sendColdLeadsReminderEmail = routeEmail('sendColdLeadsReminderEmail', crm.sendColdLeadsReminderEmail)
export const sendOverdueActionsEmail = routeEmail('sendOverdueActionsEmail', crm.sendOverdueActionsEmail)
export const sendEscalationEmail = routeEmail('sendEscalationEmail', crm.sendEscalationEmail)
export const sendProposalReminderEmail = routeEmail('sendProposalReminderEmail', crm.sendProposalReminderEmail)
export const sendWeeklyReportEmail = routeEmail('sendWeeklyReportEmail', report.sendWeeklyReportEmail)
export const sendInternReportEmail = routeEmail('sendInternReportEmail', report.sendInternReportEmail)
export const sendReportValidatedEmail = routeEmail('sendReportValidatedEmail', report.sendReportValidatedEmail)
export const sendInternReportReminderEmail = routeEmail(
  'sendInternReportReminderEmail',
  report.sendInternReportReminderEmail,
)
export const sendTicketReplyEmail = routeEmail('sendTicketReplyEmail', ticket.sendTicketReplyEmail)

export type { SkippedEmail } from './notificationEmail.js'
