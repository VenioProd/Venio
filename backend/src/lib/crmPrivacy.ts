import crypto from 'crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import type { Types } from 'mongoose'
import Lead, { CONSENT_STATUSES, LEGAL_BASES } from '../models/Lead.js'
import LeadActivity from '../models/LeadActivity.js'
import Interaction from '../models/Interaction.js'
import PersonalTask from '../models/PersonalTask.js'
import CrmRuleRun from '../models/CrmRuleRun.js'
import CrmSequenceEnrollment from '../models/CrmSequenceEnrollment.js'
// Modèle référencé par le populate de l'export.
import '../models/CrmSequence.js'
import SuppressionEntry, { type SuppressionReason } from '../models/SuppressionEntry.js'
import CrmSettings from '../models/CrmSettings.js'
import Call from '../models/Call.js'
import CallTranscript from '../models/CallTranscript.js'
import CallAnalysis from '../models/CallAnalysis.js'
import User from '../models/User.js'
import { EXTERNAL_SALES_ROLE } from './externalSales.js'
import { logLeadActivity } from './crmAutomations.js'
import AuditLog from '../models/AuditLog.js'
import { getPublicAppUrl } from './appUrls.js'
import { suppressionHash, suppressionLookupKeys } from './suppressionHash.js'

/**
 * Minimum RGPD du CRM (chantier 3D) : opposition (« ne pas contacter »), liste
 * de suppression globale, lien de désinscription signé, anonymisation et
 * export des données d'un lead.
 *
 * Règle d'or : un e-mail de prospection ne part jamais vers une adresse dont
 * le lead porte `doNotContact` ou qui figure dans la liste de suppression.
 * Les envois concernés (règles, envoi manuel depuis la fiche) appellent
 * `checkProspectContact` juste avant d'envoyer.
 */

export const DO_NOT_CONTACT = 'DO_NOT_CONTACT'
/** Plafond de destinataires d'un envoi manuel depuis la fiche. */
export const MANUAL_EMAIL_MAX_RECIPIENTS = 10
export const ANONYMIZED_RETENTION_LABEL = 'Anonymisé (conservation)'
export const ANONYMIZED_REQUEST_LABEL = 'Anonymisé (demande)'
/** Adresse de remplacement dans le journal des échanges (le schéma exige une adresse). */
export const ANONYMIZED_EMAIL = 'anonymise@anonymise.invalid'
/** Durée de validité d'un lien de désinscription. */
export const UNSUBSCRIBE_TOKEN_TTL_DAYS = 365

type ConsentStatus = (typeof CONSENT_STATUSES)[number]
type LegalBasis = (typeof LEGAL_BASES)[number]
export interface LeadConsent {
  status: ConsentStatus
  basis: LegalBasis
  source: string
  at: Date | null
}
export const DEFAULT_CONSENT: LeadConsent = { status: 'UNKNOWN', basis: 'LEGITIMATE_INTEREST', source: '', at: null }

export function normalizeEmail(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
}

// ───────────────────────── Liste de suppression ─────────────────────────

/**
 * Adresses (normalisées) de la liste qui figurent parmi `emails`, inscrites en clair ou sous forme d'empreinte
 * (opposition conservée après suppression de la fiche).
 */
export async function suppressedAmong(emails: string[]): Promise<Set<string>> {
  const wanted = [...new Set(emails.map(normalizeEmail).filter(Boolean))]
  if (wanted.length === 0) return new Set()
  const { keys, original } = suppressionLookupKeys(wanted)
  const rows = await SuppressionEntry.find({ emailNormalized: { $in: keys } })
    .select('emailNormalized')
    .lean()
  return new Set(rows.map((r) => original.get(r.emailNormalized!)!).filter(Boolean))
}

export async function isEmailSuppressed(email: unknown): Promise<boolean> {
  const normalized = normalizeEmail(email)
  if (!normalized) return false
  return Boolean(await SuppressionEntry.exists({ emailNormalized: { $in: [normalized, suppressionHash(normalized)] } }))
}

/**
 * Garde une opposition sous forme minimale (empreinte), pour une fiche qui va être supprimée. Une inscription
 * en clair existante est remplacée par son empreinte : la personne a demandé l'effacement, la liste n'a plus
 * besoin de relire l'adresse, seulement de la reconnaître.
 */
export async function addHashedEmailSuppression(
  email: unknown,
  opts: { reason: SuppressionReason; createdBy?: string | null },
): Promise<void> {
  const normalized = normalizeEmail(email)
  if (!normalized) return
  const hashed = suppressionHash(normalized)
  const existing = await SuppressionEntry.findOne({ emailNormalized: normalized }).select('reason').lean()
  await SuppressionEntry.updateOne(
    { emailNormalized: hashed },
    {
      $setOnInsert: {
        emailNormalized: hashed,
        reason: existing?.reason ?? opts.reason,
        createdBy: opts.createdBy ?? null,
        leadId: null,
      },
    },
    { upsert: true },
  )
  if (existing) await SuppressionEntry.deleteOne({ _id: existing._id })
}

