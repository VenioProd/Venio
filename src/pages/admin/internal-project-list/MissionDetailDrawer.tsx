import type React from 'react'
import type { ReactNode } from 'react'
import { useI18n } from '../../../context/I18nContext'
import { formatDate } from '../../../i18n/format'
import { MISSION_STATUS_KEYS, labelFor } from './labels'
import Drawer from '../../../components/ui/Drawer'
import './MissionDetailDrawer.css'
import type { Mission } from './types'

interface AnyFn {
  (...args: any[]): any
}

interface MissionDrawerCtx {
  missions: Mission[]
  selectedMission: string | null
  setSelectedMission: (v: string | null) => void
  user: { _id?: string } | null
  isSuperAdmin: boolean
  expandedStep: string | null
  setExpandedStep: (v: string | null) => void
  stepAssigneeInputs: Record<string, string>
  setStepAssigneeInputs: React.Dispatch<React.SetStateAction<Record<string, string>>>
  deliverableInputs: Record<string, { title: string; description: string; assignedTo: string }>
  setDeliverableInputs: React.Dispatch<
    React.SetStateAction<Record<string, { title: string; description: string; assignedTo: string }>>
  >
  uploadingMission: string | null
  fileInputRefs: { current: Record<string, HTMLInputElement | null> }
  missionStepInputs: Record<string, string>
  setMissionStepInputs: React.Dispatch<React.SetStateAction<Record<string, string>>>
  handleParticipantUpdate: AnyFn
  handleStepDescUpdate: AnyFn
  handleMissionStatusUpdate: AnyFn
  handleMissionToggleStep: AnyFn
  handleMissionAddStep: AnyFn
  handleMissionDateUpdate: AnyFn
  handleDeliverableAdd: AnyFn
  handleDeliverableToggle: AnyFn
  handleDeliverableDelete: AnyFn
  handleMissionFileUpload: AnyFn
  handleMissionFileOpen: AnyFn
  handleMissionFileDelete: AnyFn
  handleMissionProgressUpdate: AnyFn
  apiFetch: AnyFn
  setMissions: React.Dispatch<React.SetStateAction<Mission[]>>
  showToast: AnyFn
}

interface Props {
  ctx: MissionDrawerCtx
}

