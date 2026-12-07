import PageHeader from '../../../components/admin/ui/PageHeader'
/**
 * Composants internes extraits de `education/index.tsx` pour passer sous 800 lignes.
 *
 * NOTE : ce fichier dépasse lui-même 800 lignes (issue de découpage à faire dans
 * un follow-up — voir issue #87). Un découpage par domaine (classes/students/
 * sessions/assignments/notes) est suggéré pour atteindre le DOD strict.
 */
import { useCallback, useEffect, useId, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import {
  getClass,
  createClass,
  updateClass,
  deleteClass,
  CLASS_COLOR_PALETTE,
  type EducationClass,
  type EducationTemplate,
} from '../../../services/education'
import { SessionDetailDrawer } from './SessionDetailDrawer'
import { NoteEditor } from './NoteEditor'
import { CorrectionMode } from './CorrectionMode'
import { StudentsTab } from './student-parts'
import { SessionsTab } from './session-parts'
import { AssignmentsTab } from './assignment-parts'
import { NotesTab } from './note-parts'
import { ClassExportActions } from './ClassExportActions'
import { useI18n } from '../../../context/I18nContext'
import { formatShortDate } from './eduFormat'
import { CLASS_STATUS_KEYS } from './eduCLabels'
import { confirmDialog } from '../../../components/ui/dialogs'
import { EduDrawer } from './EduDrawer'

export type NoteSaveState = 'idle' | 'saving' | 'saved' | 'error'
export type ClassTab = 'overview' | 'students' | 'sessions' | 'assignments' | 'notes'

export function Kpi({ label, value, sub }: { label: string; value: number | string; sub?: string }) {
  return (
    <div className="edu-kpi">
      <div className="edu-kpi-label">{label}</div>
      <div className="edu-kpi-value">{value}</div>
      {sub && <div className="edu-kpi-sub">{sub}</div>}
    </div>
  )
}

/* ─── Classes view ────────────────────────────────────────────────────── */

export function ClassesView({
  classes,
  onCreate,
  onOpen,
  onRefresh,
}: {
  classes: EducationClass[]
  onCreate: () => void
  onOpen: (id: string) => void
  onRefresh: () => void
}) {
  const { t } = useI18n()
  return (
    <div>
      <div className="edu-row between">
        <PageHeader
          eyebrow={t('adminOps.zone.education')}
          title={t('eduC.shared.classes')}
          subtitle={<>{t('eduC.classes.count', { count: classes.length })}</>}
          actions={
            <>
              <div className="edu-row" style={{ gap: 6 }}>
                <button className="edu-btn ghost" onClick={onRefresh}>
                  {t('eduC.classes.refresh')}
                </button>
                <button className="edu-btn" onClick={onCreate}>
                  <Plus size={14} aria-hidden="true" /> {t('eduC.shared.newClass')}
                </button>
              </div>
            </>
          }
        />
      </div>

      {classes.length === 0 ? (
        <div className="edu-empty">
          <div className="edu-empty-icon">📚</div>
          <div>{t('eduC.classes.empty')}</div>
          <div className="edu-empty-sub">{t('eduC.classes.emptyHint')}</div>
          <button className="edu-btn" style={{ marginTop: 12 }} onClick={onCreate}>
            <Plus size={13} aria-hidden="true" /> {t('eduC.classes.createFirst')}
          </button>
        </div>
      ) : (
        <div className="edu-class-grid">
          {classes.map((c) => (
            <ClassCard key={c._id} klass={c} onClick={() => onOpen(c._id)} />
          ))}
        </div>
      )}
    </div>
  )
}

export function ClassCard({ klass, onClick }: { klass: EducationClass; onClick: () => void }) {
  const { t } = useI18n()
  const [stats, setStats] = useState<{ studentCount: number; sessionCount: number; openAssignments: number } | null>(
    null,
  )
  useEffect(() => {
    let cancelled = false
    getClass(klass._id)
      .then((r) => {
        if (!cancelled) setStats(r.stats)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [klass._id])
  return (
    // Carte cliquable : le bouton du titre s'étend à toute la carte (.edu-row-clickable).
    <div className="edu-class-card edu-row-clickable">
      <div className="edu-color-strip" style={{ background: klass.color }} />
      <div className="edu-class-card-title">
        <button type="button" className="edu-row-link" onClick={onClick}>
          {klass.name}
        </button>
      </div>
      <div className="edu-class-card-meta">
        {[klass.school, klass.level, klass.program].filter(Boolean).join(' · ') || '—'}
      </div>
      <div className="edu-class-card-stats">
        <div className="edu-class-card-stat">
          <strong>{stats?.studentCount ?? '·'}</strong> {t('eduC.classes.cardStudents')}
        </div>
        <div className="edu-class-card-stat">
          <strong>{stats?.sessionCount ?? '·'}</strong> {t('eduC.classes.cardSessions')}
        </div>
        {(stats?.openAssignments ?? 0) > 0 && (
          <div className="edu-class-card-stat">
            <strong>{stats?.openAssignments}</strong> {t('eduC.classes.cardOpenAssignments')}
          </div>
        )}
      </div>
      <div style={{ marginTop: 10 }}>
        <span className="edu-pill">{t(CLASS_STATUS_KEYS[klass.status])}</span>
      </div>
    </div>
  )
}

/* ─── Class form drawer (create/edit) ──────────────────────────────────── */

export function ClassFormDrawer({
  initial,
  onClose,
  onSaved,
}: {
  initial?: EducationClass
  onClose: () => void
  onSaved: (c: EducationClass) => void
}) {
  const { t } = useI18n()
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    school: initial?.school ?? '',
    level: initial?.level ?? '',
    program: initial?.program ?? '',
    color: initial?.color ?? CLASS_COLOR_PALETTE[0],
    weeklyHours: initial?.weeklyHours ?? null,
    notes: initial?.notes ?? '',
    status: initial?.status ?? 'ACTIVE',
    periodStart: initial?.period?.start?.slice(0, 10) ?? '',
    periodEnd: initial?.period?.end?.slice(0, 10) ?? '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save() {
    setSaving(true)
    setError(null)
    try {
      const payload = {
        name: form.name.trim(),
        school: form.school.trim(),
        level: form.level.trim(),
        program: form.program.trim(),
        color: form.color,
        weeklyHours: form.weeklyHours,
        notes: form.notes,
        status: form.status,
        period: {
          start: form.periodStart || null,
          end: form.periodEnd || null,
        },
      }
      const r = initial ? await updateClass(initial._id, payload) : await createClass(payload)
      onSaved(r.class)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.error'))
    } finally {
      setSaving(false)
    }
  }

  const fieldId = useId()
  return (
    <EduDrawer
      open
      onClose={onClose}
      closeOnBackdrop={false}
      title={initial ? t('eduC.classes.editTitle') : t('eduC.shared.newClass')}
      onSubmit={() => {
        if (form.name.trim() && !saving) void save()
      }}
      footer={
        <>
          <button type="button" className="edu-btn ghost" onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="edu-btn" disabled={!form.name.trim() || saving}>
            {saving ? t('eduC.shared.saving') : initial ? t('common.save') : t('eduC.classes.createClass')}
          </button>
        </>
      }
    >
      <div className="edu-form-group">
        <label htmlFor={`${fieldId}-name`}>{t('eduC.shared.className')}</label>
        <input
          id={`${fieldId}-name`}
          className="edu-input"
          data-autofocus
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder={t('eduC.classes.namePlaceholder')}
        />
      </div>
      <div className="edu-grid-2">
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-school`}>{t('eduC.shared.school')}</label>
          <input
            id={`${fieldId}-school`}
            className="edu-input"
            value={form.school}
            onChange={(e) => setForm({ ...form, school: e.target.value })}
          />
        </div>
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-level`}>{t('eduC.shared.level')}</label>
          <input
            id={`${fieldId}-level`}
            className="edu-input"
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value })}
            placeholder={t('eduC.shared.levelPlaceholder')}
          />
        </div>
      </div>
      <div className="edu-form-group">
        <label htmlFor={`${fieldId}-program`}>{t('eduC.classes.programSubject')}</label>
        <input
          id={`${fieldId}-program`}
          className="edu-input"
          value={form.program}
          onChange={(e) => setForm({ ...form, program: e.target.value })}
        />
      </div>
      <div className="edu-grid-2">
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-start`}>{t('eduC.classes.periodStart')}</label>
          <input
            id={`${fieldId}-start`}
            type="date"
            className="edu-input"
            value={form.periodStart}
            onChange={(e) => setForm({ ...form, periodStart: e.target.value })}
          />
        </div>
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-end`}>{t('eduC.classes.periodEnd')}</label>
          <input
            id={`${fieldId}-end`}
            type="date"
            className="edu-input"
            value={form.periodEnd}
            onChange={(e) => setForm({ ...form, periodEnd: e.target.value })}
          />
        </div>
      </div>
      <div className="edu-grid-2">
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-hours`}>{t('eduC.classes.hoursPerWeek')}</label>
          <input
            id={`${fieldId}-hours`}
            type="number"
            className="edu-input"
            value={form.weeklyHours ?? ''}
            onChange={(e) => setForm({ ...form, weeklyHours: e.target.value ? Number(e.target.value) : null })}
          />
        </div>
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-status`}>{t('eduC.shared.status')}</label>
          <select
            id={`${fieldId}-status`}
            className="edu-select"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as EducationClass['status'] })}
          >
            {Object.entries(CLASS_STATUS_KEYS).map(([k, v]) => (
              <option key={k} value={k}>
                {t(v)}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="edu-form-group">
        <span id={`${fieldId}-color`}>{t('eduC.shared.color')}</span>
        <div className="edu-row" style={{ gap: 6, flexWrap: 'wrap' }} role="group" aria-labelledby={`${fieldId}-color`}>
          {CLASS_COLOR_PALETTE.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setForm({ ...form, color: c })}
              aria-pressed={c === form.color}
              style={{
                width: 26,
                height: 26,
                borderRadius: 'var(--r-md)',
                background: c,
                border: c === form.color ? '2px solid white' : '2px solid transparent',
                cursor: 'pointer',
              }}
              aria-label={t('eduC.shared.colorAria', { color: c })}
            />
          ))}
        </div>
      </div>
      <div className="edu-form-group">
        <label htmlFor={`${fieldId}-notes`}>{t('eduC.shared.internalNotes')}</label>
        <textarea
          id={`${fieldId}-notes`}
          className="edu-textarea"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder={t('eduC.classes.notesPlaceholder')}
        />
      </div>
      {error && (
        <div role="alert" style={{ color: 'var(--critical)', fontSize: 13, marginTop: 6 }}>
          {error}
        </div>
      )}
    </EduDrawer>
  )
}

