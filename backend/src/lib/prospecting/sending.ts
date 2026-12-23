import mongoose, { type Types } from 'mongoose'
import CrmSettings from '../../models/CrmSettings.js'
import Prospect, { type IProspect, type IProspectMessage } from '../../models/Prospect.js'
import { getProspectingSettings } from '../../models/ProspectingSettings.js'
import { parisParts, parisWallTimeToDate } from '../../automation/jobs/crmParisTime.js'
import { isPhoneSuppressed } from '../callGuards.js'
import { screenBulkRecipients } from '../crmBulkEmailGuard.js'
import { buildUnsubscribeUrl } from '../crmPrivacy.js'
import { isInSendWindow } from '../crmSequences.js'
import { EmailTransportUnavailableError, sendBulkEmail } from '../email/send.js'
import logger from '../logger.js'
import { AUTOMATED_CHANNELS, MOCKUP_PLACEHOLDER, type ProspectChannel, type ProspectStage } from './constants.js'
import { channelTarget, hostOf, mockupUrl, ProspectingError } from './prospects.js'

/**
 * Envoi des messages de prospection.
 *
 * - Rien ne part sans l'approbation d'un humain : un agent ne peut que rédiger des brouillons.
 * - Les e-mails approuvés partent par petits paquets, les jours ouvrés de 8 h à 20 h, sous un plafond quotidien.
 * - Chaque message est marqué SENDING avant l'appel SMTP : au plus un envoi, même après un arrêt brutal.
 * - WhatsApp, réseaux sociaux, formulaire et téléphone : Venio prépare le texte, un humain envoie et le note.
 */

export const EMAILS_PER_TICK = 4
/** Un premier message et deux relances ; au-delà, on n'insiste plus. */
export const MAX_CONTACTS = 3
const STALE_SENDING_MS = 15 * 60 * 1000
const DAY_MS = 86_400_000
const CLOSED_STAGES: ProspectStage[] = ['REPLIED', 'CONVERTED', 'DISCARDED']

export interface MessageRef {
  prospect: string
  message: string
}

export type RefusalReason =
  'NOT_FOUND' | 'NOT_AUTOMATED' | 'NOT_A_DRAFT' | 'CLOSED' | 'DO_NOT_CONTACT' | 'NO_TARGET' | 'NO_MOCKUP' | 'NO_SOURCE'

const findMessage = (prospect: IProspect, id: string): IProspectMessage | undefined =>
  prospect.messages.find((message) => String(message._id) === id)

/** Ce qui empêche un message de partir, quel que soit le canal. */
async function refusal(prospect: IProspect, message: IProspectMessage): Promise<RefusalReason | null> {
  if (CLOSED_STAGES.includes(prospect.stage)) return 'CLOSED'
  if (prospect.doNotContact) return 'DO_NOT_CONTACT'
  const target = channelTarget(prospect, message.channel)
  if (!target) return 'NO_TARGET'
  if (message.body.includes(MOCKUP_PLACEHOLDER) && !prospect.mockupToken) return 'NO_MOCKUP'
  // Une opposition vaut pour l'entreprise : l'adresse comme le numéro sont contrôlés sur tous les canaux.
  if (prospect.email && (await screenBulkRecipients([prospect.email])).blocked.length > 0) return 'DO_NOT_CONTACT'
  const region = (await CrmSettings.getSettings()).callDefaultRegion || 'FR'
  for (const phone of [prospect.phone, prospect.whatsapp])
    if (phone && (await isPhoneSuppressed(phone, region))) return 'DO_NOT_CONTACT'
  return null
}