/** Inscrit une adresse (idempotent : une inscription existante garde sa raison et sa date). */
export async function addSuppression(
  email: unknown,
  opts: { reason: SuppressionReason; createdBy?: string | null; leadId?: Types.ObjectId | string | null },
): Promise<boolean> {
  const emailNormalized = normalizeEmail(email)
  if (!emailNormalized) return false
  const res = await SuppressionEntry.updateOne(
    { emailNormalized },
    {
      $setOnInsert: {
        emailNormalized,
        reason: opts.reason,
        createdBy: opts.createdBy ?? null,
        leadId: opts.leadId ?? null,
      },
    },
    { upsert: true },
  )
  return res.upsertedCount > 0
}

export const CONSENT_WITHDRAWN = 'CONSENT_WITHDRAWN'
export const CONSENT_REQUIRED = 'CONSENT_REQUIRED'
export type ProspectBlockReason = typeof DO_NOT_CONTACT | typeof CONSENT_WITHDRAWN | typeof CONSENT_REQUIRED

export interface ContactCheck {
  allowed: boolean
  reason?: ProspectBlockReason
  /**
   * `LEAD` : opposition posée sur la fiche ; `SUPPRESSION_LIST` : adresse inscrite dans la liste globale ;
   * `CONSENT` : consentement retiré, ou contact non professionnel sans consentement donné.
   */
  via?: 'LEAD' | 'SUPPRESSION_LIST' | 'CONSENT'
}

/** Champs d'un lead lus par les gardes de consentement. */
export interface ConsentFields {
  company?: string | null
  businessContact?: boolean | null
  consent?: unknown
}

/**
 * Contact non professionnel (B2C) : fiche dont la société est « Particulier » (c'est ainsi que le formulaire du
 * site crée la fiche d'une personne sans entreprise) et non marquée « contact professionnel ». Une lecture
 * partielle de la fiche (sans `company`) ne fait pas d'un contact un particulier.
 */
export function isConsumerContact(lead: ConsentFields | null | undefined): boolean {
  if (!lead || lead.businessContact === true) return false
  return typeof lead.company === 'string' && /^\s*particuliers?\s*$/i.test(lead.company)
}

/**
 * Garde de consentement de la prospection par e-mail (art. L34-5 CPCE) :
 * - consentement retiré : plus aucun envoi ;
 * - base légale « consentement » sans consentement donné : pas d'envoi ;
 * - particulier (B2C) sans consentement donné : pas d'envoi.
 * Un professionnel joint sur son adresse professionnelle reste prospectable sur la base de l'intérêt légitime.
 */
export function consentBlock(
  lead: ConsentFields | null | undefined,
): typeof CONSENT_WITHDRAWN | typeof CONSENT_REQUIRED | null {
  if (!lead) return null
  const consent = plainConsent(lead.consent)
  if (consent.status === 'WITHDRAWN') return CONSENT_WITHDRAWN
  if (consent.status === 'GRANTED') return null
  if (consent.basis === 'CONSENT') return CONSENT_REQUIRED
  if (isConsumerContact(lead)) return CONSENT_REQUIRED
  return null
}

