import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import User from '../models/User.js'
import { routeEmail } from '../lib/email/notificationEmail.js'
import { formatEmailAmount, formatEmailDate } from '../lib/email/i18n.js'
import * as auth from '../lib/email/templates/auth.js'
import * as billing from '../lib/email/templates/billing.js'
import * as brief from '../lib/email/templates/brief.js'
import * as contact from '../lib/email/templates/contact.js'
import * as crm from '../lib/email/templates/crm.js'
import * as project from '../lib/email/templates/project.js'
import * as report from '../lib/email/templates/report.js'
import * as task from '../lib/email/templates/task.js'
import * as ticket from '../lib/email/templates/ticket.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

/**
 * Langue du compte (audit options-réglages, C-06) : objet et corps des
 * gabarits suivent la langue du destinataire posée par `routeEmail`.
 * Le transport est remplacé ; on lit le message tel qu'il serait parti.
 */
interface SentMail {
  subject: string
  text: string
  html: string
}
const sendMail = vi.fn(async (_mail: SentMail) => ({ messageId: 'test' }))

vi.mock('../lib/email/transport.js', async () => {
  const actual = await vi.importActual<typeof import('../lib/email/transport.js')>('../lib/email/transport.js')
  return { ...actual, getTransporter: () => ({ sendMail }) }
})

const EN = 'english@example.test'
const FR = 'francais@example.test'

beforeAll(setupMongo)
afterAll(teardownMongo)
afterAll(() => {
  vi.unstubAllEnvs()
})
beforeEach(async () => {
  await clearDb()
  vi.stubEnv('VENIO_AUTOMATIC_EMAILS_ENABLED', 'true')
  sendMail.mockClear()
  await User.create([
    { email: EN, name: 'Jane', role: 'ADMIN', passwordHash: 'x', locale: 'en' },
    { email: FR, name: 'Marie', role: 'ADMIN', passwordHash: 'x', locale: 'fr' },
  ])
})

type Case = [name: string, send: (to: string) => Promise<unknown>]

// Au moins un gabarit par fichier de templates (artosera* gèrent leur langue eux-mêmes).
const CASES: Case[] = [
  [
    'auth.sendPasswordResetEmail',
    (to) => auth.sendPasswordResetEmail({ to, name: 'Sam', resetUrl: 'https://x.test/r' }),
  ],
  [
    'auth.sendClientActivationEmail',
    (to) =>
      auth.sendClientActivationEmail({
        to,
        name: 'Sam',
        email: to,
        activationUrl: 'https://x.test/a',
        expiresAt: new Date('2026-12-24T10:00:00Z'),
      }),
  ],
  ['auth.sendEmailChangedNotice', (to) => auth.sendEmailChangedNotice({ to, name: 'Sam', newEmail: 'new@x.test' })],
  [
    'billing.sendInvoiceEmail',
    (to) =>
      billing.sendInvoiceEmail({
        to,
        name: 'Sam',
        invoiceNumber: 'F-1',
        amount: { value: 1200.5, currency: 'EUR' },
        dueDate: new Date('2026-12-31T10:00:00Z'),
        downloadUrl: 'https://x.test/d',
        paymentUrl: 'https://x.test/p',
      }),
  ],
  [
    'billing.sendQuoteAvailableEmail',
    (to) =>
      billing.sendQuoteAvailableEmail({
        to,
        name: 'Sam',
        quoteLabel: 'D-1',
        projectName: 'Site',
        viewUrl: 'https://x.test/q',
      }),
  ],
  [
    'brief.sendBriefAssignedEmail',
    (to) =>
      brief.sendBriefAssignedEmail({
        to,
        destinataireName: 'Sam',
        briefTitle: 'Logo',
        projectName: 'Site',
        priority: 'P1',
        deadline: '31/12/2026',
        assignedBy: 'Alex',
      }),
  ],
  ['contact.sendContactReceiptEmail', (to) => contact.sendContactReceiptEmail({ to, firstName: 'Sam' })],
  [
    'crm.sendLeadAssignmentEmail',
    (to) =>
      crm.sendLeadAssignmentEmail({
        to,
        assigneeName: 'Sam',
        lead: { company: 'ACME', priority: 'HAUTE', budget: 12000 },
      }),
  ],
  [
    'crm.sendOverdueActionsEmail',
    (to) =>
      crm.sendOverdueActionsEmail({
        to,
        assigneeName: 'Sam',
        leads: [{ company: 'ACME', contactName: 'Bob', nextActionAt: '2026-12-01', daysOverdue: 6 }],
      }),
  ],
  [
    'crm.sendEscalationEmail',
    (to) =>
      crm.sendEscalationEmail({
        to,
        managerName: 'Sam',
        lead: { company: 'ACME', status: 'PROPOSAL', priority: 'URGENTE' },
        assigneeName: 'Alex',
        daysSinceAssignment: 9,
      }),
  ],
  [
    'project.sendProjectStatusEmail',
    (to) =>
      project.sendProjectStatusEmail({
        to,
        recipientName: 'Sam',
        projectName: 'Site',
        oldStatus: 'EN_ATTENTE',
        newStatus: 'EN_COURS',
        projectId: 'p1',
      }),
  ],
  [
    'project.sendInternalMissionAssignedEmail',
    (to) =>
      project.sendInternalMissionAssignedEmail({
        to,
        memberName: 'Sam',
        missionTitle: 'Maquette',
        missionDescription: '',
        projectName: 'Site',
        entity: 'Venio',
        dueDate: '2026-12-31',
        projectUrl: 'https://x.test/p',
      }),
  ],
  [
    'report.sendWeeklyReportEmail',
    (to) =>
      report.sendWeeklyReportEmail({
        to,
        stats: {
          newLeads: 3,
          qualified: 2,
          won: 1,
          lost: 0,
          totalActive: 10,
          pipelineValue: 45000,
          conversionRate: 50,
        },
      }),
  ],
  [
    'report.sendInternReportReminderEmail',
    (to) =>
      report.sendInternReportReminderEmail({
        to,
        internName: 'Sam',
        internType: 'STAGIAIRE',
        poste: 'Design',
        daysSinceLastReport: 3,
        loginUrl: 'https://x.test/l',
      }),
  ],
  [
    'task.sendTaskAssignedEmail',
    (to) =>
      task.sendTaskAssignedEmail({
        to,
        assigneeName: 'Sam',
        taskTitle: 'Maquette',
        projectName: 'Site',
        projectId: 'p1',
        assignedBy: 'Alex',
        dueDate: new Date(Date.now() + 3 * 86_400_000).toISOString(),
        priority: 'HAUTE',
      }),
  ],
  [
    'ticket.sendTicketReplyEmail',
    (to) =>
      ticket.sendTicketReplyEmail({
        to,
        authorName: 'Sam',
        replierName: 'Alex',
        ticketTitle: 'Bug',
        replyMessage: 'Done',
      }),
  ],
]

