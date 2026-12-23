import crypto from 'node:crypto'
import type { Types } from 'mongoose'
import Lead from '../../models/Lead.js'
import Prospect, { type IProspect } from '../../models/Prospect.js'
import ProspectMockup from '../../models/ProspectMockup.js'
import { normalizeCompanyName, normalizeEmail, normalizePhone } from '../crmDedup.js'
import { getPublicAppUrl } from '../appUrls.js'
import {
  DISCARDING_VERDICTS,
  MOCKUP_MAX_BYTES,
  PROSPECT_CHANNELS,
  PROSPECT_STAGES,
  SITE_VERDICTS,
  type ProspectChannel,
  type ProspectStage,
  type SiteVerdict,
} from './constants.js'

/** Donnée refusée : le message est montré tel quel au poste d'agents ou à l'utilisateur. */
export class ProspectingError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message)
    this.name = 'ProspectingError'
  }
}

type Data = Record<string, unknown>
const str = (value: unknown, max: number): string =>
  typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, max) : ''
const list = (value: unknown, items: number, max: number): string[] =>
  Array.isArray(value)
    ? value
        .map((item) => str(item, max))
        .filter(Boolean)
        .slice(0, items)
    : []
const number = (value: unknown, min: number, max: number): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : null

/** Les adresses viennent du web : seules http et https sont gardées, elles deviennent des liens dans l'admin. */
export function safeUrl(value: unknown, max = 500): string {
  const raw = str(value, max)
  if (!raw) return ''
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`)
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || !url.hostname.includes('.')) return ''
    return url.href.length <= max ? url.href : ''
  } catch {
    return ''
  }
}

export const hostOf = (url: string): string => (url ? new URL(url).hostname.replace(/^www\./, '').toLowerCase() : '')

/** Une page sur ces domaines n'est pas le site de l'entreprise. */
const NOT_A_WEBSITE =
  /(^|\.)(facebook|instagram|linkedin|tiktok|pagesjaunes|tripadvisor|google|doctolib|planity|treatwell|societe|pappers|yelp)\.[a-z.]+$/

/** Champs descriptifs acceptés d'un agent ou d'un import ; seuls les champs fournis sont rendus. */
export function normalizeProspectFields(input: Data): Partial<IProspect> {
  const out: Data = {}
  const texts: Record<string, number> = {
    company: 200,
    activity: 200,
    address: 300,
    postalCode: 20,
    city: 120,
    employeeRange: 60,
    contactName: 120,
    contactRole: 120,
    phone: 40,
    whatsapp: 40,
    channelReason: 300,
    hook: 600,
    openingHours: 600,
    brandNotes: 1000,
  }
  for (const [key, max] of Object.entries(texts)) if (input[key] !== undefined) out[key] = str(input[key], max)
  if (input.siret !== undefined) {
    const siret = str(input.siret, 40).replace(/\s/g, '')
    out.siret = /^\d{14}$/.test(siret) ? siret : ''
  }
  if (input.email !== undefined) {
    const email = normalizeEmail(input.email)
    out.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email.slice(0, 200) : ''
  }
  for (const key of ['googleMapsUrl', 'instagram', 'facebook', 'linkedin', 'contactFormUrl'])
    if (input[key] !== undefined) out[key] = safeUrl(input[key], key === 'googleMapsUrl' ? 1000 : 500)
  if (input.website !== undefined) {
    const website = safeUrl(input.website)
    const host = hostOf(website)
    const own = !NOT_A_WEBSITE.test(host)
    out.website = own ? website : ''
    out.websiteHost = own ? host : ''
    if (/(^|\.)facebook\.com$/.test(host) && !out.facebook) out.facebook = website
    if (/(^|\.)instagram\.com$/.test(host) && !out.instagram) out.instagram = website
  }
  if (input.googleRating !== undefined) out.googleRating = number(input.googleRating, 0, 5)
  if (input.googleReviewCount !== undefined) out.googleReviewCount = number(input.googleReviewCount, 0, 1e6)
  if (input.priority !== undefined) out.priority = number(input.priority, 0, 100)
  if (input.services !== undefined) out.services = list(input.services, 20, 200)
  if (input.sources !== undefined)
    out.sources = list(input.sources, 10, 1000)
      .map((url) => safeUrl(url, 1000))
      .filter(Boolean)
  if (input.preferredChannel !== undefined)
    out.preferredChannel = PROSPECT_CHANNELS.includes(input.preferredChannel as ProspectChannel)
      ? input.preferredChannel
      : null
  return out as Partial<IProspect>
}

/** Un agent fait avancer une fiche, il ne la ramène jamais en arrière. */
export function advanceStage(current: ProspectStage, next: ProspectStage): ProspectStage {
  return PROSPECT_STAGES.indexOf(next) > PROSPECT_STAGES.indexOf(current) ? next : current
}

export const dedupKeyOf = (company: string, city: string): string =>
  `${normalizeCompanyName(company)}|${normalizeCompanyName(city)}`

/** Entreprise déjà suivie dans le CRM : même e-mail, téléphone ou site, ou même nom dans la même ville. */
async function alreadyInCrm(fields: Partial<IProspect>): Promise<boolean> {
  const or: Data[] = []
  if (fields.email) or.push({ contactEmailNormalized: normalizeEmail(fields.email) })
  const phone = normalizePhone(fields.phone)
  if (phone) or.push({ contactPhoneNormalized: phone })
  if (fields.websiteHost) {
    const host = fields.websiteHost.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    or.push({ website: { $regex: `^(https?://)?(www\\.)?${host}(/|$)`, $options: 'i' } })
  }
  const company = normalizeCompanyName(fields.company)
  if (company && fields.city)
    or.push({
      companyNormalized: company,
      city: { $regex: `^\\s*${fields.city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, $options: 'i' },
    })
  return or.length > 0 && Boolean(await Lead.exists({ $or: or }))
}

export interface ImportResult {
  created: Types.ObjectId[]
  duplicates: number
  inCrm: number
  invalid: number
}

export async function importProspects(niche: Types.ObjectId | string, rows: unknown[]): Promise<ImportResult> {
  const result: ImportResult = { created: [], duplicates: 0, inCrm: 0, invalid: 0 }
  for (const row of rows) {
    const fields = row && typeof row === 'object' ? normalizeProspectFields(row as Data) : {}
    if (!fields.company || !normalizeCompanyName(fields.company)) {
      result.invalid += 1
      continue
    }
    const dedupKey = dedupKeyOf(fields.company, fields.city ?? '')
    const same: Data[] = [{ dedupKey }]
    if (fields.siret) same.push({ siret: fields.siret })
    if (fields.websiteHost) same.push({ websiteHost: fields.websiteHost })
    if (await Prospect.exists({ $or: same })) {
      result.duplicates += 1
      continue
    }
    const inCrm = await alreadyInCrm(fields)
    try {
      const prospect = await Prospect.create({
        ...fields,
        niche,
        dedupKey,
        ...(inCrm ? { stage: 'DISCARDED', discardReason: 'Déjà dans le CRM' } : {}),
      })
      if (inCrm) result.inCrm += 1
      else result.created.push(prospect._id)
    } catch (err) {
      // Deux agents trouvent la même entreprise en même temps : l'index unique tranche.
      if ((err as { code?: number }).code !== 11000) throw err
      result.duplicates += 1
    }
  }
  return result
}

/** Avis sur le site. Bon ou très bon : la fiche sort de la liste. */
export async function applyVerdict(id: Types.ObjectId, data: Data): Promise<void> {
  const verdict = data.siteVerdict as SiteVerdict
  if (!SITE_VERDICTS.includes(verdict) || verdict === 'PENDING')
    throw new ProspectingError(400, 'VALIDATION_ERROR', 'siteVerdict invalide')
  const prospect = await loadWorkable(id)
  if (data.website !== undefined) prospect.set(normalizeProspectFields({ website: data.website }))
  if (verdict === 'NONE') prospect.set({ website: '', websiteHost: '' })
  else if (!prospect.website)
    throw new ProspectingError(400, 'VALIDATION_ERROR', 'Un avis sur le site exige son adresse')
  const discarded = DISCARDING_VERDICTS.includes(verdict)
  prospect.set({
    siteVerdict: verdict,
    siteScore: verdict === 'NONE' ? null : number(data.siteScore, 0, 100),
    siteSummary: str(data.siteSummary, 1000),
    siteIssues: list(data.siteIssues, 12, 300),
    siteCheckedAt: new Date(),
    stage: discarded ? 'DISCARDED' : advanceStage(prospect.stage, 'QUALIFIED'),
    discardReason: discarded ? 'Site déjà satisfaisant' : '',
  })
  await prospect.save()
}

async function loadWorkable(id: Types.ObjectId) {
  const prospect = await Prospect.findById(id)
  if (!prospect) throw new ProspectingError(404, 'NOT_FOUND', 'Prospect introuvable')
  if (prospect.stage === 'DISCARDED' || prospect.stage === 'CONVERTED')
    throw new ProspectingError(409, 'PROSPECT_CLOSED', 'Prospect écarté ou déjà converti')
  return prospect
}

/** Moyen de contact réellement utilisable, quel que soit le choix de l'agent. */
export function channelTarget(prospect: Partial<IProspect>, channel: ProspectChannel): string {
  switch (channel) {
    case 'EMAIL':
      return prospect.email ?? ''
    case 'WHATSAPP':
      return prospect.whatsapp ?? ''
    case 'PHONE':
      return prospect.phone ?? ''
    case 'INSTAGRAM':
      return prospect.instagram ?? ''
    case 'FACEBOOK':
      return prospect.facebook ?? ''
    case 'LINKEDIN':
      return prospect.linkedin ?? ''
    case 'CONTACT_FORM':
      return prospect.contactFormUrl ?? ''
  }
}

export async function applyEnrichment(id: Types.ObjectId, data: Data): Promise<void> {
  const prospect = await loadWorkable(id)
  const fields = normalizeProspectFields(data) as Data
  // L'identité et le site ont été établis avant ; une valeur vide n'efface pas ce qui est connu.
  for (const key of ['company', 'website', 'websiteHost']) delete fields[key]
  for (const [key, value] of Object.entries(fields))
    if (value === '' || value === null || (Array.isArray(value) && value.length === 0)) delete fields[key]
  prospect.set(fields)
  if (!prospect.preferredChannel || !channelTarget(prospect, prospect.preferredChannel)) {
    const usable = PROSPECT_CHANNELS.find((channel) => channelTarget(prospect, channel)) ?? null
    if (usable !== prospect.preferredChannel) prospect.channelReason = ''
    prospect.preferredChannel = usable
  }
  prospect.stage = advanceStage(prospect.stage, 'ENRICHED')
  await prospect.save()
}

export async function saveMockup(id: Types.ObjectId, html: unknown): Promise<void> {
  if (typeof html !== 'string' || !/<html[\s>]/i.test(html) || !/<\/html>\s*$/i.test(html))
    throw new ProspectingError(400, 'VALIDATION_ERROR', 'Maquette incomplète : page HTML entière attendue')
  if (Buffer.byteLength(html, 'utf8') > MOCKUP_MAX_BYTES)
    throw new ProspectingError(413, 'MOCKUP_TOO_LARGE', 'Maquette trop lourde (1 Mo au plus)')
  const prospect = await loadWorkable(id)
  await ProspectMockup.updateOne({ prospect: id }, { $set: { html } }, { upsert: true })
  prospect.set({
    mockupToken: prospect.mockupToken ?? crypto.randomBytes(24).toString('base64url'),
    mockupAt: new Date(),
    stage: advanceStage(prospect.stage, 'SITE_READY'),
  })
  await prospect.save()
}

export const mockupUrl = (token: string): string => `${getPublicAppUrl()}/api/public/maquettes/${token}`

/** Remplace les brouillons ; un message approuvé ou envoyé n'est jamais touché. */
export async function saveDrafts(id: Types.ObjectId, messages: unknown): Promise<void> {
  if (!Array.isArray(messages) || messages.length === 0)
    throw new ProspectingError(400, 'VALIDATION_ERROR', 'Aucun message rédigé')
  const prospect = await loadWorkable(id)
  const kind = prospect.contactCount > 0 ? 'FOLLOW_UP' : 'FIRST'
  const seen = new Set<string>()
  const drafts = (messages as Data[]).slice(0, 4).flatMap((message) => {
    const channel = message?.channel as ProspectChannel
    const body = str(message?.body, 5000)
    const subject = str(message?.subject, 200).replace(/[\r\n]+/g, ' ')
    if (!PROSPECT_CHANNELS.includes(channel) || seen.has(channel) || !channelTarget(prospect, channel)) return []
    if (!body || (channel === 'EMAIL' && !subject)) return []
    seen.add(channel)
    return [{ channel, kind, subject, body, status: 'DRAFT' }]
  })
  if (drafts.length === 0) throw new ProspectingError(400, 'VALIDATION_ERROR', 'Aucun message utilisable')
  const stage = advanceStage(prospect.stage, 'DRAFTED')
  // En deux écritures ciblées : le tableau entier n'est pas réécrit pendant qu'un envoi change un statut.
  await Prospect.updateOne({ _id: id }, { $pull: { messages: { status: 'DRAFT' } } })
  await Prospect.updateOne({ _id: id }, { $push: { messages: { $each: drafts } }, $set: { stage } })
}