/** Même contrôle d'adresse pour les envois unitaires et groupés. */
export async function prospectContacts(emails: string[]) {
  const wanted = [...new Set(emails.map(normalizeEmail).filter(Boolean))]
  if (!wanted.length)
    return {
      suppressed: new Set<string>(),
      opposed: new Set<string>(),
      consentBlocked: new Map<string, ProspectBlockReason>(),
      leads: [],
    }
  const suppressed = await suppressedAmong(wanted)
  const escaped = wanted.map((email) => email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const leads = await Lead.find({
    $or: [
      { contactEmailNormalized: { $in: wanted } },
      { contactEmail: { $in: escaped.map((email) => new RegExp(`^\\s*${email}\\s*$`, 'i')) } },
    ],
  })
    .select('_id contactEmail doNotContact company businessContact consent')
    .lean()
  const opposed = new Set(leads.filter((lead) => lead.doNotContact).map((lead) => normalizeEmail(lead.contactEmail)))
  // Consentement : quand plusieurs fiches portent la même adresse, la plus protectrice l'emporte.
  const consentBlocked = new Map<string, ProspectBlockReason>()
  for (const lead of leads) {
    const block = consentBlock(lead)
    if (!block) continue
    const email = normalizeEmail(lead.contactEmail)
    if (consentBlocked.get(email) !== CONSENT_WITHDRAWN) consentBlocked.set(email, block)
  }
  return { suppressed, opposed, consentBlocked, leads }
}

/**
 * Peut-on écrire à `email` (par défaut l'adresse du lead) ?
 *
 * `purpose` :
 * - `PROSPECTION` (par défaut : séquences, règles, envois groupés) : opposition, liste de suppression,
 *   consentement retiré, particulier ou base « consentement » sans consentement donné ;
 * - `CORRESPONDENCE` (message individuel écrit depuis la fiche, par exemple la réponse à une demande reçue
 *   par le formulaire) : opposition, liste de suppression et consentement retiré seulement.
 */
export async function checkProspectContact(
  lead: ({ doNotContact?: boolean | null; contactEmail?: string | null } & ConsentFields) | null,
  email?: string,
  opts: { purpose?: 'PROSPECTION' | 'CORRESPONDENCE' } = {},
): Promise<ContactCheck> {
  const purpose = opts.purpose ?? 'PROSPECTION'
  if (lead?.doNotContact) return { allowed: false, reason: DO_NOT_CONTACT, via: 'LEAD' }
  const target = email ?? lead?.contactEmail ?? ''
  const { suppressed, opposed, consentBlocked } = await prospectContacts([target])
  const normalized = normalizeEmail(target)
  if (suppressed.has(normalized)) return { allowed: false, reason: DO_NOT_CONTACT, via: 'SUPPRESSION_LIST' }
  if (opposed.has(normalized)) return { allowed: false, reason: DO_NOT_CONTACT, via: 'LEAD' }
  const own = consentBlock(lead)
  const other = consentBlocked.get(normalized) ?? null
  if (own === CONSENT_WITHDRAWN || other === CONSENT_WITHDRAWN)
    return { allowed: false, reason: CONSENT_WITHDRAWN, via: 'CONSENT' }
  // Le consentement manquant se juge sur la fiche visée ; sans fiche (ou lecture sans consentement), sur les
  // fiches qui portent l'adresse. Un retrait, lui, vaut quelle que soit la fiche qui le porte.
  const required = lead && lead.consent !== undefined ? own : (own ?? other)
  if (required === CONSENT_REQUIRED && purpose === 'PROSPECTION')
    return { allowed: false, reason: CONSENT_REQUIRED, via: 'CONSENT' }
  return { allowed: true }
}

// ───────────────────────── Lien de désinscription ─────────────────────────

/**
 * Clé de signature des liens. Même secret que le chiffrement des secrets en
 * base (`lib/secretBox.ts` : CREDENTIALS_KEY, sinon JWT_SECRET), dérivé pour cet
 * usage seul : un jeton de désinscription ne vaut rien ailleurs.
 */
function unsubscribeKey(): Buffer {
  let material = process.env.CREDENTIALS_KEY || process.env.JWT_SECRET || ''
  if (!material) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Secret de signature absent (CREDENTIALS_KEY ou JWT_SECRET) : lien de désinscription impossible')
    }
    material = 'venio-dev-fallback-key'
  }
  return crypto.createHmac('sha256', material).update('crm-unsubscribe:v1').digest()
}

const sign = (body: string) => crypto.createHmac('sha256', unsubscribeKey()).update(body).digest('base64url')

export function signUnsubscribeToken(
  input: { leadId: Types.ObjectId | string; email: string },
  now: Date = new Date(),
  ttlDays: number = UNSUBSCRIBE_TOKEN_TTL_DAYS,
): string {
  const payload = {
    l: String(input.leadId),
    e: normalizeEmail(input.email),
    x: Math.floor(now.getTime() / 1000) + ttlDays * 86400,
  }
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  return `${body}.${sign(body)}`
}

export type UnsubscribeTokenCheck =
  { ok: true; leadId: string; email: string } | { ok: false; reason: 'INVALID' | 'EXPIRED' }

export function verifyUnsubscribeToken(token: unknown, now: Date = new Date()): UnsubscribeTokenCheck {
  if (typeof token !== 'string' || token.length > 2000) return { ok: false, reason: 'INVALID' }
  const [body, signature, extra] = token.split('.')
  if (!body || !signature || extra !== undefined) return { ok: false, reason: 'INVALID' }
  let expected: Buffer
  try {
    expected = Buffer.from(sign(body), 'utf8')
  } catch {
    return { ok: false, reason: 'INVALID' }
  }
  const provided = Buffer.from(signature, 'utf8')
  if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected))
    return { ok: false, reason: 'INVALID' }
  let payload: { l?: unknown; e?: unknown; x?: unknown }
  try {
    payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
  } catch {
    return { ok: false, reason: 'INVALID' }
  }
  if (typeof payload.l !== 'string' || typeof payload.e !== 'string' || typeof payload.x !== 'number')
    return { ok: false, reason: 'INVALID' }
  if (payload.x * 1000 < now.getTime()) return { ok: false, reason: 'EXPIRED' }
  return { ok: true, leadId: payload.l, email: payload.e }
}

