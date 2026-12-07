import { getTransporter, escapeHtml } from '../transport.js'
import type { EmailResult } from '../transport.js'
import {
  daysLabel,
  formatEmailDateValue,
  formatEmailMoney,
  greeting,
  greetingHtml,
  signature,
  signatureHtml,
  t,
  type EmailMoney,
} from '../i18n.js'

/** Ligne « libellé / valeur » des tableaux de facturation. */
function row(label: string, value: string): string {
  return `<tr><td style="padding: 4px 12px 4px 0; color: #666;">${escapeHtml(label)}</td><td style="padding: 4px 0; font-weight: 600;">${escapeHtml(value)}</td></tr>`
}

/**
 * Envoie un email de notification de facture au client.
 */
export async function sendInvoiceEmail({
  to,
  name,
  invoiceNumber,
  amount: rawAmount,
  dueDate: rawDueDate,
  downloadUrl,
  paymentUrl,
}: {
  to: string
  name: string
  invoiceNumber: string
  amount: EmailMoney
  /** Échéance : une date est formatée dans la langue du destinataire ; null = non définie. */
  dueDate: string | Date | null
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
  const amount = formatEmailMoney(rawAmount)
  const dueDate = formatEmailDateValue(rawDueDate)
  const intro = t(
    'Veuillez trouver ci-dessous les détails de votre facture :',
    'Please find the details of your invoice below:',
  )
  const labels = {
    number: t('Numéro', 'Number'),
    amount: t('Montant', 'Amount'),
    due: t('Échéance', 'Due date'),
  }
  const payByCard = t('Payer par carte', 'Pay by card')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Facture ${invoiceNumber}`, `[${appName}] Invoice ${invoiceNumber}`),
      text: [
        greeting(name),
        '',
        intro,
        '',
        t(`  Numéro   : ${invoiceNumber}`, `  Number:   ${invoiceNumber}`),
        t(`  Montant  : ${amount}`, `  Amount:   ${amount}`),
        t(`  Échéance : ${dueDate}`, `  Due date: ${dueDate}`),
        '',
        ...(downloadUrl
          ? [
              t(
                `Voir et télécharger la facture dans votre espace client : ${downloadUrl}`,
                `View and download the invoice in your client space: ${downloadUrl}`,
              ),
            ]
          : []),
        ...(paymentUrl ? [t(`Payer par carte : ${paymentUrl}`, `Pay by card: ${paymentUrl}`)] : []),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        `<p>${intro}</p>`,
        '<table style="border-collapse: collapse; margin: 16px 0;">',
        row(labels.number, invoiceNumber),
        row(labels.amount, amount),
        row(labels.due, dueDate),
        '</table>',
        ...(downloadUrl
          ? [
              `<p><a href="${escapeHtml(downloadUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${t('Télécharger la facture', 'Download the invoice')}</a></p>`,
            ]
          : []),
        ...(paymentUrl ? [`<p><a href="${escapeHtml(paymentUrl)}">${payByCard}</a></p>`] : []),
        `<p>${signatureHtml(appName)}</p>`,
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
  amount: rawAmount,
  daysPastDue,
}: {
  to: string
  name: string
  invoiceNumber: string
  amount: EmailMoney
  daysPastDue: number
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const days = daysLabel(daysPastDue)
  const amount = formatEmailMoney(rawAmount)
  const please = t(
    'Merci de procéder au règlement dans les meilleurs délais.',
    'Please arrange payment as soon as possible.',
  )
  const ignore = t(
    'Si le paiement a déjà été effectué, veuillez ignorer ce message.',
    'If you have already paid, please disregard this message.',
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Rappel : facture ${invoiceNumber} en attente de paiement`,
        `[${appName}] Reminder: invoice ${invoiceNumber} awaiting payment`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Nous vous rappelons que la facture ${invoiceNumber} d'un montant de ${amount} est en attente de paiement depuis ${days}.`,
          `This is a reminder that invoice ${invoiceNumber} for ${amount} has been awaiting payment for ${days}.`,
        ),
        '',
        please,
        '',
        ignore,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Nous vous rappelons que la facture <strong>${escapeHtml(invoiceNumber)}</strong> d'un montant de <strong>${escapeHtml(amount)}</strong> est en attente de paiement depuis <strong>${days}</strong>.</p>`,
          `<p>This is a reminder that invoice <strong>${escapeHtml(invoiceNumber)}</strong> for <strong>${escapeHtml(amount)}</strong> has been awaiting payment for <strong>${days}</strong>.</p>`,
        ),
        `<p>${please}</p>`,
        `<p style="color: #666; font-size: 13px;">${ignore}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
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
  amount: rawAmount,
  projectName,
  viewUrl,
  toSign,
}: {
  to: string
  name: string
  quoteLabel: string
  amount?: EmailMoney
  projectName?: string
  viewUrl: string
  /** Proposition à signer : bouton « Consulter et signer » plutôt que « Voir ». */
  toSign?: boolean
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const cta = toSign
    ? t('Consulter et signer le devis', 'Review and sign the quote')
    : t('Voir le devis', 'View the quote')
  const amount = rawAmount === undefined ? undefined : formatEmailMoney(rawAmount)
  const projectText = projectName ? t(` (projet « ${projectName} »)`, ` (project "${projectName}")`) : ''
  const projectHtml = projectName
    ? t(
        ` (projet <strong>${escapeHtml(projectName)}</strong>)`,
        ` (project <strong>${escapeHtml(projectName)}</strong>)`,
      )
    : ''
  const quoteWord = t('Devis', 'Quote')
  const amountWord = t('Montant', 'Amount')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Votre devis ${quoteLabel} est disponible`,
        `[${appName}] Your quote ${quoteLabel} is available`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Un devis vous attend dans votre espace client${projectText} :`,
          `A quote is waiting for you in your client space${projectText}:`,
        ),
        '',
        t(`  Devis    : ${quoteLabel}`, `  Quote:  ${quoteLabel}`),
        ...(amount ? [t(`  Montant  : ${amount}`, `  Amount: ${amount}`)] : []),
        '',
        t(`${cta} : ${viewUrl}`, `${cta}: ${viewUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Un devis vous attend dans votre espace client${projectHtml} :</p>`,
          `<p>A quote is waiting for you in your client space${projectHtml}:</p>`,
        ),
        '<table style="border-collapse: collapse; margin: 16px 0;">',
        row(quoteWord, quoteLabel),
        ...(amount ? [row(amountWord, amount)] : []),
        '</table>',
        `<p><a href="${escapeHtml(viewUrl)}" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 6px;">${escapeHtml(cta)}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
