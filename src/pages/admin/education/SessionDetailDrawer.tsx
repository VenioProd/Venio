import { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { ChevronDown, ChevronRight, Play } from 'lucide-react'
import {
  ATTENDANCE_COLOR,
  ATTENDANCE_LABEL,
  SESSION_STATUS_LABEL,
  getSession,
  studentDisplayName,
  updateAttendance,
  updateSession,
  type AttendanceState,
  type EducationSession,
  type EducationSessionStatus,
  type EducationTemplate,
} from '../../../services/education'
import { SessionLiveMode } from './SessionLiveMode'
import { formatShortDate as formatDate } from './eduFormat'
import { DocumentsPanel } from './DocumentsPanel'
import { useEducationAutosave } from './useEducationAutosave'
import { AutosaveStatus } from './AutosaveStatus'
import { PostSessionFlow } from './PostSessionFlow'
import { EducationAiDraftPanel } from './EducationAiDraft'
import { EduDrawer } from './EduDrawer'
import { DutiesSection, LinksSection, NotesSection, RemarksSection, RemindersSection } from './WorkspaceSections'
import {
  type SessionDuty,
  type SessionLink,
  type SessionReminder,
  type SessionRemark,
} from '../../../services/education'

/**
 * VENIO-43 — Fiche séance enrichie.
 *
 * Le compte-rendu reste central. Sous le recap, des sections repliables
 * permettent de capturer rapidement notes libres, remarques datées, liens
 * utiles, rappels et devoirs à donner. Ces enrichissements sont persistés
 * sur la séance via PUT /sessions/:id/workspace et sont donc accessibles
 * depuis n'importe quelle entrée (cockpit, calendrier, classe).
 *
 * Le drawer est volontairement plat (pas d'onglets) : on scroll. Chaque
 * section sauvegarde en autopilote (debounce 800ms) et affiche l'état
 * "Sauvegarde…/Sauvegardé/Erreur" partagé en haut.
 *
 * VENIO-44 — Les sections de workspace (Notes/Devoirs/Rappels/Remarques/
 * Liens) sont désormais dans WorkspaceSections.tsx pour être réutilisées
 * par la fiche d'événement Apple Calendar.
 */

export function SessionDetailDrawer({
  sessionId,
  templates,
  onClose: onExit,
  onChanged,
}: {
  sessionId: string
  /** Templates tous kinds, pour le mode séance et l'enchaînement post-séance. */
  templates?: EducationTemplate[]
  onClose: () => void
  onChanged: () => void
}) {
  const { t } = useI18n()
  const [session, setSession] = useState<EducationSession | null>(null)
  const { stage, restore, flush, status: recapSaveStatus, error: recapSaveError } = useEducationAutosave()
  const onClose = useCallback(async () => {
    if (await flush()) {
      onChanged()
      onExit()
    }
  }, [flush, onChanged, onExit])
  function changeRecap(value: string) {
    setRecap(value)
    stage('session', sessionId, { recap: value })
  }

  const [recap, setRecap] = useState('')
  const [notes, setNotes] = useState('')
  const [remarks, setRemarks] = useState<SessionRemark[]>([])
  const [links, setLinks] = useState<SessionLink[]>([])
  const [reminders, setReminders] = useState<SessionReminder[]>([])
  const [duties, setDuties] = useState<SessionDuty[]>([])
  const [status, setStatus] = useState<EducationSessionStatus>('PLANIFIEE')
  const [attendanceOpen, setAttendanceOpen] = useState(false)
  const [liveOpen, setLiveOpen] = useState(false)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)
  // Mini-bannière + modale d'enchaînement post-séance (passage en TERMINEE).
  const [postBanner, setPostBanner] = useState(false)
  const [postFlowOpen, setPostFlowOpen] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const r = await getSession(sessionId)
      setSession(r.session)
      const restored = restore('session', sessionId, r.session)
      setRecap(restored.recap || '')
      setNotes(restored.notes || '')
      setRemarks(restored.remarks || [])
      setLinks(restored.links || [])
      setReminders(restored.reminders || [])
      setDuties(restored.duties || [])
      setStatus(r.session.status)
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('eduB.sessionDrawer.loadFailed'))
    }
  }, [sessionId, restore])

  useEffect(() => {
    refresh()
  }, [refresh])

  const attendanceFilled = session ? session.attendance.filter((a) => a.state !== 'NON_RENSEIGNE').length : 0

  async function saveStatus(next: EducationSessionStatus) {
    if (!session || !(await flush())) return
    setStatus(next)
    setSaveState('saving')
    try {
      await updateSession(session._id, { status: next })
      setSaveState('saved')
      setTimeout(() => setSaveState((s) => (s === 'saved' ? 'idle' : s)), 1500)
      if (next === 'TERMINEE') setPostBanner(true)
      onChanged()
    } catch (err) {
      setSaveState('error')
      setError(err instanceof Error ? err.message : translate('eduB.sessionDrawer.statusSaveFailed'))
    }
  }

  // Un seul tiroir pour le chargement et la fiche : le focus et sa restitution restent stables.
  return (
    <>
      <EduDrawer
        open
        onClose={() => void onClose()}
        title={session ? session.title : t('eduB.sessionDrawer.session')}
        description={session ? formatDate(session.date, true) : undefined}
        headerActions={
          session ? (
            <>
              <button
                type="button"
                className="edu-btn"
                onClick={async () => {
                  if (await flush()) setLiveOpen(true)
                }}
                title={t('eduB.sessionDrawer.liveModeTitle')}
              >
                <Play size={14} aria-hidden="true" /> {t('eduB.live.mode')}
              </button>
              <select
                className="edu-select"
                style={{ width: 'auto' }}
                aria-label={t('eduB.cols.status')}
                value={status}
                onChange={(e) => saveStatus(e.target.value as EducationSessionStatus)}
              >
                {Object.entries(SESSION_STATUS_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </>
          ) : undefined
        }
        footer={
          session ? (
            <button type="button" className="edu-btn ghost" onClick={() => void onClose()}>
              {t('common.close')}
            </button>
          ) : undefined
        }
      >
        {!session ? (
          error ? (
            <div className="edu-banner-error" role="alert">
              {error}
            </div>
          ) : (
            <p className="edu-sub">{t('eduB.shared.loading')}</p>
          )
        ) : (
          <>
            {error && (
              <div className="edu-banner-error" role="alert" style={{ marginBottom: 12 }}>
                {error}
                <button
                  type="button"
                  className="edu-btn ghost"
                  style={{ marginLeft: 12 }}
                  onClick={() => {
                    setError(null)
                    refresh()
                  }}
                >
                  {t('eduB.shared.reload')}
                </button>
              </div>
            )}

            {postBanner && (
              <div className="edu-postflow-banner" role="status">
                <span style={{ flex: 1 }}>{t('eduB.sessionDrawer.postflowPrompt')}</span>
                <button
                  type="button"
                  className="edu-btn"
                  onClick={() => {
                    setPostBanner(false)
                    setPostFlowOpen(true)
                  }}
                >
                  {t('eduB.sessionDrawer.launch')}
                </button>
                <button type="button" className="edu-btn ghost" onClick={() => setPostBanner(false)}>
                  {t('eduB.sessionDrawer.dismiss')}
                </button>
              </div>
            )}

            <AutosaveStatus status={recapSaveStatus} error={recapSaveError} onRetry={flush} />
            <h2 className="edu-h2">{t('eduB.shared.recapTitle')}</h2>
            <textarea
              className="edu-textarea"
              value={recap}
              onChange={(e) => changeRecap(e.target.value)}
              placeholder={t('eduB.sessionDrawer.recapPlaceholder')}
              style={{ minHeight: 200 }}
              aria-label={t('eduB.shared.recapTitle')}
            />
            <EducationAiDraftPanel
              mode="session_synthesis"
              initialText={recap}
              onApply={(draft) => {
                const proposedRecap = draft.fields.recap
                if (typeof proposedRecap === 'string') changeRecap(proposedRecap)
              }}
            />

            <NotesSection
              notes={notes}
              onChange={(value) => {
                setNotes(value)
                stage('session', sessionId, { notes: value })
              }}
            />
            <DutiesSection
              duties={duties}
              onChange={(value) => {
                setDuties(value)
                stage('session', sessionId, { duties: value })
              }}
            />
            <RemindersSection
              reminders={reminders}
              onChange={(value) => {
                setReminders(value)
                stage('session', sessionId, { reminders: value })
              }}
            />
            <RemarksSection
              remarks={remarks}
              onChange={(value) => {
                setRemarks(value)
                stage('session', sessionId, { remarks: value })
              }}
            />
            <LinksSection
              links={links}
              onChange={(value) => {
                setLinks(value)
                stage('session', sessionId, { links: value })
              }}
            />

            {/* Présence en note légère, repliable (inchangé) */}
            <button
              type="button"
              className="edu-collapse-toggle"
              onClick={() => setAttendanceOpen((v) => !v)}
              aria-expanded={attendanceOpen}
            >
              {attendanceOpen ? (
                <ChevronDown size={14} aria-hidden="true" />
              ) : (
                <ChevronRight size={14} aria-hidden="true" />
              )}
              <span>{t('eduB.sessionDrawer.attendanceToggle')}</span>
              <span className="edu-side-badge">
                {attendanceFilled} / {session.attendance.length}
              </span>
            </button>
            {attendanceOpen && (
              <div style={{ marginTop: 10 }}>
                <p className="edu-sub" style={{ marginBottom: 8 }}>
                  {t('eduB.sessionDrawer.attendanceHint')}
                </p>
                {session.attendance.length === 0 ? (
                  <div className="edu-empty">{t('eduB.shared.noStudents')}</div>
                ) : (
                  <table className="edu-table">
                    <caption className="sr-only">{t('eduB.sessionDrawer.attendanceToggle')}</caption>
                    <thead>
                      <tr>
                        <th scope="col">{t('eduB.cols.student')}</th>
                        <th scope="col">{t('eduB.cols.state')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {session.attendance.map((a) => {
                        const stu = typeof a.studentId === 'string' ? null : a.studentId
                        const studentId = typeof a.studentId === 'string' ? a.studentId : a.studentId._id
                        const studentName = stu ? studentDisplayName(stu) : '—'
                        return (
                          <tr key={studentId}>
                            <td>{studentName}</td>
                            <td>
                              <select
                                className="edu-select"
                                aria-label={t('eduD.a11y.attendanceFor', { name: studentName })}
                                style={{ width: 'auto', borderColor: ATTENDANCE_COLOR[a.state] }}
                                value={a.state}
                                onChange={async (e) => {
                                  setSaveState('saving')
                                  try {
                                    await updateAttendance(session._id, [
                                      { studentId, state: e.target.value as AttendanceState },
                                    ])
                                    await refresh()
                                    setSaveState('saved')
                                    setTimeout(() => setSaveState((s) => (s === 'saved' ? 'idle' : s)), 1500)
                                  } catch (err) {
                                    setSaveState('error')
                                    setError(
                                      err instanceof Error
                                        ? err.message
                                        : translate('eduB.sessionDrawer.attendanceSaveFailed'),
                                    )
                                  }
                                }}
                              >
                                {Object.entries(ATTENDANCE_LABEL).map(([k, v]) => (
                                  <option key={k} value={k}>
                                    {v}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* Supports de séance (documents uploadés) */}
            <h2 className="edu-h2" style={{ marginTop: 18 }}>
              {t('eduB.sessionDrawer.materials')}
            </h2>
            <DocumentsPanel parentType="session" parentId={session._id} />
          </>
        )}
      </EduDrawer>
      {session && liveOpen && (
        <SessionLiveMode
          sessionId={session._id}
          templates={templates}
          onClose={() => {
            setLiveOpen(false)
            refresh()
          }}
          onChanged={onChanged}
        />
      )}
      {session && postFlowOpen && (
        <PostSessionFlow
          session={{ ...session, recap }}
          templates={templates ?? []}
          onClose={() => {
            setPostFlowOpen(false)
            refresh()
          }}
          onChanged={onChanged}
        />
      )}
    </>
  )
}