/**
 * URL publique du lien de désinscription (le backend sert aussi le site : même origine).
 * `leadId` vide ou nul : lien « par adresse seule » (destinataire d'un envoi groupé absent du CRM) ;
 * la désinscription inscrit alors l'adresse dans la liste de suppression, sans fiche à marquer.
 */
export function buildUnsubscribeUrl(
  leadId: Types.ObjectId | string | null,
  email: string,
  now: Date = new Date(),
): string {
  leadId = leadId ?? ''
  return `${getPublicAppUrl()}/api/public/unsubscribe?token=${encodeURIComponent(signUnsubscribeToken({ leadId, email }, now))}`
}

/**
 * Désinscription par la personne : opposition sur le lead (via le service
 * unique) et inscription de l'adresse dans la liste globale. Idempotente.
 */
export async function applyUnsubscribe(
  leadId: string,
  email: string,
): Promise<{ leadFound: boolean; alreadySuppressed: boolean }> {
  const alreadySuppressed = !(await addSuppression(email, {
    reason: 'UNSUBSCRIBE',
    createdBy: null,
    leadId: isObjectIdLike(leadId) ? leadId : null,
  }))
  // Même adresse dans la base de prospection : la fiche sort de la liste.
  const { default: Prospect } = await import('../models/Prospect.js')
  await Prospect.updateMany(
    { email: normalizeEmail(email), stage: { $ne: 'CONVERTED' } },
    { $set: { doNotContact: true, stage: 'DISCARDED', discardReason: 'Désinscription', nextFollowUpAt: null } },
  )
  const lead = isObjectIdLike(leadId) ? await Lead.findById(leadId) : null
  if (lead && !lead.doNotContact) {
    const { applyLeadChange } = await import('./crmLeadService.js')
    await applyLeadChange(
      lead,
      { doNotContact: true, doNotContactReason: 'UNSUBSCRIBE_LINK' },
      { actor: null, source: 'form', emit: false, validateAssignee: false, labelSuffix: '(lien de désinscription)' },
    )
  }
  return { leadFound: Boolean(lead), alreadySuppressed }
}

const isObjectIdLike = (v: string) => /^[a-f0-9]{24}$/i.test(v)

// ───────────────────────── Patch de la fiche ─────────────────────────

/** Champs RGPD acceptés dans un patch de lead (admin, agent). Les dates sont posées par le service. */
export function normalizePrivacyPatch(body: Record<string, any> = {}): Record<string, any> {
  const out: Record<string, any> = {}
  if (typeof body.doNotContact === 'boolean') out.doNotContact = body.doNotContact
  if (typeof body.doNotContactReason === 'string') out.doNotContactReason = body.doNotContactReason.trim().slice(0, 200)
  if (body.consent && typeof body.consent === 'object' && !Array.isArray(body.consent)) {
    const consent: Partial<LeadConsent> = {}
    if ((CONSENT_STATUSES as readonly string[]).includes(body.consent.status)) consent.status = body.consent.status
    if ((LEGAL_BASES as readonly string[]).includes(body.consent.basis)) consent.basis = body.consent.basis
    if (Object.keys(consent).length > 0) out.consent = consent
  }
  return out
}

export interface PrivacyEvent {
  type: string
  label: string
  payload: Record<string, unknown>
}

function plainConsent(value: unknown): LeadConsent {
  const raw = (
    value && typeof (value as { toObject?: () => unknown }).toObject === 'function'
      ? (value as { toObject: () => unknown }).toObject()
      : value
  ) as Partial<LeadConsent> | null | undefined
  return { ...DEFAULT_CONSENT, ...(raw ?? {}) }
}

/**
 * Prépare la partie RGPD d'un patch (appelé par `applyLeadChange` avant
 * écriture) : fusionne le consentement avec l'existant et date le changement,
 * date l'opposition. Modifie `patch` et rend les événements à journaliser.
 */
export function preparePrivacyChange(
  existing: { consent?: unknown; doNotContact?: boolean | null } | null,
  patch: Record<string, any>,
  source: string,
  now: Date = new Date(),
): PrivacyEvent[] {
  const events: PrivacyEvent[] = []
  if (patch.consent !== undefined) {
    const prev = plainConsent(existing?.consent)
    const asked = (patch.consent ?? {}) as Partial<LeadConsent>
    const next: LeadConsent = { ...prev, ...asked }
    const changed = next.status !== prev.status || next.basis !== prev.basis
    if (existing && !changed) {
      delete patch.consent
    } else {
      next.source = asked.source || source
      next.at = asked.at ?? now
      patch.consent = next
      if (existing) {
        events.push({
          type: 'CONSENT_CHANGED',
          label: `Consentement : ${prev.status} → ${next.status} (base légale ${next.basis})`,
          payload: {
            from: { status: prev.status, basis: prev.basis },
            to: { status: next.status, basis: next.basis },
            source,
          },
        })
      }
    }
  }
  if (patch.doNotContact !== undefined) {
    const was = Boolean(existing?.doNotContact)
    const wanted = Boolean(patch.doNotContact)
    if (existing && wanted === was) {
      delete patch.doNotContact
    } else if (wanted) {
      patch.doNotContactAt = now
      patch.doNotContactReason = patch.doNotContactReason || 'MANUAL'
      events.push({
        type: 'DO_NOT_CONTACT',
        label: 'Opposition : ne plus contacter',
        payload: { reason: patch.doNotContactReason, source },
      })
    } else {
      patch.doNotContactAt = null
      events.push({ type: 'DO_NOT_CONTACT_LIFTED', label: 'Opposition levée sur la fiche', payload: { source } })
    }
  }
  return events
}

