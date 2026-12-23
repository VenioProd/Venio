import { apiDownload, apiFetch } from '../lib/api'

/** Prospection (`/api/admin/prospecting`) : niches, prospects, lots d'agents du Mac mini et messages. */
const BASE = '/api/admin/prospecting'

export const SITE_VERDICTS = ['PENDING', 'NONE', 'POOR', 'FAIR', 'GOOD', 'VERY_GOOD'] as const
export type SiteVerdict = (typeof SITE_VERDICTS)[number]
export const PROSPECT_STAGES = [
  'FOUND',
  'QUALIFIED',
  'ENRICHED',
  'SITE_READY',
  'DRAFTED',
  'CONTACTED',
  'REPLIED',
  'CONVERTED',
  'DISCARDED',
] as const
export type ProspectStage = (typeof PROSPECT_STAGES)[number]
export const PROSPECT_CHANNELS = [
  'EMAIL',
  'WHATSAPP',
  'PHONE',
  'INSTAGRAM',
  'FACEBOOK',
  'LINKEDIN',
  'CONTACT_FORM',
] as const
export type ProspectChannel = (typeof PROSPECT_CHANNELS)[number]
export const MESSAGE_STATUSES = ['DRAFT', 'APPROVED', 'SENDING', 'SENT', 'FAILED', 'BLOCKED'] as const
export type MessageStatus = (typeof MESSAGE_STATUSES)[number]
export const JOB_TYPES = ['FIND', 'QUALIFY', 'ENRICH', 'SITE', 'DRAFT'] as const
export type JobType = (typeof JOB_TYPES)[number]
export const JOB_ENGINES = ['CLAUDE', 'CODEX'] as const
export type JobEngine = (typeof JOB_ENGINES)[number]
export const JOB_EFFORTS = ['low', 'medium', 'high', 'xhigh'] as const
export type JobEffort = (typeof JOB_EFFORTS)[number]
export type JobStatus = 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED' | 'CANCELLED'
export const DEFAULT_MODELS: Record<JobEngine, string> = { CLAUDE: 'haiku', CODEX: 'gpt-6.2-sol' }
/** Au plus 200 fiches par lot, action groupée ou approbation (même plafond que le serveur). */
export const SELECTION_MAX = 200

export interface ProspectMessage {
  _id: string
  channel: ProspectChannel
  kind: 'FIRST' | 'FOLLOW_UP'
  subject: string
  /** Absent des listes de prospects. */
  body?: string
  status: MessageStatus
  error: string
  sentAt: string | null
  createdAt: string
}

export interface Prospect {
  _id: string
  niche: { _id: string; name: string } | null
  company: string
  stage: ProspectStage
  discardReason: string
  activity: string
  address: string
  postalCode: string
  city: string
  googleRating: number | null
  googleReviewCount: number | null
  website: string
  siteVerdict: SiteVerdict
  siteScore: number | null
  siteSummary: string
  siteIssues: string[]
  contactName: string
  contactRole: string
  email: string
  phone: string
  whatsapp: string
  instagram: string
  facebook: string
  linkedin: string
  contactFormUrl: string
  preferredChannel: ProspectChannel | null
  channelReason: string
  hook: string
  services: string[]
  sources: string[]
  notes: string
  mockupUrl: string | null
  mockupViews: number
  messages: ProspectMessage[]
  contactCount: number
  lastContactAt: string | null
  nextFollowUpAt: string | null
  doNotContact: boolean
  lead: string | null
}

export interface Niche {
  _id: string
  name: string
  area: string
  criteria: string
  offer: string
  targetCount: number
  total: number
  kept: number
}
export type NicheInput = Pick<Niche, 'name' | 'area' | 'criteria' | 'offer' | 'targetCount'>

export interface ProspectingSettings {
  senderName: string
  signature: string
  pitch: string
  dailyEmailLimit: number
  followUpDays: number
  sendingPaused: boolean
  workerName: string
  workerSeenAt: string | null
}

export interface ProspectingOverview {
  stages: Record<ProspectStage, number>
  niches: Niche[]
  settings: ProspectingSettings
  sentToday: number
  queued: number
  activeJobs: number
  followUpsDue: number
  /** Approuver des envois et changer les réglages : administrateurs du CRM. */
  canSend: boolean
}

