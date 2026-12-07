import fs from 'node:fs/promises'
import path from 'node:path'
import mongoose, { type ClientSession, type Types } from 'mongoose'
import Lead, { LEAD_PROJECTS } from '../models/Lead.js'
import SalesCommission from '../models/SalesCommission.js'
import LeadActivity from '../models/LeadActivity.js'
import Interaction from '../models/Interaction.js'
import PersonalTask from '../models/PersonalTask.js'
import CrmRuleRun from '../models/CrmRuleRun.js'
import CrmSequenceEnrollment from '../models/CrmSequenceEnrollment.js'
import User from '../models/User.js'
import CrmSettings from '../models/CrmSettings.js'
import type { ICrmSettings } from '../types/models/index.js'
import { calculateLeadScore, logLeadActivity, notifyAssignment, shouldAutoQualify } from './crmAutomations.js'
import { assertWonClientEmail, processWonLead, type WonLeadOutcome } from './crmClientConversion.js'
import { normalizedLeadFields } from './crmDedup.js'
import { LEAD_TEXT_MAX, normalizeEnrichedLeadFields, parseOptionalDate } from './crmLeadFields.js'
import { normalizePrivacyPatch, preparePrivacyChange } from './crmPrivacy.js'
import { emitLeadChanges } from './crmRules.js'
import { isAssignableCrmUser } from './crmScope.js'
import { entityFromProject, isGroupEntity } from './groupEntities.js'
import { createNotification } from './notifications.js'
import { notifySuperAdmins } from './notifyHelpers.js'
import { keepReplacedAt, normalizeContacts } from './leadContacts.js'

/**
 * Point d'entrée unique des modifications de lead.
 *
 * Fiche admin, action groupée, API agent, formulaire public et règles
 * d'automatisation passent par `applyLeadChange` : une même modification
 * produit partout les mêmes effets (historique des statuts, automatisations de
 * statut, score, conversion d'un lead gagné, événements des règles). Les
 * différences voulues entre canaux (e-mail d'assignation, notifications) sont
 * décrites dans `SOURCE_POLICY`, pas dispersées dans les routes.
 */

export const CRM_STATUSES = ['LEAD', 'QUALIFIED', 'CONTACTED', 'DEMO', 'PROPOSAL', 'WON', 'LOST'] as const
export const LEAD_PRIORITIES = ['BASSE', 'NORMALE', 'HAUTE', 'URGENTE'] as const
export const LEAD_TEMPERATURES = ['FROID', 'TIEDE', 'CHAUD', 'TRES_CHAUD'] as const
const CLOSED_STATUSES = ['WON', 'LOST']

export type LeadChangeSource = 'admin' | 'bulk' | 'agent' | 'form' | 'rule' | 'scheduler' | 'analysis'

export interface LeadChangeContext {
  /** Utilisateur à l'origine du changement ; `null` pour le système (formulaire, règle, agent sans identité). */
  actor: string | null
  source: LeadChangeSource
  /** Réglages déjà chargés (action groupée) ; relus sinon. */
  settings?: ICrmSettings
  /** Session de l'écriture et de son historique ; les événements sont émis après validation de la transaction. */
  session?: ClientSession
  /** Émettre les événements des règles (défaut : oui). Une règle les émet elle-même, avec sa profondeur. */
  emit?: boolean
  /** Contrôler que l'assigné est un membre actif habilité (défaut : oui). */
  validateAssignee?: boolean
  /** Complète le payload des activités STATUS_CHANGE, ASSIGNED et ARCHIVED / RESTORED (ex. `ruleId`). */
  activityMeta?: Record<string, unknown>
  /** Suffixe ajouté aux libellés d'activité, ex. « (action groupée) ». */
  labelSuffix?: string
}

interface SourcePolicy {
  /** Passage automatique LEAD → QUALIFIED quand budget et source sont connus. */
  autoQualify: boolean
  /** E-mail au commercial nouvellement assigné (réglage `emailOnAssignment`). */
  assignmentEmail: boolean
  /** Notification du créateur et de l'assigné à chaque changement de statut hors WON. */
  statusNotifications: boolean
}

