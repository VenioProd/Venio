import React, { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Inbox, Phone } from 'lucide-react'
import { useI18n } from '../../../context/I18nContext'
import { formatDate, formatNumber } from '../../../i18n/format'
import { CrmEmpty, CrmSectionHead, CrmSidePanel, CrmWithPanel } from '../../../components/admin/crm-ui'
import LeadDial, { MAX_DIAL_ENTRIES, dialKeyStep, type DialTone } from '../../../components/bento/LeadDial'
import '../../../components/bento/bento.css'
import type { Lead, WorklistGroups } from '../../../types/crm.types'
import WorklistSection, { type WorklistListProps } from '../crm-board/worklist/WorklistSection'
import { useRowFocus } from '../crm-board/worklist/useRowFocus'
import { calendarDaysAgo, clockLabel, describeDue } from '../crm-board/worklist/helpers'
import { AnalysesSection, HoldsCard, callLabel } from './PendingSections'
import CallSessionCard, { QueueResume } from './CallSessionCard'
import type { PendingAnalysis, PendingHold, PendingResponse } from './useTodayData'

interface DayViewProps extends WorklistListProps {
  groups: WorklistGroups
  pending: PendingResponse | null
  pendingError: ReactNode
  now: Date
  currentUserId?: string
  analysisHref: (analysis: PendingAnalysis) => string
  leadHref: (leadId: string) => string
  onHoldDecided: (hold: PendingHold) => void
  /** Annonce lue après une décision prise hors des lignes de la file. */
  extraAnnouncement: string
  emptyAction?: ReactNode
  filtered: boolean
  clearFilters: ReactNode
}

const callable = (lead: Lead) =>
  Boolean(lead.contactPhone && !lead.callHold && !lead.phoneInvalid && !lead.doNotContact && !lead.doNotCall)
/** Une prochaine action de type rendez-vous. */
const isMeeting = (lead: Lead) => lead.nextActionType === 'MEETING'
/** Au-delà, la carte « À venir » renvoie à « Cette semaine ». */
const UPCOMING_LIMIT = 5

type Entry =
  | { id: string; tone: DialTone; analysis: PendingAnalysis; lead?: undefined }
  | { id: string; tone: DialTone; lead: Lead; analysis?: undefined }

/**
 * « Aujourd'hui » : la molette porte une fiche par repère, la tuile blanche celle qui est sous l'aiguille,
 * la tuile bleue la séance d'appels. Dessous, la file complète ; à droite, les oppositions à décider et
 * les rendez-vous à venir.
 */
