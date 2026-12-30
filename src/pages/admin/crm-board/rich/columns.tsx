import type { ReactNode } from 'react'
import type { AdminUser, Lead } from '../../../../types/crm.types'
import {
  CRM_PRIORITIES,
  PRIORITY_MAP,
  PROJECT_MAP,
  SERVICE_TYPE_LABEL_KEYS,
  STATUS_MAP,
  TEMPERATURE_MAP,
} from '../constants'
import { AnalysisChip, HandoffChip, HeatChip, HoldChip, LateChip, OwnerCell, StatusChip, VoicemailChip } from './chips'
import type { LeadSignals } from './api'
import type { CallOutcome } from '../../../../services/externalSales'
import type { CrmTone } from '../../../../components/admin/crm-ui'
import { CrmChip } from '../../../../components/admin/crm-ui'
import { translate, type MessageKey, type MessageParams } from '../../../../i18n'
import { formatDate, formatMoney } from '../../../../i18n/format'
import CommentCell from './CommentCell'
import NewTabHint from '../../../../components/ui/NewTabHint'

export type Translate = (key: MessageKey, params?: MessageParams) => string

export interface ColumnContext {
  t: Translate
  adminsById: Record<string, AdminUser>
  now: Date
  /** Signaux d'appel des fiches affichées, lus après la liste. */
  signals?: LeadSignals
  search?: string
  /** Résultats d'appel configurés (libellés et effets) ; vide si le poste n'est pas ouvert à l'utilisateur. */
  outcomes?: CallOutcome[]
  /** Ajout d'un commentaire depuis la ligne ; absent = colonne en lecture seule. */
  onAddComment?: (lead: Lead, body: string) => Promise<void>
}

/** Couleur d'un résultat d'appel, d'après son effet. */
export const OUTCOME_TONE: Record<string, CrmTone> = {
  NONE: 'grey',
  VOICEMAIL: 'amber',
  CALLBACK: 'blue',
  MEETING: 'green',
  WRONG_CONTACT: 'orange',
  WRONG_NUMBER: 'red',
  LOST: 'red',
  DO_NOT_CALL: 'red',
}
const outcomeOf = (lead: Lead, ctx: ColumnContext) => ctx.outcomes?.find((item) => item.value === lead.lastCallOutcome)

export interface RichColumn {
  key: string
  labelKey: MessageKey
  group: 'identity' | 'pipeline' | 'links' | 'origin' | 'team' | 'value' | 'activity' | 'qualification' | 'school'
  align?: 'right'
  /** Colonne obligatoire : identifie la ligne. */
  locked?: boolean
  sortValue: (lead: Lead, ctx: ColumnContext) => string | number
  render: (lead: Lead, ctx: ColumnContext) => ReactNode
  /** Valeur exportée en CSV. */
  csv: (lead: Lead, ctx: ColumnContext) => string
}

export const STATUS_PROBABILITY: Record<string, number> = {
  LEAD: 10,
  QUALIFIED: 25,
  CONTACTED: 35,
  DEMO: 50,
  PROPOSAL: 65,
  WON: 100,
  LOST: 0,
}
const TEMP_ORDER = ['FROID', 'TIEDE', 'CHAUD', 'TRES_CHAUD']
const DAY = 86_400_000

export const isOpen = (lead: Lead) => !['WON', 'LOST'].includes(lead.status) && !lead.archivedAt
export const probabilityOf = (lead: Lead) => lead.probability ?? STATUS_PROBABILITY[lead.status] ?? 0
export const weightedOf = (lead: Lead) =>
  isOpen(lead) && lead.budget != null ? (lead.budget * probabilityOf(lead)) / 100 : 0
export const lastActivityOf = (lead: Lead): Date | null => {
  const dates = [lead.lastInteractionAt, lead.lastContactAt, lead.statusChangedAt, lead.createdAt]
    .filter(Boolean)
    .map((d) => new Date(d as string))
  return dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : null
}
export const daysSince = (date: Date | null, now: Date) =>
  date ? Math.max(0, Math.floor((now.getTime() - date.getTime()) / DAY)) : null