/**
 * Ce qui diffère volontairement d'un canal à l'autre. L'action groupée et les
 * règles n'envoient ni e-mail ni notification par lead : 200 leads traités ne
 * doivent pas produire 200 messages, et une règle qui change un statut garde
 * la main sur ses propres notifications. Les tâches planifiées (escalade,
 * archivage des perdus) suivent la même politique que les règles : elles
 * envoient elles-mêmes leurs alertes, une fois par lead et par fenêtre.
 */
export const SOURCE_POLICY: Record<LeadChangeSource, SourcePolicy> = {
  admin: { autoQualify: true, assignmentEmail: true, statusNotifications: true },
  agent: { autoQualify: true, assignmentEmail: false, statusNotifications: true },
  form: { autoQualify: true, assignmentEmail: false, statusNotifications: false },
  bulk: { autoQualify: false, assignmentEmail: false, statusNotifications: false },
  rule: { autoQualify: false, assignmentEmail: false, statusNotifications: false },
  scheduler: { autoQualify: false, assignmentEmail: false, statusNotifications: false },
  // Analyse d'appel validée par un humain (lib/callAnalysis) : même politique que l'action groupée.
  analysis: { autoQualify: false, assignmentEmail: false, statusNotifications: false },
}

/** Erreur métier : la route la traduit dans son propre format d'erreur. */
export class LeadChangeError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details: Record<string, unknown> = {},
  ) {
    super(message)
    this.name = 'LeadChangeError'
  }
}

export function isLeadChangeError(err: unknown): err is LeadChangeError {
  return err instanceof LeadChangeError
}

type LeadDoc = InstanceType<typeof Lead>
type LeadTarget = LeadDoc | Types.ObjectId | string | null

export interface LeadChangeResult {
  lead: LeadDoc
  created: boolean
  /** Statut et assigné avant la modification ; `null` pour une création. */
  before: { status: string; assignedTo: unknown } | null
  /** Transitions de statut écrites dans l'historique, dans l'ordre. */
  transitions: Array<{ from: string; to: string; auto: boolean }>
  assigneeChanged: boolean
  statusActivityIds: Types.ObjectId[]
  /** Résultat de la conversion WON ; `null` si le lead n'est pas gagné. */
  won: WonLeadOutcome | null
}

// ───────────────────────── Normalisation ─────────────────────────

const isObjectId = (v: unknown): v is string => typeof v === 'string' && mongoose.isValidObjectId(v)

/**
 * Normalise un corps de requête en patch de lead : seuls les champs connus et
 * valides passent. Commun à l'admin et à l'agent.
 *
 * `lenientAssignee` : un identifiant d'assigné mal formé devient `null`
 * (comportement historique de l'API agent) au lieu d'être transmis pour être
 * refusé par la validation.
 */
