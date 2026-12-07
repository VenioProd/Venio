/* eslint-disable @typescript-eslint/no-explicit-any */
import { useI18n } from '../../../context/I18nContext'
import { formatDate } from '../../../i18n/format'
import { useInternalProjectListCtx } from './Context'
import './ArrowTab.css'

export default function ArrowTab() {
  const { t } = useI18n()
  const {
    arrowPilotage,
    arrowScorecardStates,
    setArrowScorecardStates,
    setViewTab,
    openArrowSectionEditor,
    projects,
    missions,
    arrowActiveProjects,
    arrowMissions,
    arrowCompletedMissions,
    arrowBlockedMissions,
    arrowAverageProgress,
    arrowMissionsByStatus,
    arrowUpcomingMissions,
    arrowDecisions,
    arrowCadence,
    missionsLoading,
    setSelectedMission,
    setShowMissionForm,
    setFilterEntity,
    setFilterStatus,
  } = useInternalProjectListCtx()
  return (
    <div className="arrow-tab">
      <div className="portal-card arrow-tab__hero">
        <div className="arrow-tab__hero-row">
          <div className="arrow-tab__intro">
            <span className="arrow-tab__eyebrow">{t('projA.arrow.eyebrow')}</span>
            <h2 className="arrow-tab__title">Arrow</h2>
            <p className="arrow-tab__intro-text">{t('projA.arrow.intro')}</p>
          </div>
          <div className="arrow-tab__actions">
            <button
              className="portal-button secondary"
              type="button"
              onClick={() => {
                setFilterEntity('Arrow')
                setViewTab('projects')
              }}
            >
              {t('projA.arrow.viewProjects')}
            </button>
            <button className="portal-button" type="button" onClick={() => setShowMissionForm(true)}>
              {t('projA.common.createMission')}
            </button>
          </div>
        </div>
      </div>

      <div className="production-kpis production-arrow-kpis">
        {[
          {
            id: 'active',
            label: t('projA.arrow.cardActiveProjects'),
            value: arrowActiveProjects.length,
            color: 'var(--primary)',
          },
          {
            id: 'missions',
            label: t('projA.arrow.cardMissions'),
            value: arrowMissions.length,
            color: 'var(--text-secondary)',
          },
          {
            id: 'completed',
            label: t('projA.arrow.cardCompleted'),
            value: arrowCompletedMissions.length,
            color: 'var(--good)',
          },
          {
            id: 'blocked',
            label: t('projA.arrow.cardBlocked'),
            value: arrowBlockedMissions.length,
            color: arrowBlockedMissions.length > 0 ? 'var(--critical)' : 'var(--text-secondary)',
          },
        ].map((card) => (
          <button
            key={card.id}
            type="button"
            className="portal-card arrow-tab__kpi"
            onClick={() => {
              if (card.id === 'active') {
                setFilterEntity('Arrow')
                setFilterStatus('EN_COURS')
                setViewTab('projects')
                return
              }
              if (card.id === 'completed') {
                setFilterEntity('Arrow')
                setFilterStatus('TERMINE')
                setViewTab('projects')
                return
              }
              setViewTab('missions')
            }}
          >
            <div className="arrow-tab__kpi-label">{card.label}</div>
            <div className="arrow-tab__kpi-value" style={{ color: card.color }}>
              {card.value}
            </div>
            <div className="arrow-tab__kpi-hint">{t('projA.arrow.clickToOpen')}</div>
          </button>
        ))}
      </div>

      <div className="production-arrow-columns">
        <div className="portal-card">
          <div className="arrow-tab__section-head">
            <div>
              <h3 className="arrow-tab__section-title">{t('projA.pilot.section.goals')}</h3>
              <p className="arrow-tab__section-hint">{t('projA.arrow.goalsHint')}</p>
            </div>
            <button type="button" onClick={() => openArrowSectionEditor('goals')} className="arrow-tab__edit-btn">
              {t('projA.arrow.editAverage', { progress: arrowAverageProgress })}
            </button>
          </div>
          <div className="arrow-tab__stack">
            {arrowPilotage.goals.map((goal: any, index: number) => (
              <button
                key={`${goal}-${index}`}
                type="button"
                onClick={() => openArrowSectionEditor('goals')}
                className="arrow-tab__goal"
                style={{
                  background:
                    index === 0
                      ? 'color-mix(in srgb, var(--primary) 8%, transparent)'
                      : 'color-mix(in srgb, var(--text-primary) 3%, transparent)',
                  border: `1px solid ${index === 0 ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : 'color-mix(in srgb, var(--text-primary) 6%, transparent)'}`,
                }}
              >
                <span
                  className="arrow-tab__goal-index"
                  style={{
                    background:
                      index === 0
                        ? 'color-mix(in srgb, var(--primary) 14%, transparent)'
                        : 'color-mix(in srgb, var(--text-secondary) 8%, transparent)',
                    color: index === 0 ? 'var(--primary)' : 'var(--text-secondary)',
                  }}
                >
                  {index + 1}
                </span>
                <span className="arrow-tab__goal-text">{goal}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="portal-card">
          <div className="arrow-tab__section-head">
            <h3 className="arrow-tab__section-title">{t('projA.pilot.section.scorecard')}</h3>
            <button type="button" onClick={() => openArrowSectionEditor('scorecard')} className="arrow-tab__edit-btn">
              {t('common.edit')}
            </button>
          </div>
          {arrowPilotage.scorecard.map((label: any, index: number) => {
            const state = arrowScorecardStates[index] ?? false
            return (
              <button
                type="button"
                key={`${label}-${index}`}
                onClick={() =>
                  index === 0
                    ? setViewTab('projects')
                    : index === 1
                      ? setViewTab('missions')
                      : openArrowSectionEditor('scorecard')
                }
                className="arrow-tab__score-row"
              >
                <span className="arrow-tab__muted">{label}</span>
                <span
                  className="arrow-tab__score-badge"
                  style={{
                    color: state ? 'var(--good)' : 'var(--warning)',
                    background: state
                      ? 'color-mix(in srgb, var(--good) 10%, transparent)'
                      : 'color-mix(in srgb, var(--warning) 10%, transparent)',
                    border: `1px solid ${state ? 'color-mix(in srgb, var(--good) 24%, transparent)' : 'color-mix(in srgb, var(--warning) 24%, transparent)'}`,
                  }}
                >
                  {state ? 'OK' : t('projA.arrow.toScope')}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="portal-card">
        <div className="arrow-tab__section-head">
          <div>
            <h3 className="arrow-tab__section-title">{t('projA.arrow.progressTitle')}</h3>
            <p className="arrow-tab__section-hint">{t('projA.arrow.progressHint')}</p>
          </div>
          {missionsLoading && <span className="arrow-tab__muted">{t('common.loading')}</span>}
        </div>
        {arrowMissions.length === 0 ? (
          <div className="arrow-tab__empty">
            <p className="arrow-tab__empty-text">{t('projA.arrow.noMission')}</p>
            <button className="portal-button" type="button" onClick={() => setShowMissionForm(true)}>
              {t('projA.arrow.createFirstMission')}
            </button>
          </div>
        ) : (
          <div className="production-arrow-cadence">
            {arrowMissionsByStatus.map((column) => (
              <div key={column.value} className="arrow-tab__column">
                <div className="arrow-tab__column-head">
                  <span className="arrow-tab__column-label" style={{ color: column.color }}>
                    {column.label}
                  </span>
                  <span className="arrow-tab__meta">{column.missions.length}</span>
                </div>
                <div className="arrow-tab__stack">
                  {column.missions.slice(0, 4).map((m: any) => (
                    <button
                      key={m._id}
                      type="button"
                      onClick={() => setSelectedMission(m._id)}
                      className="arrow-tab__mission"
                    >
                      <span className="arrow-tab__mission-title">{m.title}</span>
                      <span className="arrow-tab__progress-row">
                        <span className="arrow-tab__progress-track">
                          <span
                            className="arrow-tab__progress-fill"
                            style={{
                              width: `${m.progress ?? 0}%`,
                              background: column.color,
                            }}
                          />
                        </span>
                        <span className="arrow-tab__micro">{m.progress ?? 0}%</span>
                      </span>
                    </button>
                  ))}
                  {column.missions.length === 0 && (
                    <span className="arrow-tab__column-empty">{t('projA.arrow.emptyColumn')}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="production-arrow-columns">
        <div className="portal-card">
          <h3 className="arrow-tab__section-title arrow-tab__section-title--spaced">{t('projA.arrow.nextActions')}</h3>
          {arrowUpcomingMissions.length === 0 ? (
            <p className="arrow-tab__empty-line">{t('projA.arrow.noDatedAction')}</p>
          ) : (
            arrowUpcomingMissions.map((m) => {
              const isOverdue = m.dueDate && new Date(m.dueDate) < new Date()
              return (
                <button
                  key={m._id}
                  type="button"
                  onClick={() => setSelectedMission(m._id)}
                  className="arrow-tab__upcoming"
                >
                  <span>
                    <span className="arrow-tab__upcoming-title">{m.title}</span>
                    <span className="arrow-tab__upcoming-sub">{m.internalProject?.name}</span>
                  </span>
                  <span
                    className="arrow-tab__due"
                    style={{ color: isOverdue ? 'var(--critical)' : 'var(--text-secondary)' }}
                  >
                    {m.dueDate ? formatDate(m.dueDate) : t('projA.common.noDate')}
                  </span>
                </button>
              )
            })
          )}
        </div>

        <div className="portal-card">
          <div className="arrow-tab__section-head">
            <h3 className="arrow-tab__section-title">{t('projA.pilot.section.decisions')}</h3>
            <button type="button" onClick={() => openArrowSectionEditor('decisions')} className="arrow-tab__edit-btn">
              {t('common.edit')}
            </button>
          </div>
          <div className="arrow-tab__stack arrow-tab__stack--loose">
            {arrowDecisions.map((item: any, index: number) => (
              <button
                key={`${item.title}-${index}`}
                type="button"
                onClick={() => openArrowSectionEditor('decisions')}
                className="arrow-tab__decision"
              >
                <div className="arrow-tab__decision-head">
                  <span className="arrow-tab__accent-label">{item.title}</span>
                  <span className="arrow-tab__micro">{item.date}</span>
                </div>
                <p className="arrow-tab__decision-text">{item.decision}</p>
                <span className="arrow-tab__micro">{t('projA.arrow.owner', { owner: item.owner })}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="portal-card">
        <div className="arrow-tab__section-head arrow-tab__section-head--tight">
          <h3 className="arrow-tab__section-title">{t('projA.pilot.section.cadence')}</h3>
          <button type="button" onClick={() => openArrowSectionEditor('cadence')} className="arrow-tab__edit-btn">
            {t('common.edit')}
          </button>
        </div>
        <div className="production-arrow-scorecards">
          {arrowCadence.map((item: any, index: number) => (
            <button
              key={`${item.title}-${index}`}
              type="button"
              onClick={() => openArrowSectionEditor('cadence')}
              className="arrow-tab__cadence-item"
            >
              <div className="arrow-tab__cadence-title">{item.title}</div>
              <div className="arrow-tab__cadence-text">{item.text}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
