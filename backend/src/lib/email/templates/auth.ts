import { appUrl, APP_PATHS } from '../../appUrls.js'
import { getTransporter, escapeHtml } from '../transport.js'
import type { EmailResult } from '../transport.js'

/**
 * Envoie un email avec les identifiants de connexion admin.
 */
export async function sendAdminCredentials({
  to,
  name,
  email,
  password,
}: {
  to: string
  name: string
  email: string
  password: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const loginUrl = appUrl(APP_PATHS.adminLogin())

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Vos identifiants d'accès administrateur`,
      text: [
        `Bonjour ${name},`,
        '',
        `Un compte administrateur a été créé pour vous sur ${appName}.`,
        '',
        'Vos identifiants de connexion :',
        `  Email    : ${email}`,
        `  Mot de passe : ${password}`,
        '',
        `Connexion : ${loginUrl}`,
        '',
        'Nous vous recommandons de modifier ce mot de passe après votre première connexion.',
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Un compte administrateur a été créé pour vous sur <strong>${escapeHtml(appName)}</strong>.</p>`,
        '<p><strong>Vos identifiants de connexion :</strong></p>',
        '<ul>',
        `<li>Email : <code>${escapeHtml(email)}</code></li>`,
        `<li>Mot de passe : <code>${escapeHtml(password)}</code></li>`,
        '</ul>',
        `<p>Connexion : <a href="${escapeHtml(loginUrl)}">${escapeHtml(loginUrl)}</a></p>`,
        '<p>Nous vous recommandons de modifier ce mot de passe après votre première connexion.</p>',
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de test (vérification SMTP).
 */
export async function sendTestEmail(to: string): Promise<EmailResult> {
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
      subject: `[${appName}] Email de test`,
      text: `Ceci est un email de test envoyé depuis ${appName}. Si vous le recevez, la configuration SMTP fonctionne.`,
      html: `<p>Ceci est un email de test envoyé depuis <strong>${escapeHtml(appName)}</strong>.</p><p>Si vous le recevez, la configuration SMTP fonctionne.</p>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de reinitialisation de mot de passe.
 */
export async function sendPasswordResetEmail({
  to,
  name,
  resetUrl,
}: {
  to: string
  name: string
  resetUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configure (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Reinitialisation de votre mot de passe`,
      text: [
        `Bonjour ${name},`,
        '',
        `Vous avez demande la reinitialisation de votre mot de passe sur ${appName}.`,
        '',
        `Cliquez sur le lien suivant pour definir un nouveau mot de passe :`,
        resetUrl,
        '',
        `Ce lien est valable pendant 1 heure.`,
        '',
        `Si vous n'avez pas fait cette demande, ignorez cet email.`,
        '',
        `— L'equipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Vous avez demande la reinitialisation de votre mot de passe sur <strong>${escapeHtml(appName)}</strong>.</p>`,
        `<p><a href="${escapeHtml(resetUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">Reinitialiser mon mot de passe</a></p>`,
        `<p style="color: #666; font-size: 13px;">Ce lien est valable pendant 1 heure.</p>`,
        `<p style="color: #666; font-size: 13px;">Si vous n'avez pas fait cette demande, ignorez cet email.</p>`,
        `<p>— L'equipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Avertit l'ancienne adresse qu'un changement d'email vient d'être fait sur le
 * compte (audit S-07) : si ce n'était pas la personne elle-même, c'est la seule
 * trace qu'elle recevra avant que « mot de passe oublié » parte ailleurs.
 */
export async function sendEmailChangedNotice({
  to,
  name,
  newEmail,
}: {
  to: string
  name: string
  newEmail: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configure (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Adresse email de votre compte modifiee`,
      text: [
        `Bonjour ${name},`,
        '',
        `L'adresse email de votre compte ${appName} vient d'etre remplacee par : ${newEmail}`,
        '',
        `Les prochains emails, dont les liens de reinitialisation de mot de passe, partiront vers cette nouvelle adresse.`,
        '',
        `Si vous n'etes pas a l'origine de ce changement, contactez-nous immediatement en repondant a cet email.`,
        '',
        `— L'equipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>L'adresse email de votre compte <strong>${escapeHtml(appName)}</strong> vient d'etre remplacee par : <strong>${escapeHtml(newEmail)}</strong></p>`,
        `<p>Les prochains emails, dont les liens de reinitialisation de mot de passe, partiront vers cette nouvelle adresse.</p>`,
        `<p style="color: #b91c1c; font-weight: 600;">Si vous n'etes pas a l'origine de ce changement, contactez-nous immediatement en repondant a cet email.</p>`,
        `<p>— L'equipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de bienvenue au nouveau client.
 */
export async function sendWelcomeEmail({
  to,
  name,
  email,
  loginUrl,
}: {
  to: string
  name: string
  email: string
  loginUrl: string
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
      subject: `[${appName}] Bienvenue chez ${appName} !`,
      text: [
        `Bonjour ${name},`,
        '',
        `Bienvenue chez ${appName} ! Votre compte a été créé avec succès.`,
        '',
        `Votre identifiant de connexion : ${email}`,
        '',
        `Accéder à votre espace : ${loginUrl}`,
        '',
        `Si vous avez des questions, n'hésitez pas à nous contacter.`,
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Bienvenue chez <strong>${escapeHtml(appName)}</strong> ! Votre compte a été créé avec succès.</p>`,
        `<p>Votre identifiant de connexion : <code>${escapeHtml(email)}</code></p>`,
        `<p><a href="${escapeHtml(loginUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">Accéder à mon espace</a></p>`,
        `<p>Si vous avez des questions, n'hésitez pas à nous contacter.</p>`,
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Invitation d'activation d'un compte client créé sans mot de passe connu
 * (conversion d'un lead CRM) : lien pour choisir son mot de passe.
 */
export async function sendClientActivationEmail({
  to,
  name,
  email,
  activationUrl,
  expiresAt,
}: {
  to: string
  name: string
  email: string
  activationUrl: string
  expiresAt: Date
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const until = expiresAt.toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' })

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: `[${appName}] Activez votre espace client`,
      text: [
        `Bonjour ${name},`,
        '',
        `Votre espace client ${appName} est prêt. Votre identifiant de connexion : ${email}`,
        '',
        `Choisissez votre mot de passe pour l'activer :`,
        activationUrl,
        '',
        `Ce lien est valable jusqu'au ${until}. Passé ce délai, utilisez « Mot de passe oublié » sur la page de connexion.`,
        '',
        `— L'équipe ${appName}`,
      ].join('\n'),
      html: [
        `<p>Bonjour ${escapeHtml(name)},</p>`,
        `<p>Votre espace client <strong>${escapeHtml(appName)}</strong> est prêt. Votre identifiant de connexion : <code>${escapeHtml(email)}</code></p>`,
        `<p><a href="${escapeHtml(activationUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">Choisir mon mot de passe</a></p>`,
        `<p style="color: #666; font-size: 13px;">Ce lien est valable jusqu'au ${escapeHtml(until)}. Passé ce délai, utilisez « Mot de passe oublié » sur la page de connexion.</p>`,
        `<p>— L'équipe ${escapeHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