export function normalizeLeadPatch(
  body: Record<string, any> = {},
  opts: { lenientAssignee?: boolean; callOutcome?: boolean } = {},
): Record<string, any> {
  const payload: Record<string, any> = {}
  // API agent : dernier résultat d'appel saisi directement (voir assertCallOutcome).
  if (opts.callOutcome) Object.assign(payload, normalizeCallOutcomePatch(body))
  if (body.company !== undefined) payload.company = String(body.company || '').trim()
  if (body.contactName !== undefined) payload.contactName = String(body.contactName || '')
  if (body.contactRole !== undefined)
    payload.contactRole = String(body.contactRole || '')
      .trim()
      .slice(0, 120)
  if (body.contactEmail !== undefined) payload.contactEmail = String(body.contactEmail || '')
  if (body.contactPhone !== undefined) payload.contactPhone = String(body.contactPhone || '')
  const contacts = normalizeContacts(body.contacts)
  if (contacts) payload.contacts = contacts
  if (body.source !== undefined) payload.source = String(body.source || '')
  if (typeof body.project === 'string' && (['', ...LEAD_PROJECTS] as string[]).includes(body.project))
    payload.project = body.project
  // Entité du groupe : valeur connue seulement ; une valeur inconnue est ignorée comme les autres énumérations.
  if (isGroupEntity(body.entity)) payload.entity = body.entity
  if (typeof body.status === 'string' && (CRM_STATUSES as readonly string[]).includes(body.status))
    payload.status = body.status
  if (typeof body.priority === 'string' && (LEAD_PRIORITIES as readonly string[]).includes(body.priority))
    payload.priority = body.priority
  if (body.budget !== undefined) {
    const value = Number(body.budget)
    payload.budget = Number.isNaN(value) ? null : value
  }
  if (body.nextActionAt !== undefined) payload.nextActionAt = body.nextActionAt ? new Date(body.nextActionAt) : null
  if (body.lastContactAt !== undefined) payload.lastContactAt = body.lastContactAt ? new Date(body.lastContactAt) : null
  if (body.notes !== undefined) payload.notes = String(body.notes || '')
  // Lot P : contact professionnel (seul appelable) ; « non joignable » ne se lève qu'à la main.
  if (typeof body.businessContact === 'boolean') payload.businessContact = body.businessContact
  if (body.callUnreachableAt === null) payload.callUnreachableAt = null
  if (body.serviceType !== undefined) payload.serviceType = String(body.serviceType || '')
  if (
    typeof body.leadTemperature === 'string' &&
    (LEAD_TEMPERATURES as readonly string[]).includes(body.leadTemperature)
  ) {
    payload.leadTemperature = body.leadTemperature
  }
  if (body.interactionNotes !== undefined) payload.interactionNotes = String(body.interactionNotes || '')
  if (body.lostReason !== undefined) payload.lostReason = String(body.lostReason || '').trim()
  if (body.lostComment !== undefined) payload.lostComment = String(body.lostComment || '')
  if (body.assignedTo !== undefined) {
    payload.assignedTo = opts.lenientAssignee
      ? isObjectId(body.assignedTo)
        ? body.assignedTo
        : null
      : body.assignedTo || null
  }
  // Valeurs normalisées pour la détection de doublons (voir lib/crmDedup), déduites des champs saisis présents.
  return {
    ...payload,
    ...normalizeEnrichedLeadFields(body),
    ...normalizePrivacyPatch(body),
    ...normalizedLeadFields(payload),
  }
}

/**
 * Dernier résultat d'appel écrit par l'API agent : `lastCallOutcome` (valeur des résultats configurés,
 * `null` pour effacer) et `lastCallAt` (défaut : maintenant). Ne consigne aucun appel et ne déclenche
 * aucun effet du résultat (opposition, perte, rappel…) : seuls ces deux champs changent.
 */
export function normalizeCallOutcomePatch(body: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {}
  if (body.lastCallOutcome !== undefined) {
    out.lastCallOutcome = body.lastCallOutcome === null || body.lastCallOutcome === '' ? null : body.lastCallOutcome
    if (body.lastCallAt === undefined) out.lastCallAt = out.lastCallOutcome === null ? null : new Date()
  }
  if (body.lastCallAt !== undefined) out.lastCallAt = parseOptionalDate(body.lastCallAt)
  return out
}

// ───────────────────────── Validation ─────────────────────────

/** Le résultat d'appel suit la liste configurée (couleurs, statistiques) : une valeur hors liste est refusée. */
export function assertCallOutcome(patch: Record<string, any>, settings: Pick<ICrmSettings, 'callOutcomes'>): void {
  const outcome = patch.lastCallOutcome
  if (outcome !== undefined && outcome !== null) {
    const allowed = (settings.callOutcomes ?? []).map((item) => item.value)
    if (typeof outcome !== 'string' || !allowed.includes(outcome)) {
      throw new LeadChangeError(400, 'INVALID_CALL_OUTCOME', "Résultat d'appel inconnu", { allowed })
    }
  }
  if (patch.lastCallAt instanceof Date && Number.isNaN(patch.lastCallAt.getTime())) {
    throw new LeadChangeError(400, 'INVALID_CALL_DATE', "Date d'appel invalide")
  }
}