export interface ProspectJob {
  _id: string
  type: JobType
  status: JobStatus
  engine: JobEngine
  model: string
  effort: JobEffort
  concurrency: number
  niche: { _id: string; name: string } | null
  worker: string
  error: string
  total: number
  doneCount: number
  failedCount: number
  lastFailure: string
  createdAt: string
  finishedAt: string | null
}

export interface JobInput {
  type: JobType
  engine: JobEngine
  model: string
  effort: JobEffort
  concurrency: number
  prospects?: string[]
  niche?: string
  limit?: number
  chain?: boolean
}

export interface MessageItem {
  prospect: string
  company: string
  city: string
  email: string
  contactName: string
  preferredChannel: ProspectChannel | null
  hasMockup: boolean
  /** Faux : Venio prépare le texte, une personne l'envoie depuis l'application concernée. */
  automated: boolean
  message: ProspectMessage & { body: string }
}
export interface MessageRef {
  prospect: string
  message: string
}
export type BulkAction = 'discard' | 'restore' | 'replied' | 'oppose'

const send = <T>(method: 'POST' | 'PATCH' | 'DELETE', path: string, body?: unknown) =>
  apiFetch<T>(`${BASE}${path}`, { method, body: body === undefined ? undefined : JSON.stringify(body) })
const messagePath = (ref: MessageRef) => `/prospects/${ref.prospect}/messages/${ref.message}`

export const prospecting = {
  overview: () => apiFetch<ProspectingOverview>(`${BASE}/overview`),
  saveSettings: (input: Partial<ProspectingSettings>) => send<ProspectingSettings>('PATCH', '/settings', input),
  createNiche: (input: NicheInput) => send<Niche>('POST', '/niches', input),
  updateNiche: (id: string, input: Partial<NicheInput> & { archived?: boolean }) =>
    send<Niche>('PATCH', `/niches/${id}`, input),
  list: (query: URLSearchParams) =>
    apiFetch<{ items: Prospect[]; total: number; page: number; pageSize: number }>(`${BASE}/prospects?${query}`),
  exportCsv: (query: URLSearchParams) => apiDownload(`${BASE}/prospects/export?${query}`),
  get: (id: string) => apiFetch<Prospect>(`${BASE}/prospects/${id}`),
  update: (id: string, input: Record<string, unknown>) => send<Prospect>('PATCH', `/prospects/${id}`, input),
  remove: (id: string) => send<{ ok: true }>('DELETE', `/prospects/${id}`),
  bulk: (ids: string[], action: BulkAction) => send<{ updated: number }>('POST', '/prospects/bulk', { ids, action }),
  convert: (id: string) => send<{ leadId: string }>('POST', `/prospects/${id}/convert`),
  jobs: () => apiFetch<{ items: ProspectJob[] }>(`${BASE}/jobs`),
  createJob: (input: JobInput) => send<{ id: string; total: number; skipped: number }>('POST', '/jobs', input),
  cancelJob: (id: string) => send<{ ok: true }>('POST', `/jobs/${id}/cancel`),
  messages: (status: MessageStatus, channel?: ProspectChannel | '') =>
    apiFetch<{ items: MessageItem[] }>(
      `${BASE}/messages?${new URLSearchParams({ status, ...(channel ? { channel } : {}) })}`,
    ),
  approve: (messages: MessageRef[]) =>
    send<{ approved: number; refused: (MessageRef & { reason: string })[] }>('POST', '/messages/approve', { messages }),
  editMessage: (ref: MessageRef, input: { subject: string; body: string }) =>
    send<{ ok: true }>('PATCH', messagePath(ref), input),
  withdraw: (ref: MessageRef) => send<{ ok: true }>('POST', `${messagePath(ref)}/withdraw`),
  manual: (ref: MessageRef) =>
    apiFetch<{ text: string; link: string; channel: ProspectChannel }>(`${BASE}${messagePath(ref)}/manual`),
  markSent: (ref: MessageRef) => send<{ ok: true }>('POST', `${messagePath(ref)}/sent`),
}
