/**
 * Prospection : base de prospects constituée par des agents, distincte des leads du CRM.
 * Un prospect ne devient un lead que lorsqu'un humain le convertit.
 */

/** Avis de l'agent sur le site actuel. */
export const SITE_VERDICTS = ['PENDING', 'NONE', 'POOR', 'FAIR', 'GOOD', 'VERY_GOOD'] as const
export type SiteVerdict = (typeof SITE_VERDICTS)[number]
/** Un site déjà bon ou très bon sort de la liste : il n'y a rien à vendre. */
export const DISCARDING_VERDICTS: readonly SiteVerdict[] = ['GOOD', 'VERY_GOOD']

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
/**
 * Seul l'e-mail part tout seul. WhatsApp et les réseaux sociaux interdisent le démarchage
 * automatisé (compte bloqué) : Venio prépare le texte et le lien, un humain envoie.
 */
export const AUTOMATED_CHANNELS: readonly ProspectChannel[] = ['EMAIL']

export const MESSAGE_STATUSES = ['DRAFT', 'APPROVED', 'SENDING', 'SENT', 'FAILED', 'BLOCKED'] as const
export type MessageStatus = (typeof MESSAGE_STATUSES)[number]
export const MESSAGE_KINDS = ['FIRST', 'FOLLOW_UP'] as const
export type MessageKind = (typeof MESSAGE_KINDS)[number]

export const JOB_TYPES = ['FIND', 'QUALIFY', 'ENRICH', 'SITE', 'DRAFT'] as const
export type ProspectJobType = (typeof JOB_TYPES)[number]
export const JOB_STATUSES = ['QUEUED', 'RUNNING', 'DONE', 'FAILED', 'CANCELLED'] as const
export type ProspectJobStatus = (typeof JOB_STATUSES)[number]
export const JOB_ENGINES = ['CLAUDE', 'CODEX'] as const
export type ProspectJobEngine = (typeof JOB_ENGINES)[number]
export const JOB_EFFORTS = ['low', 'medium', 'high', 'xhigh'] as const
export const DEFAULT_MODELS: Record<ProspectJobEngine, string> = { CLAUDE: 'haiku', CODEX: 'gpt-6.2-sol' }

export const JOB_MAX_PROSPECTS = 200
export const JOB_MAX_CONCURRENCY = 12
/** Sans nouvelle du poste pendant ce délai, un autre passage peut reprendre le lot. */
export const JOB_LEASE_MS = 10 * 60 * 1000
export const MOCKUP_MAX_BYTES = 1_000_000
export const MOCKUP_PLACEHOLDER = '{maquette}'
