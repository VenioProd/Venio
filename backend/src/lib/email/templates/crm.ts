import { appUrl, APP_PATHS } from '../../appUrls.js'
import { getTransporter, escapeHtml } from '../transport.js'
import type { EmailResult } from '../transport.js'
import {
  colon,
  daysLabel,
  formatEmailAmount,
  formatEmailDate,
  greeting,
  greetingHtml,
  pick,
  signature,
  signatureHtml,
  t,
} from '../i18n.js'

interface LeadAssignmentLead {
  company: string
  contactName?: string
  contactEmail?: string
  contactPhone?: string
  source?: string
  priority?: string
  budget?: number | null
}

/** Libellés des priorités de lead (valeurs du modèle Lead). */
function leadPriorityLabel(priority: string | undefined): string {
  const labels = pick<Record<string, string>>({
    fr: { URGENTE: 'Urgente', HAUTE: 'Haute', NORMALE: 'Normale', BASSE: 'Basse' },
    en: { URGENTE: 'Urgent', HAUTE: 'High', NORMALE: 'Normal', BASSE: 'Low' },
  })
  const value = priority || 'NORMALE'
  return labels[value] || value
}

/** Libellés des statuts de lead (valeurs du modèle Lead). */
function leadStatusLabel(status: string): string {
  const labels = pick<Record<string, string>>({
    fr: {
      LEAD: 'Lead',
      QUALIFIED: 'Qualifié',
      CONTACTED: 'Contacté',
      DEMO: 'Démo',
      PROPOSAL: 'Proposition',
      WON: 'Gagné',
      LOST: 'Perdu',
    },
    en: {
      LEAD: 'Lead',
      QUALIFIED: 'Qualified',
      CONTACTED: 'Contacted',
      DEMO: 'Demo',
      PROPOSAL: 'Proposal',
      WON: 'Won',
      LOST: 'Lost',
    },
  })
  return labels[status] || status
}

const notProvided = () => t('Non renseigné', 'Not provided')

/** « (n) lead(s) » accordé selon la langue. */
function countLabel(count: number, fr: [string, string], en: [string, string]): string {
  return t(`${count} ${count > 1 ? fr[1] : fr[0]}`, `${count} ${count === 1 ? en[0] : en[1]}`)
}

/**
 * Envoie un email de notification d'assignation de lead au commercial.
 */