// ───────────────────────── Anonymisation ─────────────────────────

/**
 * Efface des entrées d'audit d'une fiche ce qui peut porter des données personnelles : copies avant, après et
 * différences, résumé ; `entityRef` (le nom de la société, parfois celui de la personne) devient `entityRef`.
 * Les fiches fusionnées dans celle-ci sont traitées avec elle : leur historique d'audit porte la même personne.
 */
export async function purgeLeadAudit(leadId: Types.ObjectId | string, entityRef: string) {
  const merged = await LeadActivity.distinct('payload.sourceId', { leadId, type: 'MERGED' })
  const ids = [String(leadId), ...merged.filter((id): id is string => typeof id === 'string')]
  const result = await AuditLog.updateMany(
    { 'metadata.entityType': 'Lead', 'metadata.entityId': { $in: ids } },
    {
      $unset: { 'metadata.before': '', 'metadata.after': '', 'metadata.diff': '' },
      $set: { 'metadata.summary': 'Données effacées (anonymisation)', 'metadata.entityRef': entityRef },
    },
  )
  return result.modifiedCount
}

/** Clés de payload d'activité qui peuvent porter des données personnelles. */
export const PERSONAL_PAYLOAD_KEYS = [
  'message',
  'email',
  'contactEmail',
  'contactName',
  'contactRole',
  'contactPhone',
  'contacts',
  'phone',
  'name',
  'firstName',
  'lastName',
  'qualification',
  'qualificationSummary',
  'to',
  'body',
  'notes',
] as const

/** Champs normalisés que d'autres chantiers peuvent ajouter au lead (doublons) : vidés s'ils existent. */
const NORMALIZED_CONTACT_FIELDS = [
  'contactEmailNormalized',
  'contactPhoneNormalized',
  'emailNormalized',
  'phoneNormalized',
]

type LeadDoc = InstanceType<typeof Lead>

/**
 * Anonymise un lead (pas de suppression : les statistiques, devis et projets
 * restent). Vide les coordonnées et les notes, neutralise le journal des
 * échanges et retire les données personnelles des payloads d'historique.
 * L'opposition éventuelle survit : l'adresse passe dans la liste de suppression.
 */
