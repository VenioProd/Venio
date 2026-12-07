import { appUrl, APP_PATHS } from '../../appUrls.js'
import { getTransporter, escapeHtml, getAdminBaseUrl } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { formatEmailDate, greeting, greetingHtml, pick, signature, signatureHtml, t } from '../i18n.js'

/**
 * Envoie un email au client pour une mise à jour de projet.
 */
export async function sendClientProjectUpdateEmail({
  to,
  clientName,
  projectName,
  updateTitle,
  updateDescription,
  projectUrl,
}: {
  to: string
  clientName: string
  projectName: string
  updateTitle: string
  updateDescription: string
  projectUrl: string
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
      subject: t(
        `[${appName}] Mise à jour sur votre projet : ${projectName}`,
        `[${appName}] Update on your project: ${projectName}`,
      ),
      text: [
        greeting(clientName),
        '',
        t(`Votre projet « ${projectName} » a été mis à jour :`, `Your project "${projectName}" has been updated:`),
        '',
        `${updateTitle}`,
        updateDescription ? `\n${updateDescription}` : '',
        '',
        t(`Consulter votre espace : ${projectUrl}`, `Go to your space: ${projectUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(clientName)}</p>`,
        t(
          `<p>Votre projet <strong>${escapeHtml(projectName)}</strong> a été mis à jour :</p>`,
          `<p>Your project <strong>${escapeHtml(projectName)}</strong> has been updated:</p>`,
        ),
        `<div style="margin: 16px 0; padding: 16px; background: #f0fdf4; border-left: 4px solid #22c55e; border-radius: 4px;">`,
        `<p style="margin: 0 0 4px; font-weight: 600;">${escapeHtml(updateTitle)}</p>`,
        updateDescription ? `<p style="margin: 0; color: #666;">${escapeHtml(updateDescription)}</p>` : '',
        `</div>`,
        `<p><a href="${escapeHtml(projectUrl)}" style="display: inline-block; padding: 10px 20px; background: #22c55e; color: white; text-decoration: none; border-radius: 6px;">${t('Voir mon projet', 'View my project')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de changement de statut projet.
 */
export async function sendProjectStatusEmail({
  to,
  recipientName,
  projectName,
  oldStatus,
  newStatus,
  projectId,
}: {
  to: string
  recipientName: string
  projectName: string
  oldStatus: string
  newStatus: string
  projectId: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const projectUrl = `${baseUrl}/projets/${projectId}`

  const statusLabels = pick<Record<string, string>>({
    fr: { EN_COURS: 'En cours', EN_ATTENTE: 'En attente', TERMINE: 'Terminé' },
    en: { EN_COURS: 'In progress', EN_ATTENTE: 'On hold', TERMINE: 'Completed' },
  })
  const oldLabel = statusLabels[oldStatus] || oldStatus
  const newLabel = statusLabels[newStatus] || newStatus

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Projet « ${projectName} » : ${newLabel}`,
        `[${appName}] Project "${projectName}": ${newLabel}`,
      ),
      text: [
        greeting(recipientName),
        '',
        t(
          `Le statut du projet « ${projectName} » a changé :`,
          `The status of the project "${projectName}" has changed:`,
        ),
        `  ${oldLabel} → ${newLabel}`,
        '',
        t(`Voir le projet : ${projectUrl}`, `View the project: ${projectUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(recipientName)}</p>`,
        t(
          `<p>Le statut du projet <strong>${escapeHtml(projectName)}</strong> a changé :</p>`,
          `<p>The status of the project <strong>${escapeHtml(projectName)}</strong> has changed:</p>`,
        ),
        `<div style="margin: 16px 0; padding: 16px; background: #fffbeb; border-left: 4px solid #f59e0b; border-radius: 4px;">`,
        `<p style="margin: 0;"><span style="color: #666;">${escapeHtml(oldLabel)}</span> → <strong>${escapeHtml(newLabel)}</strong></p>`,
        `</div>`,
        `<p><a href="${escapeHtml(projectUrl)}" style="display: inline-block; padding: 10px 20px; background: #f59e0b; color: white; text-decoration: none; border-radius: 6px;">${t('Voir le projet', 'View the project')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de notification de démarrage de projet.
 */
export async function sendProjectStartEmail({
  to,
  name,
  projectName,
  portalUrl,
}: {
  to: string
  name: string
  projectName: string
  portalUrl: string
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
      subject: t(
        `[${appName}] Votre projet « ${projectName} » est lancé !`,
        `[${appName}] Your project "${projectName}" has started!`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Bonne nouvelle ! Votre projet « ${projectName} » vient de démarrer.`,
          `Good news! Your project "${projectName}" has just started.`,
        ),
        '',
        t(
          "Vous pouvez suivre l'avancement depuis votre espace client :",
          'You can follow its progress from your client space:',
        ),
        portalUrl,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Bonne nouvelle ! Votre projet <strong>« ${escapeHtml(projectName)} »</strong> vient de démarrer.</p>`,
          `<p>Good news! Your project <strong>"${escapeHtml(projectName)}"</strong> has just started.</p>`,
        ),
        `<p><a href="${escapeHtml(portalUrl)}" style="display: inline-block; padding: 10px 20px; background: #22c55e; color: white; text-decoration: none; border-radius: 6px;">${t('Suivre mon projet', 'Follow my project')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de notification de projet terminé.
 */
export async function sendProjectCompleteEmail({
  to,
  name,
  projectName,
  portalUrl,
}: {
  to: string
  name: string
  projectName: string
  portalUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const thanks = t('Merci pour votre confiance !', 'Thank you for your trust!')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Votre projet « ${projectName} » est terminé !`,
        `[${appName}] Your project "${projectName}" is complete!`,
      ),
      text: [
        greeting(name),
        '',
        t(`Votre projet « ${projectName} » est maintenant terminé.`, `Your project "${projectName}" is now complete.`),
        '',
        t(
          'Vous pouvez consulter les livrables depuis votre espace client :',
          'You can view the deliverables from your client space:',
        ),
        portalUrl,
        '',
        thanks,
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Votre projet <strong>« ${escapeHtml(projectName)} »</strong> est maintenant terminé.</p>`,
          `<p>Your project <strong>"${escapeHtml(projectName)}"</strong> is now complete.</p>`,
        ),
        `<p><a href="${escapeHtml(portalUrl)}" style="display: inline-block; padding: 10px 20px; background: #6366f1; color: white; text-decoration: none; border-radius: 6px;">${t('Voir mon projet', 'View my project')}</a></p>`,
        `<p>${thanks}</p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de notification de nouveau livrable.
 */
export async function sendDeliverableNotificationEmail({
  to,
  name,
  projectName,
  deliverableName,
}: {
  to: string
  name: string
  projectName: string
  deliverableName: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const clientBaseUrl = appUrl(APP_PATHS.clientDashboard())

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Nouveau document sur « ${projectName} »`,
        `[${appName}] New document on "${projectName}"`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `Un nouveau document a été ajouté à votre projet « ${projectName} » :`,
          `A new document has been added to your project "${projectName}":`,
        ),
        `  ${deliverableName}`,
        '',
        t('Consultez votre espace client pour le télécharger.', 'Go to your client space to download it.'),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<p>${greetingHtml(name)}</p>`,
        t(
          `<p>Un nouveau document a été ajouté à votre projet <strong>« ${escapeHtml(projectName)} »</strong> :</p>`,
          `<p>A new document has been added to your project <strong>"${escapeHtml(projectName)}"</strong>:</p>`,
        ),
        `<div style="margin: 16px 0; padding: 16px; background: #f0fdf4; border-left: 4px solid #22c55e; border-radius: 4px;">`,
        `<p style="margin: 0; font-weight: 600;">${escapeHtml(deliverableName)}</p>`,
        `</div>`,
        `<p><a href="${escapeHtml(clientBaseUrl)}" style="display: inline-block; padding: 10px 20px; background: #22c55e; color: white; text-decoration: none; border-radius: 6px;">${t('Voir mon espace', 'Go to my space')}</a></p>`,
        `<p>${signatureHtml(appName)}</p>`,
      ].join(''),
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Notifie un membre (admin/stagiaire) qu'il a été ajouté à un projet interne.
 */
export async function sendInternalProjectAssignedEmail({
  to,
  memberName,
  projectName,
  entity,
  poles,
  description,
  projectUrl,
}: {
  to: string
  memberName: string
  projectName: string
  entity: string
  poles: string[]
  description: string
  projectUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'
  const polesText = poles.length > 0 ? poles.join(', ') : '—'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Nouveau projet interne : ${projectName}`,
        `[${appName}] New internal project: ${projectName}`,
      ),
      text: [
        greeting(memberName),
        '',
        t(
          `Tu as été ajouté(e) au projet interne « ${projectName} » (${entity}).`,
          `You have been added to the internal project "${projectName}" (${entity}).`,
        ),
        description ? `\n${description}\n` : '',
        t(`Pôles concernés : ${polesText}`, `Teams involved: ${polesText}`),
        '',
        t(
          'Des tâches te seront assignées prochainement. Consulte régulièrement ton espace pour suivre les missions et retours.',
          'Tasks will be assigned to you soon. Check your space regularly to follow missions and feedback.',
        ),
        '',
        t(`Voir le projet : ${projectUrl}`, `View the project: ${projectUrl}`),
        signature(appName),
      ].join('\n'),
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
          <div style="margin-bottom:20px">
            <span style="display:inline-block;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(14,165,233,0.15);border:1px solid rgba(14,165,233,0.3);color:#38bdf8;letter-spacing:.5px">${t('PROJET INTERNE', 'INTERNAL PROJECT')}</span>
            <span style="display:inline-block;margin-left:8px;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(139,92,246,0.15);border:1px solid rgba(139,92,246,0.3);color:#c4b5fd">${escapeHtml(entity)}</span>
          </div>
          <p style="margin:0 0 8px">${greetingHtml(memberName, true)}</p>
          <p style="margin:0 0 20px;color:rgba(255,255,255,0.7)">${t('Tu as été ajouté(e) au projet interne :', 'You have been added to the internal project:')}</p>
          <div style="margin:0 0 20px;padding:16px 20px;background:rgba(255,255,255,0.04);border-left:3px solid #0ea5e9;border-radius:6px">
            <div style="font-size:18px;font-weight:700;color:#fff;margin-bottom:6px">${escapeHtml(projectName)}</div>
            ${description ? `<div style="font-size:13px;color:rgba(255,255,255,0.55);line-height:1.5">${escapeHtml(description)}</div>` : ''}
            ${poles.length > 0 ? `<div style="margin-top:10px;font-size:12px;color:rgba(255,255,255,0.4)">${t('Pôles :', 'Teams:')} <strong style="color:#c4b5fd">${escapeHtml(polesText)}</strong></div>` : ''}
          </div>
          <p style="margin:0 0 20px;color:rgba(255,255,255,0.7);font-size:14px;line-height:1.6">
            ${t(
              'Des tâches te seront assignées prochainement.<br>\n            <strong style="color:#fff">Consulte régulièrement ton espace</strong> pour suivre les missions, retours et mises à jour du projet.',
              'Tasks will be assigned to you soon.<br>\n            <strong style="color:#fff">Check your space regularly</strong> to follow missions, feedback and project updates.',
            )}
          </p>
          <a href="${escapeHtml(projectUrl)}" style="display:inline-block;padding:12px 24px;background:#0ea5e9;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;font-size:14px">${t('Voir le projet', 'View the project')} →</a>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">${signatureHtml(appName)}</p>
        </div>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

export async function sendResourcePublishedEmail({
  to,
  memberName,
  resourceName,
  category,
  description,
  resourcesUrl,
}: {
  to: string
  memberName: string
  resourceName: string
  category: string
  description: string
  resourcesUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Nouveau document disponible : ${resourceName}`,
        `[${appName}] New document available: ${resourceName}`,
      ),
      text: [
        greeting(memberName),
        '',
        t(
          `Un nouveau document a été ajouté à l'espace Ressources : « ${resourceName} » (${category}).`,
          `A new document has been added to the Resources space: "${resourceName}" (${category}).`,
        ),
        description ? `\n${description}\n` : '',
        t(`Consulte-le ici : ${resourcesUrl}`, `View it here: ${resourcesUrl}`),
        signature(appName),
      ].join('\n'),
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
          <div style="margin-bottom:20px">
            <span style="display:inline-block;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);color:#6ee7b7;letter-spacing:.5px">${t('NOUVEAU DOCUMENT', 'NEW DOCUMENT')}</span>
            <span style="display:inline-block;margin-left:8px;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(14,165,233,0.12);border:1px solid rgba(14,165,233,0.3);color:#38bdf8">${escapeHtml(category)}</span>
          </div>
          <p style="margin:0 0 8px">${greetingHtml(memberName, true)}</p>
          <p style="margin:0 0 20px;color:rgba(255,255,255,0.7)">${t("Un nouveau document a été ajouté à l'espace Ressources :", 'A new document has been added to the Resources space:')}</p>
          <div style="margin:0 0 20px;padding:16px 20px;background:rgba(255,255,255,0.04);border-left:3px solid #10b981;border-radius:6px">
            <div style="font-size:18px;font-weight:700;color:#fff;margin-bottom:6px">${escapeHtml(resourceName)}</div>
            ${description ? `<div style="font-size:13px;color:rgba(255,255,255,0.55);line-height:1.5">${escapeHtml(description)}</div>` : ''}
          </div>
          <a href="${escapeHtml(resourcesUrl)}" style="display:inline-block;padding:12px 24px;background:#10b981;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;font-size:14px">${t('Voir les ressources', 'View resources')} →</a>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">${signatureHtml(appName)}</p>
        </div>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Notifie un membre qu'une mission lui a été assignée.
 */
export async function sendInternalMissionAssignedEmail({
  to,
  memberName,
  missionTitle,
  missionDescription,
  projectName,
  entity,
  dueDate,
  projectUrl,
}: {
  to: string
  memberName: string
  missionTitle: string
  missionDescription: string
  projectName: string
  entity: string
  dueDate: string | null
  projectUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'
  const dueDateStr = dueDate ? formatEmailDate(dueDate) : null
  const deadlineWord = t('Échéance', 'Deadline')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Nouvelle mission : ${missionTitle}`, `[${appName}] New mission: ${missionTitle}`),
      text: [
        greeting(memberName),
        '',
        t(
          `Une nouvelle mission t'a été assignée dans le projet « ${projectName} » (${entity}) :`,
          `A new mission has been assigned to you in the project "${projectName}" (${entity}):`,
        ),
        '',
        t(`Mission : ${missionTitle}`, `Mission: ${missionTitle}`),
        missionDescription ? missionDescription : '',
        dueDateStr ? t(`${deadlineWord} : ${dueDateStr}`, `${deadlineWord}: ${dueDateStr}`) : '',
        '',
        t(`Voir le projet : ${projectUrl}`, `View the project: ${projectUrl}`),
        signature(appName),
      ]
        .filter(Boolean)
        .join('\n'),
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
          <div style="margin-bottom:20px">
            <span style="display:inline-block;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(234,179,8,0.15);border:1px solid rgba(234,179,8,0.3);color:#fde047;letter-spacing:.5px">${t('NOUVELLE MISSION', 'NEW MISSION')}</span>
            <span style="display:inline-block;margin-left:8px;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(139,92,246,0.12);border:1px solid rgba(139,92,246,0.3);color:#c4b5fd">${escapeHtml(entity)}</span>
          </div>
          <p style="margin:0 0 8px">${greetingHtml(memberName, true)}</p>
          <p style="margin:0 0 16px;color:rgba(255,255,255,0.7)">${t(
            `Une mission t'a été assignée dans le projet <strong style="color:#fff">${escapeHtml(projectName)}</strong> :`,
            `A mission has been assigned to you in the project <strong style="color:#fff">${escapeHtml(projectName)}</strong>:`,
          )}</p>
          <div style="margin:0 0 20px;padding:16px 20px;background:rgba(255,255,255,0.04);border-left:3px solid #eab308;border-radius:6px">
            <div style="font-size:16px;font-weight:700;color:#fff;margin-bottom:6px">${escapeHtml(missionTitle)}</div>
            ${missionDescription ? `<div style="font-size:13px;color:rgba(255,255,255,0.55);line-height:1.5">${escapeHtml(missionDescription)}</div>` : ''}
            ${dueDateStr ? `<div style="margin-top:10px;font-size:12px;color:rgba(255,255,255,0.4)">${deadlineWord}${t(' :', ':')} <strong style="color:#fde047">${escapeHtml(dueDateStr)}</strong></div>` : ''}
          </div>
          <a href="${escapeHtml(projectUrl)}" style="display:inline-block;padding:12px 24px;background:#eab308;color:#000;text-decoration:none;border-radius:8px;font-weight:700;font-size:14px">${t('Voir le projet', 'View the project')} →</a>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">${signatureHtml(appName)}</p>
        </div>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Notifie le SUPER_ADMIN qu'une étape attend sa vérification.
 */
export async function sendStepReviewRequestEmail({
  to,
  adminName,
  memberName,
  missionTitle,
  stepTitle,
  projectName,
  projectUrl,
}: {
  to: string
  adminName: string
  memberName: string
  missionTitle: string
  stepTitle: string
  projectName: string
  projectUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Vérification demandée : ${stepTitle}`, `[${appName}] Review requested: ${stepTitle}`),
      text: [
        greeting(adminName),
        '',
        t(
          `${memberName} a terminé une étape et demande votre vérification :`,
          `${memberName} has completed a step and is asking for your review:`,
        ),
        '',
        t(`Mission : ${missionTitle}`, `Mission: ${missionTitle}`),
        t(`Étape : ${stepTitle}`, `Step: ${stepTitle}`),
        t(`Projet : ${projectName}`, `Project: ${projectName}`),
        '',
        t(`Voir le projet : ${projectUrl}`, `View the project: ${projectUrl}`),
        signature(appName),
      ].join('\n'),
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
          <div style="margin-bottom:20px">
            <span style="display:inline-block;padding:2px 10px;border-radius:4px;font-size:11px;font-weight:700;background:rgba(234,179,8,0.15);border:1px solid rgba(234,179,8,0.3);color:#fde047;letter-spacing:.5px">${t('VÉRIFICATION DEMANDÉE', 'REVIEW REQUESTED')}</span>
          </div>
          <p style="margin:0 0 8px">${greetingHtml(adminName, true)}</p>
          <p style="margin:0 0 16px;color:rgba(255,255,255,0.7)">${t(
            `<strong style="color:#fff">${escapeHtml(memberName)}</strong> a terminé une étape et demande votre vérification :`,
            `<strong style="color:#fff">${escapeHtml(memberName)}</strong> has completed a step and is asking for your review:`,
          )}</p>
          <div style="margin:0 0 20px;padding:16px 20px;background:rgba(255,255,255,0.04);border-left:3px solid #eab308;border-radius:6px">
            <div style="font-size:12px;color:rgba(255,255,255,0.4);margin-bottom:4px">${t('Mission', 'Mission')}</div>
            <div style="font-size:15px;font-weight:600;color:#fff;margin-bottom:12px">${escapeHtml(missionTitle)}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.4);margin-bottom:4px">${t('Étape à vérifier', 'Step to review')}</div>
            <div style="font-size:14px;font-weight:600;color:#fde047">${escapeHtml(stepTitle)}</div>
            <div style="margin-top:8px;font-size:12px;color:rgba(255,255,255,0.4)">${t('Projet :', 'Project:')} ${escapeHtml(projectName)}</div>
          </div>
          <a href="${escapeHtml(projectUrl)}" style="display:inline-block;padding:12px 24px;background:#eab308;color:#000;text-decoration:none;border-radius:8px;font-weight:700;font-size:14px">${t('Voir et valider', 'Review and approve')} →</a>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">${signatureHtml(appName)}</p>
        </div>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
