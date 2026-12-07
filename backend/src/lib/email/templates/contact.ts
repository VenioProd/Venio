import { getTransporter } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { greeting, greetingHtml, signature, signatureHtml, t } from '../i18n.js'

export async function sendContactReceiptEmail({
  to,
  firstName,
}: {
  to: string
  firstName: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'contact@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const received = t(
    'Nous avons bien reçu votre message. Notre équipe vous répondra sous 48 h ouvrées.',
    'We have received your message. Our team will reply within 2 working days.',
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`Nous avons bien reçu votre message — ${appName}`, `We have received your message — ${appName}`),
      text: [greeting(firstName), '', received, '', signature(appName)].join('\n'),
      html: [`<p>${greetingHtml(firstName)}</p>`, `<p>${received}</p>`, `<p>${signatureHtml(appName)}</p>`].join(''),
    })
    return { sent: true }
  } catch {
    return { sent: false, error: 'Erreur d’envoi' }
  }
}
