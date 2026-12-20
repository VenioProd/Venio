import { automaticEmailsEnabled } from './automatic.js'
import { AsyncLocalStorage } from 'node:async_hooks'
import type { NotificationType } from '../../types/enums.js'
import mongoose from 'mongoose'
import { normalizeAccountEmail } from '../accountEmail.js'
import logger from '../logger.js'

/**
 * Point d'envoi unique des e-mails.
 *
 * Chaque fonction d'envoi exportée par lib/email est classée ici :
 *  - `notification` : l'e-mail double une notification d'un type donné. Il
 *    part seulement si le canal global est activé et que le destinataire n'a pas coupé le canal « Email » de ce
 *    type dans ses préférences. Une adresse sans compte n'a pas de préférence :
 *    l'e-mail part.
 *  - `transactional` : e-mail indispensable (sécurité du compte, accès,
 *    facture ou devis adressé au client, accusé de réception d'un formulaire
 *    public…). Il part toujours ; la raison est inscrite ici pour qu'on sache
 *    pourquoi il échappe aux préférences.
 *
 * lib/email/index.ts n'exporte que les versions passées par `routeEmail` : un
 * appelant ne peut plus contourner la préférence en important un gabarit
 * directement (test : email-dispatch.test.ts).
 */

export type TransactionalReason =
  /** Réinitialisation de mot de passe, changement d'adresse : sécurité du compte. */
  | 'account_security'
  /** Identifiants, invitation, activation, bienvenue : accès au compte. */
  | 'account_access'
  /** Facture, relance de facture, devis adressés au client. */
  | 'client_billing'
  /** Réponse à un formulaire public, sans compte associé. */
  | 'public_form'
  /** Rapport envoyé à des adresses choisies dans les réglages, sans compte forcément. */
  | 'configured_report'
  /** Test d'envoi déclenché par un opérateur. */
  | 'operator_test'

export type EmailPolicy =
  { kind: 'notification'; type: NotificationType } | { kind: 'transactional'; reason: TransactionalReason }

const notification = (type: NotificationType): EmailPolicy => ({ kind: 'notification', type })
const transactional = (reason: TransactionalReason): EmailPolicy => ({ kind: 'transactional', reason })

/** Classement de chaque fonction d'envoi (nom exporté par lib/email → politique). */
export const EMAIL_POLICIES = {
  // ── Toujours envoyés ──
  sendAdminCredentials: transactional('account_access'),
  sendWelcomeEmail: transactional('account_access'),
  sendClientActivationEmail: transactional('account_access'),
  sendPasswordResetEmail: transactional('account_security'),
  sendEmailChangedNotice: transactional('account_security'),
  sendEmailChangeConfirmation: transactional('account_security'),
  sendEmailChangeRequestedNotice: transactional('account_security'),
  sendTestEmail: transactional('operator_test'),
  sendInvoiceEmail: transactional('client_billing'),
  sendInvoiceReminderEmail: transactional('client_billing'),
  sendQuoteAvailableEmail: transactional('client_billing'),
  sendContactReceiptEmail: transactional('public_form'),
  sendArtoseraDevisEmail: transactional('public_form'),
  sendArtoseraProspectEmail: transactional('public_form'),
  sendScriptReportEmail: transactional('configured_report'),
  // ── Soumis aux préférences ──
  sendTaskAssignedEmail: notification('TASK_ASSIGNED'),
  sendTaskReminderEmail: notification('TASK_REMINDER'),
  sendBriefAssignedEmail: notification('BRIEF_ASSIGNED'),
  sendBriefReminderEmail: notification('BRIEF_REMINDER'),
  sendClientProjectUpdateEmail: notification('PROJECT_UPDATE'),
  sendProjectStatusEmail: notification('PROJECT_UPDATE'),
  sendProjectStartEmail: notification('PROJECT_UPDATE'),
  sendProjectCompleteEmail: notification('PROJECT_UPDATE'),
  sendDeliverableNotificationEmail: notification('DOCUMENT_ADDED'),
  sendInternalProjectAssignedEmail: notification('INTERNAL_MISSION_ASSIGNED'),
  sendInternalMissionAssignedEmail: notification('INTERNAL_MISSION_ASSIGNED'),
  sendStepReviewRequestEmail: notification('INTERNAL_MISSION_REVIEW_REQUESTED'),
  sendResourcePublishedEmail: notification('RESOURCE_PUBLISHED'),
  sendInternReportEmail: notification('INTERN_REPORT_SUBMITTED'),
  sendReportValidatedEmail: notification('INTERN_REPORT_UPDATED'),
  sendInternReportReminderEmail: notification('INTERN_REPORT_REMINDER'),
  sendWeeklyReportEmail: notification('WEEKLY_REPORT'),
  sendTicketReplyEmail: notification('TICKET_REPLY'),
  sendLeadAssignmentEmail: notification('CRM_LEAD_ASSIGNED'),
  sendColdLeadsReminderEmail: notification('CRM_FOLLOWUP'),
  sendOverdueActionsEmail: notification('CRM_FOLLOWUP'),
  sendProposalReminderEmail: notification('CRM_FOLLOWUP'),
  sendEscalationEmail: notification('ESCALATION'),
} as const satisfies Record<string, EmailPolicy>