export const isLate = (lead: Lead, now: Date) =>
  isOpen(lead) && !!lead.nextActionAt && new Date(lead.nextActionAt).getTime() < now.getTime()

/** Fin d'essai à surveiller : dépassée, ou dans moins de 14 jours. */
export const TRIAL_SOON_DAYS = 14
export function trialState(iso: string | null | undefined, now: Date): 'past' | 'soon' | null {
  if (!iso) return null
  const end = new Date(iso).getTime()
  if (Number.isNaN(end)) return null
  if (end < now.getTime()) return 'past'
  return end - now.getTime() < TRIAL_SOON_DAYS * DAY ? 'soon' : null
}

/**
 * Commentaire possible depuis la ligne : mêmes gardes que la fiche (droit de gérer le CRM), plus une fiche
 * anonymisée ou archivée en lecture seule. Une fiche réservée à un autre commercial est refusée par le serveur.
 */
export const canCommentLead = (lead: Lead) => !lead.anonymizedAt && !lead.archivedAt

export const formatEuro = (n: number | null | undefined) =>
  n == null ? '—' : formatMoney(n, 'EUR', { maximumFractionDigits: 0 }).replace(/[\u202f\u00a0]/g, ' ')
export const shortDate = (iso?: string | null) => (iso ? formatDate(iso, { day: 'numeric', month: 'short' }) : '—')
const relDays = (n: number | null) =>
  n == null ? '—' : n === 0 ? translate('crmRich.today') : translate('crmRich.daysAgo', { count: n })

const dash = <span className="rich-dim">—</span>
/** Lien dans une ligne cliquable : il agit seul, sans ouvrir la fiche. */
const stop = (event: { stopPropagation: () => void }) => event.stopPropagation()
const siteLabel = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
const isWebUrl = (url?: string) => !!url && /^https?:\/\//i.test(url)
/**
 * Chaîne des personnes jointes, de la première appelée au contact actuel : les interlocuteurs remplacés par
 * « Mauvais interlocuteur », dans l'ordre, puis le principal. Les contacts ajoutés à la main n'en font pas partie.
 */
export function contactChain(lead: Lead): { name: string; role: string; email: string; phone: string }[] {
  const replaced = (lead.contacts ?? [])
    .filter((contact) => contact.replacedAt)
    .sort((a, b) => String(a.replacedAt).localeCompare(String(b.replacedAt)))
  const current = {
    name: lead.contactName ?? '',
    role: lead.contactRole ?? '',
    email: lead.contactEmail ?? '',
    phone: lead.contactPhone ?? '',
  }
  return [...replaced, ...(current.name || current.email || current.phone ? [current] : [])]
}

