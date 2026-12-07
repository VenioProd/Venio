import Modal from '../../../components/ui/Modal'
import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { X, Save, Download, Plus, Trash2, ChevronDown, ChevronUp, Keyboard, Sparkles } from 'lucide-react'
import './CorrectionMode.css'
import {
  getAssignment,
  updateAssignment,
  bulkUpdateSubmissions,
  downloadAssignmentExport,
  studentDisplayName,
  type EducationAssignment,
  type EducationSubmission,
  type EducationSubmissionStatus,
  type RubricCriterion,
  type SubmissionBulkUpdate,
} from '../../../services/education'
import { EducationAiDraftPanel } from './EducationAiDraft'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { formatDate, formatNumber } from '../../../i18n/format'
import { ASSIGNMENT_KIND_KEYS, ASSIGNMENT_STATUS_KEYS, SUBMISSION_STATUS_KEYS } from './eduCLabels'
import NewTabHint from '../../../components/ui/NewTabHint'

/**
 * VENIO-30 — Mode correction groupée.
 *
 * Vue : devoir + liste d'étudiants à gauche, panneau correction au centre,
 * barème + snippets à droite. Tout est local en mémoire, on persiste via
 * "Tout enregistrer" (bulk) pour limiter les écritures.
 */

type Draft = {
  studentId: string
  status: EducationSubmissionStatus
  grade: number | null
  feedback: string
  rubricScores: number[]
}

const SAVE_KEY_PREFIX = 'edu-correction-draft-v1:'
const FILTERS_KEY_PREFIX = 'edu-correction-filters-v1:'

function makeDraft(s: EducationSubmission, rubric: RubricCriterion[]): Draft {
  const studentId = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
  // Cherche un barème pré-saisi dans le feedback (format JSON commenté). Par défaut: 0 partout.
  const initialScores = rubric.map(() => 0)
  return {
    studentId,
    status: s.status,
    grade: s.grade,
    feedback: s.feedback || '',
    rubricScores: initialScores,
  }
}

function sumScores(scores: number[]): number {
  return scores.reduce((acc, v) => acc + (Number.isFinite(v) ? v : 0), 0)
}

