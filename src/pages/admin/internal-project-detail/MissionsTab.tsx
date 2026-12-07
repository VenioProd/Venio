import type { Dispatch, FormEvent, ReactNode, SetStateAction } from 'react'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { formatDate } from '../../../i18n/format'
import MissionForm from './MissionForm'
import './MissionsTab.css'
import { MSC, MSBg, MSBo, MSL_KEYS, type Mission, type MissionFormState, type Project } from './types'

type MissionView = 'cards' | 'table'
type SortKey = 'title' | 'status' | 'progress' | 'dueDate' | 'steps' | 'assignee'

interface MissionsTabProps {
  project: Project
  missions: Mission[]
  missionsLoading: boolean
  isAdminRole: boolean
  showMissionForm: boolean
  setShowMissionForm: Dispatch<SetStateAction<boolean>>
  missionForm: MissionFormState
  setMissionForm: Dispatch<SetStateAction<MissionFormState>>
  savingMission: boolean
  onCreateMission: (event: FormEvent) => void
  missionView: MissionView
  setMissionView: Dispatch<SetStateAction<MissionView>>
  filterStatus: 'ALL' | 'A_FAIRE' | 'EN_COURS' | 'TERMINE'
  setFilterStatus: Dispatch<SetStateAction<'ALL' | 'A_FAIRE' | 'EN_COURS' | 'TERMINE'>>
  filterAssignee: string
  setFilterAssignee: Dispatch<SetStateAction<string>>
  sortArrow: (key: SortKey) => string
  toggleSort: (key: SortKey) => void
  sortKey: SortKey
  displayMissions: Mission[]
  selectedMission: string | null
  setSelectedMission: Dispatch<SetStateAction<string | null>>
  renderMissionDetail: (mission: Mission) => ReactNode
}