/* ─── Class detail drawer with tabs ────────────────────────────────────── */

export function ClassDetailDrawer({
  classId,
  onClose,
  onChanged,
  templates,
  onTemplatesChanged,
}: {
  classId: string
  onClose: () => void
  onChanged: () => void
  templates?: EducationTemplate[]
  onTemplatesChanged?: () => void
}) {
  const { t } = useI18n()
  const [klass, setKlass] = useState<EducationClass | null>(null)
  const [stats, setStats] = useState<{
    studentCount: number
    sessionCount: number
    assignmentCount: number
    openAssignments: number
  } | null>(null)
  const [tab, setTab] = useState<ClassTab>('overview')
  const [editing, setEditing] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const r = await getClass(classId)
      setKlass(r.class)
      setStats(r.stats)
    } catch {
      onClose()
    }
  }, [classId, onClose])

  useEffect(() => {
    refresh()
  }, [refresh])

  if (!klass) return null

  async function handleDelete() {
    const confirmed = await confirmDialog({
      title: t('eduC.confirm.deleteClass'),
      message: t('eduC.classes.deleteConfirm', { name: klass!.name }),
      confirmLabel: t('eduC.confirm.deleteClass'),
      variant: 'danger',
    })
    if (!confirmed) return
    await deleteClass(classId)
    onChanged()
    onClose()
  }

  return (
    <>
      <EduDrawer
        open
        onClose={onClose}
        title={
          <span className="edu-row" style={{ gap: 10 }}>
            <span
              className="edu-side-dot"
              style={{ background: klass.color, width: 14, height: 14, borderRadius: 4 }}
              aria-hidden="true"
            />
            {klass.name}
          </span>
        }
        description={[klass.school, klass.level, klass.program].filter(Boolean).join(' · ') || '—'}
        headerActions={
          <>
            <ClassExportActions classId={classId} />
            <button type="button" className="edu-btn ghost" onClick={() => setEditing(true)}>
              {t('common.edit')}
            </button>
            <button
              type="button"
              className="edu-btn-icon"
              onClick={handleDelete}
              title={t('common.delete')}
              aria-label={t('eduC.confirm.deleteClass')}
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </>
        }
      >
        <div className="edu-tabs">
          {(
            [
              ['overview', t('eduC.classes.tabOverview')],
              ['students', t('eduC.shared.students')],
              ['sessions', t('eduC.shared.sessions')],
              ['assignments', t('eduC.shared.assignments')],
              ['notes', t('eduC.classes.tabNotes')],
            ] as Array<[ClassTab, string]>
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={`edu-tab ${tab === k ? 'active' : ''}`}
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === 'overview' && <OverviewTab klass={klass} stats={stats} />}
        {tab === 'students' && (
          <StudentsTab
            classId={classId}
            onChanged={() => {
              refresh()
              onChanged()
            }}
          />
        )}
        {tab === 'sessions' && (
          <SessionsTab
            classId={classId}
            onChanged={() => {
              refresh()
              onChanged()
            }}
          />
        )}
        {tab === 'assignments' && (
          <AssignmentsTab
            classId={classId}
            onChanged={() => {
              refresh()
              onChanged()
            }}
          />
        )}
        {tab === 'notes' && (
          <NotesTab classId={classId} templates={templates} onTemplatesChanged={onTemplatesChanged} />
        )}
      </EduDrawer>

      {editing && (
        <ClassFormDrawer
          initial={klass}
          onClose={() => setEditing(false)}
          onSaved={async () => {
            setEditing(false)
            await refresh()
            onChanged()
          }}
        />
      )}
    </>
  )
}