export type EmailFunctionName = keyof typeof EMAIL_POLICIES

/** Résultat d'un e-mail de notification que la préférence du destinataire a retenu. */
export interface SkippedEmail {
  sent: false
  skipped: 'preference' | 'disabled'
  error?: string
}

export type EmailLanguage = 'fr' | 'en'

interface EmailContext {
  language: EmailLanguage
  policy: EmailPolicy
}

const emailContext = new AsyncLocalStorage<EmailContext>()

/**
 * Langue de l'e-mail en cours de rendu : celle du compte destinataire quand il
 * n'y en a qu'un, sinon le français. Lue par le gabarit commun (layout.ts).
 */
export function currentEmailLanguage(): EmailLanguage {
  return emailContext.getStore()?.language ?? 'fr'
}

/** Politique de l'e-mail en cours de rendu (pour la mention de pied de page). */
export function currentEmailPolicy(): EmailPolicy | undefined {
  return emailContext.getStore()?.policy
}

function recipientList(to: unknown): string[] {
  const list = Array.isArray(to) ? to : [to]
  return list.filter((value): value is string => typeof value === 'string' && value.trim() !== '')
}

interface RecipientAccount {
  email: string
  userId: string | null
  language: EmailLanguage | null
}

/**
 * Les modèles sont lus sur la connexion au moment de l'envoi, sans import
 * statique : lib/email reste importable seul (scripts, tests qui rechargent
 * les modules), et sans base connectée l'e-mail part sans attendre Mongo.
 */
function connectedModel(name: string): mongoose.Model<unknown> | null {
  if (mongoose.connection.readyState !== 1) return null
  return (mongoose.models[name] as mongoose.Model<unknown> | undefined) ?? null
}

async function resolveAccounts(addresses: string[]): Promise<RecipientAccount[]> {
  const normalized = addresses.map(normalizeAccountEmail)
  const User = connectedModel('User')
  const users = User
    ? ((await User.find({ email: { $in: normalized } })
        .select('_id email locale')
        .lean()) as unknown as Array<{ _id: unknown; email?: unknown; locale?: unknown }>)
    : []
  const byEmail = new Map(users.map((user) => [String(user.email), user]))
  return addresses.map((email, index) => {
    const user = byEmail.get(normalized[index]!)
    const locale = (user as { locale?: unknown } | undefined)?.locale
    return {
      email,
      userId: user ? String(user._id) : null,
      language: locale === 'en' || locale === 'fr' ? locale : null,
    }
  })
}

/**
 * Enveloppe une fonction d'envoi selon sa politique. Les e-mails de
 * notification ne partent qu'aux destinataires dont la préférence « Email » du
 * type est active ; s'il n'en reste aucun, l'envoi est sauté.
 */
export function routeEmail<A, R>(
  name: EmailFunctionName,
  send: (args: A) => Promise<R>,
): (args: A) => Promise<R | SkippedEmail> {
  const policy: EmailPolicy = EMAIL_POLICIES[name]
  return async (args: A) => {
    if (policy.kind === 'notification' && !automaticEmailsEnabled()) return { sent: false, skipped: 'disabled' }
    const to = (args as { to?: unknown } | null)?.to ?? (typeof args === 'string' ? args : undefined)
    const addresses = recipientList(to)
    let accounts: RecipientAccount[] = []
    try {
      accounts = addresses.length ? await resolveAccounts(addresses) : []
    } catch (err) {
      // Lecture des comptes impossible : on n'empêche pas l'e-mail (fail-open, comme shouldNotify).
      logger.warn({ data: { email: name, err: (err as Error).message } }, '[email] comptes destinataires illisibles')
    }

    let allowed = accounts
    if (policy.kind === 'notification' && accounts.some((account) => account.userId)) {
      // Chargé à la demande : seuls les e-mails de notification consultent les préférences.
      const { shouldNotify } = await import('../notificationPreferences.js')
      const verdicts = await Promise.all(
        accounts.map((account) =>
          account.userId ? shouldNotify(account.userId, policy.type, 'email') : Promise.resolve(true),
        ),
      )
      allowed = accounts.filter((_, index) => verdicts[index])
      if (!allowed.length) return { sent: false, skipped: 'preference' }
    }

    // Langue demandée par l'appelant quand l'adresse n'a pas (encore) de compte :
    // confirmation d'une nouvelle adresse, envoyée dans la langue du compte.
    const requested = (args as { language?: unknown } | null)?.language
    const fallback: EmailLanguage = requested === 'en' || requested === 'fr' ? requested : 'fr'
    const language: EmailLanguage = allowed.length === 1 ? (allowed[0]!.language ?? fallback) : fallback
    let nextArgs = args
    if (allowed.length !== accounts.length && Array.isArray(to)) {
      nextArgs = { ...(args as object), to: allowed.map((account) => account.email) } as A
    }
    return emailContext.run({ language, policy }, () => send(nextArgs))
  }
}