export default function MissionsTab({
  project,
  missions,
  missionsLoading,
  isAdminRole,
  showMissionForm,
  setShowMissionForm,
  missionForm,
  setMissionForm,
  savingMission,
  onCreateMission: handleCreateMission,
  missionView,
  setMissionView,
  filterStatus,
  setFilterStatus,
  filterAssignee,
  setFilterAssignee,
  sortArrow,
  toggleSort,
  sortKey,
  displayMissions,
  selectedMission,
  setSelectedMission,
  renderMissionDetail,
}: MissionsTabProps) {
  const { t } = useI18n()
  return (
    <div className="portal-card ipd-missions">
      <div className="ipd-missions__head">
        <h2 className="ipd-missions__title">{t('projB.tab.title', { count: missions.length })}</h2>
        <div className="ipd-missions__toolbar">
          {/* Toggle vue Tableau / Cartes */}
          <div className="ipd-missions__view-toggle">
            {(
              [
                ['table', 'projB.tab.viewTable'],
                ['cards', 'projB.tab.viewCards'],
              ] as const satisfies readonly (readonly [MissionView, MessageKey])[]
            ).map(([v, labelKey]) => (
              <button
                key={v}
                type="button"
                onClick={() => setMissionView(v)}
                className="ipd-missions__view-btn"
                style={{
                  background: missionView === v ? 'color-mix(in srgb, var(--primary) 14%, transparent)' : 'transparent',
                  color: missionView === v ? 'var(--primary)' : 'var(--text-secondary)',
                }}
              >
                {v === 'table' ? (
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="15" x2="21" y2="15" />
                    <line x1="9" y1="3" x2="9" y2="21" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                )}
                {t(labelKey)}
              </button>
            ))}
          </div>
          {isAdminRole && (
            <button type="button" onClick={() => setShowMissionForm((f) => !f)} className="ipd-missions__new-btn">
              <svg
                aria-hidden="true"
                focusable="false"
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              {t('projB.tab.newMission')}
            </button>
          )}
        </div>
      </div>

      {isAdminRole && showMissionForm && (
        <MissionForm
          form={missionForm}
          setForm={setMissionForm}
          members={project.members}
          saving={savingMission}
          onSubmit={handleCreateMission}
          onCancel={() => setShowMissionForm(false)}
        />
      )}

      {missionsLoading ? (
        <p className="ipd-missions__loading">{t('common.loading')}</p>
      ) : missions.length === 0 ? (
        <div className="ipd-missions__empty">
          <div className="ipd-missions__empty-icon">◎</div>
          {t('projB.tab.empty')}
        </div>
      ) : (
        <div>
          {/* Barre de filtres */}
          <div className="ipd-missions__filters">
            <div className="ipd-missions__status-filters">
              {(
                [
                  ['ALL', 'projB.tab.filterAll'],
                  ['A_FAIRE', 'projB.mission.statusTodo'],
                  ['EN_COURS', 'projB.mission.statusInProgress'],
                  ['TERMINE', 'projB.tab.filterDone'],
                ] as const satisfies readonly (readonly [string, MessageKey])[]
              ).map(([v, labelKey]) => {
                const active = filterStatus === v
                const col = v === 'ALL' ? 'var(--text-secondary)' : MSC[v]
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setFilterStatus(v)}
                    className="ipd-missions__status-btn"
                    style={{
                      border: `1px solid ${active ? (v === 'ALL' ? 'color-mix(in srgb, var(--text-secondary) 40%, transparent)' : MSBo[v]) : 'color-mix(in srgb, var(--text-primary) 8%, transparent)'}`,
                      background: active
                        ? v === 'ALL'
                          ? 'color-mix(in srgb, var(--text-secondary) 10%, transparent)'
                          : MSBg[v]
                        : 'transparent',
                      color: active ? col : 'var(--text-secondary)',
                    }}
                  >
                    {t(labelKey)}
                  </button>
                )
              })}
            </div>
            <select
              aria-label={t('projB.a11y.filterMember')}
              value={filterAssignee}
              onChange={(e) => setFilterAssignee(e.target.value)}
              className="ipd-missions__assignee"
            >
              <option value="ALL">{t('projB.tab.allMembers')}</option>
              {project.members.map((mem) => (
                <option key={mem._id} value={mem._id}>
                  {mem.name}
                </option>
              ))}
            </select>
            <span className="ipd-missions__count">
              {t('projB.tab.shownCount', { shown: displayMissions.length, count: missions.length })}
            </span>
          </div>

          {displayMissions.length === 0 ? (
            <div className="ipd-missions__no-match">{t('projB.tab.noMatch')}</div>
          ) : missionView === 'table' ? (
            /* ─── Vue tableau (façon Monday) ─── */
            <div className="production-table-scroll ipd-missions__table-wrap">
              <table className="ipd-missions__table">
                <caption className="sr-only">{t('projB.tab.title', { count: missions.length })}</caption>
                <thead>
                  <tr className="ipd-missions__thead-row">
                    {(
                      [
                        ['title', 'projB.tab.colMission'],
                        ['status', 'projB.tab.colStatus'],
                        ['assignee', 'projB.tab.colAssignees'],
                        ['progress', 'projB.tab.colProgress'],
                        ['steps', 'projB.tab.colSteps'],
                      ] as const satisfies readonly (readonly [SortKey, MessageKey])[]
                    ).map(([key, labelKey]) => (
                      <th
                        scope="col"
                        key={key}
                        onClick={() => toggleSort(key)}
                        className="ipd-missions__th ipd-missions__th--sortable"
                        style={{ color: sortKey === key ? 'var(--primary)' : 'var(--text-secondary)' }}
                      >
                        {t(labelKey)}
                        {sortArrow(key)}
                      </th>
                    ))}
                    <th scope="col" className="ipd-missions__th">
                      {t('projB.tab.colDeliverables')}
                    </th>
                    <th
                      scope="col"
                      onClick={() => toggleSort('dueDate')}
                      className="ipd-missions__th ipd-missions__th--sortable"
                      style={{ color: sortKey === 'dueDate' ? 'var(--primary)' : 'var(--text-secondary)' }}
                    >
                      {t('projB.tab.colDeadline')}
                      {sortArrow('dueDate')}
                    </th>
                    <th scope="col" className="ipd-missions__th-toggle"></th>
                  </tr>
                </thead>
                <tbody>
                  {displayMissions.map((m) => {
                    const isOverdue = m.dueDate && m.status !== 'TERMINE' && new Date(m.dueDate) < new Date()
                    const doneSteps = m.steps?.filter((s) => s.done).length ?? 0
                    const totalSteps = m.steps?.length ?? 0
                    const delivTotal = (m.deliverables || []).length
                    const delivDone = (m.deliverables || []).filter((d) => d.done).length
                    const reviewingSteps = (m.steps || []).filter((s) => s.waitingReview && !s.done).length
                    const isExpanded = selectedMission === m._id
                    return (
                      <Fragment key={m._id}>
                        <tr
                          onClick={(event) => {
                            // Confort souris : le titre est un bouton natif aria-expanded (A11Y-02).
                            if (!(event.target as HTMLElement).closest('button, a, input, select, textarea, label'))
                              setSelectedMission(isExpanded ? null : m._id)
                          }}
                          className="ipd-missions__row"
                          style={{
                            borderBottom: isExpanded
                              ? 'none'
                              : '1px solid color-mix(in srgb, var(--text-primary) 5%, transparent)',
                            background: isExpanded
                              ? 'color-mix(in srgb, var(--primary) 6%, transparent)'
                              : isOverdue
                                ? 'color-mix(in srgb, var(--critical) 4%, transparent)'
                                : 'transparent',
                          }}
                        >
                          <td className="ipd-missions__td ipd-missions__td--title">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => setSelectedMission(isExpanded ? null : m._id)}
                              className="a11y-inline-btn ipd-missions__row-title"
                              style={{ marginBottom: m.description ? 2 : 0 }}
                            >
                              {m.title}
                            </button>
                            {m.description && <div className="ipd-missions__row-desc">{m.description}</div>}
                            {reviewingSteps > 0 && (
                              <span className="ipd-missions__review-tag">
                                {t('projB.mission.inReview', { count: reviewingSteps })}
                              </span>
                            )}
                          </td>
                          <td className="ipd-missions__td ipd-missions__td--nowrap">
                            <span
                              className="ipd-missions__status-badge"
                              style={{
                                color: MSC[m.status],
                                background: MSBg[m.status],
                                border: `1px solid ${MSBo[m.status]}`,
                              }}
                            >
                              {t(MSL_KEYS[m.status])}
                            </span>
                          </td>
                          <td className="ipd-missions__td ipd-missions__td--nowrap">
                            {(m.assignedTo || []).length === 0 ? (
                              <span className="ipd-missions__none">—</span>
                            ) : (
                              <div className="ipd-missions__avatars">
                                {(m.assignedTo || []).slice(0, 4).map((a, i) => (
                                  <div
                                    key={a._id}
                                    title={a.name}
                                    className="ipd-missions__avatar"
                                    style={{ marginLeft: i === 0 ? 0 : -7 }}
                                  >
                                    {a.name[0]?.toUpperCase()}
                                  </div>
                                ))}
                                {(m.assignedTo || []).length > 4 && (
                                  <span className="ipd-missions__avatars-more">+{(m.assignedTo || []).length - 4}</span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="ipd-missions__td">
                            <div className="ipd-missions__progress">
                              <div className="ipd-missions__track">
                                <div
                                  className="ipd-missions__fill"
                                  style={{
                                    background: m.progress === 100 ? 'var(--good)' : 'var(--primary)',
                                    width: `${m.progress ?? 0}%`,
                                  }}
                                />
                              </div>
                              <span
                                className="ipd-missions__pct ipd-missions__pct--table"
                                style={{ color: m.progress === 100 ? 'var(--good)' : 'var(--primary)' }}
                              >
                                {m.progress ?? 0}%
                              </span>
                            </div>
                          </td>
                          <td
                            className="ipd-missions__td ipd-missions__td--nowrap ipd-missions__td--small"
                            style={{
                              color:
                                totalSteps > 0 && doneSteps === totalSteps ? 'var(--good)' : 'var(--text-secondary)',
                            }}
                          >
                            {totalSteps > 0 ? `${doneSteps}/${totalSteps}` : '—'}
                          </td>
                          <td
                            className="ipd-missions__td ipd-missions__td--nowrap ipd-missions__td--small"
                            style={{
                              color:
                                delivTotal > 0 && delivDone === delivTotal ? 'var(--primary)' : 'var(--text-secondary)',
                            }}
                          >
                            {delivTotal > 0 ? `${delivDone}/${delivTotal}` : '—'}
                          </td>
                          <td
                            className="ipd-missions__td ipd-missions__td--nowrap ipd-missions__td--small"
                            style={{
                              color: isOverdue ? 'var(--critical)' : 'var(--text-secondary)',
                              fontWeight: isOverdue ? 600 : 400,
                            }}
                          >
                            {m.dueDate ? (
                              <>
                                {isOverdue && '⚠ '}
                                {formatDate(m.dueDate)}
                              </>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td className="ipd-missions__td ipd-missions__td--chevron">
                            <span
                              className="ipd-missions__chevron"
                              style={{ transform: isExpanded ? 'rotate(90deg)' : 'none' }}
                            >
                              ›
                            </span>
                          </td>
                        </tr>
                        {isExpanded && (
                          <tr className="ipd-missions__detail-row">
                            <td colSpan={8} className="ipd-missions__td ipd-missions__td--flush">
                              {renderMissionDetail(m)}
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* ─── Vue cartes ─── */
            <div>
              {displayMissions.map((m) => {
                const isOverdue = m.dueDate && m.status !== 'TERMINE' && new Date(m.dueDate) < new Date()
                const doneSteps = m.steps?.filter((s) => s.done).length ?? 0
                const totalSteps = m.steps?.length ?? 0
                const isExpanded = selectedMission === m._id
                const reviewingSteps = (m.steps || []).filter((s) => s.waitingReview && !s.done).length

                return (
                  <div
                    key={m._id}
                    className="ipd-missions__card"
                    style={{
                      border: `1px solid ${isExpanded ? 'color-mix(in srgb, var(--primary) 20%, transparent)' : 'color-mix(in srgb, var(--text-primary) 6%, transparent)'}`,
                    }}
                  >
                    {/* Mission header row */}
                    {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- clic de conteneur = confort souris, un bouton natif interne porte l’action au clavier (A11Y-02) */}
                    <div
                      className="ipd-missions__card-head"
                      onClick={(event) => {
                        // Confort souris : le titre est un bouton natif aria-expanded (A11Y-02).
                        if (!(event.target as HTMLElement).closest('button, a, input, select, textarea, label'))
                          setSelectedMission(isExpanded ? null : m._id)
                      }}
                    >
                      <div className="ipd-missions__card-main">
                        <div className="ipd-missions__card-tags">
                          <span
                            className="ipd-missions__status-badge ipd-missions__status-badge--compact"
                            style={{
                              color: MSC[m.status],
                              background: MSBg[m.status],
                              border: `1px solid ${MSBo[m.status]}`,
                            }}
                          >
                            {t(MSL_KEYS[m.status])}
                          </span>
                          {isOverdue && (
                            <span className="ipd-missions__flag ipd-missions__flag--late">
                              {t('projB.mission.late')}
                            </span>
                          )}
                          {reviewingSteps > 0 && (
                            <span className="ipd-missions__flag ipd-missions__flag--review">
                              {t('projB.mission.inReview', { count: reviewingSteps })}
                            </span>
                          )}
                          {m.dueDate && (
                            <span
                              className="ipd-missions__card-due"
                              style={{ color: isOverdue ? 'var(--critical)' : 'var(--text-secondary)' }}
                            >
                              · {formatDate(m.dueDate)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          className="a11y-inline-btn ipd-missions__card-title"
                          aria-expanded={isExpanded}
                          onClick={() => setSelectedMission(isExpanded ? null : m._id)}
                        >
                          {m.title}
                        </button>
                        {m.description && <div className="ipd-missions__card-desc">{m.description}</div>}
                        {/* Assignees */}
                        {(m.assignedTo || []).length > 0 && (
                          <div className="ipd-missions__chips">
                            {(m.assignedTo || []).map((a) => (
                              <div key={a._id} className="ipd-missions__chip">
                                <div className="ipd-missions__chip-avatar">{a.name[0]?.toUpperCase()}</div>
                                <span className="ipd-missions__muted-xs">{a.name}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="ipd-missions__card-side">
                        {/* Mini progress */}
                        <div className="ipd-missions__mini-progress">
                          <div className="ipd-missions__mini-track">
                            <div
                              className="ipd-missions__fill"
                              style={{
                                background: m.progress === 100 ? 'var(--good)' : 'var(--primary)',
                                width: `${m.progress ?? 0}%`,
                              }}
                            />
                          </div>
                          <span
                            className="ipd-missions__pct ipd-missions__pct--card"
                            style={{ color: m.progress === 100 ? 'var(--good)' : 'var(--primary)' }}
                          >
                            {m.progress ?? 0}%
                          </span>
                        </div>
                        {totalSteps > 0 && (
                          <span className="ipd-missions__muted-xs">
                            {t('projB.mission.stepsCount', { done: doneSteps, total: totalSteps })}
                          </span>
                        )}
                        <span
                          className="ipd-missions__chevron ipd-missions__chevron--card"
                          style={{ transform: isExpanded ? 'rotate(90deg)' : 'none' }}
                        >
                          ›
                        </span>
                      </div>
                    </div>

                    {/* Expanded detail */}
                    {isExpanded && renderMissionDetail(m)}
                  </div>
                )
              })}
            </div>
          )}

          <div className="ipd-missions__footer">
            <Link to="/admin/projets/clients?view=missions" className="ipd-missions__see-all">
              {t('projB.tab.seeAll')}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