const STUDENT_COUNT_MAX = 1_000_000
const SOFTWARE_MAX_ITEMS = 30

/**
 * Champs de prospection des écoles : effectif entier positif ou nul, fin d'essai datée, logiciels pris
 * dans la liste des réglages. Un logiciel déjà porté par le lead reste accepté même s'il a quitté la
 * liste : on ne bloque pas une modification sans rapport.
 */
export function assertSchoolFields(
  patch: Record<string, any>,
  settings: Pick<ICrmSettings, 'softwareOptions'>,
  existing: { currentSoftware?: string[] } | null = null,
): void {
  const count = patch.studentCount
  if (count !== undefined && count !== null) {
    if (typeof count !== 'number' || !Number.isInteger(count) || count < 0 || count > STUDENT_COUNT_MAX) {
      throw new LeadChangeError(
        400,
        'INVALID_STUDENT_COUNT',
        'Effectif invalide : nombre entier positif ou nul attendu',
      )
    }
  }
  if (patch.trialEndsAt instanceof Date && Number.isNaN(patch.trialEndsAt.getTime())) {
    throw new LeadChangeError(400, 'INVALID_TRIAL_END', "Date de fin d'essai invalide")
  }
  if (patch.currentSoftware !== undefined) {
    const list = patch.currentSoftware
    const allowed = settings.softwareOptions ?? []
    if (!Array.isArray(list) || !list.every((value) => typeof value === 'string')) {
      throw new LeadChangeError(400, 'INVALID_SOFTWARE', 'Logiciels : liste de libellés attendue', { allowed })
    }
    const kept = new Set(existing?.currentSoftware ?? [])
    const invalid = list.filter(
      (value) => value.length > LEAD_TEXT_MAX.software || (!allowed.includes(value) && !kept.has(value)),
    )
    if (invalid.length > 0 || list.length > SOFTWARE_MAX_ITEMS) {
      throw new LeadChangeError(400, 'INVALID_SOFTWARE', 'Logiciel inconnu', { allowed, invalid })
    }
  }
}

/** La liste des motifs de perte est fermée : une valeur hors liste rendrait les statistiques de perte inexploitables. */
export function assertLostReason(reason: unknown, settings: Pick<ICrmSettings, 'lostReasons'>): void {
  if (typeof reason !== 'string' || reason === '') return
  if (!settings.lostReasons.includes(reason)) {
    throw new LeadChangeError(400, 'INVALID_LOST_REASON', 'Motif de perte inconnu', { allowed: settings.lostReasons })
  }
}

/** Un lead ne se confie qu'à un membre actif de l'équipe habilité à le suivre. */
export async function assertAssignable(userId: unknown): Promise<void> {
  if (userId == null || userId === '') return
  if (!(await isAssignableCrmUser(String(userId)))) {
    throw new LeadChangeError(
      400,
      'INVALID_ASSIGNEE',
      'Commercial introuvable, inactif ou non habilité à suivre un lead',
    )
  }
}

// ───────────────────────── Effets de statut ─────────────────────────

function addDays(days: number): Date {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date
}

/** Automatisations de base pilotées par les réglages, à l'arrivée dans un statut. */
function applyStatusAutomations(lead: LeadDoc, status: string, settings: ICrmSettings): void {
  if (status === 'CONTACTED' && !lead.lastContactAt && settings.autoLastContactOnContacted) {
    lead.lastContactAt = new Date()
  }
  if (status === 'PROPOSAL' && !lead.nextActionAt && settings.autoNextActionOnProposal) {
    lead.nextActionAt = addDays(settings.proposalFollowUpDays || 3)
  }
  if (status === 'DEMO' && !lead.nextActionAt && settings.autoNextActionOnDemo) {
    lead.nextActionAt = addDays(settings.demoFollowUpDays || 1)
  }
  if (CLOSED_STATUSES.includes(status) && settings.clearNextActionOnClose) {
    lead.nextActionAt = null
  }
}

