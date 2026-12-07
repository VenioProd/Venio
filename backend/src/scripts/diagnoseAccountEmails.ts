import { pathToFileURL } from 'node:url'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import AuditLog from '../models/AuditLog.js'
import { normalizeAccountEmail } from '../lib/accountEmail.js'

/**
 * Diagnostic en LECTURE SEULE de la normalisation des emails de compte
 * (audit parcours du 7 décembre 2026, C3).
 *
 * Jusqu'ici, la création et la modification d'un compte client passaient
 * l'email par `normalizeEmail()` d'express-validator : pour Gmail, points et
 * `+suffixe` retirés, `googlemail.com` réécrit en `gmail.com` ; sous-adresse
 * retirée aussi pour Outlook/Hotmail/Live, iCloud et Yahoo. La connexion, elle,
 * ne fait que minuscules et `trim`. Désormais tout le monde applique
 * `normalizeAccountEmail` (minuscules + `trim`).
 *
 * Ce changement ne verrouille aucun compte existant : l'email stocké ne change
 * pas, et la saisie qui fonctionnait hier (la forme stockée) fonctionne encore.
 * Mais les comptes déjà altérés restent inaccessibles avec l'adresse réelle du
 * client. L'adresse d'origine n'est pas conservée ; ce script la retrouve quand
 * c'est possible :
 *   - fiche CRM d'origine (`User.originLead` → `Lead.contactEmail`) ;
 *   - échecs de connexion « compte inconnu » du journal (`AuditLog` LOGIN_FAILED)
 *     dont l'adresse, passée par l'ancienne normalisation, donne l'email stocké.
 * Les autres comptes sur un domaine concerné sont listés « à risque, non
 * détectable » : seul le client sait s'il a saisi des points ou un `+suffixe`.
 *
 * Rien n'est écrit. La correction (remettre l'adresse réelle) se fait à la main
 * depuis la fiche du compte, après vérification auprès du client.
 *
 *   npm --prefix backend run diagnose:account-emails
 */

const GMAIL_DOMAINS = new Set(['gmail.com', 'googlemail.com'])
const PLUS_DOMAINS = new Set(['outlook.com', 'hotmail.com', 'live.com', 'icloud.com', 'me.com'])
const YAHOO_DOMAINS = new Set(['yahoo.com', 'yahoo.fr', 'ymail.com'])

/** Reproduction des règles par défaut de `normalizeEmail()` (validator.js) qui changent l'adresse. */
export function legacyNormalizeEmail(value: string): string {
  const email = normalizeAccountEmail(value)
  const at = email.lastIndexOf('@')
  if (at <= 0) return email
  let local = email.slice(0, at)
  let domain = email.slice(at + 1)
  if (GMAIL_DOMAINS.has(domain)) {
    local = local.split('+')[0].replace(/\./g, '')
    domain = 'gmail.com'
  } else if (PLUS_DOMAINS.has(domain)) {
    local = local.split('+')[0]
  } else if (YAHOO_DOMAINS.has(domain)) {
    local = local.split('-')[0]
  }
  return `${local}@${domain}`
}

export function isAffectedDomain(email: string): boolean {
  const domain = email.slice(email.lastIndexOf('@') + 1)
  return GMAIL_DOMAINS.has(domain) || PLUS_DOMAINS.has(domain) || YAHOO_DOMAINS.has(domain)
}

export interface AccountEmailFinding {
  id: string
  storedEmail: string
  role: string
  status: 'DETECTED' | 'AT_RISK'
  candidates: string[]
  sources: string[]
}

export async function diagnoseAccountEmails({ log = console.log }: { log?: (message: string) => void } = {}): Promise<
  AccountEmailFinding[]
> {
  log('Diagnostic en lecture seule : aucune écriture en base.')
  const users = await User.find({}).select('_id email role originLead').lean()
  const findings: AccountEmailFinding[] = []

  // Échecs de connexion sur une adresse inconnue, regroupés par forme « ancienne normalisation ».
  const failed = await AuditLog.find({ action: 'LOGIN_FAILED', email: { $nin: ['', null] } })
    .select('email')
    .lean()
  const failedByLegacy = new Map<string, Set<string>>()
  for (const entry of failed) {
    const typed = normalizeAccountEmail(entry.email)
    if (!typed) continue
    const legacy = legacyNormalizeEmail(typed)
    if (legacy === typed) continue
    if (!failedByLegacy.has(legacy)) failedByLegacy.set(legacy, new Set())
    failedByLegacy.get(legacy)!.add(typed)
  }

  for (const user of users) {
    const stored = String(user.email ?? '')
    const candidates = new Set<string>()
    const sources: string[] = []

    if (user.originLead) {
      const lead = await Lead.findById(user.originLead).select('contactEmail').lean()
      const original = normalizeAccountEmail(lead?.contactEmail)
      if (original && original !== stored && legacyNormalizeEmail(original) === stored) {
        candidates.add(original)
        sources.push('fiche CRM d’origine')
      }
    }
    const typed = failedByLegacy.get(stored)
    if (typed) {
      for (const address of typed) if (address !== stored) candidates.add(address)
      if (typed.size) sources.push('échecs de connexion')
    }

    if (candidates.size) {
      findings.push({
        id: String(user._id),
        storedEmail: stored,
        role: String(user.role),
        status: 'DETECTED',
        candidates: [...candidates],
        sources,
      })
    } else if (isAffectedDomain(stored)) {
      findings.push({
        id: String(user._id),
        storedEmail: stored,
        role: String(user.role),
        status: 'AT_RISK',
        candidates: [],
        sources: [],
      })
    }
  }

  const detected = findings.filter((f) => f.status === 'DETECTED')
  const atRisk = findings.filter((f) => f.status === 'AT_RISK')
  for (const f of detected) {
    log(
      `Écart détecté : ${f.id} (${f.role}) stocké « ${f.storedEmail} », saisi « ${f.candidates.join(' », « ')} » (${f.sources.join(', ')})`,
    )
  }
  for (const f of atRisk) {
    log(`À risque, non détectable : ${f.id} (${f.role}) « ${f.storedEmail} »`)
  }
  log(`Résumé : ${users.length} comptes ; ${detected.length} écarts détectés ; ${atRisk.length} à risque sans preuve.`)
  return findings
}

export async function main(): Promise<void> {
  dotenv.config()
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI manquant')
  await mongoose.connect(uri, { autoIndex: false, autoCreate: false })
  try {
    await diagnoseAccountEmails()
  } finally {
    await mongoose.disconnect()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().catch((error: unknown) => {
    console.error('Erreur fatale :', error)
    process.exitCode = 1
  })
}
