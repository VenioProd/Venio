import { getTransporter, escapeHtml, getAdminBaseUrl } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { greeting, greetingHtml, signature, signatureHtml, t } from '../i18n.js'

/**
 * Envoie un email quand un super admin répond à un ticket interne.
 */
export async function sendTicketReplyEmail({
  to,
  authorName,
  replierName,
  ticketTitle,
  replyMessage,
}: {
  to: string
  authorName: string
  replierName: string
  ticketTitle: string
  replyMessage: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const from = process.env.SMTP_FROM || 'admin@venio.paris'
  const ticketsUrl = `${getAdminBaseUrl()}/tickets`

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Réponse à votre ticket : ${ticketTitle}`,
        `[${appName}] Reply to your ticket: ${ticketTitle}`,
      ),
      text: [
        greeting(authorName),
        '',
        t(
          `${replierName} a répondu à votre ticket « ${ticketTitle} » :`,
          `${replierName} replied to your ticket "${ticketTitle}":`,
        ),
        '',
        `  "${replyMessage}"`,
        '',
        t(`Voir le ticket : ${ticketsUrl}`, `View the ticket: ${ticketsUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(authorName)}</p>`,
        t(
          `<p><strong>${escapeHtml(replierName)}</strong> a répondu à votre ticket :</p>`,
          `<p><strong>${escapeHtml(replierName)}</strong> replied to your ticket:</p>`,
        ),
        `<div style="margin: 16px 0; padding: 16px; background: #f8fafc; border-left: 4px solid #0ea5e9; border-radius: 4px;">`,
        `<p style="margin: 0 0 8px; font-weight: 600; font-size: 15px; color: #0ea5e9;">${escapeHtml(ticketTitle)}</p>`,
        `<p style="margin: 0; font-size: 14px; color: #334155; white-space: pre-line;">${escapeHtml(replyMessage)}</p>`,
        `</div>`,
        `<p><a href="${escapeHtml(ticketsUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${t('Voir le ticket', 'View the ticket')}</a></p>`,
        `<p style="color: #94a3b8; font-size: 12px;">${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