function notifyStatusChange(lead: LeadDoc, from: string, to: string, actor: string | null): void {
  const recipients = new Set<string>()
  if (lead.assignedTo) recipients.add(String(lead.assignedTo))
  if (lead.createdBy) recipients.add(String(lead.createdBy))
  if (actor) recipients.delete(actor)
  for (const recipientId of recipients) {
    createNotification({
      recipient: recipientId,
      type: 'CRM_LEAD_STATUS_CHANGED',
      title: `Lead ${lead.company} — ${to}`,
      message: `Statut passé de ${from} à ${to}`,
      link: `/admin/crm/leads/${lead._id}`,
      metadata: { leadId: String(lead._id) },
    }).catch(() => {})
  }
}

function notifyWon(lead: LeadDoc, actor: string | null): void {
  notifySuperAdmins({
    type: 'CRM_LEAD_CONVERTED',
    title: '🎉 Nouveau client signé',
    message: `${lead.company} (lead converti en WON)`,
    link: `/admin/crm/leads/${lead._id}`,
    metadata: { leadId: String(lead._id) },
    excludeUserId: actor ?? undefined,
  }).catch(() => {})
}

// ───────────────────────── Point d'entrée ─────────────────────────

async function resolveLead(target: LeadTarget): Promise<LeadDoc | null> {
  if (target == null) return null
  if (target instanceof Lead) return target as LeadDoc
  return Lead.findById(target)
}

/**
 * Crée (`target` = `null`) ou modifie un lead et en applique tous les effets.
 *
 * Les contrôles d'accès (périmètre, droit de réassigner) restent dans les
 * routes : ils dépendent de l'appelant. Le service contrôle ce qui vaut pour
 * tous : motif de perte dans la liste fermée, assigné habilité.
 *
 * Lève `LeadChangeError` : 400 sur une donnée refusée (rien n'est écrit), 404
 * si le lead désigné par son identifiant n'existe pas.
 */