export async function anonymizeLead(
  lead: LeadDoc,
  opts: { actor: string | null; source: 'admin' | 'scheduler'; reason: 'RETENTION' | 'REQUEST'; now?: Date },
): Promise<{ anonymized: boolean }> {
  if (lead.anonymizedAt) return { anonymized: false }
  const now = opts.now ?? new Date()
  const label = opts.reason === 'RETENTION' ? ANONYMIZED_RETENTION_LABEL : ANONYMIZED_REQUEST_LABEL
  const email = normalizeEmail(lead.contactEmail)
  if (email && (lead.doNotContact || (await isEmailSuppressed(email)))) {
    await addSuppression(email, { reason: 'OPPOSITION', createdBy: opts.actor, leadId: lead._id })
  }
  // Même règle pour le numéro (une opposition détectée par l'analyse compte : personne ne pourra plus la lever).
  const phone = String(lead.contactPhone ?? '').trim()
  if (phone) {
    const { addPhoneSuppression, isPhoneSuppressed } = await import('./callGuards.js')
    const region = (await CrmSettings.getSettings()).callDefaultRegion
    if (lead.doNotCall || lead.doNotContact || lead.callHold || (await isPhoneSuppressed(phone, region))) {
      await addPhoneSuppression(phone, { reason: 'OPPOSITION', createdBy: opts.actor, leadId: lead._id, region })
    }
  }
  // Appels : audio effacé chez l'opérateur, transcripts et analyses supprimés, numéros neutralisés.
  const { eraseLeadCalls } = await import('./telephony/recording.js')
  await eraseLeadCalls(lead._id)

  const patch: Record<string, any> = {
    extraInfo: {},
    ...(lead.company.trim().toLowerCase() === lead.contactName.trim().toLowerCase() ? { company: label } : {}),
    contactName: label,
    contactRole: '',
    contactEmail: '',
    contactPhone: '',
    contacts: [],
    notes: label,
    interactionNotes: '',
    lostComment: '',
    qualification: { need: '', timeline: '', decisionMaker: '', objections: [], competitors: [] },
    anonymizedAt: now,
  }
  for (const field of NORMALIZED_CONTACT_FIELDS) if (Lead.schema.path(field)) patch[field] = ''
  if (lead.closingHandoff?.repNotes) {
    const handoff = (lead.closingHandoff as unknown as { toObject?: () => Record<string, unknown> }).toObject?.() ?? {
      ...lead.closingHandoff,
    }
    patch.closingHandoff = { ...handoff, repNotes: '' }
  }

  const filter = { subjectType: 'LEAD' as const, subjectId: lead._id }
  const recordings = await Interaction.find({ ...filter, audio: { $ne: null } })
    .select('audio')
    .lean()
  for (const interaction of recordings) {
    if (interaction.audio?.filename)
      await fs.rm(path.resolve('uploads', 'interactions', path.basename(interaction.audio.filename)), { force: true })
  }
  // Journal d'audit (équipe et API agent) : les copies de la fiche et le résumé, qui peut citer la personne,
  // disparaissent ; l'entrée reste (qui, quand, quelle action).
  await purgeLeadAudit(lead._id, patch.company ? label : lead.company)
  // `callUndo` garde l'état de la fiche avant un résultat d'appel (interlocuteurs compris) : il disparaît aussi.
  await Interaction.updateMany(filter, { $set: { subject: '', body: label, audio: null }, $unset: { callUndo: '' } })
  await PersonalTask.updateMany({ leadId: lead._id }, { $set: { title: label } })
  await Interaction.updateMany(
    { ...filter, 'recipients.0': { $exists: true } },
    { $set: { 'recipients.$[].email': ANONYMIZED_EMAIL, 'recipients.$[].name': '', 'recipients.$[].error': '' } },
  )
  await LeadActivity.updateMany(
    { leadId: lead._id },
    { $unset: Object.fromEntries(PERSONAL_PAYLOAD_KEYS.map((k) => [`payload.${k}`, ''])) },
  )
  // Analyse d'appel : citation de l'opposition, valeurs avant et après des champs appliqués.
  await LeadActivity.updateMany({ leadId: lead._id, type: 'CALL_OPT_OUT_HOLD' }, { $unset: { 'payload.quote': '' } })
  await LeadActivity.updateMany(
    { leadId: lead._id, type: 'CALL_ANALYSIS_APPLIED' },
    { $unset: { 'payload.fields': '' } },
  )
  // Les e-mails en attente de validation portent l'adresse et le texte : ils ne partiront plus.
  await CrmRuleRun.updateMany({ lead: lead._id, 'steps.0': { $exists: true } }, { $unset: { 'steps.$[].payload': '' } })
  await CrmRuleRun.updateMany({ lead: lead._id, status: 'PENDING' }, { $set: { status: 'SKIP' } })
  const { applyLeadChange } = await import('./crmLeadService.js')
  await applyLeadChange(lead, patch, { actor: opts.actor, source: opts.source, emit: false, validateAssignee: false })

  // Journal des séquences : les objets d'e-mails rendus peuvent porter le nom du contact.
  await CrmSequenceEnrollment.updateMany(
    { lead: lead._id, 'history.0': { $exists: true } },
    { $set: { 'history.$[].message': '' } },
  )
  await logLeadActivity(lead._id, 'ANONYMIZED', label, { reason: opts.reason, source: opts.source }, opts.actor)
  return { anonymized: true }
}

// ───────────────────────── Export (droit d'accès) ─────────────────────────

/**
 * Droit d'accès d'un interlocuteur secondaire : ses coordonnées et l'identification de la structure, sans
 * l'historique du contact principal ni les autres interlocuteurs. `null` si la fiche ou le contact manque.
 */
export async function buildContactDataExport(leadId: Types.ObjectId | string, contactId: string) {
  const lead = await Lead.findById(leadId).select('company contacts contactEmail').lean()
  const wanted = contactId.toLowerCase()
  const contact = lead?.contacts?.find((item) => String(item._id) === wanted)
  if (!lead || !contact) return null
  // Les e-mails qui lui ont été adressés : ses seules lignes de destinataire, avec l'objet et le corps.
  // Adresse partagée avec le contact principal : on ne peut pas dire à qui un e-mail était destiné, il reste au
  // principal.
  const email = normalizeEmail(contact.email)
  const emails =
    email && email !== normalizeEmail(lead.contactEmail)
      ? (
          await Interaction.find({ subjectType: 'LEAD', subjectId: lead._id, 'recipients.0': { $exists: true } })
            .select('kind direction occurredAt subject body recipients')
            .sort({ occurredAt: 1, _id: 1 })
            .lean()
        )
          .map((row) => ({
            ...row,
            recipients: (row.recipients ?? []).filter((item) => normalizeEmail(item.email ?? '') === email),
          }))
          .filter((row) => row.recipients.length > 0)
      : []
  return {
    format: 'venio-crm-personal-data/v1',
    exportedAt: new Date().toISOString(),
    subject: 'CONTACT' as const,
    organization: { _id: lead._id, company: lead.company },
    contact: { name: contact.name, role: contact.role, email: contact.email, phone: contact.phone },
    emails,
  }
}