export function renderBody(prospect: IProspect, message: IProspectMessage, signature: string): string {
  const url = prospect.mockupToken ? mockupUrl(prospect.mockupToken) : ''
  const body = message.body.replaceAll(MOCKUP_PLACEHOLDER, url)
  if (message.channel !== 'EMAIL') return body
  // Information due à la personne quand ses coordonnées n'ont pas été recueillies auprès d'elle (RGPD, art. 14).
  const origin = prospect.sources[0] ? hostOf(prospect.sources[0]) : ''
  return [
    body,
    signature.trim(),
    `Vos coordonnées professionnelles ont été trouvées sur ${origin}. Vous pouvez vous opposer à tout nouveau message avec le lien ci-dessous.`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** Approuve des e-mails : ils rejoignent la file d'envoi. */
export async function approveMessages(refs: MessageRef[], actor: string) {
  const approved: MessageRef[] = []
  const refused: (MessageRef & { reason: RefusalReason })[] = []
  for (const ref of refs) {
    const prospect = mongoose.isValidObjectId(ref.prospect)
      ? await Prospect.findById(ref.prospect).lean<IProspect>()
      : null
    const message = prospect && findMessage(prospect, ref.message)
    let reason: RefusalReason | null = null
    if (!prospect || !message) reason = 'NOT_FOUND'
    else if (!AUTOMATED_CHANNELS.includes(message.channel)) reason = 'NOT_AUTOMATED'
    else if (message.status !== 'DRAFT') reason = 'NOT_A_DRAFT'
    else if (prospect.sources.length === 0) reason = 'NO_SOURCE'
    else reason = await refusal(prospect, message)
    if (reason) {
      refused.push({ ...ref, reason })
      continue
    }
    const result = await Prospect.updateOne(
      { _id: ref.prospect, messages: { $elemMatch: { _id: ref.message, status: 'DRAFT' } } },
      {
        $set: {
          'messages.$.status': 'APPROVED',
          'messages.$.approvedBy': actor,
          'messages.$.approvedAt': new Date(),
          'messages.$.error': '',
        },
      },
    )
    if (result.modifiedCount) approved.push(ref)
    else refused.push({ ...ref, reason: 'NOT_A_DRAFT' })
  }
  return { approved, refused }
}

/** Remet en brouillon un e-mail pas encore parti, ou en échec : c'est un humain qui décide de le renvoyer. */
export async function unapproveMessage(ref: MessageRef): Promise<void> {
  const result = await Prospect.updateOne(
    {
      _id: ref.prospect,
      messages: { $elemMatch: { _id: ref.message, status: { $in: ['APPROVED', 'FAILED', 'BLOCKED'] } } },
    },
    { $set: { 'messages.$.status': 'DRAFT', 'messages.$.approvedBy': null, 'messages.$.approvedAt': null } },
  )
  if (!result.modifiedCount) throw new ProspectingError(409, 'NOT_APPROVED', 'Ce message n’est plus en attente d’envoi')
}

/** Texte et lien prêts à l'emploi pour un canal où l'envoi reste manuel. */
export async function prepareManual(
  ref: MessageRef,
): Promise<{ text: string; link: string; channel: ProspectChannel }> {
  const prospect = await Prospect.findById(ref.prospect).lean<IProspect>()
  const message = prospect && findMessage(prospect, ref.message)
  if (!prospect || !message) throw new ProspectingError(404, 'NOT_FOUND', 'Message introuvable')
  const reason = await refusal(prospect, message)
  if (reason) throw new ProspectingError(409, reason, 'Ce prospect ne peut pas recevoir ce message')
  const text = renderBody(prospect, message, '')
  const target = channelTarget(prospect, message.channel)
  let link = target
  if (message.channel === 'WHATSAPP') {
    const digits = target.replace(/^\s*00/, '+').replace(/[^\d+]/g, '')
    const international = digits.startsWith('+') ? digits.slice(1) : digits.replace(/^0/, '33')
    link = `https://wa.me/${international}?text=${encodeURIComponent(text)}`
  } else if (message.channel === 'PHONE') link = `tel:${target.replace(/[^\d+]/g, '')}`
  else if (message.channel === 'EMAIL') link = ''
  return { text, link, channel: message.channel }
}

function contactUpdate(contactCount: number, followUpDays: number, now: Date) {
  return {
    contactCount: contactCount + 1,
    lastContactAt: now,
    nextFollowUpAt: contactCount + 1 >= MAX_CONTACTS ? null : new Date(now.getTime() + followUpDays * DAY_MS),
    stage: 'CONTACTED',
  }
}

/** L'utilisateur a envoyé lui-même le message (WhatsApp, réseau social…). */
export async function markSentManually(ref: MessageRef, actor: string, now = new Date()): Promise<void> {
  const prospect = await Prospect.findById(ref.prospect).lean<IProspect>()
  const message = prospect && findMessage(prospect, ref.message)
  if (!prospect || !message) throw new ProspectingError(404, 'NOT_FOUND', 'Message introuvable')
  if (AUTOMATED_CHANNELS.includes(message.channel))
    throw new ProspectingError(409, 'AUTOMATED_CHANNEL', 'Cet e-mail part depuis Venio')
  const settings = await getProspectingSettings()
  const result = await Prospect.updateOne(
    {
      _id: ref.prospect,
      stage: { $nin: CLOSED_STAGES },
      messages: { $elemMatch: { _id: ref.message, status: 'DRAFT' } },
    },
    {
      $set: {
        'messages.$.status': 'SENT',
        'messages.$.sentAt': now,
        'messages.$.approvedBy': actor,
        ...contactUpdate(prospect.contactCount, settings.followUpDays, now),
      },
    },
  )
  if (!result.modifiedCount) throw new ProspectingError(409, 'NOT_A_DRAFT', 'Ce message est déjà envoyé')
}

function parisDayStart(now: Date): Date {
  const p = parisParts(now)
  return parisWallTimeToDate(p.year, p.month, p.day, 0)
}

export async function emailsStartedToday(now = new Date()): Promise<number> {
  const since = parisDayStart(now)
  const [row] = await Prospect.aggregate<{ n: number }>([
    { $match: { 'messages.sendingAt': { $gte: since } } },
    { $unwind: '$messages' },
    { $match: { 'messages.channel': 'EMAIL', 'messages.sendingAt': { $gte: since } } },
    { $count: 'n' },
  ])
  return row?.n ?? 0
}

const setMessage = (prospect: Types.ObjectId, message: Types.ObjectId, set: Record<string, unknown>) =>
  Prospect.updateOne(
    { _id: prospect, 'messages._id': message },
    { $set: Object.fromEntries(Object.entries(set).map(([key, value]) => [`messages.$.${key}`, value])) },
  )

export interface SendTickSummary {
  sent: number
  failed: number
  blocked: number
  reason?: 'PAUSED' | 'OUTSIDE_WINDOW' | 'DAILY_LIMIT' | 'NO_SMTP'
}

/** Un passage du planificateur (toutes les 5 minutes). */
export async function runSendTick(now = new Date()): Promise<SendTickSummary> {
  const summary: SendTickSummary = { sent: 0, failed: 0, blocked: 0 }
  // Envoi interrompu : on ignore si l'e-mail est parti, donc il n'est pas renvoyé.
  await Prospect.updateMany(
    { messages: { $elemMatch: { status: 'SENDING', sendingAt: { $lt: new Date(now.getTime() - STALE_SENDING_MS) } } } },
    {
      $set: {
        'messages.$[m].status': 'FAILED',
        'messages.$[m].error': 'Envoi interrompu : vérifier avant de renvoyer',
      },
    },
    {
      arrayFilters: [{ 'm.status': 'SENDING', 'm.sendingAt': { $lt: new Date(now.getTime() - STALE_SENDING_MS) } }],
    },
  )
  const settings = await getProspectingSettings()
  if (settings.sendingPaused) return { ...summary, reason: 'PAUSED' }
  if (!isInSendWindow(now)) return { ...summary, reason: 'OUTSIDE_WINDOW' }
  const room = Math.min(EMAILS_PER_TICK, settings.dailyEmailLimit - (await emailsStartedToday(now)))
  if (room <= 0) return { ...summary, reason: 'DAILY_LIMIT' }

  const queue = await Prospect.aggregate<{ _id: Types.ObjectId; message: Types.ObjectId }>([
    { $match: { 'messages.status': 'APPROVED' } },
    { $unwind: '$messages' },
    { $match: { 'messages.status': 'APPROVED', 'messages.channel': 'EMAIL' } },
    { $sort: { 'messages.approvedAt': 1 } },
    { $limit: room },
    { $project: { message: '$messages._id' } },
  ])
  for (const entry of queue) {
    const prospect = await Prospect.findOneAndUpdate(
      { _id: entry._id, messages: { $elemMatch: { _id: entry.message, status: 'APPROVED' } } },
      { $set: { 'messages.$.status': 'SENDING', 'messages.$.sendingAt': new Date() } },
      { returnDocument: 'after' },
    ).lean<IProspect>()
    const message = prospect && findMessage(prospect, String(entry.message))
    if (!prospect || !message) continue
    // L'opposition ou la réponse a pu arriver depuis l'approbation.
    const reason = await refusal(prospect, message)
    if (reason) {
      await setMessage(prospect._id, message._id, { status: 'BLOCKED', error: reason, sendingAt: null })
      summary.blocked += 1
      continue
    }
    try {
      const outcome = await sendBulkEmail({
        subject: message.subject,
        body: renderBody(prospect, message, settings.signature),
        recipients: [{ email: prospect.email, name: prospect.contactName }],
        senderName: settings.senderName,
        personal: true,
        unsubscribeUrl: buildUnsubscribeUrl(null, prospect.email),
        ...(prospect.mockupToken && message.body.includes(MOCKUP_PLACEHOLDER)
          ? { ctaUrl: mockupUrl(prospect.mockupToken), ctaLabel: 'Voir la maquette' }
          : {}),
      })
      if (outcome.failed > 0) {
        await setMessage(prospect._id, message._id, {
          status: 'FAILED',
          error: (outcome.results[0]?.error ?? 'Échec SMTP').slice(0, 500),
        })
        summary.failed += 1
        continue
      }
    } catch (err) {
      if (err instanceof EmailTransportUnavailableError) {
        await setMessage(prospect._id, message._id, { status: 'APPROVED', sendingAt: null })
        return { ...summary, reason: 'NO_SMTP' }
      }
      await setMessage(prospect._id, message._id, { status: 'FAILED', error: (err as Error).message.slice(0, 500) })
      summary.failed += 1
      continue
    }
    const sentAt = new Date()
    await setMessage(prospect._id, message._id, { status: 'SENT', sentAt })
    await Prospect.updateOne(
      { _id: prospect._id, stage: { $nin: CLOSED_STAGES } },
      { $set: contactUpdate(prospect.contactCount, settings.followUpDays, sentAt) },
    )
    summary.sent += 1
  }
  if (summary.sent || summary.failed) logger.info({ ...summary }, '[prospection] envoi des e-mails approuvés')
  return summary
}