export async function applyLeadChange(
  target: LeadTarget,
  input: Record<string, any>,
  ctx: LeadChangeContext,
): Promise<LeadChangeResult> {
  // Copie : la préparation RGPD complète le patch (dates), sans toucher à l'objet de l'appelant.
  const patch: Record<string, any> = { ...input }
  const policy = SOURCE_POLICY[ctx.source]
  const settings = ctx.settings ?? (await CrmSettings.getSettings())
  const suffix = ctx.labelSuffix ? ` ${ctx.labelSuffix}` : ''

  const existing = await resolveLead(target)
  if (target != null && !existing) throw new LeadChangeError(404, 'NOT_FOUND', 'Lead not found')
  const created = !existing

  // Validation commune, avant toute écriture.
  if (patch.lostReason !== undefined) assertLostReason(patch.lostReason, settings)
  assertSchoolFields(patch, settings, existing)
  // Le poste d'appel contrôle déjà ses résultats (et son annulation restaure l'ancien) : seule l'API agent est vérifiée ici.
  if (ctx.source === 'agent') assertCallOutcome(patch, settings)
  const oldAssignee = existing?.assignedTo ? String(existing.assignedTo) : null
  const assigneeTouched = patch.assignedTo !== undefined && String(patch.assignedTo ?? '') !== String(oldAssignee ?? '')
  if (assigneeTouched && ctx.validateAssignee !== false) await assertAssignable(patch.assignedTo)

  if ((patch.status ?? existing?.status) === 'WON') {
    try {
      await assertWonClientEmail(
        {
          contactEmail: patch.contactEmail ?? existing?.contactEmail,
          clientAccountId: patch.clientAccountId ?? existing?.clientAccountId,
        },
        ctx.session,
      )
    } catch (err) {
      if ((err as { code?: string }).code === 'CLIENT_EMAIL_CONFLICT') {
        throw new LeadChangeError(409, 'CLIENT_EMAIL_CONFLICT', (err as Error).message)
      }
      throw err
    }
  }

  // Consentement et opposition : fusion avec l'existant, dates posées ici.
  const privacyEvents = preparePrivacyChange(existing, patch, ctx.source)

  const lead: LeadDoc = existing ?? new Lead({})
  const before = existing ? { status: String(existing.status), assignedTo: existing.assignedTo } : null
  const transitions: LeadChangeResult['transitions'] = []

  // Les appelants qui n'ont pas passé par normalizeLeadPatch (formulaire, fusion) obtiennent quand même les champs normalisés.
  // `lead` est `existing` : la chaîne des interlocuteurs remplacés se lit avant d'être écrasée.
  const previousContacts = existing?.contacts?.map(({ name, role, email, phone, replacedAt }) => ({
    name,
    role,
    email,
    phone,
    replacedAt,
  }))
  Object.assign(lead, normalizedLeadFields(patch), patch)
  if (previousContacts && Array.isArray(patch.contacts))
    lead.contacts = keepReplacedAt(patch.contacts, previousContacts) as typeof lead.contacts
  // Sans entité explicite, un nouveau lead prend celle de son projet (Arrow → ARROW, le reste → VENIO).
  if (created && patch.entity === undefined) lead.entity = entityFromProject(lead.project)

  const enterStatus = (from: string, to: string, auto: boolean) => {
    transitions.push({ from, to, auto })
    lead.statusChangedAt = new Date()
    applyStatusAutomations(lead, to, settings)
  }

  if (created) {
    // Le statut initial n'est pas une transition, mais ses automatisations s'appliquent.
    lead.statusChangedAt = new Date()
    applyStatusAutomations(lead, lead.status, settings)
  } else if (before && lead.status !== before.status) {
    enterStatus(before.status, lead.status, false)
  }

  // Auto-qualification : budget et source connus, encore au stade LEAD.
  if (policy.autoQualify && settings.autoQualifyEnabled && lead.status === 'LEAD' && shouldAutoQualify(lead as any)) {
    lead.status = 'QUALIFIED' as LeadDoc['status']
    enterStatus('LEAD', 'QUALIFIED', true)
  }

  if (settings.scoringEnabled) {
    lead.score = calculateLeadScore(lead as any, settings.scoringWeights as any)
  }

  // L'externe n'a pas accès au lien d'assignation de l'administration.
  lead.$locals.assignmentActorId =
    lead.externalRep && String(lead.assignedTo) === String(lead.externalRep) ? String(lead.externalRep) : ctx.actor
  await lead.save({ session: ctx.session })

  // ── Historique ──
  const logActivity: typeof logLeadActivity = (...args) =>
    logLeadActivity(args[0], args[1], args[2], args[3], args[4], ctx.session)
  const statusActivityIds: Types.ObjectId[] = []
  if (created && settings.activityLogging) {
    await logActivity(
      lead._id,
      'CREATED',
      `Lead créé${suffix}`,
      { company: lead.company, source: ctx.source },
      ctx.actor,
    )
  }
  // Les changements de statut sont toujours consignés : ils fondent l'entonnoir
  // et les vitesses du pilotage, qui ne peut pas reconstituer ceux qui manquent.
  for (const t of transitions) {
    const activity = await logActivity(
      lead._id,
      'STATUS_CHANGE',
      `Statut: ${t.from} → ${t.to}${t.auto ? ' (auto-qualification)' : ''}${suffix}`,
      {
        from: t.from,
        to: t.to,
        source: ctx.source,
        ...(t.auto ? { auto: 'AUTO_QUALIFIED' } : {}),
        ...(ctx.activityMeta ?? {}),
      },
      ctx.actor,
    )
    statusActivityIds.push(activity._id as Types.ObjectId)
  }

  const newAssignee = lead.assignedTo ? String(lead.assignedTo) : null
  const assigneeChanged = created ? Boolean(newAssignee) : newAssignee !== oldAssignee
  if (!created && assigneeChanged && settings.activityLogging) {
    await logActivity(
      lead._id,
      'ASSIGNED',
      `Lead réassigné${suffix}`,
      { from: oldAssignee, to: newAssignee, ...(ctx.activityMeta ?? {}) },
      ctx.actor,
    )
  }
  if (!created && patch.archivedAt !== undefined && settings.activityLogging) {
    await logActivity(
      lead._id,
      lead.archivedAt ? 'ARCHIVED' : 'RESTORED',
      `${lead.archivedAt ? 'Lead archivé' : 'Lead restauré'}${suffix}`,
      { ...(ctx.activityMeta ?? {}) },
      ctx.actor,
    )
  }
  // Consentement et opposition : toujours consignés, ils prouvent le respect des droits de la personne.
  for (const event of privacyEvents) {
    await logActivity(lead._id, event.type, `${event.label}${suffix}`, event.payload, ctx.actor)
  }

  // ── Notifications ──
  if (assigneeChanged && newAssignee && policy.assignmentEmail && settings.emailOnAssignment) {
    User.findById(newAssignee)
      .then((assignee) => (assignee ? notifyAssignment(lead as any, assignee) : null))
      .catch(() => {})
  }

  const becameWon = lead.status === 'WON' && !created && before?.status !== 'WON'
  if (!created && transitions.length > 0 && lead.status !== 'WON' && policy.statusNotifications) {
    notifyStatusChange(lead, before!.status, lead.status, ctx.actor)
  }

  // ── Conversion d'un lead gagné : compte client + projet, une seule fois ──
  let won: WonLeadOutcome | null = null
  if (lead.status === 'WON') {
    won = await processWonLead(lead, ctx.actor, settings.activityLogging)
    if (becameWon) notifyWon(lead, ctx.actor)
  }

  // Séquences : opposition, désinscription, anonymisation, archivage ou statut d'arrêt
  // closent les inscriptions ouvertes du lead, quel que soit le canal (et même sans émission
  // d'événements). Import différé : le module des séquences importe les règles, qui importent ce service.
  if (!created && !ctx.session) {
    const { stopSequencesOnLeadChange } = await import('./crmSequences.js')
    await stopSequencesOnLeadChange(lead, before, ctx.actor)
  }

  if (ctx.emit !== false && !ctx.session) emitLeadChanges(lead, before, ctx.actor)

  return { lead, created, before, transitions, assigneeChanged, statusActivityIds, won }
}