/**
 * Tout ce que le CRM détient sur le contact principal d'un lead, en JSON. La fiche sort sans ses autres
 * interlocuteurs, qui sont d'autres personnes (voir `buildContactDataExport`).
 * `withholdExternalCalls` : le contenu des appels d'un commercial externe sur une
 * fiche non transmise au closer (segments, sortie d'analyse, décisions de
 * relecture) lui reste réservé ; il est retiré et compté dans `withheld`.
 */
export async function buildPersonalDataExport(
  leadId: Types.ObjectId | string,
  opts: { withholdExternalCalls?: boolean } = {},
) {
  const lead = await Lead.findById(leadId).lean()
  if (!lead) return null
  const { contacts: _others, ...leadOfSubject } = lead
  const email = normalizeEmail(lead.contactEmail)
  const [
    activities,
    interactions,
    tasks,
    ruleRuns,
    suppression,
    sequenceEnrollments,
    calls,
    callTranscripts,
    callAnalyses,
  ] = await Promise.all([
    LeadActivity.find({ leadId: lead._id }).sort({ createdAt: 1, _id: 1 }).lean(),
    Interaction.find({ subjectType: 'LEAD', subjectId: lead._id }).sort({ occurredAt: 1, _id: 1 }).lean(),
    PersonalTask.find({ leadId: lead._id }).select('title status dueDate createdAt').sort({ createdAt: 1 }).lean(),
    CrmRuleRun.find({ lead: lead._id }).select('ruleName trigger status steps createdAt').sort({ createdAt: 1 }).lean(),
    email
      ? SuppressionEntry.findOne({ emailNormalized: email }).select('emailNormalized reason createdAt').lean()
      : null,
    CrmSequenceEnrollment.find({ lead: lead._id })
      .populate('sequence', 'name')
      .select('-openKey')
      .sort({ createdAt: 1 })
      .lean(),
    Call.find({ lead: lead._id })
      .select('status direction to startedAt answeredAt endedAt durationSec recording.status recording.objection')
      .sort({ createdAt: 1 })
      .lean(),
    CallTranscript.find({ lead: lead._id })
      .select('call author status language segments durationSec createdAt')
      .sort({ createdAt: 1 })
      .lean(),
    CallAnalysis.find({ lead: lead._id })
      .select('call author status model output review.at review.decisions createdAt')
      .sort({ createdAt: 1 })
      .lean(),
  ])
  const withheldAuthors = new Set<string>()
  if (opts.withholdExternalCalls && !lead.closingHandoff) {
    const authors = [...callTranscripts, ...callAnalyses].map((row) => row.author)
    const reps = await User.find({ _id: { $in: authors }, role: EXTERNAL_SALES_ROLE })
      .select('_id')
      .lean()
    for (const rep of reps) withheldAuthors.add(String(rep._id))
  }
  const withheld = { callTranscripts: 0, callAnalyses: 0, analysisActivities: 0, recipients: 0, interactions: 0 }
  // Retenue d'opposition sur l'appel d'un externe : sa citation est retenue même si l'analyse a été effacée depuis.
  const holdCalls = activities
    .filter((activity) => activity.type === 'CALL_OPT_OUT_HOLD')
    .map((activity) => (activity.payload as Record<string, unknown> | undefined)?.callId)
    .filter((id): id is string => typeof id === 'string')
  const withheldCalls = new Set<string>()
  if (opts.withholdExternalCalls && !lead.closingHandoff && holdCalls.length) {
    const holdAuthors = await Call.find({ _id: { $in: holdCalls } })
      .select('author')
      .lean()
    const reps = new Set(
      (
        await User.find({ _id: { $in: holdAuthors.map((call) => call.author) }, role: EXTERNAL_SALES_ROLE })
          .select('_id')
          .lean()
      ).map((user) => String(user._id)),
    )
    for (const call of holdAuthors) if (reps.has(String(call.author))) withheldCalls.add(String(call._id))
  }
  const withheldAnalyses = new Set(
    callAnalyses.filter((row) => withheldAuthors.has(String(row.author))).map((row) => String(row._id)),
  )
  // Décisions d'une analyse retenue, recopiées dans le journal de la fiche : retenues de la même façon.
  const exportedActivities = activities.map((activity) => {
    const payload = activity.payload as Record<string, unknown> | undefined
    const retained = withheldAnalyses.has(String(payload?.analysisId))
    if (retained && activity.type === 'CALL_ANALYSIS_APPLIED') {
      withheld.analysisActivities += 1
      return { ...activity, payload: { ...payload, fields: [], ignored: [] } }
    }
    // Citation d'opposition tirée d'une analyse retenue : retenue comme la sortie de l'analyse.
    if (activity.type === 'CALL_OPT_OUT_HOLD' && (retained || withheldCalls.has(String(payload?.callId)))) {
      withheld.analysisActivities += 1
      return { ...activity, payload: { ...payload, quote: '' } }
    }
    return activity
  })
  // Destinataires d'un e-mail autres que la personne concernée (un interlocuteur secondaire, un prédécesseur) :
  // ce sont d'autres personnes, retirées de l'export.
  // Un e-mail adressé seulement à d'autres interlocuteurs de la fiche (adresse distincte de la sienne) sort de
  // l'export : il figure dans celui de son destinataire. Une adresse inconnue (ancien contact, adresse changée)
  // reste ici, faute de pouvoir l'attribuer à quelqu'un d'autre.
  const others = new Set(
    (lead.contacts ?? []).map((contact) => normalizeEmail(contact.email)).filter((item) => item && item !== email),
  )
  const exportedInteractions = interactions.flatMap((interaction) => {
    const recipients = (interaction.recipients ?? []) as { email?: string }[]
    const kept = recipients.filter((recipient) => !others.has(normalizeEmail(recipient.email ?? '')))
    withheld.recipients += recipients.length - kept.length
    if (recipients.length > 0 && kept.length === 0) {
      withheld.interactions += 1
      return []
    }
    return [recipients.length === kept.length ? interaction : { ...interaction, recipients: kept }]
  })
  const transcripts = callTranscripts.map(({ author, ...row }) => {
    if (!withheldAuthors.has(String(author))) return row
    withheld.callTranscripts += 1
    return { ...row, segments: [] }
  })
  const analyses = callAnalyses.map(({ author, ...row }) => {
    if (!withheldAuthors.has(String(author))) return row
    withheld.callAnalyses += 1
    return { ...row, output: null, review: row.review ? { ...row.review, decisions: [] } : row.review }
  })
  return {
    format: 'venio-crm-personal-data/v1',
    exportedAt: new Date().toISOString(),
    subject: 'PRIMARY' as const,
    lead: leadOfSubject,
    activities: exportedActivities,
    interactions: exportedInteractions,
    tasks,
    ruleRuns,
    suppression: suppression ?? null,
    sequenceEnrollments,
    calls,
    callTranscripts: transcripts,
    callAnalyses: analyses,
    withheld,
  }
}