export async function sendLeadAssignmentEmail({
  to,
  assigneeName,
  lead,
}: {
  to: string
  assigneeName: string
  lead: LeadAssignmentLead
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())

  const budgetStr = lead.budget != null ? formatEmailAmount(lead.budget) : notProvided()
  const rows: Array<[string, string]> = [
    [t('Entreprise', 'Company'), lead.company],
    [t('Contact', 'Contact'), lead.contactName || notProvided()],
    [t('E-mail', 'Email'), lead.contactEmail || notProvided()],
    [t('Téléphone', 'Phone'), lead.contactPhone || notProvided()],
    [t('Source', 'Source'), lead.source || t('Non renseignée', 'Not provided')],
    [t('Priorité', 'Priority'), leadPriorityLabel(lead.priority)],
    [t('Budget', 'Budget'), budgetStr],
  ]
  const cell = (value: string, index: number) => {
    if (index === 0) return `<strong>${escapeHtml(value)}</strong>`
    if (index === 2 && lead.contactEmail) {
      return `<a href="mailto:${escapeHtml(lead.contactEmail)}">${escapeHtml(lead.contactEmail)}</a>`
    }
    return escapeHtml(value)
  }

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Nouveau lead assigné : ${lead.company}`,
        `[${appName}] New lead assigned: ${lead.company}`,
      ),
      text: [
        greeting(assigneeName),
        '',
        t(`Un nouveau lead vous a été assigné sur ${appName}.`, `A new lead has been assigned to you on ${appName}.`),
        '',
        t('Détails du lead :', 'Lead details:'),
        ...rows.map(([label, value]) => `  ${label}${colon()} ${value}`),
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(assigneeName)}</p>`,
        t(
          `<p>Un nouveau lead vous a été assigné sur <strong>${escapeHtml(appName)}</strong>.</p>`,
          `<p>A new lead has been assigned to you on <strong>${escapeHtml(appName)}</strong>.</p>`,
        ),
        `<p><strong>${t('Détails du lead :', 'Lead details:')}</strong></p>`,
        '<table style="border-collapse: collapse; margin: 16px 0;">',
        ...rows.map(
          ([label, value], index) =>
            `<tr><td style="padding: 4px 12px 4px 0; color: #666;">${escapeHtml(label)}</td><td style="padding: 4px 0;">${cell(value, index)}</td></tr>`,
        ),
        '</table>',
        `<p><a href="${escapeHtml(crmUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${t('Accéder au CRM', 'Open the CRM')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

interface ColdLeadItem {
  company: string
  contactName: string
  daysSinceContact: number | null
}

/**
 * Envoie un email de rappel pour les leads froids (sans contact depuis X jours).
 */
export async function sendColdLeadsReminderEmail({
  to,
  assigneeName,
  leads,
}: {
  to: string
  assigneeName: string
  leads: ColdLeadItem[]
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())
  const dayShort = t('j', 'd')

  const leadsList = leads
    .map((l) =>
      t(
        `- ${l.company} (${l.contactName || 'Contact non renseigné'}) — ${l.daysSinceContact} jours sans contact`,
        `- ${l.company} (${l.contactName || 'No contact name'}) — ${l.daysSinceContact} days without contact`,
      ),
    )
    .join('\n')
  const leadsHtml = leads
    .map(
      (l) =>
        `<tr><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(l.company)}</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(l.contactName || notProvided())}</td><td style="padding: 8px; border-bottom: 1px solid #eee; color: #f59e0b; font-weight: 600;">${l.daysSinceContact}${dayShort}</td></tr>`,
    )
    .join('')
  const count = countLabel(leads.length, ['lead froid', 'leads froids'], ['cold lead', 'cold leads'])
  const countWithout = countLabel(leads.length, ['lead', 'leads'], ['lead', 'leads'])

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] ${count} ${leads.length > 1 ? 'nécessitent' : 'nécessite'} votre attention`,
        `[${appName}] ${count} ${leads.length === 1 ? 'needs' : 'need'} your attention`,
      ),
      text: [
        greeting(assigneeName),
        '',
        t(`Vous avez ${countWithout} sans contact récent :`, `You have ${countWithout} with no recent contact:`),
        '',
        leadsList,
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(assigneeName)}</p>`,
        t(
          `<p>Vous avez <strong>${countWithout}</strong> sans contact récent :</p>`,
          `<p>You have <strong>${countWithout}</strong> with no recent contact:</p>`,
        ),
        '<table style="width: 100%; border-collapse: collapse; margin: 16px 0;">',
        `<tr style="background: #f3f4f6;"><th style="padding: 8px; text-align: left;">${t('Entreprise', 'Company')}</th><th style="padding: 8px; text-align: left;">${t('Contact', 'Contact')}</th><th style="padding: 8px; text-align: left;">${t('Inactif', 'Inactive')}</th></tr>`,
        leadsHtml,
        '</table>',
        `<p><a href="${escapeHtml(crmUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${t('Accéder au CRM', 'Open the CRM')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

interface OverdueLeadItem {
  company: string
  contactName: string
  nextActionAt: Date | string
  daysOverdue: number
}

/**
 * Envoie un email récapitulatif des actions en retard.
 */
