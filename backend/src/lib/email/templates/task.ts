import { getTransporter, escapeHtml, getAdminBaseUrl } from '../transport.js'
import { emailLayout, highlightBlock, infoLine } from '../layout.js'
import type { EmailResult } from '../transport.js'
import { colon, daysLabel, formatEmailDate, greeting, greetingHtml, pick, signature, t } from '../i18n.js'

function formatDate(d: Date | string | null | undefined): string {
  if (!d) return '—'
  return formatEmailDate(d, { day: '2-digit', month: 'long', year: 'numeric' })
}

/**
 * Envoie un email de notification d'assignation de tâche.
 */
export async function sendTaskAssignedEmail({
  to,
  assigneeName,
  taskTitle,
  projectName,
  projectId,
  assignedBy,
  dueDate,
  priority,
}: {
  to: string
  assigneeName: string
  taskTitle: string
  projectName: string
  projectId: string
  assignedBy: string
  dueDate?: string | null
  priority?: string | null
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'contact@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const projectUrl = `${baseUrl}/projets/${projectId}?tab=tasks`

  // Calcul du délai
  let deadlineInfo = ''
  if (dueDate) {
    const now = new Date()
    const due = new Date(dueDate)
    const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays > 0) {
      deadlineInfo = t(`${daysLabel(diffDays)} pour la réaliser`, `${daysLabel(diffDays)} to complete it`)
    } else if (diffDays === 0) {
      deadlineInfo = t("À rendre aujourd'hui", 'Due today')
    } else {
      deadlineInfo = t(`En retard de ${daysLabel(diffDays)}`, `${daysLabel(diffDays)} overdue`)
    }
  }

  const priorityLabels = pick<Record<string, string>>({
    fr: { URGENTE: 'Urgente', HAUTE: 'Haute', NORMALE: 'Normale', BASSE: 'Basse' },
    en: { URGENTE: 'Urgent', HAUTE: 'High', NORMALE: 'Normal', BASSE: 'Low' },
  })
  const priorityColors: Record<string, string> = {
    URGENTE: '#ef4444',
    HAUTE: '#f59e0b',
    NORMALE: '#0ea5e9',
    BASSE: '#94a3b8',
  }
  const prio =
    priority && priorityLabels[priority] ? { label: priorityLabels[priority], color: priorityColors[priority] } : null
  const labels = {
    task: t('Tâche', 'Task'),
    project: t('Projet', 'Project'),
    due: t('Échéance', 'Due date'),
    delay: t('Délai', 'Time left'),
    priority: t('Priorité', 'Priority'),
  }
  const sep = `${colon()} `
  const dueText = dueDate ? formatDate(dueDate) : ''

  const body = `
    <p>${greetingHtml(assigneeName, true)}</p>
    <p>${t(
      `<strong>${escapeHtml(assignedBy)}</strong> vous a assigné une nouvelle tâche :`,
      `<strong>${escapeHtml(assignedBy)}</strong> has assigned you a new task:`,
    )}</p>
    ${highlightBlock(`
      ${infoLine(labels.task, taskTitle)}
      ${infoLine(labels.project, projectName)}
      ${dueDate ? infoLine(labels.due, dueText) : ''}
      ${deadlineInfo ? infoLine(labels.delay, deadlineInfo) : ''}
      ${prio ? `<p style="margin:6px 0;font-size:14px;"><span style="color:#64748b;">${labels.priority}${colon()}</span> <strong style="color:${prio.color};">${prio.label}</strong></p>` : ''}
    `)}
    <p>${t(
      'Connectez-vous pour consulter les détails et commencer à travailler dessus.',
      'Sign in to see the details and get started.',
    )}</p>
  `

  const html = emailLayout({
    title: t('Nouvelle tâche assignée', 'New task assigned'),
    preheader: t(
      `${assignedBy} vous a assigné « ${taskTitle} »${dueDate ? `, échéance le ${dueText}` : ''}`,
      `${assignedBy} assigned you "${taskTitle}"${dueDate ? `, due on ${dueText}` : ''}`,
    ),
    body,
    ctaUrl: projectUrl,
    ctaLabel: t('Voir la tâche', 'View the task'),
    ctaColor: '#0ea5e9',
  })

  const text = [
    greeting(assigneeName),
    '',
    t(
      `${assignedBy} vous a assigné une nouvelle tâche sur le projet « ${projectName} » :`,
      `${assignedBy} has assigned you a new task on the project "${projectName}":`,
    ),
    '',
    `${labels.task}${sep}${taskTitle}`,
    ...(dueDate ? [`${labels.due}${sep}${dueText}`] : []),
    ...(deadlineInfo ? [`${labels.delay}${sep}${deadlineInfo}`] : []),
    ...(prio ? [`${labels.priority}${sep}${prio.label}`] : []),
    '',
    t(`Voir la tâche : ${projectUrl}`, `View the task: ${projectUrl}`),
    '',
    signature(appName),
  ].join('\n')

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(`[${appName}] Nouvelle tâche : ${taskTitle}`, `[${appName}] New task: ${taskTitle}`),
      text,
      html,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}

/**
 * Envoie un email de rappel d'échéance de tâche.
 */
export async function sendTaskReminderEmail({
  to,
  name,
  taskTitle,
  projectName,
  dueDate,
}: {
  to: string
  name: string
  taskTitle: string
  projectName: string
  dueDate: string
}): Promise<EmailResult> {
  const transporter = getTransporter()
  if (!transporter) {
    return { sent: false, error: 'SMTP non configuré (SMTP_USER / SMTP_PASS)' }
  }
  const from = process.env.SMTP_FROM || process.env.SMTP_USER || 'contact@venio.paris'
  const appName = process.env.APP_NAME || 'Venio'
  const baseUrl = getAdminBaseUrl()
  const finalize = t('Pensez à la finaliser avant la date limite.', 'Remember to finish it before the deadline.')

  const body = `
    <p>${greetingHtml(name, true)}</p>
    <p>${t('Une tâche arrive bientôt à échéance :', 'A task is coming up to its due date:')}</p>
    ${highlightBlock(
      `
      ${infoLine(t('Tâche', 'Task'), taskTitle)}
      ${infoLine(t('Projet', 'Project'), projectName)}
      ${infoLine(t('Échéance', 'Due date'), dueDate)}
    `,
      '#f59e0b',
    )}
    <p>${finalize}</p>
  `

  const html = emailLayout({
    title: t('Rappel : tâche bientôt à échéance', 'Reminder: task due soon'),
    preheader: t(`« ${taskTitle} » arrive à échéance le ${dueDate}`, `"${taskTitle}" is due on ${dueDate}`),
    body,
    ctaUrl: `${baseUrl}/gestion`,
    ctaLabel: t('Voir mes tâches', 'View my tasks'),
    ctaColor: '#f59e0b',
  })

  try {
    await transporter.sendMail({
      from: `"${appName}" <${from}>`,
      to,
      subject: t(
        `[${appName}] Rappel : « ${taskTitle} », échéance le ${dueDate}`,
        `[${appName}] Reminder: "${taskTitle}" due on ${dueDate}`,
      ),
      text: [
        greeting(name),
        '',
        t(
          `La tâche « ${taskTitle} » sur le projet « ${projectName} » arrive à échéance le ${dueDate}.`,
          `The task "${taskTitle}" on the project "${projectName}" is due on ${dueDate}.`,
        ),
        '',
        finalize,
        '',
        signature(appName),
      ].join('\n'),
      html,
    })
    return { sent: true }
  } catch (err) {
    return { sent: false, error: (err as Error).message || String(err) }
  }
}