// ───────────────────────── Migration 010 ─────────────────────────

/**
 * Base légale par défaut des leads existants (intérêt légitime) et opposition
 * explicite à `false`. N'écrase rien : seuls les champs absents sont posés.
 * `updatedAt` n'est pas touché (la purge de conservation s'y fie).
 */
export async function backfillLeadPrivacy(dryRun = false) {
  const coll = Lead.collection
  const noConsent = { $or: [{ consent: { $exists: false } }, { consent: null }] }
  const noBasis = {
    consent: { $type: 'object' },
    $or: [{ 'consent.basis': { $exists: false } }, { 'consent.basis': null }, { 'consent.basis': '' }],
  }
  const noStatus = {
    consent: { $type: 'object' },
    $or: [{ 'consent.status': { $exists: false } }, { 'consent.status': null }, { 'consent.status': '' }],
  }
  const noDoNotContact = { doNotContact: { $exists: false } }
  const counts = {
    missingConsent: await coll.countDocuments(noConsent),
    missingBasis: await coll.countDocuments(noBasis),
    missingStatus: await coll.countDocuments(noStatus),
    missingDoNotContact: await coll.countDocuments(noDoNotContact),
  }
  if (dryRun) return { dryRun: true, ...counts, modified: 0 }
  let modified = 0
  modified += (
    await coll.updateMany(noConsent, {
      $set: { consent: { status: 'UNKNOWN', basis: 'LEGITIMATE_INTEREST', source: 'MIGRATION_010', at: null } },
    })
  ).modifiedCount
  modified += (await coll.updateMany(noBasis, { $set: { 'consent.basis': 'LEGITIMATE_INTEREST' } })).modifiedCount
  modified += (await coll.updateMany(noStatus, { $set: { 'consent.status': 'UNKNOWN' } })).modifiedCount
  modified += (
    await coll.updateMany(noDoNotContact, {
      $set: { doNotContact: false, doNotContactAt: null, doNotContactReason: '' },
    })
  ).modifiedCount
  await SuppressionEntry.createIndexes()
  return { dryRun: false, ...counts, modified }
}