export function CorrectionMode({
  assignmentId,
  onClose,
  onSaved,
}: {
  assignmentId: string
  onClose: () => void
  onSaved?: () => void
}) {
  const { t } = useI18n()
  const [assignment, setAssignment] = useState<EducationAssignment | null>(null)
  const [submissions, setSubmissions] = useState<EducationSubmission[]>([])
  const [drafts, setDrafts] = useState<Record<string, Draft>>({})
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('pending')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [showRubricEditor, setShowRubricEditor] = useState(false)
  const [snippets, setSnippets] = useState<string[]>([])
  const [rubricDraft, setRubricDraft] = useState<RubricCriterion[]>([])

  const refresh = useCallback(async () => {
    try {
      const r = await getAssignment(assignmentId)
      setAssignment(r.assignment)
      setSubmissions(r.submissions)
      const newDrafts: Record<string, Draft> = {}
      for (const s of r.submissions) {
        const sid = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
        newDrafts[sid] = makeDraft(s, r.assignment.rubric || [])
      }
      // Hydrate local drafts (so user doesn't lose in-progress work between sessions)
      try {
        const stored = localStorage.getItem(SAVE_KEY_PREFIX + assignmentId)
        if (stored) {
          const parsed = JSON.parse(stored) as Record<string, Draft>
          for (const [sid, d] of Object.entries(parsed)) {
            if (newDrafts[sid]) newDrafts[sid] = { ...newDrafts[sid], ...d }
          }
        }
      } catch {
        /* corrupt storage */
      }
      setDrafts(newDrafts)
      setSnippets(r.assignment.feedbackSnippets || [])
      setRubricDraft(r.assignment.rubric || [])
      if (!activeStudentId && r.submissions.length > 0) {
        const firstSid =
          typeof r.submissions[0].studentId === 'string' ? r.submissions[0].studentId : r.submissions[0].studentId._id
        setActiveStudentId(firstSid)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('eduC.correction.loadError'))
    }
  }, [assignmentId, activeStudentId])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FILTERS_KEY_PREFIX + assignmentId)
      if (stored === 'all' || stored === 'pending' || stored === 'done') setFilter(stored)
    } catch {
      /* nope */
    }
  }, [assignmentId])

  useEffect(() => {
    try {
      localStorage.setItem(FILTERS_KEY_PREFIX + assignmentId, filter)
    } catch {
      /* */
    }
  }, [filter, assignmentId])

  // Auto-save drafts locally for safety (every change).
  useEffect(() => {
    if (Object.keys(drafts).length === 0) return
    try {
      localStorage.setItem(SAVE_KEY_PREFIX + assignmentId, JSON.stringify(drafts))
    } catch {
      /* */
    }
  }, [drafts, assignmentId])

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      const sid = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
      const d = drafts[sid]
      if (!d) return filter === 'all'
      const isDone = d.status === 'CORRIGE' || d.grade != null
      if (filter === 'pending') return !isDone
      if (filter === 'done') return isDone
      return true
    })
  }, [submissions, drafts, filter])

  const stats = useMemo(() => {
    let done = 0
    let total = 0
    let sum = 0
    let count = 0
    for (const s of submissions) {
      const sid = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
      const d = drafts[sid]
      total++
      if (!d) continue
      if (d.status === 'CORRIGE' || d.grade != null) done++
      if (typeof d.grade === 'number') {
        sum += d.grade
        count++
      }
    }
    return { done, total, avg: count > 0 ? Number((sum / count).toFixed(2)) : null }
  }, [submissions, drafts])

  const activeSubmission = useMemo(
    () =>
      submissions.find((s) => (typeof s.studentId === 'string' ? s.studentId : s.studentId._id) === activeStudentId) ||
      null,
    [submissions, activeStudentId],
  )
  const activeDraft = activeStudentId ? drafts[activeStudentId] : null

  // Keyboard nav
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      // Échap est géré par Modal (dialogue du dessus seulement) : voir onEscapeClose.
      if (!filtered.length) return
      const idx = filtered.findIndex(
        (s) => (typeof s.studentId === 'string' ? s.studentId : s.studentId._id) === activeStudentId,
      )
      if (e.key === 'j' || e.key === 'ArrowDown') {
        e.preventDefault()
        const next = filtered[(idx + 1) % filtered.length]
        const sid = typeof next.studentId === 'string' ? next.studentId : next.studentId._id
        setActiveStudentId(sid)
      } else if (e.key === 'k' || e.key === 'ArrowUp') {
        e.preventDefault()
        const next = filtered[(idx - 1 + filtered.length) % filtered.length]
        const sid = typeof next.studentId === 'string' ? next.studentId : next.studentId._id
        setActiveStudentId(sid)
      } else if (e.key === 's' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        void saveAll()
      } else if (e.key === '?') {
        e.preventDefault()
        setShowShortcuts((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered, activeStudentId])

  function patchDraft(studentId: string, patch: Partial<Draft>) {
    setDrafts((prev) => ({ ...prev, [studentId]: { ...prev[studentId], ...patch } }))
  }

  function applyRubric(studentId: string, scores: number[]) {
    const grade = sumScores(scores)
    setDrafts((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], rubricScores: scores, grade },
    }))
  }

  function applyQuickAction(action: 'all-rendu' | 'all-corrige-zero' | 'mark-absent-non-rendu') {
    setDrafts((prev) => {
      const next = { ...prev }
      for (const s of submissions) {
        const sid = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
        const d = next[sid]
        if (!d) continue
        if (action === 'all-rendu' && d.status === 'NON_RENDU') {
          next[sid] = { ...d, status: 'RENDU' }
        } else if (action === 'all-corrige-zero' && d.grade == null) {
          next[sid] = { ...d, grade: 0, status: 'CORRIGE' }
        } else if (action === 'mark-absent-non-rendu' && d.status === 'NON_RENDU') {
          next[sid] = { ...d, status: 'NON_VALIDE' }
        }
      }
      return next
    })
  }

  function appendSnippet(text: string) {
    if (!activeStudentId) return
    const current = drafts[activeStudentId]?.feedback || ''
    const next = current ? `${current}\n${text}` : text
    patchDraft(activeStudentId, { feedback: next })
  }

  async function saveSnippets(next: string[]) {
    if (!assignment) return
    try {
      await updateAssignment(assignment._id, { feedbackSnippets: next })
      setSnippets(next)
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    }
  }

  async function saveRubric() {
    if (!assignment) return
    const cleaned = rubricDraft
      .filter((r) => r.label.trim())
      .map((r) => ({ label: r.label.trim(), max: Math.max(0, Number(r.max) || 0) }))
    try {
      const r = await updateAssignment(assignment._id, { rubric: cleaned })
      setAssignment(r.assignment)
      // Reset draft rubric scores to match new criteria length
      setDrafts((prev) => {
        const next: Record<string, Draft> = {}
        for (const [sid, d] of Object.entries(prev)) {
          const scores = cleaned.map((_, i) => d.rubricScores[i] ?? 0)
          next[sid] = { ...d, rubricScores: scores }
        }
        return next
      })
      setShowRubricEditor(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    }
  }

  async function saveAll() {
    if (!assignment) return
    setSaving(true)
    setError(null)
    try {
      const updates: SubmissionBulkUpdate[] = Object.values(drafts).map((d) => ({
        studentId: d.studentId,
        status: d.status,
        grade: d.grade,
        feedback: d.feedback,
      }))
      const r = await bulkUpdateSubmissions(assignment._id, updates)
      setLastSavedAt(Date.now())
      try {
        localStorage.removeItem(SAVE_KEY_PREFIX + assignmentId)
      } catch {
        /* */
      }
      if (onSaved) onSaved()
      if (r.updated > 0) {
        await refresh()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('eduC.correction.saveError'))
    } finally {
      setSaving(false)
    }
  }

  // Échap ferme, sauf pendant une saisie (note, commentaire) : on n'interrompt pas la frappe.
  function onEscapeClose() {
    const active = document.activeElement
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) return
    onClose()
  }

  if (!assignment) {
    return (
      <Modal
        open
        onClose={onEscapeClose}
        title={t('eduC.correction.dialogLabel')}
        titleHidden
        hideCloseButton
        className="edu-correction-dialog"
        bodyClassName="edu-correction-shell"
      >
        <div className="edu-correction-loading">{t('eduC.correction.loading')}</div>
      </Modal>
    )
  }

  return (
    <Modal
      open
      onClose={onEscapeClose}
      title={`${t('eduC.correction.dialogLabel')} — ${assignment.title}`}
      titleHidden
      hideCloseButton
      className="edu-correction-dialog"
      bodyClassName="edu-correction-shell"
    >
      <div className="edu-correction-toolbar">
        <div className="edu-correction-toolbar-left">
          <button
            type="button"
            className="edu-btn-icon"
            onClick={onClose}
            title={t('eduC.correction.closeTitle')}
            aria-label={t('eduC.correction.closeTitle')}
          >
            <X size={18} />
          </button>
          <div>
            <div className="edu-correction-title" aria-hidden="true">
              {assignment.title}
            </div>
            <div className="edu-correction-subtitle">
              {t(ASSIGNMENT_KIND_KEYS[assignment.kind])} · {t(ASSIGNMENT_STATUS_KEYS[assignment.status])} · /
              {formatNumber(assignment.maxGrade)}
              {' · '}
              <strong>
                {stats.done}/{stats.total}
              </strong>{' '}
              {t('eduC.correction.gradedSuffix')}
              {stats.avg != null && (
                <>
                  {' '}
                  · {t('eduC.correction.averageShort')} <strong>{formatNumber(stats.avg)}</strong>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="edu-correction-toolbar-right">
          <button
            className="edu-btn ghost"
            onClick={() =>
              void downloadAssignmentExport(assignment._id).catch((err: unknown) => {
                setError(err instanceof Error ? err.message : translate('eduC.correction.exportError'))
              })
            }
            title={t('eduC.correction.exportTitle')}
          >
            <Download size={14} /> {t('eduC.shared.exportCsv')}
          </button>
          <button
            type="button"
            className="edu-btn ghost"
            onClick={() => setShowShortcuts((v) => !v)}
            title={t('eduC.correction.shortcutsTitle')}
            aria-label={t('eduC.correction.shortcutsTitle')}
            aria-expanded={showShortcuts}
          >
            <Keyboard size={14} />
          </button>
          <button className="edu-btn" disabled={saving} onClick={saveAll}>
            <Save size={14} /> {saving ? t('eduC.shared.saving') : t('eduC.correction.saveAll')}
          </button>
        </div>
      </div>

      {error && (
        <div className="edu-banner-error" style={{ margin: '0 16px 8px' }} role="alert">
          {error}
          <button type="button" className="edu-btn ghost" style={{ marginLeft: 12 }} onClick={() => setError(null)}>
            {t('common.close')}
          </button>
        </div>
      )}
      {lastSavedAt && !error && (
        <div className="edu-correction-saved-toast" aria-live="polite">
          {t('eduC.correction.savedToast')}
        </div>
      )}

      {showShortcuts && (
        <div className="edu-correction-shortcuts">
          <strong>{t('eduC.correction.shortcutsLabel')}</strong> {t('eduC.correction.shortcutsText')}
        </div>
      )}

      <div className="edu-correction-body">
        <aside className="edu-correction-list">
          <div className="edu-correction-filters">
            {(
              [
                ['pending', t('eduC.correction.filterPending')],
                ['done', t('eduC.correction.filterDone')],
                ['all', t('eduC.correction.filterAll')],
              ] as Array<['pending' | 'done' | 'all', string]>
            ).map(([k, l]) => (
              <button
                key={k}
                type="button"
                aria-pressed={filter === k}
                className={`edu-correction-filter ${filter === k ? 'active' : ''}`}
                onClick={() => setFilter(k)}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="edu-correction-quick-actions">
            <button className="edu-correction-quick" onClick={() => applyQuickAction('all-rendu')}>
              {t('eduC.correction.quickAllSubmitted')}
            </button>
            <button className="edu-correction-quick" onClick={() => applyQuickAction('mark-absent-non-rendu')}>
              {t('eduC.correction.quickNotSubmittedInvalid')}
            </button>
            <button className="edu-correction-quick" onClick={() => applyQuickAction('all-corrige-zero')}>
              {t('eduC.correction.quickZeroIfUngraded')}
            </button>
          </div>
          <div className="edu-correction-list-items">
            {filtered.length === 0 && (
              <div className="edu-empty edu-empty-compact" style={{ padding: 14 }}>
                {t('eduC.correction.listEmpty')}
              </div>
            )}
            {filtered.map((s) => {
              const sid = typeof s.studentId === 'string' ? s.studentId : s.studentId._id
              const stu = typeof s.studentId === 'string' ? null : s.studentId
              const d = drafts[sid]
              const isActive = sid === activeStudentId
              const grade = d?.grade
              const status = d?.status ?? s.status
              return (
                <button
                  key={s._id}
                  type="button"
                  aria-pressed={isActive}
                  className={`edu-correction-row ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveStudentId(sid)}
                >
                  <div className="edu-correction-row-name">{stu ? studentDisplayName(stu) : '—'}</div>
                  <div className="edu-correction-row-meta">
                    <span className="edu-pill">{t(SUBMISSION_STATUS_KEYS[status])}</span>
                    <span className="edu-correction-row-grade">
                      {grade != null ? `${formatNumber(grade)}/${formatNumber(assignment.maxGrade)}` : '—'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        <section className="edu-correction-panel">
          {!activeDraft || !activeSubmission ? (
            <div className="edu-empty">{t('eduC.correction.selectStudent')}</div>
          ) : (
            <>
              <CorrectionPanel
                assignment={assignment}
                submission={activeSubmission}
                draft={activeDraft}
                onChange={(patch) => patchDraft(activeDraft.studentId, patch)}
                onApplyRubric={(scores) => applyRubric(activeDraft.studentId, scores)}
              />
              <EducationAiDraftPanel
                key={activeDraft.studentId}
                mode="assignment_feedback"
                initialText={activeDraft.feedback}
                rubric={assignment.rubric.map((criterion) => criterion.label)}
                onApply={(draft) => {
                  const feedback = draft.fields.feedback
                  if (typeof feedback === 'string') patchDraft(activeDraft.studentId, { feedback })
                }}
              />
            </>
          )}
        </section>

        <aside className="edu-correction-side">
          <div className="edu-correction-side-block">
            <div className="edu-correction-side-head">
              <strong>{t('eduC.correction.rubricTitle')}</strong>
              <button
                type="button"
                className="edu-btn ghost"
                aria-expanded={showRubricEditor}
                onClick={() => setShowRubricEditor((v) => !v)}
              >
                {showRubricEditor ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {assignment.rubric.length ? t('eduC.correction.rubricEdit') : t('eduC.correction.rubricConfigure')}
              </button>
            </div>
            {showRubricEditor ? (
              <div className="edu-correction-rubric-editor">
                {rubricDraft.map((r, i) => (
                  <div key={i} className="edu-correction-rubric-row">
                    <input
                      className="edu-input"
                      value={r.label}
                      aria-label={t('eduA.templates.criterion', { n: i + 1 })}
                      placeholder={t('eduC.correction.criterionPlaceholder')}
                      onChange={(e) => {
                        const next = [...rubricDraft]
                        next[i] = { ...next[i], label: e.target.value }
                        setRubricDraft(next)
                      }}
                    />
                    <input
                      className="edu-input"
                      type="number"
                      min={0}
                      step={0.5}
                      value={r.max}
                      aria-label={t('eduD.a11y.criterionPoints', { n: i + 1 })}
                      style={{ width: 80 }}
                      onChange={(e) => {
                        const next = [...rubricDraft]
                        next[i] = { ...next[i], max: Number(e.target.value) || 0 }
                        setRubricDraft(next)
                      }}
                    />
                    <button
                      className="edu-btn-icon"
                      onClick={() => setRubricDraft(rubricDraft.filter((_, j) => j !== i))}
                      aria-label={t('eduA.templates.removeCriterion', { n: i + 1 })}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
                <div className="edu-row" style={{ gap: 6, marginTop: 6 }}>
                  <button
                    className="edu-btn ghost"
                    onClick={() => setRubricDraft([...rubricDraft, { label: '', max: 0 }])}
                  >
                    <Plus size={13} /> {t('eduC.correction.addCriterion')}
                  </button>
                  <span className="edu-correction-rubric-sum">
                    {t('eduC.correction.rubricSum', {
                      sum: formatNumber(rubricDraft.reduce((acc, r) => acc + (Number(r.max) || 0), 0)),
                      max: formatNumber(assignment.maxGrade),
                    })}
                  </span>
                </div>
                <div className="edu-row" style={{ gap: 6, marginTop: 10, justifyContent: 'flex-end' }}>
                  <button
                    className="edu-btn ghost"
                    onClick={() => {
                      setRubricDraft(assignment.rubric)
                      setShowRubricEditor(false)
                    }}
                  >
                    {t('common.cancel')}
                  </button>
                  <button className="edu-btn" onClick={saveRubric}>
                    {t('eduC.correction.rubricSave')}
                  </button>
                </div>
              </div>
            ) : assignment.rubric.length === 0 ? (
              <div className="edu-correction-rubric-empty">{t('eduC.correction.rubricEmpty')}</div>
            ) : (
              <div className="edu-correction-rubric-summary">
                {assignment.rubric.map((c, i) => (
                  <div key={i} className="edu-correction-rubric-summary-row">
                    <span>{c.label}</span>
                    <span className="edu-correction-rubric-summary-max">/ {formatNumber(c.max)}</span>
                  </div>
                ))}
                <div className="edu-correction-rubric-summary-row total">
                  <span>{t('eduC.correction.rubricTotal')}</span>
                  <span>
                    {formatNumber(assignment.rubric.reduce((acc, c) => acc + c.max, 0))} /{' '}
                    {formatNumber(assignment.maxGrade)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="edu-correction-side-block">
            <div className="edu-correction-side-head">
              <strong>{t('eduC.correction.snippetsTitle')}</strong>
              <Sparkles size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <SnippetsEditor
              snippets={snippets}
              onApply={appendSnippet}
              onSave={saveSnippets}
              disabled={!activeStudentId}
            />
          </div>
        </aside>
      </div>
    </Modal>
  )
}

function CorrectionPanel({
  assignment,
  submission,
  draft,
  onChange,
  onApplyRubric,
}: {
  assignment: EducationAssignment
  submission: EducationSubmission
  draft: Draft
  onChange: (patch: Partial<Draft>) => void
  onApplyRubric: (scores: number[]) => void
}) {
  const { t } = useI18n()
  const stu = typeof submission.studentId === 'string' ? null : submission.studentId
  const fieldId = useId()
  const rubricLen = assignment.rubric.length
  const safeScores = useMemo(() => {
    if (draft.rubricScores.length === rubricLen) return draft.rubricScores
    return assignment.rubric.map((_, i) => draft.rubricScores[i] ?? 0)
  }, [draft.rubricScores, assignment.rubric, rubricLen])

  return (
    <div>
      <div className="edu-correction-student">
        <h3 className="edu-correction-student-name">{stu ? studentDisplayName(stu) : '—'}</h3>
        <div className="edu-correction-student-meta">
          {submission.submittedAt && t('eduC.correction.submittedOn', { date: formatDate(submission.submittedAt) })}
          {submission.isLate && (
            <span
              className="edu-pill"
              style={{
                marginLeft: 8,
                background: 'color-mix(in srgb, var(--warning) 15%, transparent)',
                color: 'var(--warning)',
              }}
            >
              {t('eduC.shared.late')}
            </span>
          )}
        </div>
      </div>

      {submission.url && (
        <div className="edu-correction-link">
          <a href={submission.url} target="_blank" rel="noopener noreferrer">
            {submission.url}
            <NewTabHint />
          </a>
        </div>
      )}
      {submission.textBody && <div className="edu-correction-body-text">{submission.textBody}</div>}

      <div className="edu-correction-row-controls">
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-f1`}>{t('eduC.shared.status')}</label>
          <select
            id={`${fieldId}-f1`}
            className="edu-select"
            value={draft.status}
            onChange={(e) => onChange({ status: e.target.value as EducationSubmissionStatus })}
          >
            {Object.entries(SUBMISSION_STATUS_KEYS).map(([k, v]) => (
              <option key={k} value={k}>
                {t(v)}
              </option>
            ))}
          </select>
        </div>
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-grade`}>
            {t('eduC.correction.gradeLabel', { max: formatNumber(assignment.maxGrade) })}
          </label>
          <input
            id={`${fieldId}-grade`}
            type="number"
            className="edu-input"
            min={0}
            max={assignment.maxGrade}
            step={0.5}
            value={draft.grade ?? ''}
            onChange={(e) =>
              onChange({
                grade: e.target.value === '' ? null : Number(e.target.value),
                status: e.target.value === '' ? draft.status : 'CORRIGE',
              })
            }
            style={{ width: 110 }}
          />
        </div>
      </div>

      {assignment.rubric.length > 0 && (
        <div className="edu-correction-rubric-input">
          <div className="edu-correction-side-head">
            <strong>{t('eduC.correction.rubricDetail')}</strong>
            <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
              {t('eduC.correction.rubricSum', {
                sum: formatNumber(sumScores(safeScores)),
                max: formatNumber(assignment.rubric.reduce((acc, c) => acc + c.max, 0)),
              })}
            </span>
          </div>
          {assignment.rubric.map((c, i) => (
            <div key={i} className="edu-correction-rubric-input-row">
              <label htmlFor={`${fieldId}-r${i}`}>{c.label}</label>
              <input
                id={`${fieldId}-r${i}`}
                type="number"
                className="edu-input"
                min={0}
                max={c.max}
                step={0.5}
                value={safeScores[i] ?? 0}
                onChange={(e) => {
                  const next = [...safeScores]
                  next[i] = Math.min(Math.max(Number(e.target.value) || 0, 0), c.max)
                  onApplyRubric(next)
                }}
                style={{ width: 80 }}
              />
              <span style={{ color: 'var(--text-muted)' }}>/ {formatNumber(c.max)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="edu-form-group" style={{ marginTop: 12 }}>
        <label htmlFor={`${fieldId}-f2`}>{t('eduC.correction.feedback')}</label>
        <textarea
          id={`${fieldId}-f2`}
          className="edu-textarea"
          value={draft.feedback}
          rows={8}
          onChange={(e) => onChange({ feedback: e.target.value })}
          placeholder={t('eduC.correction.feedbackPlaceholder')}
        />
      </div>
    </div>
  )
}

function SnippetsEditor({
  snippets,
  onApply,
  onSave,
  disabled,
}: {
  snippets: string[]
  onApply: (text: string) => void
  onSave: (next: string[]) => void
  disabled?: boolean
}) {
  const { t } = useI18n()
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState('')

  return (
    <div className="edu-correction-snippets">
      {snippets.length === 0 && !adding && (
        <div className="edu-correction-snippets-empty">{t('eduC.correction.snippetsEmpty')}</div>
      )}
      {snippets.map((s, i) => (
        <div key={i} className="edu-correction-snippet">
          <button
            className="edu-correction-snippet-apply"
            disabled={disabled}
            onClick={() => onApply(s)}
            title={t('eduC.correction.snippetApplyTitle')}
          >
            {s}
          </button>
          <button
            type="button"
            className="edu-btn-icon"
            onClick={() => onSave(snippets.filter((_, j) => j !== i))}
            aria-label={t('a11y.removeItem', { name: s })}
          >
            <Trash2 size={13} />
          </button>
        </div>
      ))}
      {adding ? (
        <div className="edu-correction-snippet-form">
          <textarea
            className="edu-textarea"
            value={draft}
            aria-label={t('eduC.correction.snippetPlaceholder')}
            autoFocus
            rows={2}
            placeholder={t('eduC.correction.snippetPlaceholder')}
            onChange={(e) => setDraft(e.target.value)}
          />
          <div className="edu-row" style={{ gap: 6, justifyContent: 'flex-end' }}>
            <button
              className="edu-btn ghost"
              onClick={() => {
                setAdding(false)
                setDraft('')
              }}
            >
              {t('common.cancel')}
            </button>
            <button
              className="edu-btn"
              disabled={!draft.trim()}
              onClick={() => {
                onSave([...snippets, draft.trim()])
                setAdding(false)
                setDraft('')
              }}
            >
              {t('common.add')}
            </button>
          </div>
        </div>
      ) : (
        <button className="edu-btn ghost edu-correction-snippet-add" onClick={() => setAdding(true)}>
          <Plus size={13} /> {t('eduC.correction.addSnippet')}
        </button>
      )}
    </div>
  )
}
