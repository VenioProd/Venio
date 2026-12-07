import { getTransporter, escapeHtml, getAdminBaseUrl } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { greeting, greetingHtml, pick, signature, signatureHtml, t } from '../i18n.js'

/**
 * Envoie un email de notification d'attribution de brief de mission.
 */
export async function sendBriefAssignedEmail({
  to,
  destinataireName,
  briefTitle,
  projectName,
  priority,
  deadline,
  assignedBy,
}: {
  to: string
  destinataireName: string
  briefTitle: string
  projectName: string
  priority: string
  deadline: string
  assignedBy: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const gestionUrl = `${baseUrl}/gestion`

  const priorityLabels = pick<Record<string, string>>({
    fr: { P1: 'Urgente', P2: 'Normale', P3: 'Basse' },
    en: { P1: 'Urgent', P2: 'Normal', P3: 'Low' },
  })
  const priorityLabel = priorityLabels[priority] || priority
  const labels = {
    brief: t('Brief', 'Brief'),
    project: t('Projet', 'Project'),
    priority: t('Priorité', 'Priority'),
    deadline: t('Échéance', 'Deadline'),
  }
  const row = (label: string, value: string) =>
    `<tr><td style="padding: 4px 12px 4px 0; color: #666;">${escapeHtml(label)}</td><td style="padding: 4px 0; font-weight: 500;">${escapeHtml(value)}</td></tr>`
  const sep = t(' : ', ': ')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Brief de mission : ${briefTitle}`, `[${appName}] Mission brief: ${briefTitle}`),
      text: [
        greeting(destinataireName),
        '',
        t(
          `${assignedBy} vous a attribué un nouveau brief de mission :`,
          `${assignedBy} has assigned you a new mission brief:`,
        ),
        '',
        `  ${labels.brief}${sep}${briefTitle}`,
        `  ${labels.project}${sep}${projectName}`,
        `  ${labels.priority}${sep}${priorityLabel}`,
        `  ${labels.deadline}${sep}${deadline}`,
        '',
        t(`Voir vos briefs : ${gestionUrl}`, `View your briefs: ${gestionUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(destinataireName)}</p>`,
        t(
          `<p><strong>${escapeHtml(assignedBy)}</strong> vous a attribué un nouveau brief de mission :</p>`,
          `<p><strong>${escapeHtml(assignedBy)}</strong> has assigned you a new mission brief:</p>`,
        ),
        `<div style="margin: 16px 0; padding: 16px; background: #f8fafc; border-left: 4px solid #0ea5e9; border-radius: 4px;">`,
        `<p style="margin: 0 0 8px; font-weight: 600; font-size: 16px;">${escapeHtml(briefTitle)}</p>`,
        `<table style="border-collapse: collapse; font-size: 14px;">`,
        row(labels.project, projectName),
        row(labels.priority, priorityLabel),
        row(labels.deadline, deadline),
        `</table>`,
        `</div>`,
        `<p><a href="${escapeHtml(gestionUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${t('Voir mes briefs', 'View my briefs')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de rappel d'échéance de brief de mission.
 */
export async function sendBriefReminderEmail({
  to,
  name,
  briefTitle,
  deadline,
}: {
  to: string
  name: string
  briefTitle: string
  deadline: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const finalize = t(
    'Pensez à finaliser vos livrables avant la date limite.',
    'Remember to finalise your deliverables before the deadline.',
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Rappel : brief « ${briefTitle} », échéance le ${deadline}`,
        `[${appName}] Reminder: brief "${briefTitle}" due on ${deadline}`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Le brief de mission « ${briefTitle} » arrive à échéance le ${deadline}.`,
          `The mission brief "${briefTitle}" is due on ${deadline}.`,
        ),
        '',
        finalize,
        '',
        t(`Accéder à la gestion : ${baseUrl}/gestion`, `Go to your workspace: ${baseUrl}/gestion`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Le brief de mission <strong>« ${escapeHtml(briefTitle)} »</strong> arrive à échéance le <strong>${escapeHtml(deadline)}</strong>.</p>`,
          `<p>The mission brief <strong>"${escapeHtml(briefTitle)}"</strong> is due on <strong>${escapeHtml(deadline)}</strong>.</p>`,
        ),
        `<p>${finalize}</p>`,
        `<p><a href="${escapeHtml(baseUrl)}/gestion" style="display: inline-block; padding: 10px 20px; background: #f97316; color: white; text-decoration: none; border-radius: 6px;">${t('Voir mes briefs', 'View my briefs')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