/** Raccourci de création. */
export function createLead(patch: Record<string, any>, ctx: LeadChangeContext): Promise<LeadChangeResult> {
  return applyLeadChange(null, patch, ctx)
}

/**
 * Ce que la suppression d'un lead doit effacer en plus des collections qui lui sont rattachées (R-03) :
 * - l'opposition survit sous forme minimale : empreinte de l'adresse et du numéro dans la liste de suppression,
 *   si la fiche était opposée (prospection, appels, retenue d'analyse) ou déjà inscrite ;
 * - les appels : audio effacé chez l'opérateur, transcriptions et analyses supprimées, numéro neutralisé
 *   (`eraseLeadCalls`, même étape que l'anonymisation), puis les fiches d'appel elles-mêmes ;
 * - les enregistrements joints aux échanges (fichiers locaux) ;
 * - les copies de la fiche dans le journal d'audit (l'entrée reste : qui, quand, quelle action).
 */
async function eraseLeadPersonalTraces(leadId: Types.ObjectId, actor: string | null): Promise<void> {
  const lead = await Lead.findById(leadId)
    .select('contactEmail contactPhone doNotContact doNotCall callHold consent')
    .lean()
  if (!lead) return
  const { addHashedEmailSuppression, isEmailSuppressed, normalizeEmail, purgeLeadAudit } =
    await import('./crmPrivacy.js')
  const opposed =
    Boolean(lead.doNotContact) || (lead.consent as { status?: string } | undefined)?.status === 'WITHDRAWN'
  const email = normalizeEmail(lead.contactEmail)
  if (email && (opposed || (await isEmailSuppressed(email)))) {
    await addHashedEmailSuppression(email, { reason: 'OPPOSITION', createdBy: actor })
  }
  const phone = String(lead.contactPhone ?? '').trim()
  if (phone) {
    const { addHashedPhoneSuppression, isPhoneSuppressed } = await import('./callGuards.js')
    const region = (await CrmSettings.getSettings()).callDefaultRegion
    if (opposed || lead.doNotCall || lead.callHold || (await isPhoneSuppressed(phone, region))) {
      await addHashedPhoneSuppression(phone, { reason: 'OPPOSITION', createdBy: actor, region })
    }
  }
  const { eraseLeadCalls } = await import('./telephony/recording.js')
  await eraseLeadCalls(leadId)
  // Un audio que l'opérateur n'a pas pu effacer (opérateur injoignable) garde sa fiche d'appel : la purge des
  // enregistrements (`recording.deleteAt` posé par `eraseLeadCalls`) le reprendra. Les autres partent.
  const Call = (await import('../models/Call.js')).default
  await Call.deleteMany({
    lead: leadId,
    'recording.status': { $nin: ['RECORDING', 'STOPPED', 'READY'] },
  })
  const recordings = await Interaction.find({ subjectType: 'LEAD', subjectId: leadId, audio: { $ne: null } })
    .select('audio')
    .lean()
  for (const interaction of recordings) {
    if (interaction.audio?.filename)
      await fs.rm(path.resolve('uploads', 'interactions', path.basename(interaction.audio.filename)), { force: true })
  }
  await purgeLeadAudit(leadId, 'Lead supprimé')
}

