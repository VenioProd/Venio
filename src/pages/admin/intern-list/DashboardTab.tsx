import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { formatDateTime } from '../../../i18n/format'
import { apiFetch } from '../../../lib/api'
import type { Intern } from './types'
import { formatDate, INTERN_DAYS } from './types'
import './DashboardTab.css'

const DAY_SHORT_KEYS: Record<string, MessageKey> = {
  lundi: 'intern.dayShort.monday',
  mardi: 'intern.dayShort.tuesday',
  mercredi: 'intern.dayShort.wednesday',
  jeudi: 'intern.dayShort.thursday',
  vendredi: 'intern.dayShort.friday',
  samedi: 'intern.dayShort.saturday',
  dimanche: 'intern.dayShort.sunday',
}

interface ReminderLog {
  _id: string
  status: string
  startedAt: string
  finishedAt?: string
  durationMs?: number
  recipientsNotified?: string[]
  actionsExecuted?: string[]
  details?: { totalInterns?: number; today?: string; errors?: string[] }
}

interface DashboardItem {
  intern: { _id: string; userName: string; userId?: string; type?: string; poste?: string; joursPresence?: string[] }
  reportsCount: number
  reportsThisWeek: number
  validatedCount: number
  lastReportDate?: string
  lastReportStatus?: string
}

interface Props {
  dashboard: DashboardItem[]
  dashboardLoading: boolean
  reminderResult: { sent: number; details?: { totalInterns?: number; today?: string; errors?: string[] } } | null
  setReminderResult: (
    v: { sent: number; details?: { totalInterns?: number; today?: string; errors?: string[] } } | null,
  ) => void
  sendingReminders: boolean
  setSendingReminders: (v: boolean) => void
  reminderLogs: ReminderLog[]
  interns: Intern[]
  isSuperAdmin: boolean
  loadDashboard: () => void
  navigate: (path: string) => void
}

