import { appUrl, APP_PATHS } from '../../appUrls.js'
import { getTransporter, escapeHtml } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { formatEmailDate, greeting, greetingHtml, signature, signatureHtml, t } from '../i18n.js'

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
  const advice = t(
    'Nous vous recommandons de modifier ce mot de passe après votre première connexion.',
    'We recommend changing this password after you first sign in.',
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Vos identifiants d'accès administrateur`,
        `[${appName}] Your administrator sign-in details`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Un compte administrateur a été créé pour vous sur ${appName}.`,
          `An administrator account has been created for you on ${appName}.`,
        ),
        '',
        t('Vos identifiants de connexion :', 'Your sign-in details:'),
        t(`  E-mail : ${email}`, `  Email: ${email}`),
        t(`  Mot de passe : ${password}`, `  Password: ${password}`),
        '',
        t(`Connexion : ${loginUrl}`, `Sign in: ${loginUrl}`),
        '',
        advice,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Un compte administrateur a été créé pour vous sur <strong>${escapeHtml(appName)}</strong>.</p>`,
          `<p>An administrator account has been created for you on <strong>${escapeHtml(appName)}</strong>.</p>`,
        ),
        `<p><strong>${t('Vos identifiants de connexion :', 'Your sign-in details:')}</strong></p>`,
        '<ul>',
        `<li>${t('E-mail :', 'Email:')} <code>${escapeHtml(email)}</code></li>`,
        `<li>${t('Mot de passe :', 'Password:')} <code>${escapeHtml(password)}</code></li>`,
        '</ul>',
        `<p>${t('Connexion :', 'Sign in:')} <a href="${escapeHtml(loginUrl)}">${escapeHtml(loginUrl)}</a></p>`,
        `<p>${advice}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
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
      subject: t(`[${appName}] E-mail de test`, `[${appName}] Test email`),
      text: t(
        `Ceci est un e-mail de test envoyé depuis ${appName}. Si vous le recevez, la configuration SMTP fonctionne.`,
        `This is a test email sent from ${appName}. If you received it, the SMTP configuration works.`,
      ),
      html: t(
        `<p>Ceci est un e-mail de test envoyé depuis <strong>${escapeHtml(appName)}</strong>.</p><p>Si vous le recevez, la configuration SMTP fonctionne.</p>`,
        `<p>This is a test email sent from <strong>${escapeHtml(appName)}</strong>.</p><p>If you received it, the SMTP configuration works.</p>`,
      ),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de réinitialisation de mot de passe.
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
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const validity = t('Ce lien est valable pendant 1 heure.', 'This link is valid for 1 hour.')
  const ignore = t(
    "Si vous n'avez pas fait cette demande, ignorez cet e-mail.",
    "If you didn't make this request, you can ignore this email.",
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Réinitialisation de votre mot de passe`, `[${appName}] Reset your password`),
      text: [
        greeting(name),
        '',
        t(
          `Vous avez demandé la réinitialisation de votre mot de passe sur ${appName}.`,
          `You asked to reset your password on ${appName}.`,
        ),
        '',
        t(
          'Cliquez sur le lien suivant pour définir un nouveau mot de passe :',
          'Follow this link to choose a new password:',
        ),
        resetUrl,
        '',
        validity,
        '',
        ignore,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Vous avez demandé la réinitialisation de votre mot de passe sur <strong>${escapeHtml(appName)}</strong>.</p>`,
          `<p>You asked to reset your password on <strong>${escapeHtml(appName)}</strong>.</p>`,
        ),
        `<p><a href="${escapeHtml(resetUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">${t('Réinitialiser mon mot de passe', 'Reset my password')}</a></p>`,
        `<p style="color: #666; font-size: 13px;">${validity}</p>`,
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
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const nextEmails = t(
    'Les prochains e-mails, dont les liens de réinitialisation de mot de passe, partiront vers cette nouvelle adresse.',
    'Future emails, including password reset links, will be sent to this new address.',
  )
  const warning = t(
    "Si vous n'êtes pas à l'origine de ce changement, contactez-nous immédiatement en répondant à cet e-mail.",
    "If you didn't make this change, contact us immediately by replying to this email.",
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Adresse e-mail de votre compte modifiée`,
        `[${appName}] Your account email address has changed`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `L'adresse e-mail de votre compte ${appName} vient d'être remplacée par : ${newEmail}`,
          `The email address of your ${appName} account has just been changed to: ${newEmail}`,
        ),
        '',
        nextEmails,
        '',
        warning,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>L'adresse e-mail de votre compte <strong>${escapeHtml(appName)}</strong> vient d'être remplacée par : <strong>${escapeHtml(newEmail)}</strong></p>`,
          `<p>The email address of your <strong>${escapeHtml(appName)}</strong> account has just been changed to: <strong>${escapeHtml(newEmail)}</strong></p>`,
        ),
        `<p>${nextEmails}</p>`,
        `<p style="color: #b91c1c; font-weight: 600;">${warning}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Lien de confirmation envoyé à la NOUVELLE adresse : l'adresse du compte ne
 * change qu'au clic (audit options-réglages C-09). Langue : celle du compte,
 * transmise par l'appelant (la nouvelle adresse n'a pas encore de compte).
 */