export default function MissionDetailDrawer({ ctx }: Props) {
  const { t } = useI18n()
  const {
    missions,
    selectedMission,
    setSelectedMission,
    user,
    isSuperAdmin,
    expandedStep,
    setExpandedStep,
    stepAssigneeInputs,
    setStepAssigneeInputs,
    deliverableInputs,
    setDeliverableInputs,
    uploadingMission,
    fileInputRefs,
    missionStepInputs,
    setMissionStepInputs,
    handleParticipantUpdate,
    handleStepDescUpdate,
    handleMissionStatusUpdate,
    handleMissionToggleStep,
    handleMissionAddStep,
    handleMissionDateUpdate,
    handleDeliverableAdd,
    handleDeliverableToggle,
    handleDeliverableDelete,
    handleMissionFileUpload,
    handleMissionFileOpen,
    handleMissionFileDelete,
    handleMissionProgressUpdate,
    apiFetch,
    setMissions,
    showToast,
  } = ctx
  const m = missions.find((x) => x._id === selectedMission)
  if (!m) return null
  const statusLabel = (status: string) => labelFor(t, MISSION_STATUS_KEYS, status)
  const SC: Record<string, string> = { A_FAIRE: 'var(--warning)', EN_COURS: 'var(--primary)', TERMINE: 'var(--good)' }
  const SBg: Record<string, string> = {
    A_FAIRE: 'color-mix(in srgb, var(--warning) 12%, transparent)',
    EN_COURS: 'color-mix(in srgb, var(--primary) 12%, transparent)',
    TERMINE: 'color-mix(in srgb, var(--good) 12%, transparent)',
  }
  const SBo: Record<string, string> = {
    A_FAIRE: 'color-mix(in srgb, var(--warning) 30%, transparent)',
    EN_COURS: 'color-mix(in srgb, var(--primary) 30%, transparent)',
    TERMINE: 'color-mix(in srgb, var(--good) 30%, transparent)',
  }
  const doneCount = m.steps?.filter((s) => s.done).length ?? 0
  const totalSteps = m.steps?.length ?? 0
  const delivDone = (m.deliverables || []).filter((d) => d.done).length
  const isOverdue = m.dueDate && m.status !== 'TERMINE' && new Date(m.dueDate) < new Date()
  const myParticipant = (m.participants || []).find((p) => p.user?._id === user?._id)

  const Section = ({
    icon,
    title,
    badge,
    children,
  }: {
    icon: string
    title: string
    badge?: ReactNode
    children: ReactNode
  }) => (
    <div className="mdd-section">
      <div className="mdd-section__head">
        <span className="mdd-section__icon">{icon}</span>
        <span className="mdd-section__title">{title}</span>
        {badge}
      </div>
      {children}
    </div>
  )

  // Tiroir accessible (A11Y-03) : rôle, titre relié, Échap, piège et restitution du focus.
  return (
    <Drawer
      open
      onClose={() => setSelectedMission(null)}
      title={m.title}
      titleHidden
      className="mission-detail-drawer"
      bodyClassName="mission-detail-drawer__body"
    >
      {/* ── HEADER ── */}
      <div className="mdd-header">
        <div className="mdd-header__row">
          <div className="mdd-header__main">
            <div className="mdd-header__meta">
              <span className="mdd-entity-tag">{m.internalProject?.entity}</span>
              <span className="mdd-header__dot">·</span>
              <span className="mdd-header__project">{m.internalProject?.name}</span>
              {isOverdue && <span className="mdd-overdue-tag">{t('projA.common.overdue')}</span>}
            </div>
            <p aria-hidden="true" className="mdd-header__title">
              {m.title}
            </p>
            {m.description && <p className="mdd-header__desc">{m.description}</p>}
          </div>
        </div>

        {/* Statut global + deadline */}
        <div className="mdd-header__status">
          <span
            className="mdd-status-pill"
            style={{
              color: SC[m.status],
              background: SBg[m.status],
              border: `1px solid ${SBo[m.status]}`,
            }}
          >
            {statusLabel(m.status)}
          </span>
          {(['A_FAIRE', 'EN_COURS', 'TERMINE'] as const)
            .filter((v) => v !== m.status)
            .map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => handleMissionStatusUpdate(m._id, m.internalProject?._id, v)}
                className="mdd-status-switch"
              >
                {statusLabel(v)}
              </button>
            ))}
          {m.dueDate && (
            <span
              className="mdd-header__due"
              style={{
                color: isOverdue ? 'var(--critical)' : 'var(--text-secondary)',
                fontWeight: isOverdue ? 600 : 400,
              }}
            >
              📅 {formatDate(m.dueDate, { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          )}
        </div>
      </div>

      {/* ── PROGRESSION GLOBALE ── */}
      <Section icon="📊" title={t('projA.drawer.overallProgress')}>
        <div className="mdd-progress">
          <div className="mdd-progress__track">
            <div
              className="mdd-progress__fill"
              style={{
                background:
                  (m.progress ?? 0) === 100
                    ? 'linear-gradient(90deg,var(--good),var(--good))'
                    : 'linear-gradient(90deg,var(--primary),var(--primary))',
                width: `${m.progress ?? 0}%`,
              }}
            />
          </div>
          <input
            type="number"
            aria-label={t('projA.drawer.progressPercent')}
            min={0}
            max={100}
            defaultValue={m.progress ?? 0}
            key={`${m._id}-${m.progress}`}
            onBlur={(e) => {
              const v = Math.min(100, Math.max(0, Number(e.target.value)))
              e.target.value = String(v)
              handleMissionProgressUpdate(m._id, m.internalProject?._id, v)
            }}
            className="mdd-progress__input"
            style={{ color: (m.progress ?? 0) === 100 ? 'var(--good)' : 'var(--primary)' }}
          />
          <span className="mdd-progress__unit">%</span>
        </div>
        {totalSteps > 0 && (
          <div className="mdd-progress__counts">
            {t('projA.drawer.stepsCount', { done: doneCount, total: totalSteps })} ·{' '}
            {(m.deliverables || []).length > 0 &&
              t('projA.drawer.deliverablesCount', { done: delivDone, total: (m.deliverables || []).length })}
          </div>
        )}
      </Section>

      {/* ── PROGRESSION INDIVIDUELLE ── */}
      {(m.participants || []).length > 0 &&
        (() => {
          const avgProgress = Math.round(
            (m.participants || []).reduce((s, p) => s + (p.progress ?? 0), 0) / m.participants.length,
          )
          const blockedCount = (m.participants || []).filter((p) => p.blocked).length
          return (
            <Section
              icon="👥"
              title={t('projA.drawer.memberProgress')}
              badge={
                blockedCount > 0 ? (
                  <span className="mdd-count-badge mdd-count-badge--critical">
                    {t('projA.drawer.blockedCount', { count: blockedCount })}
                  </span>
                ) : undefined
              }
            >
              <div className="mdd-members">
                {(m.participants || []).map((p) => {
                  const canEdit = isSuperAdmin || p.user?._id === user?._id
                  // Étapes assignées à cette personne
                  const mySteps = (m.steps || []).filter((s) => s.assignedTo === p.user?._id)
                  const myStepsDone = mySteps.filter((s) => s.done).length
                  // Étapes communes (non assignées)
                  const commonSteps = (m.steps || []).filter((s) => !s.assignedTo)
                  const commonDone = commonSteps.filter((s) => s.done).length
                  // Livrables assignés à cette personne
                  const myDelivs = (m.deliverables || []).filter((d) => d.assignedTo === p.user?._id)
                  const myDelivsDone = myDelivs.filter((d) => d.done).length
                  // Contribution inégale : 30+ points sous la moyenne
                  const isBehind = m.participants.length > 1 && avgProgress - (p.progress ?? 0) >= 30
                  // Couleur avatar selon état
                  const avatarBg = p.blocked
                    ? 'color-mix(in srgb, var(--critical) 15%, transparent)'
                    : p.status === 'TERMINE'
                      ? 'color-mix(in srgb, var(--good) 15%, transparent)'
                      : p.user?._id === user?._id
                        ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                        : 'color-mix(in srgb, var(--text-secondary) 12%, transparent)'
                  const avatarBorder = p.blocked
                    ? 'color-mix(in srgb, var(--critical) 40%, transparent)'
                    : p.status === 'TERMINE'
                      ? 'color-mix(in srgb, var(--good) 40%, transparent)'
                      : p.user?._id === user?._id
                        ? 'color-mix(in srgb, var(--primary) 30%, transparent)'
                        : 'color-mix(in srgb, var(--text-secondary) 20%, transparent)'
                  const avatarColor = p.blocked
                    ? 'var(--critical)'
                    : p.status === 'TERMINE'
                      ? 'var(--good)'
                      : p.user?._id === user?._id
                        ? 'var(--primary)'
                        : 'var(--text-secondary)'
                  const cardBorder = p.blocked
                    ? 'color-mix(in srgb, var(--critical) 25%, transparent)'
                    : isBehind
                      ? 'color-mix(in srgb, var(--warning) 20%, transparent)'
                      : p.user?._id === user?._id
                        ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                        : 'color-mix(in srgb, var(--text-primary) 5%, transparent)'
                  const cardBg = p.blocked
                    ? 'color-mix(in srgb, var(--critical) 4%, transparent)'
                    : p.user?._id === user?._id
                      ? 'color-mix(in srgb, var(--primary) 5%, transparent)'
                      : 'color-mix(in srgb, var(--text-primary) 2%, transparent)'
                  const barColor = p.blocked
                    ? 'var(--critical)'
                    : p.progress === 100
                      ? 'var(--good)'
                      : p.user?._id === user?._id
                        ? 'var(--primary)'
                        : 'var(--text-secondary)'

                  return (
                    <div
                      key={p._id}
                      className="mdd-member"
                      style={{
                        background: cardBg,
                        border: `1px solid ${cardBorder}`,
                      }}
                    >
                      <div className="mdd-member__body">
                        {/* Ligne 1 : avatar + nom + badges */}
                        <div className="mdd-member__head">
                          <div
                            className="mdd-member__avatar"
                            style={{
                              background: avatarBg,
                              border: `1.5px solid ${avatarBorder}`,
                              color: avatarColor,
                            }}
                          >
                            {p.blocked ? '🚫' : p.user?.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="mdd-member__name">{p.user?.name}</span>
                          {p.user?._id === user?._id && <span className="mdd-me-tag">{t('projA.drawer.me')}</span>}
                          {p.blocked && <span className="mdd-blocked-tag">{t('projA.drawer.blocked')}</span>}
                          {!p.blocked && (
                            <span
                              className="mdd-member__status"
                              style={{
                                color: SC[p.status] || 'var(--text-secondary)',
                                background: SBg[p.status] || 'color-mix(in srgb, var(--text-primary) 5%, transparent)',
                                border: `1px solid ${SBo[p.status] || 'color-mix(in srgb, var(--text-primary) 10%, transparent)'}`,
                              }}
                            >
                              {statusLabel(p.status)}
                            </span>
                          )}
                          {isBehind && !p.blocked && (
                            <span title={t('projA.drawer.behindGroup')} className="mdd-behind-tag">
                              {t('projA.common.overdue')}
                            </span>
                          )}
                        </div>

                        {/* Barre de progression + % */}
                        <div className="mdd-member__progress">
                          <div className="mdd-member__track">
                            <div
                              className="mdd-member__fill"
                              style={{
                                background: barColor,
                                width: `${p.progress ?? 0}%`,
                              }}
                            />
                          </div>
                          {canEdit ? (
                            <input
                              type="number"
                              aria-label={t('projA.drawer.memberProgressOf', { name: p.user?.name ?? '' })}
                              min={0}
                              max={100}
                              defaultValue={p.progress ?? 0}
                              key={`${p._id}-${p.progress}`}
                              onBlur={(e) => {
                                const v = Math.min(100, Math.max(0, Number(e.target.value)))
                                e.target.value = String(v)
                                handleParticipantUpdate(m._id, m.internalProject?._id, p.user?._id, { progress: v })
                              }}
                              className="mdd-member__input"
                              style={{ color: p.progress === 100 ? 'var(--good)' : 'var(--primary)' }}
                            />
                          ) : (
                            <span
                              className="mdd-member__pct"
                              style={{ color: p.progress === 100 ? 'var(--good)' : 'var(--primary)' }}
                            >
                              {p.progress ?? 0}
                            </span>
                          )}
                          <span className="mdd-unit-sm">%</span>
                        </div>

                        {/* Étapes + livrables calculés */}
                        <div className="mdd-member__counts" style={{ marginBottom: canEdit ? 8 : 0 }}>
                          {mySteps.length > 0 && (
                            <span
                              className="mdd-count-chip"
                              style={{
                                color: myStepsDone === mySteps.length ? 'var(--good)' : 'var(--text-secondary)',
                                background:
                                  myStepsDone === mySteps.length
                                    ? 'color-mix(in srgb, var(--good) 8%, transparent)'
                                    : 'color-mix(in srgb, var(--text-primary) 4%, transparent)',
                                border: `1px solid ${myStepsDone === mySteps.length ? 'color-mix(in srgb, var(--good) 20%, transparent)' : 'color-mix(in srgb, var(--text-primary) 6%, transparent)'}`,
                              }}
                            >
                              {t('projA.drawer.personalSteps', { done: myStepsDone, total: mySteps.length })}
                            </span>
                          )}
                          {commonSteps.length > 0 && (
                            <span className="mdd-count-chip mdd-count-chip--neutral">
                              {t('projA.drawer.sharedSteps', { done: commonDone, total: commonSteps.length })}
                            </span>
                          )}
                          {myDelivs.length > 0 && (
                            <span
                              className="mdd-count-chip"
                              style={{
                                color: myDelivsDone === myDelivs.length ? 'var(--primary)' : 'var(--text-secondary)',
                                background:
                                  myDelivsDone === myDelivs.length
                                    ? 'color-mix(in srgb, var(--primary) 8%, transparent)'
                                    : 'color-mix(in srgb, var(--text-primary) 4%, transparent)',
                                border: `1px solid ${myDelivsDone === myDelivs.length ? 'color-mix(in srgb, var(--primary) 20%, transparent)' : 'color-mix(in srgb, var(--text-primary) 6%, transparent)'}`,
                              }}
                            >
                              {t('projA.drawer.personalDeliverables', { done: myDelivsDone, total: myDelivs.length })}
                            </span>
                          )}
                          {mySteps.length === 0 &&
                            commonSteps.length === 0 &&
                            myDelivs.length === 0 &&
                            (m.steps || []).length === 0 && (
                              <span className="mdd-member__empty">{t('projA.common.noStepDefined')}</span>
                            )}
                        </div>

                        {/* Boutons statut */}
                        {canEdit && (
                          <div className="mdd-member__actions">
                            {(['A_FAIRE', 'EN_COURS', 'TERMINE'] as const).map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() =>
                                  handleParticipantUpdate(m._id, m.internalProject?._id, p.user?._id, { status: v })
                                }
                                className="mdd-member__status-btn"
                                style={{
                                  border: `1px solid ${p.status === v ? SBo[v] : 'color-mix(in srgb, var(--text-primary) 8%, transparent)'}`,
                                  background: p.status === v ? SBg[v] : 'transparent',
                                  color: p.status === v ? SC[v] : 'var(--text-secondary)',
                                  fontWeight: p.status === v ? 600 : 400,
                                }}
                              >
                                {statusLabel(v)}
                              </button>
                            ))}
                            {/* Bouton Bloqué */}
                            <button
                              type="button"
                              onClick={() =>
                                handleParticipantUpdate(m._id, m.internalProject?._id, p.user?._id, {
                                  blocked: !p.blocked,
                                  blockedReason: p.blocked ? '' : p.blockedReason,
                                })
                              }
                              className="mdd-member__status-btn mdd-member__status-btn--push"
                              style={{
                                border: `1px solid ${p.blocked ? 'color-mix(in srgb, var(--critical) 40%, transparent)' : 'color-mix(in srgb, var(--critical) 20%, transparent)'}`,
                                background: p.blocked
                                  ? 'color-mix(in srgb, var(--critical) 12%, transparent)'
                                  : 'transparent',
                                color: p.blocked
                                  ? 'var(--critical)'
                                  : 'color-mix(in srgb, var(--critical) 50%, transparent)',
                                fontWeight: p.blocked ? 600 : 400,
                              }}
                            >
                              {p.blocked ? t('projA.drawer.unblock') : t('projA.drawer.reportBlocker')}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Raison du blocage */}
                      {p.blocked && (
                        <div className="mdd-member__blocker">
                          {canEdit ? (
                            <textarea
                              aria-label={t('projA.drawer.blockerPlaceholder')}
                              defaultValue={p.blockedReason || ''}
                              key={`blocked-${p._id}-${p.blockedReason}`}
                              onBlur={(e) =>
                                handleParticipantUpdate(m._id, m.internalProject?._id, p.user?._id, {
                                  blockedReason: e.target.value,
                                })
                              }
                              placeholder={t('projA.drawer.blockerPlaceholder')}
                              rows={2}
                              className="mdd-member__reason"
                            />
                          ) : p.blockedReason ? (
                            <p className="mdd-member__reason-text">"{p.blockedReason}"</p>
                          ) : (
                            <p className="mdd-member__reason-empty">{t('projA.drawer.noReason')}</p>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </Section>
          )
        })()}

      {/* ── ÉTAPES ── */}
      <Section
        icon="✅"
        title={t('projA.drawer.steps')}
        badge={
          totalSteps > 0 ? (
            <span className="mdd-count-badge mdd-count-badge--good">
              {doneCount}/{totalSteps}
            </span>
          ) : undefined
        }
      >
        {totalSteps > 0 ? (
          m.steps.map((step) => {
            const stepAssignee = step.assignedTo ? (m.assignedTo || []).find((a) => a._id === step.assignedTo) : null
            const isOpen = expandedStep === step._id
            return (
              <div
                key={step._id}
                className="mdd-step"
                style={{
                  background: step.done
                    ? 'color-mix(in srgb, var(--good) 4%, transparent)'
                    : step.waitingReview
                      ? 'color-mix(in srgb, var(--warning) 4%, transparent)'
                      : 'color-mix(in srgb, var(--text-primary) 2%, transparent)',
                  border: `1px solid ${step.done ? 'color-mix(in srgb, var(--good) 15%, transparent)' : step.waitingReview ? 'color-mix(in srgb, var(--warning) 20%, transparent)' : 'color-mix(in srgb, var(--text-primary) 5%, transparent)'}`,
                }}
              >
                <div className="mdd-step-head">
                  <input
                    type="checkbox"
                    aria-label={step.title}
                    checked={step.done}
                    onChange={(e) => {
                      e.stopPropagation()
                      handleMissionToggleStep(m._id, m.internalProject?._id, m, step._id)
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="mdd-check mdd-check--good"
                  />
                  {stepAssignee && (
                    <div title={stepAssignee.name} className="mdd-assignee-avatar">
                      {stepAssignee.name[0]?.toUpperCase()}
                    </div>
                  )}
                  <button
                    type="button"
                    className="mdd-step-toggle"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedStep(isOpen ? null : step._id)}
                    style={{
                      color: step.done ? 'var(--text-secondary)' : 'var(--text-primary)',
                      textDecoration: step.done ? 'line-through' : 'none',
                    }}
                  >
                    {step.title}
                  </button>
                  {step.description && (
                    <span aria-hidden="true" className="mdd-step__note-icon">
                      📝
                    </span>
                  )}
                  {step.waitingReview && !step.done && (
                    <>
                      <span className="mdd-pending-tag">{t('projA.drawer.stepPending')}</span>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={async (e) => {
                            e.stopPropagation()
                            try {
                              const data = (await apiFetch(
                                `/api/admin/internal-projects/${m.internalProject?._id}/missions/${m._id}/steps/${step._id}/validate-step`,
                                { method: 'POST' },
                              )) as { mission: Mission }
                              setMissions((ms) => ms.map((x) => (x._id === m._id ? data.mission : x)))
                            } catch {}
                          }}
                          className="mdd-validate-btn"
                        >
                          {t('projA.drawer.validate')}
                        </button>
                      )}
                    </>
                  )}
                  <span
                    aria-hidden="true"
                    className="mdd-step__chevron"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}
                  >
                    ▾
                  </span>
                </div>
                {isOpen && (
                  <div className="mdd-step__details">
                    <textarea
                      defaultValue={step.description || ''}
                      key={`desc-${step._id}`}
                      onBlur={(e) => handleStepDescUpdate(m._id, m.internalProject?._id, m, step._id, e.target.value)}
                      placeholder={t('projA.drawer.stepNotesPlaceholder')}
                      aria-label={t('projA.drawer.stepNotesPlaceholder')}
                      rows={3}
                      className="mdd-step__notes"
                    />
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <p className="mdd-empty">{t('projA.common.noStepDefined')}</p>
        )}
        {isSuperAdmin && (
          <div className="mdd-composer">
            {(m.assignedTo || []).length > 1 && (
              <div className="mdd-assign-row">
                <span className="mdd-assign-row__label">{t('projA.drawer.forLabel')}</span>
                <button
                  type="button"
                  onClick={() => setStepAssigneeInputs((s) => ({ ...s, [m._id]: '' }))}
                  className="mdd-assign-btn"
                  style={{
                    border: `1px solid ${!stepAssigneeInputs[m._id] ? 'color-mix(in srgb, var(--text-secondary) 35%, transparent)' : 'color-mix(in srgb, var(--text-primary) 7%, transparent)'}`,
                    background: !stepAssigneeInputs[m._id]
                      ? 'color-mix(in srgb, var(--text-secondary) 8%, transparent)'
                      : 'transparent',
                    color: !stepAssigneeInputs[m._id] ? 'var(--text-secondary)' : 'var(--text-secondary)',
                  }}
                >
                  {t('projA.drawer.everyone')}
                </button>
                {(m.assignedTo || []).map((a) => (
                  <button
                    key={a._id}
                    type="button"
                    onClick={() => setStepAssigneeInputs((s) => ({ ...s, [m._id]: s[m._id] === a._id ? '' : a._id }))}
                    className="mdd-assign-btn mdd-assign-btn--person"
                    style={{
                      border: `1px solid ${stepAssigneeInputs[m._id] === a._id ? 'color-mix(in srgb, var(--primary) 40%, transparent)' : 'color-mix(in srgb, var(--text-primary) 7%, transparent)'}`,
                      background:
                        stepAssigneeInputs[m._id] === a._id
                          ? 'color-mix(in srgb, var(--primary) 10%, transparent)'
                          : 'transparent',
                      color: stepAssigneeInputs[m._id] === a._id ? 'var(--primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <div className="mdd-assign-btn__avatar">{a.name[0]?.toUpperCase()}</div>
                    {a.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            )}
            <div className="mdd-composer__row">
              <input
                className="portal-input mdd-composer__input"
                value={missionStepInputs[m._id] || ''}
                onChange={(e) => setMissionStepInputs((s) => ({ ...s, [m._id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && missionStepInputs[m._id]?.trim())
                    handleMissionAddStep(
                      m._id,
                      m.internalProject?._id,
                      m,
                      missionStepInputs[m._id].trim(),
                      stepAssigneeInputs[m._id] || undefined,
                    )
                }}
                placeholder={t('projA.drawer.newStepPlaceholder')}
                aria-label={t('projA.drawer.newStepPlaceholder')}
              />
              <button
                aria-label={t('projA.drawer.addStep')}
                type="button"
                onClick={() => {
                  if (missionStepInputs[m._id]?.trim())
                    handleMissionAddStep(
                      m._id,
                      m.internalProject?._id,
                      m,
                      missionStepInputs[m._id].trim(),
                      stepAssigneeInputs[m._id] || undefined,
                    )
                }}
                className="mdd-add-btn"
              >
                <span aria-hidden="true">+</span>
              </button>
            </div>
          </div>
        )}
      </Section>

      {/* ── LIVRABLES ── */}
      <Section
        icon="📦"
        title={t('projA.drawer.deliverables')}
        badge={
          (m.deliverables || []).length > 0 ? (
            <span className="mdd-count-badge mdd-count-badge--primary">
              {delivDone}/{(m.deliverables || []).length}
            </span>
          ) : undefined
        }
      >
        {(m.deliverables || []).length === 0 ? (
          <p className="mdd-empty">{t('projA.drawer.noDeliverable')}</p>
        ) : (
          (m.deliverables || []).map((d) => {
            const da = d.assignedTo ? (m.assignedTo || []).find((a) => a._id === d.assignedTo) : null
            return (
              <div
                key={d._id}
                className="mdd-deliv"
                style={{
                  background: d.done
                    ? 'color-mix(in srgb, var(--primary) 4%, transparent)'
                    : 'color-mix(in srgb, var(--text-primary) 2%, transparent)',
                  border: `1px solid ${d.done ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'color-mix(in srgb, var(--text-primary) 5%, transparent)'}`,
                }}
              >
                <input
                  type="checkbox"
                  aria-label={d.title}
                  checked={d.done}
                  onChange={() => handleDeliverableToggle(m._id, m.internalProject?._id, m, d._id)}
                  className="mdd-check mdd-check--primary"
                />
                <div className="mdd-deliv__main">
                  <div className="mdd-deliv__head">
                    {da && (
                      <div title={da.name} className="mdd-assignee-avatar mdd-assignee-avatar--sm">
                        {da.name[0]?.toUpperCase()}
                      </div>
                    )}
                    <span
                      className="mdd-deliv__title"
                      style={{
                        color: d.done ? 'var(--text-secondary)' : 'var(--text-primary)',
                        textDecoration: d.done ? 'line-through' : 'none',
                      }}
                    >
                      {d.title}
                    </span>
                  </div>
                  {d.description && <p className="mdd-deliv__desc">{d.description}</p>}
                </div>
                {isSuperAdmin && (
                  <button
                    aria-label={t('a11y.removeItem', { name: d.title })}
                    type="button"
                    onClick={() => handleDeliverableDelete(m._id, m.internalProject?._id, m, d._id)}
                    className="mdd-remove-btn"
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                )}
              </div>
            )
          })
        )}
        {isSuperAdmin && (
          <div className="mdd-composer mdd-composer--tight">
            {(m.assignedTo || []).length > 1 && (
              <div className="mdd-assign-row">
                <span className="mdd-assign-row__label">{t('projA.drawer.forLabel')}</span>
                <button
                  type="button"
                  onClick={() =>
                    setDeliverableInputs((s) => ({
                      ...s,
                      [m._id]: { ...(s[m._id] || { title: '', description: '' }), assignedTo: '' },
                    }))
                  }
                  className="mdd-assign-btn"
                  style={{
                    border: `1px solid ${!deliverableInputs[m._id]?.assignedTo ? 'color-mix(in srgb, var(--primary) 35%, transparent)' : 'color-mix(in srgb, var(--text-primary) 7%, transparent)'}`,
                    background: !deliverableInputs[m._id]?.assignedTo
                      ? 'color-mix(in srgb, var(--primary) 8%, transparent)'
                      : 'transparent',
                    color: !deliverableInputs[m._id]?.assignedTo ? 'var(--primary)' : 'var(--text-secondary)',
                  }}
                >
                  {t('projA.drawer.everyone')}
                </button>
                {(m.assignedTo || []).map((a) => (
                  <button
                    key={a._id}
                    type="button"
                    onClick={() =>
                      setDeliverableInputs((s) => ({
                        ...s,
                        [m._id]: {
                          ...(s[m._id] || { title: '', description: '' }),
                          assignedTo: s[m._id]?.assignedTo === a._id ? '' : a._id,
                        },
                      }))
                    }
                    className="mdd-assign-btn mdd-assign-btn--person"
                    style={{
                      border: `1px solid ${deliverableInputs[m._id]?.assignedTo === a._id ? 'color-mix(in srgb, var(--primary) 40%, transparent)' : 'color-mix(in srgb, var(--text-primary) 7%, transparent)'}`,
                      background:
                        deliverableInputs[m._id]?.assignedTo === a._id
                          ? 'color-mix(in srgb, var(--primary) 10%, transparent)'
                          : 'transparent',
                      color:
                        deliverableInputs[m._id]?.assignedTo === a._id ? 'var(--primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <div className="mdd-assign-btn__avatar">{a.name[0]?.toUpperCase()}</div>
                    {a.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            )}
            <div className="mdd-composer__row">
              <input
                className="portal-input mdd-composer__input"
                value={deliverableInputs[m._id]?.title || ''}
                onChange={(e) =>
                  setDeliverableInputs((s) => ({
                    ...s,
                    [m._id]: { ...(s[m._id] || { description: '', assignedTo: '' }), title: e.target.value },
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleDeliverableAdd(m._id, m.internalProject?._id, m)
                }}
                placeholder={t('projA.drawer.newDeliverablePlaceholder')}
                aria-label={t('projA.drawer.newDeliverablePlaceholder')}
              />
              <button
                aria-label={t('projA.drawer.addDeliverable')}
                type="button"
                onClick={() => handleDeliverableAdd(m._id, m.internalProject?._id, m)}
                className="mdd-add-btn"
              >
                <span aria-hidden="true">+</span>
              </button>
            </div>
            <input
              className="portal-input mdd-composer__desc"
              value={deliverableInputs[m._id]?.description || ''}
              onChange={(e) =>
                setDeliverableInputs((s) => ({
                  ...s,
                  [m._id]: { ...(s[m._id] || { title: '', assignedTo: '' }), description: e.target.value },
                }))
              }
              placeholder={t('projA.drawer.deliverableDescPlaceholder')}
              aria-label={t('projA.drawer.deliverableDescPlaceholder')}
            />
          </div>
        )}
      </Section>

      {/* ── FICHIERS ── */}
      <Section icon="📎" title={t('projA.common.files')}>
        {(m.files?.length ?? 0) === 0 ? (
          <p className="mdd-empty mdd-empty--spaced">{t('projA.drawer.noFile')}</p>
        ) : (
          <div className="mdd-files">
            {m.files.map((f) => (
              <div key={f._id} className="mdd-file">
                <svg
                  aria-hidden="true"
                  focusable="false"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  className="mdd-file__icon"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span className="mdd-file__name">{f.originalName}</span>
                <span className="mdd-file__size">
                  {f.size > 1048576
                    ? t('projA.drawer.sizeMb', { size: (f.size / 1048576).toFixed(1) })
                    : t('projA.drawer.sizeKb', { size: Math.round(f.size / 1024) })}
                </span>
                <button
                  type="button"
                  onClick={() => handleMissionFileOpen(m._id, m.internalProject?._id, f._id)}
                  className="mdd-file__open"
                >
                  {t('projA.drawer.open')}
                </button>
                {isSuperAdmin && (
                  <button
                    aria-label={t('a11y.removeItem', { name: f.originalName })}
                    type="button"
                    onClick={() => handleMissionFileDelete(m._id, m.internalProject?._id, f._id)}
                    className="mdd-remove-btn mdd-remove-btn--file"
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        <div className="mdd-upload">
          <input
            type="file"
            tabIndex={-1}
            aria-hidden="true"
            ref={(el) => {
              fileInputRefs.current[m._id] = el
            }}
            className="mdd-upload__input"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (file) await handleMissionFileUpload(m._id, m.internalProject?._id, file)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRefs.current[m._id]?.click()}
            disabled={uploadingMission === m._id}
            className="mdd-upload__btn"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            {uploadingMission === m._id ? t('projA.drawer.uploading') : t('projA.common.attachFile')}
          </button>
        </div>
      </Section>

      {/* ── DEADLINE (SA uniquement) ── */}
      {isSuperAdmin && (
        <Section icon="📅" title={t('projA.drawer.editDeadline')}>
          <input
            type="date"
            aria-label={t('projA.drawer.editDeadline')}
            defaultValue={m.dueDate ? m.dueDate.substring(0, 10) : ''}
            key={`date-${m._id}`}
            onBlur={(e) => handleMissionDateUpdate(m._id, m.internalProject?._id, e.target.value)}
            className="mdd-deadline-input"
          />
        </Section>
      )}
    </Drawer>
  )
}