/**
 * Supprime un lead et ce qui n'a de sens que rattaché à lui : historique,
 * échanges, tâches, exécutions de règles, inscriptions aux séquences, appels, transcriptions, analyses et
 * enregistrements (voir `eraseLeadPersonalTraces`). L'opposition éventuelle est gardée sous forme d'empreinte.
 * Les projets et devis restent (ils portent du chiffre d'affaires).
 */
export async function deleteLeadCascade(
  lead: Pick<LeadDoc, '_id'>,
  opts: { afterMerge?: boolean; actor?: string | null } = {},
): Promise<void> {
  // Une fusion a déjà déplacé commissions, comptes clients et CA vers la cible : sa source peut partir.
  if (!opts.afterMerge) {
    const [won, commission, client] = await Promise.all([
      Lead.exists({ _id: lead._id, status: 'WON' }),
      SalesCommission.exists({ lead: lead._id }),
      User.exists({ originLead: lead._id }),
    ])
    if (won || commission || client) {
      throw new LeadChangeError(
        409,
        'LEAD_DELETE_FORBIDDEN',
        'Ce lead gagné ou lié à un client ou une commission doit être archivé',
      )
    }
  }
  // Effacement (art. 17) : mêmes étapes que l'anonymisation pour ce qui ne part pas avec la fiche. Après une
  // fusion, appels et historique ont été réattachés à la cible : rien à effacer de plus.
  if (!opts.afterMerge) await eraseLeadPersonalTraces(lead._id, opts.actor ?? null)
  await Promise.all([
    LeadActivity.deleteMany({ leadId: lead._id }),
    Interaction.deleteMany({ subjectType: 'LEAD', subjectId: lead._id }),
    PersonalTask.deleteMany({ leadId: lead._id }),
    CrmRuleRun.deleteMany({ lead: lead._id }),
    CrmSequenceEnrollment.deleteMany({ lead: lead._id }),
  ])
  await Lead.deleteOne({ _id: lead._id })
}