export async function sendOverdueActionsEmail({
  to,
  assigneeName,
  leads,
}: {
  to: string
  assigneeName: string
  leads: OverdueLeadItem[]
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())
  const dayShort = t('j', 'd')

  const leadsList = leads
    .map((l) => {
      const date = formatEmailDate(l.nextActionAt)
      return t(
        `- ${l.company} — action prévue le ${date} (${l.daysOverdue} j de retard)`,
        `- ${l.company} — action planned for ${date} (${l.daysOverdue} d overdue)`,
      )
    })
    .join('\n')
  const leadsHtml = leads
    .map(
      (l) =>
        `<tr><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(l.company)}</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(formatEmailDate(l.nextActionAt))}</td><td style="padding: 8px; border-bottom: 1px solid #eee; color: #ef4444; font-weight: 600;">${l.daysOverdue}${dayShort}</td></tr>`,
    )
    .join('')
  const count = countLabel(leads.length, ['action', 'actions'], ['action', 'actions'])

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] ${count} en retard sur vos leads`, `[${appName}] ${count} overdue on your leads`),
      text: [
        greeting(assigneeName),
        '',
        t(`Vous avez ${count} en retard :`, `You have ${count} overdue:`),
        '',
        leadsList,
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(assigneeName)}</p>`,
        t(
          `<p>Vous avez <strong>${count}</strong> en retard :</p>`,
          `<p>You have <strong>${count}</strong> overdue:</p>`,
        ),
        '<table style="width: 100%; border-collapse: collapse; margin: 16px 0;">',
        `<tr style="background: #f3f4f6;"><th style="padding: 8px; text-align: left;">${t('Entreprise', 'Company')}</th><th style="padding: 8px; text-align: left;">${t('Date prévue', 'Planned date')}</th><th style="padding: 8px; text-align: left;">${t('Retard', 'Overdue')}</th></tr>`,
        leadsHtml,
        '</table>',
        `<p><a href="${escapeHtml(crmUrl)}" style="display: inline-block; padding: 10px 20px; background: #ef4444; color: white; text-decoration: none; border-radius: 6px;">${t('Voir les actions en retard', 'View overdue actions')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

interface EscalationLead {
  company: string
  contactName?: string
  status: string
  priority: string
}

/**
 * Envoie un email d'escalade au manager.
 */
export async function sendEscalationEmail({
  to,
  managerName,
  lead,
  assigneeName,
  daysSinceAssignment,
}: {
  to: string
  managerName: string
  lead: EscalationLead
  assigneeName: string
  daysSinceAssignment: number
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())
  const days = daysLabel(daysSinceAssignment)
  const details: Array<[string, string]> = [
    [t('Entreprise', 'Company'), lead.company],
    [t('Contact', 'Contact'), lead.contactName || notProvided()],
    [t('Statut', 'Status'), leadStatusLabel(lead.status)],
    [t('Priorité', 'Priority'), leadPriorityLabel(lead.priority)],
  ]

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Escalade : lead inactif depuis ${days}`,
        `[${appName}] Escalation: lead inactive for ${days}`,
      ),
      text: [
        greeting(managerName),
        '',
        t(
          `Le lead « ${lead.company} » assigné à ${assigneeName} n'a pas eu d'activité depuis ${days}.`,
          `The lead "${lead.company}" assigned to ${assigneeName} has had no activity for ${days}.`,
        ),
        '',
        t('Détails du lead :', 'Lead details:'),
        ...details.map(([label, value]) => `- ${label}${colon()} ${value}`),
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(managerName)}</p>`,
        t(
          `<p>Le lead <strong>« ${escapeHtml(lead.company)} »</strong> assigné à <strong>${escapeHtml(assigneeName)}</strong> n'a pas eu d'activité depuis <strong>${days}</strong>.</p>`,
          `<p>The lead <strong>"${escapeHtml(lead.company)}"</strong> assigned to <strong>${escapeHtml(assigneeName)}</strong> has had no activity for <strong>${days}</strong>.</p>`,
        ),
        `<p><strong>${t('Détails du lead :', 'Lead details:')}</strong></p>`,
        '<ul>',
        ...details.map(([label, value]) => `<li>${escapeHtml(label)}${colon()} ${escapeHtml(value)}</li>`),
        '</ul>',
        `<p><a href="${escapeHtml(crmUrl)}" style="display: inline-block; padding: 10px 20px; background: #f59e0b; color: white; text-decoration: none; border-radius: 6px;">${t('Accéder au CRM', 'Open the CRM')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

interface ProposalReminderLead {
  company: string
}

/**
 * Envoie un email de rappel avant expiration de proposition.
 */
export async function sendProposalReminderEmail({
  to,
  assigneeName,
  lead,
  daysInProposal,
}: {
  to: string
  assigneeName: string
  lead: ProposalReminderLead
  daysInProposal: number | null
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())
  const days = daysLabel(daysInProposal ?? 0)
  const status = leadStatusLabel('PROPOSAL')
  const followUp = t(
    "Pensez à relancer ce prospect pour ne pas perdre l'opportunité.",
    "Remember to follow up with this prospect so you don't lose the opportunity.",
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Rappel : proposition en attente depuis ${days}`,
        `[${appName}] Reminder: proposal pending for ${days}`,
      ),
      text: [
        greeting(assigneeName),
        '',
        t(
          `Le lead « ${lead.company} » est au statut ${status} depuis ${days}.`,
          `The lead "${lead.company}" has been at the ${status} stage for ${days}.`,
        ),
        '',
        followUp,
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(assigneeName)}</p>`,
        t(
          `<p>Le lead <strong>« ${escapeHtml(lead.company)} »</strong> est au statut <strong>${status}</strong> depuis <strong>${days}</strong>.</p>`,
          `<p>The lead <strong>"${escapeHtml(lead.company)}"</strong> has been at the <strong>${status}</strong> stage for <strong>${days}</strong>.</p>`,
        ),
        `<p>${followUp}</p>`,
        `<p><a href="${escapeHtml(crmUrl)}" style="display: inline-block; padding: 10px 20px; background: #f97316; color: white; text-decoration: none; border-radius: 6px;">${t('Voir la proposition', 'View the proposal')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