export async function sendEmailChangeConfirmation({
  to,
  name,
  confirmUrl,
  expiresAt,
}: {
  to: string
  name: string
  confirmUrl: string
  expiresAt: Date
  language?: 'fr' | 'en'
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const until = formatEmailDate(expiresAt, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
  const intro = t(
    `Vous avez demandé à utiliser cette adresse pour votre compte ${appName}.`,
    `You asked to use this address for your ${appName} account.`,
  )
  const action = t(
    "Confirmez-la pour terminer le changement ; d'ici là, votre ancienne adresse reste en service.",
    'Confirm it to complete the change; until then, your previous address stays in use.',
  )
  const validity = t(
    `Ce lien ne sert qu'une fois et expire le ${until}.`,
    `This link works once and expires on ${until}.`,
  )
  const ignore = t(
    "Si vous n'avez pas fait cette demande, ignorez cet e-mail : rien ne changera.",
    "If you didn't make this request, ignore this email: nothing will change.",
  )
  const button = t('Confirmer ma nouvelle adresse', 'Confirm my new address')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Confirmez votre nouvelle adresse e-mail`, `[${appName}] Confirm your new email address`),
      text: [greeting(name), '', intro, action, '', confirmUrl, '', validity, '', ignore, '', signature(appName)].join(
        '\n',
      ),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        `<p>${escapeHtml(intro)}</p>`,
        `<p>${escapeHtml(action)}</p>`,
        `<p><a href="${escapeHtml(confirmUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">${button}</a></p>`,
        `<p style="color: #666; font-size: 13px;">${escapeHtml(validity)}</p>`,
        `<p style="color: #666; font-size: 13px;">${escapeHtml(ignore)}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Prévient l'adresse ACTUELLE qu'un changement vers une autre adresse vient
 * d'être demandé : si ce n'est pas la personne, elle peut réagir avant la
 * confirmation (changer son mot de passe annule la demande).
 */
export async function sendEmailChangeRequestedNotice({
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
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const pending = t(
    "Rien ne change tant que le lien envoyé à cette nouvelle adresse n'a pas été ouvert.",
    'Nothing changes until the link sent to that new address has been opened.',
  )
  const warning = t(
    "Si vous n'êtes pas à l'origine de cette demande, changez votre mot de passe sans attendre : la demande sera annulée.",
    "If you didn't make this request, change your password right away: the request will be cancelled.",
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Demande de changement de votre adresse e-mail`,
        `[${appName}] Request to change your email address`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Un changement d'adresse e-mail vers ${newEmail} vient d'être demandé sur votre compte ${appName}.`,
          `A change of email address to ${newEmail} has just been requested on your ${appName} account.`,
        ),
        '',
        pending,
        '',
        warning,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Un changement d'adresse e-mail vers <strong>${escapeHtml(newEmail)}</strong> vient d'être demandé sur votre compte <strong>${escapeHtml(appName)}</strong>.</p>`,
          `<p>A change of email address to <strong>${escapeHtml(newEmail)}</strong> has just been requested on your <strong>${escapeHtml(appName)}</strong> account.</p>`,
        ),
        `<p>${escapeHtml(pending)}</p>`,
        `<p style="color: #b91c1c; font-weight: 600;">${escapeHtml(warning)}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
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
  const questions = t(
    "Si vous avez des questions, n'hésitez pas à nous contacter.",
    'If you have any questions, feel free to get in touch.',
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Bienvenue chez ${appName} !`, `[${appName}] Welcome to ${appName}!`),
      text: [
        greeting(name),
        '',
        t(
          `Bienvenue chez ${appName} ! Votre compte a été créé avec succès.`,
          `Welcome to ${appName}! Your account has been created.`,
        ),
        '',
        t(`Votre identifiant de connexion : ${email}`, `Your sign-in email: ${email}`),
        '',
        t(`Accéder à votre espace : ${loginUrl}`, `Go to your space: ${loginUrl}`),
        '',
        questions,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Bienvenue chez <strong>${escapeHtml(appName)}</strong> ! Votre compte a été créé avec succès.</p>`,
          `<p>Welcome to <strong>${escapeHtml(appName)}</strong>! Your account has been created.</p>`,
        ),
        `<p>${t('Votre identifiant de connexion :', 'Your sign-in email:')} <code>${escapeHtml(email)}</code></p>`,
        `<p><a href="${escapeHtml(loginUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">${t('Accéder à mon espace', 'Go to my space')}</a></p>`,
        `<p>${questions}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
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
  const until = formatEmailDate(expiresAt)
  const validity = t(
    `Ce lien est valable jusqu'au ${until}. Passé ce délai, utilisez « Mot de passe oublié » sur la page de connexion.`,
    `This link is valid until ${until}. After that, use "Forgot password" on the sign-in page.`,
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Activez votre espace client`, `[${appName}] Activate your client space`),
      text: [
        greeting(name),
        '',
        t(
          `Votre espace client ${appName} est prêt. Votre identifiant de connexion : ${email}`,
          `Your ${appName} client space is ready. Your sign-in email: ${email}`,
        ),
        '',
        t("Choisissez votre mot de passe pour l'activer :", 'Choose your password to activate it:'),
        activationUrl,
        '',
        validity,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Votre espace client <strong>${escapeHtml(appName)}</strong> est prêt. Votre identifiant de connexion : <code>${escapeHtml(email)}</code></p>`,
          `<p>Your <strong>${escapeHtml(appName)}</strong> client space is ready. Your sign-in email: <code>${escapeHtml(email)}</code></p>`,
        ),
        `<p><a href="${escapeHtml(activationUrl)}" style="display: inline-block; padding: 12px 24px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">${t('Choisir mon mot de passe', 'Choose my password')}</a></p>`,
        `<p style="color: #666; font-size: 13px;">${escapeHtml(validity)}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