/** Envoie le gabarit via `routeEmail` (qui pose la langue du destinataire) et rend le message. */
async function render(send: (to: string) => Promise<unknown>, to: string | string[]): Promise<SentMail> {
  // Politique transactionnelle : le test porte sur la langue, pas sur les préférences.
  await routeEmail('sendTestEmail', async (args: { to: string | string[] }) =>
    send(Array.isArray(args.to) ? args.to[0]! : args.to),
  )({ to })
  expect(sendMail).toHaveBeenCalledOnce()
  const mail = sendMail.mock.calls[0]![0]
  vi.stubEnv('VENIO_AUTOMATIC_EMAILS_ENABLED', 'true')
  sendMail.mockClear()
  return mail
}

const FRENCH_WORDS =
  /\b(Bonjour|Votre|votre|Vous|vous|Cordialement|équipe|Rappel|Rapport|Voir|Nouveau|Nouvelle|projet|facture)\b/
const FRENCH_ACCENTS = /[éèêàùçÉ]|&eacute;/

describe('langue des gabarits d’e-mail', () => {
  it.each(CASES)('%s : anglais pour un compte en anglais', async (_name, send) => {
    const mail = await render(send, EN)
    for (const part of [mail.subject, mail.text, mail.html]) {
      expect(part).not.toMatch(FRENCH_WORDS)
      expect(part).not.toMatch(FRENCH_ACCENTS)
    }
    expect(`${mail.text}\n${mail.html}`).toMatch(/Hello|Weekly CRM report/)
  })

  it.each(CASES)('%s : français pour un compte en français', async (_name, send) => {
    const mail = await render(send, FR)
    expect(`${mail.subject}\n${mail.text}`).toMatch(FRENCH_WORDS)
    expect(mail.text).toMatch(/Bonjour|Rapport CRM de la semaine/)
    expect(mail.text).not.toMatch(/\bHello\b/)
  })

  it('reste en français quand l’e-mail a plusieurs destinataires', async () => {
    const mail = await render(
      (to) => auth.sendPasswordResetEmail({ to, name: 'Sam', resetUrl: 'https://x.test/r' }),
      [EN, 'other@example.test'],
    )
    expect(mail.subject).toContain('Réinitialisation de votre mot de passe')
  })

  it('corrige les accents des gabarits français', async () => {
    const mail = await render(
      (to) => auth.sendPasswordResetEmail({ to, name: 'Sam', resetUrl: 'https://x.test/r' }),
      FR,
    )
    expect(mail.subject).toContain('Réinitialisation')
    expect(mail.text).toContain('Vous avez demandé la réinitialisation')
    expect(mail.text).toContain("— L'équipe")
  })
})

describe('formats de date et de montant', () => {
  it('suivent la langue du destinataire', async () => {
    const date = new Date('2026-12-24T10:00:00Z')
    const formats: Record<string, string[]> = {}
    for (const to of [EN, FR]) {
      await routeEmail('sendTestEmail', async () => {
        formats[to] = [
          formatEmailDate(date, { day: 'numeric', month: 'long', year: 'numeric' }),
          formatEmailAmount(12000),
        ]
        return { sent: true }
      })({ to })
    }
    expect(formats[EN]).toEqual(['24 December 2026', '€12,000'])
    expect(formats[FR]![0]).toBe('24 décembre 2026')
    expect(formats[FR]![1]!.replace(/\s/g, ' ')).toBe('12 000 €')
  })

  it('formate les montants bruts passés par les routes (facture)', async () => {
    const send = (to: string) =>
      billing.sendInvoiceEmail({
        to,
        name: 'Sam',
        invoiceNumber: 'F-1',
        amount: { value: 1200.5, currency: 'EUR' },
        dueDate: null,
      })
    const en = await render(send, EN)
    expect(en.text).toContain('1,200.5 EUR')
    expect(en.text).toContain('Not set')
    const fr = await render(send, FR)
    expect(fr.text.replace(/\s/g, ' ')).toContain('1 200,5 EUR')
    expect(fr.text).toContain('Non définie')
  })
})