const EMAIL_RE = /^[^\s@?&#,;:/]+@[^\s@?&#,;:/]+\.[^\s@?&#,;:/]+$/

/** Numéro composable : la partie avant un poste (« poste », « ext », « # »…), chiffres et + de tête seuls. */
function telHref(phone: string): string | null {
  const main = phone.split(/\s*(?:poste|post\.?|ext\.?|extension|x|#|p\.)\s*\d/i)[0]
  const digits = main.replace(/(?!^\+)[^\d]/g, '')
  return digits.replace(/\D/g, '').length >= 6 ? `tel:${digits}` : null
}

// Un autre interlocuteur peut expliquer pourquoi cette entreprise apparaît dans la recherche.
function contactLine(lead: Lead, search?: string) {
  if (search && !lead.company.toLowerCase().includes(search)) {
    const primary = [lead.contactName, lead.contactEmail, lead.contactPhone].find((value) =>
      value?.toLowerCase().includes(search),
    )
    if (primary) return primary
    const contact = lead.contacts?.find((person) =>
      [person.name, person.email].some((value) => value?.toLowerCase().includes(search)),
    )
    if (contact) return [contact.name, contact.email].filter(Boolean).join(' · ')
  }
  return lead.contactName || lead.contactEmail || '—'
}

export const RICH_COLUMNS: RichColumn[] = [
  {
    key: 'company',
    labelKey: 'crmRich.col.company',
    group: 'identity',
    locked: true,
    sortValue: (l) => l.company.toLowerCase(),
    render: (l, { signals, search }) => (
      <span className="rich-co">
        <b>{l.company}</b>
        <span>{contactLine(l, search)}</span>
        {l.closingHandoff && <HandoffChip />}
        {signals?.analysisReady.has(l._id) && <AnalysisChip />}
        {signals?.voicemail.has(l._id) && <VoicemailChip />}
      </span>
    ),
    csv: (l) => l.company,
  },
  {
    key: 'status',
    labelKey: 'crmRich.col.status',
    group: 'pipeline',
    sortValue: (l) => Object.keys(STATUS_PROBABILITY).indexOf(l.status),
    render: (l) => <StatusChip status={l.status} />,
    csv: (l, { t }) => (STATUS_MAP[l.status] ? t(STATUS_MAP[l.status].labelKey) : l.status),
  },
  {
    key: 'priority',
    labelKey: 'crm.col.priority',
    group: 'pipeline',
    sortValue: (l) => CRM_PRIORITIES.findIndex((priority) => priority.key === l.priority),
    render: (l, { t }) => (PRIORITY_MAP[l.priority || ''] ? t(PRIORITY_MAP[l.priority!].labelKey) : dash),
    csv: (l, { t }) => (PRIORITY_MAP[l.priority || ''] ? t(PRIORITY_MAP[l.priority!].labelKey) : ''),
  },
  {
    key: 'project',
    labelKey: 'crmRich.col.project',
    group: 'links',
    sortValue: (l) => l.project || '',
    render: (l, { t }) =>
      PROJECT_MAP[l.project || ''] ? (
        <span className="rich-link">{t(PROJECT_MAP[l.project || ''].labelKey)}</span>
      ) : (
        dash
      ),
    csv: (l, { t }) => (PROJECT_MAP[l.project || ''] ? t(PROJECT_MAP[l.project || ''].labelKey) : ''),
  },
  {
    key: 'source',
    labelKey: 'crmRich.col.source',
    group: 'origin',
    sortValue: (l) => l.source || '',
    render: (l) => l.source || dash,
    csv: (l) => l.source || '',
  },
  {
    key: 'sourceDetail',
    labelKey: 'crmRich.col.sourceDetail',
    group: 'origin',
    sortValue: (l) => l.sourceDetail || '',
    render: (l) => (l.sourceDetail ? <span className="rich-dim">{l.sourceDetail}</span> : dash),
    csv: (l) => l.sourceDetail || '',
  },
  {
    key: 'assignedTo',
    labelKey: 'crmRich.col.assignedTo',
    group: 'team',
    sortValue: (l, { adminsById }) => adminsById[l.assignedTo || '']?.name || 'zzz',
    render: (l, { adminsById }) =>
      l.assignedTo && adminsById[l.assignedTo] ? (
        <OwnerCell name={adminsById[l.assignedTo].name} />
      ) : (
        <CrmChip tone="amber">{translate('crmRich.unassigned')}</CrmChip>
      ),
    csv: (l, { adminsById }) => adminsById[l.assignedTo || '']?.name || '',
  },
  {
    key: 'externalRep',
    labelKey: 'crmRich.col.externalRep',
    group: 'team',
    sortValue: (l, { adminsById }) => adminsById[l.externalRep || '']?.name || '',
    render: (l, { adminsById }) => (l.externalRep && adminsById[l.externalRep] ? adminsById[l.externalRep].name : dash),
    csv: (l, { adminsById }) => adminsById[l.externalRep || '']?.name || '',
  },
  {
    key: 'budget',
    labelKey: 'crmRich.col.budget',
    group: 'value',
    align: 'right',
    sortValue: (l) => l.budget ?? -1,
    render: (l) => <span className="rich-num">{formatEuro(l.budget)}</span>,
    csv: (l) => (l.budget != null ? String(l.budget) : ''),
  },
  {
    key: 'probability',
    labelKey: 'crmRich.col.probability',
    group: 'value',
    sortValue: (l) => probabilityOf(l),
    render: (l) => (
      <span className="rich-prob">
        <span>
          <i style={{ width: `${probabilityOf(l)}%` }} />
        </span>
        {probabilityOf(l)} %
      </span>
    ),
    csv: (l) => String(probabilityOf(l)),
  },
  {
    key: 'weighted',
    labelKey: 'crmRich.col.weighted',
    group: 'value',
    align: 'right',
    sortValue: (l) => weightedOf(l),
    render: (l) => <span className="rich-num">{weightedOf(l) ? formatEuro(weightedOf(l)) : '—'}</span>,
    csv: (l) => String(Math.round(weightedOf(l))),
  },
  {
    key: 'expectedCloseAt',
    labelKey: 'crmRich.col.expectedCloseAt',
    group: 'value',
    sortValue: (l) => l.expectedCloseAt || '',
    render: (l) => <span className="rich-num">{shortDate(l.expectedCloseAt)}</span>,
    csv: (l) => (l.expectedCloseAt ? l.expectedCloseAt.slice(0, 10) : ''),
  },
  {
    key: 'lastInteractionAt',
    labelKey: 'crmRich.col.lastInteractionAt',
    group: 'activity',
    sortValue: (l) => (l.lastInteractionAt ? new Date(l.lastInteractionAt).getTime() : 0),
    render: (l, { now }) => {
      const d = daysSince(l.lastInteractionAt ? new Date(l.lastInteractionAt) : null, now)
      return <span className={isOpen(l) && d != null && d >= 7 ? 'rich-late' : ''}>{relDays(d)}</span>
    },
    csv: (l) => l.lastInteractionAt?.slice(0, 10) ?? '',
  },
  {
    key: 'lastCall',
    labelKey: 'crmRich.col.lastCall',
    group: 'activity',
    sortValue: (l) => (l.lastCallAt ? new Date(l.lastCallAt).getTime() : 0),
    render: (l, ctx) => {
      const outcome = outcomeOf(l, ctx)
      if (!l.lastCallOutcome || !l.lastCallAt) return dash
      return (
        <span className="rich-last-call">
          <CrmChip tone={OUTCOME_TONE[outcome?.effect ?? ''] ?? 'grey'}>{outcome?.fr ?? l.lastCallOutcome}</CrmChip>{' '}
          <span className="rich-dim">{shortDate(l.lastCallAt)}</span>
        </span>
      )
    },
    csv: (l, ctx) =>
      l.lastCallOutcome
        ? `${outcomeOf(l, ctx)?.fr ?? l.lastCallOutcome} ${l.lastCallAt?.slice(0, 10) ?? ''}`.trim()
        : '',
  },
  {
    key: 'nextAction',
    labelKey: 'crmRich.col.nextAction',
    group: 'activity',
    sortValue: (l) => l.nextActionAt || '9',
    render: (l, { now }) => {
      if (!l.nextActionAt && !l.nextActionLabel && !l.callHold) return dash
      const late = isLate(l, now)
      return (
        <span
          className="rich-co rich-ellipsis"
          title={[l.nextActionLabel, shortDate(l.nextActionAt)].filter(Boolean).join(' — ')}
        >
          {l.callHold && <HoldChip />}
          {(l.nextActionAt || l.nextActionLabel) && (
            <>
              <b>{l.nextActionLabel || translate('crmRich.todo')}</b>
              {late && !l.callHold ? (
                <LateChip nextActionAt={l.nextActionAt!} now={now} />
              ) : (
                <span>{shortDate(l.nextActionAt)}</span>
              )}
            </>
          )}
        </span>
      )
    },
    csv: (l) => [l.nextActionLabel, l.nextActionAt?.slice(0, 10)].filter(Boolean).join(' — '),
  },
  {
    key: 'leadTemperature',
    labelKey: 'crmRich.col.leadTemperature',
    group: 'qualification',
    sortValue: (l) => TEMP_ORDER.indexOf(l.leadTemperature || 'TIEDE'),
    render: (l) => <HeatChip lead={l} />,
    csv: (l, { t }) =>
      TEMPERATURE_MAP[l.leadTemperature || ''] ? t(TEMPERATURE_MAP[l.leadTemperature || ''].labelKey) : '',
  },
  {
    key: 'score',
    labelKey: 'crmRich.col.score',
    group: 'qualification',
    align: 'right',
    sortValue: (l) => l.score ?? -1,
    render: (l) => <span className="rich-num">{l.score ?? '—'}</span>,
    csv: (l) => (l.score != null ? String(l.score) : ''),
  },
  {
    key: 'tags',
    labelKey: 'crmRich.col.tags',
    group: 'qualification',
    sortValue: (l) => (l.tags ?? []).join(),
    render: (l) =>
      l.tags?.length ? (
        <span className="rich-tags">
          {l.tags.slice(0, 3).map((x) => (
            <span key={x}>{x}</span>
          ))}
          {l.tags.length > 3 && <span>+{l.tags.length - 3}</span>}
        </span>
      ) : (
        dash
      ),
    csv: (l) => (l.tags ?? []).join(' | '),
  },
  {
    key: 'daysInStage',
    labelKey: 'crmRich.col.daysInStage',
    group: 'pipeline',
    align: 'right',
    sortValue: (l, { now }) => daysSince(l.statusChangedAt ? new Date(l.statusChangedAt) : null, now) ?? 0,
    render: (l, { now }) => {
      const d = daysSince(l.statusChangedAt ? new Date(l.statusChangedAt) : null, now)
      return (
        <span className={`rich-num ${isOpen(l) && d != null && d >= 14 ? 'rich-late' : ''}`}>
          {d == null ? '—' : translate('crmRich.days', { count: d })}
        </span>
      )
    },
    csv: (l, { now }) => String(daysSince(l.statusChangedAt ? new Date(l.statusChangedAt) : null, now) ?? ''),
  },
  {
    key: 'sector',
    labelKey: 'crmRich.col.sector',
    group: 'identity',
    sortValue: (l) => l.sector || '',
    render: (l) => l.sector || dash,
    csv: (l) => l.sector || '',
  },
  ...([0, 1, 2] as const).map((rank): RichColumn => ({
    key: `contact${rank + 1}`,
    labelKey: (['crmRich.col.contactFirst', 'crmRich.col.contactNew', 'crmRich.col.contactNext'] as const)[rank],
    group: 'identity',
    sortValue: (l) => (contactChain(l)[rank]?.name || '').toLowerCase(),
    render: (l) => {
      const chain = contactChain(l)
      const person = chain[rank]
      if (!person) return dash
      const current = rank === chain.length - 1
      const more = rank === 2 && chain.length > 3 ? chain.length - 3 : 0
      return (
        <span className="rich-co" title={[person.email, person.phone].filter(Boolean).join(' · ')}>
          <b className={current ? '' : 'rich-dim'}>
            {person.name || person.email || person.phone}
            {more > 0 && ` +${more}`}
          </b>
          {person.role && <span>{person.role}</span>}
        </span>
      )
    },
    csv: (l) => {
      const person = contactChain(l)[rank]
      return person ? [person.name, person.role].filter(Boolean).join(' — ') : ''
    },
  })),
  {
    key: 'phone',
    labelKey: 'crmRich.col.phone',
    group: 'identity',
    sortValue: (l) => l.contactPhone || '',
    render: (l) => {
      if (!l.contactPhone) return dash
      // Pas de lien d'appel sur une fiche à ne pas appeler ; le poste ne se colle pas au numéro composé.
      const dialable = telHref(l.contactPhone)
      if (l.doNotContact || l.doNotCall || l.phoneInvalid || !dialable)
        return <span className="rich-num">{l.contactPhone}</span>
      return (
        <a className="rich-num" href={dialable} onClick={stop}>
          {l.contactPhone}
        </a>
      )
    },
    csv: (l) => l.contactPhone || '',
  },
  {
    key: 'email',
    labelKey: 'crmRich.col.email',
    group: 'identity',
    sortValue: (l) => (l.contactEmail || '').toLowerCase(),
    render: (l) =>
      l.contactEmail && !l.doNotContact && EMAIL_RE.test(l.contactEmail) ? (
        <a className="rich-ellipsis" href={`mailto:${l.contactEmail}`} onClick={stop} title={l.contactEmail}>
          {l.contactEmail}
        </a>
      ) : (
        l.contactEmail || dash
      ),
    csv: (l) => l.contactEmail || '',
  },
  {
    key: 'website',
    labelKey: 'crmRich.col.website',
    group: 'identity',
    sortValue: (l) => l.website || '',
    render: (l) =>
      isWebUrl(l.website) ? (
        <a
          className="rich-ellipsis"
          href={l.website}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stop}
          title={l.website}
        >
          {siteLabel(l.website!)}
          <NewTabHint />
        </a>
      ) : (
        dash
      ),
    csv: (l) => l.website || '',
  },
  {
    key: 'companySize',
    labelKey: 'crmRich.col.companySize',
    group: 'identity',
    sortValue: (l) => l.companySize || '',
    render: (l) => l.companySize || dash,
    csv: (l) => l.companySize || '',
  },
  {
    key: 'serviceType',
    labelKey: 'crmRich.col.serviceType',
    group: 'qualification',
    sortValue: (l) => l.serviceType || '',
    render: (l, { t }) =>
      l.serviceType
        ? SERVICE_TYPE_LABEL_KEYS[l.serviceType]
          ? t(SERVICE_TYPE_LABEL_KEYS[l.serviceType])
          : l.serviceType
        : dash,
    csv: (l, { t }) =>
      l.serviceType
        ? SERVICE_TYPE_LABEL_KEYS[l.serviceType]
          ? t(SERVICE_TYPE_LABEL_KEYS[l.serviceType])
          : l.serviceType
        : '',
  },
  {
    key: 'callCount',
    labelKey: 'crmRich.col.callCount',
    group: 'activity',
    align: 'right',
    sortValue: (l, { signals }) => signals?.callCounts.get(l._id) ?? 0,
    render: (l, { signals }) => {
      if (!signals) return dash
      return <span className="rich-num">{signals.callCounts.get(l._id) ?? 0}</span>
    },
    csv: (l, { signals }) => (signals ? String(signals.callCounts.get(l._id) ?? 0) : ''),
  },
  {
    key: 'callList',
    labelKey: 'crmRich.col.callList',
    group: 'origin',
    sortValue: (l) => (l.callList || '').toLowerCase(),
    render: (l) => l.callList || dash,
    csv: (l) => l.callList || '',
  },
  {
    key: 'createdAt',
    labelKey: 'crmRich.col.createdAt',
    group: 'origin',
    sortValue: (l) => (l.createdAt ? new Date(l.createdAt).getTime() : 0),
    render: (l) => <span className="rich-num">{shortDate(l.createdAt)}</span>,
    csv: (l) => l.createdAt?.slice(0, 10) ?? '',
  },
  {
    key: 'lostReason',
    labelKey: 'crmRich.col.lostReason',
    group: 'pipeline',
    sortValue: (l) => l.lostReason || '',
    render: (l) =>
      l.status === 'LOST' && (l.lostReason || l.lostComment) ? (
        <span className="rich-ellipsis" title={[l.lostReason, l.lostComment].filter(Boolean).join(' — ')}>
          {l.lostReason || l.lostComment}
        </span>
      ) : (
        dash
      ),
    csv: (l) => (l.status === 'LOST' ? [l.lostReason, l.lostComment].filter(Boolean).join(' — ') : ''),
  },
  {
    key: 'city',
    labelKey: 'crmRich.col.city',
    group: 'school',
    sortValue: (l) => (l.city || '').toLowerCase(),
    render: (l) => l.city || dash,
    csv: (l) => l.city || '',
  },
  {
    key: 'schoolGroup',
    labelKey: 'crmRich.col.schoolGroup',
    group: 'school',
    sortValue: (l) => (l.schoolGroup || '').toLowerCase(),
    render: (l) => l.schoolGroup || dash,
    csv: (l) => l.schoolGroup || '',
  },
  {
    key: 'studentCount',
    labelKey: 'crmRich.col.studentCount',
    group: 'school',
    align: 'right',
    sortValue: (l) => l.studentCount ?? -1,
    render: (l) => <span className="rich-num">{l.studentCount ?? '—'}</span>,
    csv: (l) => (l.studentCount != null ? String(l.studentCount) : ''),
  },
  {
    key: 'currentSoftware',
    labelKey: 'crmRich.col.currentSoftware',
    group: 'school',
    sortValue: (l) => (l.currentSoftware ?? []).join().toLowerCase(),
    render: (l) =>
      l.currentSoftware?.length ? (
        <span className="rich-tags" title={l.currentSoftware.join(', ')}>
          {l.currentSoftware.slice(0, 3).map((x) => (
            <span key={x}>{x}</span>
          ))}
          {l.currentSoftware.length > 3 && <span>+{l.currentSoftware.length - 3}</span>}
        </span>
      ) : (
        dash
      ),
    csv: (l) => (l.currentSoftware ?? []).join('; '),
  },
  {
    key: 'trialEndsAt',
    labelKey: 'crmRich.col.trialEndsAt',
    group: 'school',
    sortValue: (l) => (l.trialEndsAt ? new Date(l.trialEndsAt).getTime() : Number.MAX_SAFE_INTEGER),
    render: (l, { now }) => {
      if (!l.trialEndsAt) return dash
      const state = trialState(l.trialEndsAt, now)
      return (
        <span
          className={`rich-num${state ? ` rich-trial rich-trial--${state}` : ''}`}
          data-trial={state ?? undefined}
          title={state ? translate(state === 'past' ? 'crmRich.trial.past' : 'crmRich.trial.soon') : undefined}
        >
          {shortDate(l.trialEndsAt)}
        </span>
      )
    },
    csv: (l) => l.trialEndsAt?.slice(0, 10) ?? '',
  },
  {
    key: 'comment',
    labelKey: 'crmRich.col.comment',
    group: 'activity',
    sortValue: (l) => (l.lastComment?.at ? new Date(l.lastComment.at).getTime() : 0),
    render: (l, { onAddComment }) => (
      <CommentCell lead={l} onAdd={onAddComment && canCommentLead(l) ? onAddComment : undefined} />
    ),
    csv: (l) => l.lastComment?.body ?? '',
  },
  {
    key: 'notes',
    labelKey: 'crmRich.col.notes',
    group: 'activity',
    sortValue: (l) => (l.notes || '').toLowerCase(),
    render: (l) =>
      l.notes ? (
        <span className="rich-ellipsis" title={l.notes}>
          {l.notes}
        </span>
      ) : (
        dash
      ),
    csv: (l) => l.notes || '',
  },
]

export const COLUMN_MAP: Record<string, RichColumn> = Object.fromEntries(RICH_COLUMNS.map((c) => [c.key, c]))
export const DEFAULT_COLUMNS = [
  'company',
  'status',
  'nextAction',
  'assignedTo',
  'budget',
  'phone',
  'lastCall',
  'weighted',
]
export const CALL_COLUMNS = [
  'company',
  'contact1',
  'contact2',
  'contact3',
  'phone',
  'status',
  'assignedTo',
  'lastCall',
  'callCount',
  'nextAction',
  'lastInteractionAt',
  'leadTemperature',
  'weighted',
]
export const COLUMN_GROUPS = [
  'identity',
  'pipeline',
  'links',
  'origin',
  'team',
  'value',
  'activity',
  'qualification',
  'school',
] as const
