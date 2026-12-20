import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import User from '../models/User.js'
import * as emailIndex from '../lib/email/index.js'
import { EMAIL_POLICIES, currentEmailLanguage, routeEmail } from '../lib/email/notificationEmail.js'
import { invalidatePreferencesCache, setPreferences } from '../lib/notificationPreferences.js'
import { isChannelConfigurable } from '../lib/notificationRegistry.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function sourceFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== '__tests__' && entry.name !== 'node_modules') out.push(...sourceFiles(full))
    } else if (entry.name.endsWith('.ts') && !entry.name.includes('.test.')) out.push(full)
  }
  return out
}

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('classement des e-mails', () => {
  it('chaque fonction d’envoi exportée est classée, et chaque classement existe', () => {
    const exported = Object.keys(emailIndex).filter((name) => name.startsWith('send'))
    for (const name of exported) expect(EMAIL_POLICIES, name).toHaveProperty(name)
    // Deux envois classés vivent hors de lib/email : l'e-mail prospect Artosera
    // (formulaire public) et le rapport des scripts (destinataires réglés).
    const outside = ['sendArtoseraProspectEmail', 'sendScriptReportEmail']
    for (const name of Object.keys(EMAIL_POLICIES)) {
      if (!outside.includes(name)) expect(exported, name).toContain(name)
    }
  })

  it('un e-mail de notification porte un type dont le canal e-mail est réglable', () => {
    for (const [name, policy] of Object.entries(EMAIL_POLICIES)) {
      if (policy.kind === 'notification') expect(isChannelConfigurable(policy.type, 'email'), name).toBe(true)
    }
  })

  it('aucun module n’importe un gabarit directement (sauf l’e-mail prospect public Artosera)', () => {
    const offenders = sourceFiles(SRC)
      .filter((file) => !file.includes(`${path.sep}lib${path.sep}email${path.sep}`))
      .filter((file) =>
        /from '[^']*email\/templates\/(?!artoseraProspect\.js)[^']*'/.test(fs.readFileSync(file, 'utf8')),
      )
      .map((file) => path.relative(SRC, file))
    expect(offenders).toEqual([])
  })

  it('les e-mails toujours envoyés sont ceux de sécurité, d’accès, de facturation client et des formulaires publics', () => {
    const transactional = Object.entries(EMAIL_POLICIES)
      .filter(([, policy]) => policy.kind === 'transactional')
      .map(([name]) => name)
      .sort()
    expect(transactional).toEqual(
      [
        'sendAdminCredentials',
        'sendArtoseraDevisEmail',
        'sendArtoseraProspectEmail',
        'sendClientActivationEmail',
        'sendContactReceiptEmail',
        'sendEmailChangedNotice',
        'sendEmailChangeConfirmation',
        'sendEmailChangeRequestedNotice',
        'sendInvoiceEmail',
        'sendInvoiceReminderEmail',
        'sendPasswordResetEmail',
        'sendQuoteAvailableEmail',
        'sendScriptReportEmail',
        'sendTestEmail',
        'sendWelcomeEmail',
      ].sort(),
    )
  })
})

afterEach(() => {
  vi.unstubAllEnvs()
})
it('coupe toutes les notifications par défaut tout en préservant les envois transactionnels', async () => {
  vi.stubEnv('VENIO_AUTOMATIC_EMAILS_ENABLED', undefined)
  for (const name of Object.keys(EMAIL_POLICIES) as (keyof typeof EMAIL_POLICIES)[]) {
    if (name === 'sendScriptReportEmail') continue
    const send = vi.fn(async () => ({ sent: true }))
    const result = await routeEmail(name, send)({ to: 'test@example.test' })
    if (EMAIL_POLICIES[name].kind === 'notification') {
      expect(result, name).toEqual({ sent: false, skipped: 'disabled' })
      expect(send, name).not.toHaveBeenCalled()
    } else expect(send, name).toHaveBeenCalledOnce()
  }
})
describe('routeEmail', () => {
  beforeEach(() => {
    vi.stubEnv('VENIO_AUTOMATIC_EMAILS_ENABLED', 'true')
  })
  async function account(email: string, locale: 'fr' | 'en' = 'fr') {
    return User.create({ email, name: 'Compte', role: 'ADMIN', passwordHash: 'x', locale })
  }

  it('ne part pas quand le destinataire a coupé l’e-mail de ce type', async () => {
    const user = await account('coupe@example.test')
    await setPreferences(String(user._id), { TASK_ASSIGNED: { email: false } })
    const send = vi.fn(async () => ({ sent: true }))
    const result = await routeEmail('sendTaskAssignedEmail', send)({ to: 'Coupe@Example.test' })
    expect(result).toEqual({ sent: false, skipped: 'preference' })
    expect(send).not.toHaveBeenCalled()
  })

  it('part quand la préférence est active, ou pour une adresse sans compte', async () => {
    const user = await account('actif@example.test')
    invalidatePreferencesCache(String(user._id))
    const send = vi.fn(async () => ({ sent: true }))
    const route = routeEmail('sendTaskAssignedEmail', send)
    await expect(route({ to: 'actif@example.test' })).resolves.toEqual({ sent: true })
    await expect(route({ to: 'inconnu@example.test' })).resolves.toEqual({ sent: true })
    expect(send).toHaveBeenCalledTimes(2)
  })

  it('un e-mail transactionnel part toujours', async () => {
    const user = await account('secu@example.test')
    await setPreferences(String(user._id), { TASK_ASSIGNED: { email: false }, PROJECT_UPDATE: { email: false } })
    const send = vi.fn(async () => ({ sent: true }))
    await routeEmail('sendPasswordResetEmail', send)({ to: 'secu@example.test' })
    expect(send).toHaveBeenCalledOnce()
  })

  it('retire d’une liste les destinataires qui ont coupé l’e-mail', async () => {
    const off = await account('off@example.test')
    await account('on@example.test')
    await setPreferences(String(off._id), { INTERN_REPORT_SUBMITTED: { email: false } })
    const send = vi.fn(async (args: { to: string[] }) => ({ sent: args.to.length > 0 }))
    await routeEmail('sendInternReportEmail', send)({ to: ['off@example.test', 'on@example.test'] })
    expect(send).toHaveBeenCalledWith({ to: ['on@example.test'] })
  })

  it('rend l’e-mail dans la langue du compte destinataire', async () => {
    await account('english@example.test', 'en')
    let language: string | null = null
    await routeEmail('sendPasswordResetEmail', async () => {
      language = currentEmailLanguage()
      return { sent: true }
    })({ to: 'english@example.test' })
    expect(language).toBe('en')
    expect(currentEmailLanguage()).toBe('fr')
  })
})
