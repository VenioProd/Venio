import { getTransporter, escapeHtml } from '../transport.js'
import type { EmailResult } from '../transport.js'

/**
 * Envoie un email de notification de facture au client.
 */
export async function sendInvoiceEmail({
  to,
  name,
  invoiceNumber,
  amount,
  dueDate,
  downloadUrl,
  paymentUrl,
}: {
  to: string
  name: string
  invoiceNumber: string
  amount: string
  dueDate: string
  /** Page de facturation de l'espace client ; absente pour un payeur tiers sans compte. */
  downloadUrl?: string
  paymentUrl?: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Facture ${invoiceNumber}`,
      text: [
        `Bonjour ${name},`,
        '',
        `Veuillez trouver ci-dessous les détails de votre facture :`,
        '',
        `  Numéro   : ${invoiceNumber}`,
        `  Montant  : ${amount}`,
        `  Échéance : ${dueDate}`,
        '',
        ...(downloadUrl ? [`Voir et télécharger la facture dans votre espace client : ${downloadUrl}`] : []),
        ...(paymentUrl ? [`Payer par carte : ${paymentUrl}`] : []),
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Veuillez trouver ci-dessous les détails de votre facture :</p>`,
        '<table style="border-collapse: collapse; margin: 16px 0;">',
        `<tr><td style="padding: 4px 12px 4px 0; color: #666;">Numéro</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(invoiceNumber)}</td></tr>`,
        `<tr><td style="padding: 4px 12px 4px 0; color: #666;">Montant</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(amount)}</td></tr>`,
        `<tr><td style="padding: 4px 12px 4px 0; color: #666;">Échéance</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(dueDate)}</td></tr>`,
        '</table>',
        ...(downloadUrl
          ? [
              `<p><a href="${escapeHtml(downloadUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">Télécharger la facture</a></p>`,
            ]
          : []),
        ...(paymentUrl ? [`<p><a href="${escapeHtml(paymentUrl)}">Payer par carte</a></p>`] : []),
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de relance de facture impayée.
 */
export async function sendInvoiceReminderEmail({
  to,
  name,
  invoiceNumber,
  amount,
  daysPastDue,
}: {
  to: string
  name: string
  invoiceNumber: string
  amount: string
  daysPastDue: number
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Rappel : Facture ${invoiceNumber} en attente de paiement`,
      text: [
        `Bonjour ${name},`,
        '',
        `Nous vous rappelons que la facture ${invoiceNumber} d'un montant de ${amount} est en attente de paiement depuis ${daysPastDue} jours.`,
        '',
        `Merci de procéder au règlement dans les meilleurs délais.`,
        '',
        `Si le paiement a déjà été effectué, veuillez ignorer ce message.`,
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Nous vous rappelons que la facture <strong>${escapeHtml(invoiceNumber)}</strong> d'un montant de <strong>${escapeHtml(amount)}</strong> est en attente de paiement depuis <strong>${daysPastDue} jours</strong>.</p>`,
        `<p>Merci de procéder au règlement dans les meilleurs délais.</p>`,
        `<p style="color: #666; font-size: 13px;">Si le paiement a déjà été effectué, veuillez ignorer ce message.</p>`,
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Prévient le client qu'un devis l'attend dans son espace client. Le lien mène
 * à une page existante de l'espace client (facturation du projet ou
 * proposition à signer), jamais à l'admin.
 */
export async function sendQuoteAvailableEmail({
  to,
  name,
  quoteLabel,
  amount,
  projectName,
  viewUrl,
  ctaLabel = 'Voir le devis',
}: {
  to: string
  name: string
  quoteLabel: string
  amount?: string
  projectName?: string
  viewUrl: string
  ctaLabel?: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const projectText = projectName ? ` (projet « ${projectName} »)` : ''
  const projectHtml = projectName ? ` (projet <strong>${escapeHtml(projectName)}</strong>)` : ''

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Votre devis ${quoteLabel} est disponible`,
      text: [
        `Bonjour ${name},`,
        '',
        `Un devis vous attend dans votre espace client${projectText} :`,
        '',
        `  Devis    : ${quoteLabel}`,
        ...(amount ? [`  Montant  : ${amount}`] : []),
        '',
        `${ctaLabel} : ${viewUrl}`,
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Un devis vous attend dans votre espace client${projectHtml} :</p>`,
        '<table style="border-collapse: collapse; margin: 16px 0;">',
        `<tr><td style="padding: 4px 12px 4px 0; color: #666;">Devis</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(quoteLabel)}</td></tr>`,
        ...(amount
          ? [
              `<tr><td style="padding: 4px 12px 4px 0; color: #666;">Montant</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(amount)}</td></tr>`,
            ]
          : []),
        '</table>',
        `<p><a href="${escapeHtml(viewUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${escapeHtml(ctaLabel)}</a></p>`,
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
