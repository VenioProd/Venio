import { appUrl, APP_PATHS } from '../../appUrls.js'
import { getTransporter, escapeHtml, getAdminBaseUrl } from '../transport.js'
import type { EmailResult } from '../transport.js'
import { daysLabel, formatEmailAmount, greeting, greetingHtml, signature, signatureHtml, t } from '../i18n.js'

/** « stagiaire » / « alternant(e) » dans la langue de l'e-mail. */
function internTypeLabel(internType: 'STAGIAIRE' | 'ALTERNANT'): string {
  return internType === 'ALTERNANT' ? t('alternant(e)', 'work-study student') : t('stagiaire', 'intern')
}

/**
 * Envoie un email aux SUPER_ADMIN quand un stagiaire/alternant soumet un rapport d'activité.
 */
export async function sendInternReportEmail({
  to,
  internName,
  internType,
  reportDate,
  poste,
  contenu,
  tachesCount,
  attachmentsCount,
}: {
  to: string | string[]
  internName: string
  internType: 'STAGIAIRE' | 'ALTERNANT'
  reportDate: string
  poste: string
  contenu: string
  tachesCount: number
  attachmentsCount: number
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const typeLabel = internTypeLabel(internType)
  const preview = contenu.length > 200 ? contenu.slice(0, 200) + '…' : contenu
  const tasksText = t(
    `${tachesCount} tâche${tachesCount > 1 ? 's' : ''} réalisée${tachesCount > 1 ? 's' : ''}`,
    `${tachesCount} task${tachesCount === 1 ? '' : 's'} completed`,
  )
  const attachmentsText = t(
    `${attachmentsCount} pièce${attachmentsCount > 1 ? 's' : ''} jointe${attachmentsCount > 1 ? 's' : ''}`,
    `${attachmentsCount} attachment${attachmentsCount === 1 ? '' : 's'}`,
  )

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to: Array.isArray(to) ? to.join(', ') : to,
      subject: t(
        `[${appName}] Nouveau rapport — ${internName} (${reportDate})`,
        `[${appName}] New report — ${internName} (${reportDate})`,
      ),
      text: [
        greeting(),
        '',
        t(
          `${internName} (${typeLabel} — ${poste}) vient de soumettre un rapport d'activité pour le ${reportDate}.`,
          `${internName} (${typeLabel} — ${poste}) has just submitted an activity report for ${reportDate}.`,
        ),
        '',
        t('Aperçu :', 'Preview:'),
        preview,
        '',
        tachesCount > 0 ? tasksText : '',
        attachmentsCount > 0 ? attachmentsText : '',
        '',
        t(`Voir les rapports : ${baseUrl}/stagiaires`, `View reports: ${baseUrl}/stagiaires`),
        '',
        `— ${appName}`,
      ]
        .filter(Boolean)
        .join('\n'),
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b;">
          <div style="background: #0f172a; padding: 24px; border-radius: 12px 12px 0 0;">
            <h2 style="margin: 0; color: #0ea5e9; font-size: 18px;">${escapeHtml(appName)}</h2>
          </div>
          <div style="background: #ffffff; padding: 28px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h3 style="margin: 0 0 8px; font-size: 16px; color: #0f172a;">${t("Nouveau rapport d'activité", 'New activity report')}</h3>
            <p style="margin: 0 0 20px; color: #64748b; font-size: 14px;">
              <strong style="color: #0f172a;">${escapeHtml(internName)}</strong>
              <span style="display: inline-block; margin: 0 6px; padding: 1px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; background: ${internType === 'ALTERNANT' ? '#f3e8ff' : '#e0f2fe'}; color: ${internType === 'ALTERNANT' ? '#7c3aed' : '#0369a1'};">${typeLabel}</span>
              — ${escapeHtml(poste)} · ${escapeHtml(reportDate)}
            </p>
            <div style="background: #f8fafc; border-left: 3px solid #0ea5e9; border-radius: 0 6px 6px 0; padding: 14px 16px; margin-bottom: 20px; font-size: 14px; color: #334155; line-height: 1.6;">
              ${escapeHtml(preview).replace(/\n/g, '<br>')}
            </div>
            ${
              tachesCount > 0 || attachmentsCount > 0
                ? `
            <p style="font-size: 13px; color: #64748b; margin: 0 0 20px;">
              ${tachesCount > 0 ? tasksText : ''}
              ${tachesCount > 0 && attachmentsCount > 0 ? ' · ' : ''}
              ${attachmentsCount > 0 ? attachmentsText : ''}
            </p>`
                : ''
            }
            <a href="${baseUrl}/stagiaires" style="display: inline-block; padding: 10px 20px; background: #0ea5e9; color: #fff; text-decoration: none; border-radius: 8px; font-size: 14px; font-weight: 600;">${t('Voir le rapport', 'View the report')}</a>
          </div>
          <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">— ${escapeHtml(appName)}</p>
        </div>
      `,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message }
  }
}

/**
 * Envoie un email au stagiaire/alternant quand son rapport est validé.
 */
export async function sendReportValidatedEmail({
  to,
  internName,
  internType,
  reportDate,
  adminName,
  commentaire,
}: {
  to: string
  internName: string
  internType: 'STAGIAIRE' | 'ALTERNANT'
  reportDate: string
  adminName: string
  commentaire?: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'notifications@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const typeLabel = internTypeLabel(internType)
  const commentWord = t('Commentaire', 'Comment')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Ton rapport du ${reportDate} a été validé`,
        `[${appName}] Your report for ${reportDate} has been approved`,
      ),
      text: [
        greeting(internName),
        '',
        t(
          `Ton rapport d'activité du ${reportDate} a été validé par ${adminName}.`,
          `Your activity report for ${reportDate} has been approved by ${adminName}.`,
        ),
        commentaire ? `\n${commentWord}${t(' :', ':')} ${commentaire}` : '',
        '',
        `— ${appName}`,
      ]
        .filter(Boolean)
        .join('\n'),
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 520px; margin: 0 auto; color: #1e293b;">
          <div style="background: #0f172a; padding: 24px; border-radius: 12px 12px 0 0;">
            <h2 style="margin: 0; color: #0ea5e9; font-size: 18px;">${escapeHtml(appName)}</h2>
          </div>
          <div style="background: #ffffff; padding: 28px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
            <h3 style="margin: 0 0 16px; font-size: 16px; color: #0f172a;">${t('Rapport validé', 'Report approved')}</h3>
            <p style="margin: 0 0 16px; color: #334155; font-size: 14px; line-height: 1.6;">
              ${greetingHtml(internName, true)}<br>
              ${t(
                `ton rapport d'activité du <strong>${escapeHtml(reportDate)}</strong> a été validé par <strong>${escapeHtml(adminName)}</strong>.`,
                `your activity report for <strong>${escapeHtml(reportDate)}</strong> has been approved by <strong>${escapeHtml(adminName)}</strong>.`,
              )}
              <span style="display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; background: ${internType === 'ALTERNANT' ? '#f3e8ff' : '#e0f2fe'}; color: ${internType === 'ALTERNANT' ? '#7c3aed' : '#0369a1'};">${typeLabel}</span>
            </p>
            ${
              commentaire
                ? `
            <div style="background: #f5f3ff; border-left: 3px solid #8b5cf6; border-radius: 0 6px 6px 0; padding: 12px 16px; margin-bottom: 16px; font-size: 14px; color: #334155; line-height: 1.6;">
              <span style="font-size: 11px; font-weight: 600; color: #8b5cf6; display: block; margin-bottom: 4px;">${commentWord}</span>
              ${escapeHtml(commentaire).replace(/\n/g, '<br>')}
            </div>`
                : ''
            }
          </div>
          <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">— ${escapeHtml(appName)}</p>
        </div>
      `,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message }
  }
}

interface WeeklyReportStats {
  newLeads: number
  qualified: number
  won: number
  lost: number
  totalActive: number
  pipelineValue: number
  conversionRate: number
}

/**
 * Envoie le rapport hebdomadaire CRM.
 */
export async function sendWeeklyReportEmail({
  to,
  stats,
}: {
  to: string
  stats: WeeklyReportStats
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'admin@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const crmUrl = appUrl(APP_PATHS.adminCrm())
  const pipeline = formatEmailAmount(stats.pipelineValue)
  const heading = t('Rapport CRM de la semaine', 'Weekly CRM report')
  const labels = {
    newLeads: t('Nouveaux leads', 'New leads'),
    qualified: t('Leads qualifiés', 'Qualified leads'),
    won: t('Leads gagnés', 'Leads won'),
    lost: t('Leads perdus', 'Leads lost'),
    rate: t('Taux de réussite (affaires conclues)', 'Win rate (deals closed)'),
    active: t('Total leads actifs', 'Total active leads'),
    pipeline: t('Valeur pipeline', 'Pipeline value'),
  }
  const sep = t(' : ', ': ')
  const cellStyle = 'padding: 8px; border-bottom: 1px solid #eee;'
  const valueStyle = `${cellStyle} font-weight: 600; text-align: right;`

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Rapport CRM hebdomadaire`, `[${appName}] Weekly CRM report`),
      text: [
        heading,
        '',
        `${labels.newLeads}${sep}${stats.newLeads}`,
        `${labels.qualified}${sep}${stats.qualified}`,
        `${labels.won}${sep}${stats.won}`,
        `${labels.lost}${sep}${stats.lost}`,
        `${labels.rate}${sep}${stats.conversionRate}%`,
        '',
        `${labels.active}${sep}${stats.totalActive}`,
        `${labels.pipeline}${sep}${pipeline}`,
        '',
        t(`Accéder au CRM : ${crmUrl}`, `Open the CRM: ${crmUrl}`),
        '',
        signature(appName),
      ].join('\n'),
      html: [
        `<h2>${heading}</h2>`,
        '<table style="width: 100%; max-width: 400px; border-collapse: collapse; margin: 16px 0;">',
        `<tr><td style="${cellStyle}">${labels.newLeads}</td><td style="${valueStyle}">${stats.newLeads}</td></tr>`,
        `<tr><td style="${cellStyle}">${labels.qualified}</td><td style="${valueStyle} color: #0ea5e9;">${stats.qualified}</td></tr>`,
        `<tr><td style="${cellStyle}">${labels.won}</td><td style="${valueStyle} color: #22c55e;">${stats.won}</td></tr>`,
        `<tr><td style="${cellStyle}">${labels.lost}</td><td style="${valueStyle} color: #ef4444;">${stats.lost}</td></tr>`,
        `<tr><td style="${cellStyle}">${labels.rate}</td><td style="${valueStyle}">${stats.conversionRate}%</td></tr>`,
        `<tr style="background: #f3f4f6;"><td style="padding: 8px;">${labels.active}</td><td style="padding: 8px; font-weight: 600; text-align: right;">${stats.totalActive}</td></tr>`,
        `<tr style="background: #f3f4f6;"><td style="padding: 8px;">${labels.pipeline}</td><td style="padding: 8px; font-weight: 600; text-align: right;">${escapeHtml(pipeline)}</td></tr>`,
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

/**
 * Envoie un rappel par email au stagiaire/alternant pour soumettre son rapport.
 */
export async function sendInternReportReminderEmail({
  to,
  internName,
  internType,
  poste,
  daysSinceLastReport,
  loginUrl,
}: {
  to: string
  internName: string
  internType: 'STAGIAIRE' | 'ALTERNANT'
  poste: string
  daysSinceLastReport: number
  loginUrl: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) return { sent: false, error: 'SMTP non configuré' }

  const appName = process.env.APP_NAME || 'Venio'
  const typeLabel = internTypeLabel(internType)
  const delay =
    daysSinceLastReport === 0
      ? t("aujourd'hui", 'today')
      : t(`il y a ${daysLabel(daysSinceLastReport)}`, `${daysLabel(daysSinceLastReport)} ago`)
  const please = t('Merci de le soumettre dès que possible.', 'Please submit it as soon as possible.')

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER || `notifications@venio.paris`,
      to,
      subject: t(
        `[${appName}] Rappel : rapport d'activité en attente`,
        `[${appName}] Reminder: activity report pending`,
      ),
      text: [
        greeting(internName),
        '',
        t(
          `Nous n'avons pas encore reçu ton rapport d'activité (dernier rapport : ${delay}).`,
          `We haven't received your activity report yet (last report: ${delay}).`,
        ),
        t(
          `Merci de le soumettre dès que possible depuis ton espace : ${loginUrl}`,
          `Please submit it as soon as possible from your space: ${loginUrl}`,
        ),
        '',
        signature(appName),
      ].join('\n'),
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;background:#0a0a0f;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(255,255,255,0.08)">
          <p style="margin:0 0 16px">${t('Bonjour', 'Hello')} <strong>${escapeHtml(internName)}</strong> <span style="display:inline-block;padding:1px 8px;border-radius:4px;font-size:11px;font-weight:600;background:${internType === 'ALTERNANT' ? '#f3e8ff' : '#e0f2fe'};color:${internType === 'ALTERNANT' ? '#7c3aed' : '#0369a1'}">${typeLabel}</span>,</p>
          <p style="margin:0 0 16px;color:rgba(255,255,255,0.7)">${t(
            `Ton rapport d'activité pour le poste <strong>${escapeHtml(poste)}</strong> n'a pas encore été soumis (dernier rapport : <strong>${escapeHtml(delay)}</strong>).`,
            `Your activity report for the <strong>${escapeHtml(poste)}</strong> role hasn't been submitted yet (last report: <strong>${escapeHtml(delay)}</strong>).`,
          )}</p>
          <p style="margin:0 0 24px;color:rgba(255,255,255,0.7)">${please}</p>
          <a href="${escapeHtml(loginUrl)}" style="display:inline-block;padding:12px 24px;background:#0ea5e9;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;font-size:14px">${t('Soumettre mon rapport', 'Submit my report')}</a>
          <p style="margin:24px 0 0;font-size:12px;color:rgba(255,255,255,0.3)">${signatureHtml(appName)}</p>
        </div>`,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