export function OverviewTab({
  klass,
  stats,
}: {
  klass: EducationClass
  stats: { studentCount: number; sessionCount: number; assignmentCount: number; openAssignments: number } | null
}) {
  const { t } = useI18n()
  return (
    <div>
      <div className="edu-kpi-grid">
        <Kpi label={t('eduC.shared.students')} value={stats?.studentCount ?? '—'} />
        <Kpi label={t('eduC.shared.sessions')} value={stats?.sessionCount ?? '—'} />
        <Kpi label={t('eduC.shared.assignments')} value={stats?.assignmentCount ?? '—'} />
        <Kpi label={t('eduC.classes.kpiOpenAssignments')} value={stats?.openAssignments ?? '—'} />
      </div>
      <h2 className="edu-h2">{t('eduC.classes.periodAndVolume')}</h2>
      <div style={{ fontSize: 13.5 }}>
        <p>
          {t('eduC.classes.period', {
            start: klass.period.start ? formatShortDate(klass.period.start) : '—',
            end: klass.period.end ? formatShortDate(klass.period.end) : '—',
          })}
        </p>
        <p>{t('eduC.classes.weeklyHours', { hours: klass.weeklyHours ?? '—' })}</p>
        <p>{t('eduC.classes.totalHours', { hours: klass.totalHours ?? '—' })}</p>
        <p>
          {t('eduC.classes.statusLabel')} <span className="edu-pill">{t(CLASS_STATUS_KEYS[klass.status])}</span>
        </p>
      </div>
      {klass.notes && (
        <>
          <h2 className="edu-h2">{t('eduC.shared.internalNotes')}</h2>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: 13.5, color: 'var(--text-primary)' }}>{klass.notes}</div>
        </>
      )}
    </div>
  )
}

/* ─── Students tab ─────────────────────────────────────────────────────── */