export default function DayView({
  groups,
  pending,
  pendingError,
  now,
  currentUserId,
  analysisHref,
  leadHref,
  onHoldDecided,
  extraAnnouncement,
  emptyAction,
  filtered,
  clearFilters,
  onPatch,
  onLogContact,
  onAddNote,
  ...rowProps
}: DayViewProps) {
  const { t } = useI18n()
  const containerRef = useRef<HTMLDivElement>(null)
  const fallbackRef = useRef<HTMLDivElement>(null)
  const late = groups.overdue
  const meetings = groups.today.filter(isMeeting)
  const today = groups.today.filter((lead) => !isMeeting(lead))
  const upcomingMeetings = groups.upcoming.filter(isMeeting)
  const analyses = pending?.analyses ?? []
  const analysesTotal = pending?.analysesTotal ?? 0
  const holds = pending?.holds ?? []
  const rows = [...late, ...meetings, ...today]
  const { track, announcement } = useRowFocus(rows, containerRef, fallbackRef)
  const handlers = {
    onPatch: (id: string, patch: Record<string, unknown>) => track(id, () => onPatch(id, patch)),
    onLogContact: (id: string, payload: { nextActionAt: string | null; note: string }) =>
      track(id, () => onLogContact(id, payload)),
    onAddNote: (id: string, text: string) => track(id, () => onAddNote(id, text)),
  }
  const dueToday = groups.today.length
  const total = late.length + dueToday + analysesTotal
  const canManage = rowProps.canManageCrm

  // L'analyse d'appel d'abord (l'appel est frais), puis les retards, puis la journée.
  const entries: Entry[] = [
    ...analyses.map((analysis) => ({ id: analysis.callId, tone: 'review' as const, analysis })),
    ...late.map((lead) => ({ id: lead._id, tone: 'late' as const, lead })),
    ...[...meetings, ...today].map((lead) => ({ id: lead._id, tone: 'today' as const, lead })),
  ].slice(0, MAX_DIAL_ENTRIES)
  const [picked, setPicked] = useState(0)
  // Une fiche traitée quitte la liste : la suivante prend sa place sous l'aiguille.
  const index = Math.max(0, Math.min(picked, entries.length - 1))
  const current = entries[index]
  const move = (by: number) => setPicked((((index + by) % entries.length) + entries.length) % entries.length)
  const onKeyDown = (event: KeyboardEvent) => {
    const by = dialKeyStep(event)
    if (!by || entries.length < 2) return
    event.preventDefault()
    move(by)
  }

  const describe = (entry: Entry): { title: string; text: string; action: ReactNode } => {
    if (entry.analysis)
      return {
        title: t('crmToday.now.analysisTitle', { company: entry.analysis.company }),
        text: `${callLabel(entry.analysis)}.`,
        action: (
          <Link className="bt-btn bt-btn--main" to={analysisHref(entry.analysis)}>
            {t('crmToday.now.openAnalysis')}
          </Link>
        ),
      }
    const { lead } = entry
    const isLate = entry.tone === 'late'
    const canCall = canManage && rowProps.onCall && callable(lead)
    const due = lead.nextActionLabel || describeDue(lead, rowProps.thresholds)
    const when = lead.nextActionAt
      ? isLate
        ? t('crmToday.chip.late', { days: calendarDaysAgo(lead.nextActionAt, now) })
        : clockLabel(new Date(lead.nextActionAt))
      : ''
    return {
      title: isLate ? t('crmToday.now.lateTitle', { company: lead.company }) : lead.company,
      text: [due, when].filter(Boolean).join('. ') + (isLate ? '.' : ''),
      action: (
        <>
          {canCall && (
            <button
              type="button"
              className="bt-btn bt-btn--main"
              aria-label={t('crm.worklist.callAria', { company: lead.company })}
              onClick={() => rowProps.onCall?.(lead)}
            >
              <Phone size={18} aria-hidden="true" />
              {t('crmToday.now.call')}
            </button>
          )}
          <Link className={`bt-btn${canCall ? '' : ' bt-btn--main'}`} to={leadHref(lead._id)}>
            {t('crmToday.now.openLead')}
          </Link>
        </>
      ),
    }
  }
  const focus = current
    ? { kicker: t('crmToday.now.kicker'), ...describe(current) }
    : {
        kicker: t('crmToday.now.clearKicker'),
        title: t('crmToday.now.clearTitle'),
        text: t(canManage ? 'crmToday.now.clearText' : 'crmToday.now.clearTextReadOnly'),
        action: null,
      }

  // Ligne « maintenant » : avant la première relance du jour encore à venir.
  const nowIndex = today.findIndex((lead) => lead.nextActionAt && new Date(lead.nextActionAt) > now)
  const nowLine = today.length
    ? {
        index: nowIndex === -1 ? today.length : nowIndex,
        node: (
          <li className="crm-today-now-line" key="now">
            {t('crmToday.nowLine', { time: clockLabel(now) })}
          </li>
        ),
      }
    : undefined

  const dialTile = (
    <section className="bt-tile crm-day__dial" aria-label={t('crmToday.mix.total', { count: total })}>
      <h2>{t('crmToday.mix.total', { count: total })}</h2>
      <div
        className="crm-day__turn"
        role="img"
        aria-label={t('crmToday.mix.aria', { late: late.length, today: dueToday, analyses: analysesTotal })}
      >
        <LeadDial tones={entries.map(({ tone }) => tone)} index={index} onMove={move}>
          <b className="bt-huge">{entries.length ? `${index + 1}/${entries.length}` : formatNumber(0)}</b>
        </LeadDial>
      </div>
      <ul className="crm-day__legend" aria-hidden="true">
        <li data-tone="late">{t('crmToday.mix.late', { count: late.length })}</li>
        <li data-tone="today">{t('crmToday.mix.today', { count: dueToday })}</li>
        {analysesTotal > 0 && <li data-tone="review">{t('crmToday.mix.analyses', { count: analysesTotal })}</li>}
      </ul>
      <p className="bt-dim">
        {t('crmToday.mix.outside', { week: groups.upcoming.length, keep: groups.drifting.length })}
      </p>
    </section>
  )
  const actTile = (
    <section className="bt-tile bt-tile--act crm-day__act" aria-labelledby="crm-today-now">
      <p className="bt-dim">{focus.kicker}</p>
      <div aria-live="polite">
        <h2 id="crm-today-now" className="crm-day__title">
          {focus.title}
        </h2>
        <p className="bt-say">{focus.text}</p>
        {current?.lead && (
          <p className="bt-dim">
            {[current.lead.contactName, current.lead.contactPhone].filter(Boolean).join(', ') ||
              t('crm.card.contactMissing')}
          </p>
        )}
        {current?.lead?.lastComment?.body && <p className="bt-dim bt-clamp">{current.lead.lastComment.body}</p>}
      </div>
      <div className="bt-actions bt-actions--split">
        <span className="bt-row">{focus.action}</span>
        {entries.length > 1 && (
          <span className="bt-row">
            <button
              type="button"
              className="bt-btn bt-btn--icon"
              aria-label={t('home.bento.sales.previous')}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bt-btn bt-btn--icon"
              aria-label={t('home.bento.sales.next')}
              onClick={() => move(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </span>
        )}
      </div>
    </section>
  )

  const nothing = total === 0 && holds.length === 0
  const main = (
    <div className="crm-today-stack">
      {nothing ? (
        <section className="crm-ui-card">
          <CrmEmpty
            icon={<Inbox />}
            title={t('crm.worklist.emptyTitle')}
            action={filtered ? clearFilters : emptyAction}
          >
            {filtered ? t('crmToday.empty.filtered') : t('crm.worklist.emptyHint')}
          </CrmEmpty>
        </section>
      ) : (
        <>
          <WorklistSection
            id="crm-today-late"
            group="overdue"
            title={t('crmToday.section.late')}
            tone="orange"
            leads={late}
            empty={<p className="crm-today-empty-inline">{t('crmToday.empty.late')}</p>}
            {...rowProps}
            {...handlers}
          />
          {analysesTotal > 0 && (
            <AnalysesSection
              analyses={analyses}
              total={analysesTotal}
              currentUserId={currentUserId}
              analysisHref={analysisHref}
            />
          )}
          {meetings.length > 0 && (
            <WorklistSection
              id="crm-today-meetings"
              group="today"
              title={t('crmSession.meetings.section')}
              tone="blue"
              leads={meetings}
              {...rowProps}
              {...handlers}
            />
          )}
          <WorklistSection
            id="crm-today-day"
            group="today"
            title={t('crmToday.section.day')}
            tone="blue"
            leads={today}
            marker={nowLine}
            empty={<p className="crm-today-empty-inline">{t('crmToday.empty.day')}</p>}
            {...rowProps}
            {...handlers}
          />
        </>
      )}
      {pendingError}
    </div>
  )

  const upcomingCard = (
    <section className="crm-ui-card" aria-labelledby="crm-today-upcoming">
      <CrmSectionHead
        id="crm-today-upcoming"
        title={t('crmSession.upcoming.title')}
        sub={t('crmSession.upcoming.sub')}
      />
      {upcomingMeetings.length ? (
        <ul className="crm-session-upcoming">
          {upcomingMeetings.slice(0, UPCOMING_LIMIT).map((lead) => (
            <li key={lead._id}>
              <b>
                {t('crmSession.upcoming.when', {
                  date: formatDate(lead.nextActionAt!, { weekday: 'long', day: 'numeric', month: 'long' }),
                  time: clockLabel(lead.nextActionAt!),
                })}
              </b>
              <Link to={leadHref(lead._id)}>
                {lead.company}
                {lead.nextActionLabel ? `, ${lead.nextActionLabel}` : ''}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="crm-session-muted">{t('crmSession.upcoming.empty')}</p>
      )}
    </section>
  )

  return (
    <div className="crm-today-stack" ref={containerRef}>
      <p className="crm-ui-sr-only" role="status" aria-live="polite">
        {announcement || extraAnnouncement}
      </p>
      <div
        ref={fallbackRef}
        tabIndex={-1}
        className="crm-day crm-today-focus-target"
        data-session={canManage || undefined}
        onKeyDown={onKeyDown}
      >
        {dialTile}
        {actTile}
        {canManage && <CallSessionCard footer={<QueueResume />} />}
      </div>
      <CrmWithPanel
        panel={
          <CrmSidePanel label={t('crmSession.aside')}>
            {holds.length > 0 && (
              <HoldsCard
                holds={holds}
                total={pending?.holdsTotal ?? holds.length}
                leadHref={leadHref}
                onDecided={(hold) => {
                  if (holds.length <= 1) fallbackRef.current?.focus()
                  onHoldDecided(hold)
                }}
              />
            )}
            {upcomingCard}
          </CrmSidePanel>
        }
      >
        {main}
      </CrmWithPanel>
    </div>
  )
}