export default function DashboardTab({
  dashboard,
  dashboardLoading,
  reminderResult,
  setReminderResult,
  sendingReminders,
  setSendingReminders,
  reminderLogs,
  interns,
  isSuperAdmin,
  loadDashboard,
  navigate,
}: Props) {
  const { t } = useI18n()
  return (
    <>
      {/* Rappels manuels + logs — toujours visible */}
      {!dashboardLoading && (
        <div className="portal-card intern-dashboard__panel">
          <div className="intern-dashboard__panel-header intern-dashboard__panel-header--split">
            <div>
              <span className="intern-dashboard__section-title">{t('intern.dash.remindersTitle')}</span>
              <span className="intern-dashboard__section-hint">{t('intern.dash.remindersSchedule')}</span>
            </div>
            {isSuperAdmin && (
              <button
                onClick={async () => {
                  setSendingReminders(true)
                  setReminderResult(null)
                  try {
                    const res = await apiFetch<{ recipientsNotified: string[]; details?: any }>(
                      '/api/admin/interns/send-reminders',
                      { method: 'POST' },
                    )
                    setReminderResult({ sent: res.recipientsNotified?.length || 0, details: res.details })
                    loadDashboard()
                  } catch {
                    /* silent */
                  } finally {
                    setSendingReminders(false)
                  }
                }}
                disabled={sendingReminders}
                className="intern-dashboard__send-btn"
                style={{ opacity: sendingReminders ? 0.6 : 1 }}
              >
                {sendingReminders ? t('intern.dash.sending') : t('intern.dash.sendNow')}
              </button>
            )}
          </div>
          {reminderResult && (
            <div
              className="intern-dashboard__result"
              style={{
                background:
                  reminderResult.sent > 0
                    ? 'color-mix(in srgb, var(--good) 8%, transparent)'
                    : 'color-mix(in srgb, var(--warning) 8%, transparent)',
              }}
            >
              <span
                className="intern-dashboard__result-count"
                style={{ color: reminderResult.sent > 0 ? 'var(--good)' : 'var(--warning)' }}
              >
                {reminderResult.sent === 0
                  ? t('intern.dash.noneSent')
                  : t('intern.dash.sentCount', { count: reminderResult.sent })}
              </span>
              {reminderResult.details && (
                <span className="intern-dashboard__result-details">
                  {t('intern.dash.resultDetails', {
                    total: reminderResult.details.totalInterns ?? '',
                    day: reminderResult.details.today ?? '',
                  })}
                  {(reminderResult.details.errors?.length ?? 0) > 0 &&
                    t('intern.dash.resultErrors', { errors: (reminderResult.details.errors ?? []).join(', ') })}
                </span>
              )}
            </div>
          )}
          {reminderLogs.length === 0 ? (
            <div className="intern-dashboard__no-activity">{t('intern.dash.noActivity')}</div>
          ) : (
            <table className="intern-dashboard__table">
              <caption className="sr-only">{t('intern.dash.remindersTitle')}</caption>
              <thead>
                <tr className="intern-dashboard__thead-row">
                  {[
                    t('intern.dash.logDate'),
                    t('intern.dash.logStatus'),
                    t('intern.dash.logSent'),
                    t('intern.dash.logRecipients'),
                  ].map((h) => (
                    <th scope="col" key={h} className="intern-dashboard__th">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reminderLogs.map((log: any) => (
                  <tr key={log._id} className="intern-dashboard__row">
                    <td className="intern-dashboard__cell intern-dashboard__cell--soft">
                      {formatDateTime(log.startedAt, {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="intern-dashboard__cell">
                      <span
                        className="intern-dashboard__status"
                        style={{
                          background:
                            log.status === 'SUCCESS'
                              ? 'color-mix(in srgb, var(--good) 10%, transparent)'
                              : log.status === 'SKIPPED'
                                ? 'color-mix(in srgb, var(--text-primary) 6%, transparent)'
                                : 'color-mix(in srgb, var(--critical) 10%, transparent)',
                          color:
                            log.status === 'SUCCESS'
                              ? 'var(--good)'
                              : log.status === 'SKIPPED'
                                ? 'var(--text-muted)'
                                : 'var(--critical)',
                        }}
                      >
                        {log.status === 'SUCCESS'
                          ? t('intern.dash.logSuccess')
                          : log.status === 'SKIPPED'
                            ? t('intern.dash.logSkipped')
                            : t('intern.dash.logError')}
                      </span>
                    </td>
                    <td className="intern-dashboard__cell intern-dashboard__cell--strong">
                      {log.actionsExecuted?.length || 0}
                    </td>
                    <td className="intern-dashboard__cell intern-dashboard__cell--soft intern-dashboard__cell--recipients">
                      {log.recipientsNotified?.join(', ') || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {dashboardLoading ? (
        <p className="intern-dashboard__empty">{t('intern.dash.loading')}</p>
      ) : dashboard.length === 0 ? (
        <p className="intern-dashboard__empty">{t('intern.dash.noActiveMember')}</p>
      ) : (
        <>
          {/* Tableau récap activité */}
          <div className="portal-card intern-dashboard__panel intern-dashboard__panel--clip">
            <div className="intern-dashboard__panel-header">
              <span className="intern-dashboard__section-title">{t('intern.dash.lastLogins')}</span>
            </div>
            <table className="intern-dashboard__table">
              <caption className="sr-only">{t('intern.dash.lastLogins')}</caption>
              <thead>
                <tr className="intern-dashboard__thead-row">
                  {[
                    t('intern.dash.colIntern'),
                    t('intern.dash.colRole'),
                    t('intern.dash.colPresenceDays'),
                    t('intern.dash.colLastLogin'),
                    t('intern.dash.colLastReport'),
                  ].map((h) => (
                    <th scope="col" key={h} className="intern-dashboard__th intern-dashboard__th--plain">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dashboard.map((item: any) => {
                  const { intern: di, stats: ds } = item
                  const loginAt = (di.userId as any)?.lastLoginAt
                  const daysSinceLogin = loginAt
                    ? Math.floor((Date.now() - new Date(loginAt).getTime()) / 86400000)
                    : null
                  const loginColor =
                    daysSinceLogin === null
                      ? 'var(--text-muted)'
                      : daysSinceLogin === 0
                        ? 'var(--good)'
                        : daysSinceLogin <= 1
                          ? 'var(--primary)'
                          : daysSinceLogin <= 3
                            ? 'var(--warning)'
                            : 'var(--critical)'
                  const reportColor =
                    ds.daysSinceLastReport === null
                      ? 'var(--text-muted)'
                      : ds.daysSinceLastReport <= 1
                        ? 'var(--good)'
                        : ds.daysSinceLastReport <= 3
                          ? 'var(--warning)'
                          : 'var(--critical)'
                  const jours = (di.joursPresence as string[] | undefined) || []
                  return (
                    <tr
                      key={di._id}
                      className="intern-dashboard__row intern-dashboard__row--link"
                      onClick={(event) => {
                        // Confort souris : le nom est un bouton natif (A11Y-02).
                        if (!(event.target as HTMLElement).closest('button, a, input, label'))
                          navigate(`/admin/stagiaires/${di._id}`)
                      }}
                    >
                      <td className="intern-dashboard__cell">
                        <button
                          type="button"
                          className="a11y-inline-btn intern-dashboard__name-btn"
                          onClick={() => navigate(`/admin/stagiaires/${di._id}`)}
                        >
                          {(di.userId as any)?.name}
                        </button>
                        <span
                          className="intern-dashboard__type-tag"
                          style={{
                            background:
                              di.type === 'ALTERNANT'
                                ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                                : 'color-mix(in srgb, var(--text-secondary) 15%, transparent)',
                            color: di.type === 'ALTERNANT' ? 'var(--primary)' : 'var(--text-secondary)',
                          }}
                        >
                          {di.type === 'ALTERNANT'
                            ? t('intern.dash.typeApprenticeShort')
                            : t('intern.dash.typeInternShort')}
                        </span>
                      </td>
                      <td className="intern-dashboard__cell intern-dashboard__cell--soft">{di.poste}</td>
                      <td className="intern-dashboard__cell">
                        <div className="intern-dashboard__days">
                          {INTERN_DAYS.map((j) => (
                            <span
                              key={j}
                              className="intern-dashboard__day"
                              style={{
                                background: jours.includes(j)
                                  ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                                  : 'color-mix(in srgb, var(--text-primary) 4%, transparent)',
                                color: jours.includes(j)
                                  ? 'var(--primary)'
                                  : 'color-mix(in srgb, var(--text-primary) 20%, transparent)',
                              }}
                            >
                              {t(DAY_SHORT_KEYS[j])}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="intern-dashboard__cell">
                        <span className="intern-dashboard__since" style={{ color: loginColor }}>
                          {loginAt
                            ? daysSinceLogin === 0
                              ? t('intern.dash.today')
                              : daysSinceLogin === 1
                                ? t('intern.dash.yesterday')
                                : t('intern.dash.daysAgo', { count: daysSinceLogin ?? 0 })
                            : t('intern.dash.never')}
                        </span>
                        {loginAt && (
                          <div className="intern-dashboard__since-date">
                            {formatDateTime(loginAt, {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        )}
                      </td>
                      <td className="intern-dashboard__cell">
                        <span className="intern-dashboard__since" style={{ color: reportColor }}>
                          {ds.lastActivity
                            ? ds.daysSinceLastReport === 0
                              ? t('intern.dash.today')
                              : ds.daysSinceLastReport === 1
                                ? t('intern.dash.yesterday')
                                : t('intern.dash.daysAgo', { count: ds.daysSinceLastReport })
                            : t('intern.dash.noReport')}
                        </span>
                        {ds.lastActivity && (
                          <div className="intern-dashboard__since-date">{formatDate(ds.lastActivity)}</div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {/* Cartes détaillées */}
          <div className="intern-dashboard__grid">
            {dashboard.map((item: any) => {
              const { intern: di, stats: ds } = item
              const alertLevel =
                ds.daysSinceLastReport === null
                  ? 'none'
                  : ds.daysSinceLastReport > 3
                    ? 'danger'
                    : ds.daysSinceLastReport > 1
                      ? 'warning'
                      : 'ok'
              const alertColors = {
                none: 'color-mix(in srgb, var(--text-primary) 20%, transparent)',
                danger: 'var(--critical)',
                warning: 'var(--warning)',
                ok: 'var(--good)',
              }
              const alertColor = alertColors[alertLevel]
              const colors = [
                'var(--primary)',
                'var(--text-secondary)',
                'var(--text-primary)',
                'var(--primary)',
                'var(--text-muted)',
                'var(--primary)',
              ]
              const avatarColor = colors[(di.userId?.name || '').charCodeAt(0) % colors.length]

              return (
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- clic de conteneur = confort souris, un bouton natif interne porte l’action au clavier (A11Y-02)
                <div
                  key={di._id}
                  className="portal-card intern-dashboard__card"
                  style={{ borderLeft: `3px solid ${alertColor}` }}
                  onClick={(event) => {
                    // Confort souris : le nom est un bouton natif (A11Y-02).
                    if (!(event.target as HTMLElement).closest('button, a, input, label'))
                      navigate(`/admin/stagiaires/${di._id}`)
                  }}
                >
                  <div className="intern-dashboard__card-body">
                    {/* Header */}
                    <div className="intern-dashboard__card-header">
                      <div
                        className="intern-dashboard__avatar"
                        style={{
                          background: `color-mix(in srgb, ${avatarColor} 13.3%, transparent)`,
                          color: avatarColor,
                        }}
                      >
                        {(di.userId?.name || '?').charAt(0).toUpperCase()}
                      </div>
                      <div className="intern-dashboard__identity">
                        <div className="intern-dashboard__identity-row">
                          <button
                            type="button"
                            className="a11y-inline-btn intern-dashboard__card-name"
                            onClick={() => navigate(`/admin/stagiaires/${di._id}`)}
                          >
                            {di.userId?.name}
                          </button>
                          <span
                            className="intern-dashboard__card-type"
                            style={{
                              background:
                                di.type === 'ALTERNANT'
                                  ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                                  : 'color-mix(in srgb, var(--text-secondary) 15%, transparent)',
                              color: di.type === 'ALTERNANT' ? 'var(--primary)' : 'var(--text-secondary)',
                            }}
                          >
                            {di.type === 'ALTERNANT' ? t('intern.type.apprentice') : t('intern.type.intern')}
                          </span>
                        </div>
                        <div className="intern-dashboard__card-role">
                          {di.poste}
                          {di.departement ? ` — ${di.departement}` : ''}
                        </div>
                      </div>
                      {alertLevel === 'danger' && (
                        <span className="intern-dashboard__alert intern-dashboard__alert--danger">
                          {t('intern.dash.inactive', { count: ds.daysSinceLastReport })}
                        </span>
                      )}
                      {alertLevel === 'warning' && (
                        <span className="intern-dashboard__alert intern-dashboard__alert--warning">
                          {t('intern.dash.noReportFor', { count: ds.daysSinceLastReport })}
                        </span>
                      )}
                    </div>

                    {/* Stats mini */}
                    <div className="intern-dashboard__stats">
                      <div className="intern-dashboard__stat">
                        <div className="intern-dashboard__stat-value intern-dashboard__stat-value--primary">
                          {ds.reportsThisWeek}
                        </div>
                        <div className="intern-dashboard__stat-label">{t('intern.dash.thisWeek')}</div>
                      </div>
                      <div className="intern-dashboard__stat">
                        <div className="intern-dashboard__stat-value intern-dashboard__stat-value--primary">
                          {ds.validationRate}%
                        </div>
                        <div className="intern-dashboard__stat-label">{t('intern.dash.validation')}</div>
                      </div>
                      <div className="intern-dashboard__stat">
                        <div className="intern-dashboard__stat-value intern-dashboard__stat-value--good">
                          {ds.totalReports}
                        </div>
                        <div className="intern-dashboard__stat-label">{t('intern.dash.totalReports')}</div>
                      </div>
                    </div>

                    {/* Barre de progression */}
                    <div>
                      <div className="intern-dashboard__progress-head">
                        <span className="intern-dashboard__progress-label">
                          {t('intern.dash.internshipProgress', { progress: ds.progress })}
                        </span>
                        <span
                          className="intern-dashboard__progress-remaining"
                          style={{
                            color:
                              ds.daysRemaining <= 7
                                ? 'var(--critical)'
                                : ds.daysRemaining <= 30
                                  ? 'var(--warning)'
                                  : 'var(--text-muted)',
                          }}
                        >
                          {ds.daysRemaining > 0
                            ? t('intern.card.daysLeft', { count: ds.daysRemaining })
                            : t('intern.status.finished')}
                        </span>
                      </div>
                      <div className="intern-dashboard__progress-track">
                        <div
                          className="intern-dashboard__progress-fill"
                          style={{
                            width: `${ds.progress}%`,
                            background:
                              ds.progress >= 90
                                ? 'var(--critical)'
                                : ds.progress >= 70
                                  ? 'var(--warning)'
                                  : 'var(--primary)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Derniere activite */}
                    <div className="intern-dashboard__last-activity">
                      {t('intern.dash.lastActivity', {
                        value: ds.lastActivity ? formatDate(ds.lastActivity) : t('intern.dash.lastActivityNone'),
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </>
  )
}
