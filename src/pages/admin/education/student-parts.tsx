/**
 * Composants internes extraits de `education/index.tsx` pour passer sous 800 lignes.
 *
 * NOTE : ce fichier dépasse lui-même 800 lignes (issue de découpage à faire dans
 * un follow-up — voir issue #87). Un découpage par domaine (classes/students/
 * sessions/assignments/notes) est suggéré pour atteindre le DOD strict.
 */
import { useCallback, useEffect, useId, useState } from 'react'
import { Plus, Search, Trash2, Upload } from 'lucide-react'
import {
  listStudents,
  createStudent,
  importStudentsCsv,
  deleteStudent,
  studentDisplayName,
  type EducationStudent,
  type EducationStudentImportResult,
} from '../../../services/education'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { StudentProfileDrawer } from './StudentProfileDrawer'
import { confirmDialog } from '../../../components/ui/dialogs'
import { EduDrawer } from './EduDrawer'

export type NoteSaveState = 'idle' | 'saving' | 'saved' | 'error'
export type ClassTab = 'overview' | 'students' | 'sessions' | 'assignments' | 'notes'

const STUDENT_STATUS_LABEL_KEYS = {
  ACTIVE: 'eduD.studentStatus.active',
  PAUSE: 'eduD.studentStatus.pause',
  ABANDON: 'eduD.studentStatus.dropped',
  TERMINE: 'eduD.studentStatus.ended',
} as const satisfies Record<EducationStudent['status'], MessageKey>

const STUDENTS_PAGE_SIZE = 25

export function StudentsTab({ classId, onChanged }: { classId: string; onChanged: () => void }) {
  const { t } = useI18n()
  const [students, setStudents] = useState<EducationStudent[]>([])
  const [showAdd, setShowAdd] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [profileStudent, setProfileStudent] = useState<EducationStudent | null>(null)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const r = await listStudents({
        classId,
        search: search.trim() || undefined,
        limit: STUDENTS_PAGE_SIZE,
        skip: page * STUDENTS_PAGE_SIZE,
        sort: 'lastName firstName',
      })
      setError(null)
      setStudents(r.students)
      setTotal(r.total)
      if (page > 0 && r.students.length === 0 && r.total > 0)
        setPage(Math.max(0, Math.ceil(r.total / STUDENTS_PAGE_SIZE) - 1))
    } catch (err) {
      setError(err instanceof Error ? err.message : t('eduD.students.loadError'))
    }
  }, [classId, page, search, t])

  useEffect(() => {
    // Pagination and search are server-side; refresh when their request parameters change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh()
  }, [refresh])

  return (
    <div>
      <div className="edu-row between" style={{ marginBottom: 12 }}>
        <strong>{t('eduD.students.count', { count: total })}</strong>
        <div className="edu-row" style={{ gap: 6 }}>
          <button className="edu-btn ghost" onClick={() => setShowImport(true)}>
            <Upload size={14} aria-hidden="true" /> {t('eduD.students.importCsv')}
          </button>
          <button className="edu-btn" onClick={() => setShowAdd(true)}>
            <Plus size={14} aria-hidden="true" /> {t('common.add')}
          </button>
        </div>
      </div>

      <div className="edu-row" style={{ marginBottom: 12 }}>
        <label className="edu-search" style={{ flex: 1 }}>
          <Search size={14} aria-hidden="true" />
          <input
            className="edu-input"
            aria-label={t('eduD.students.searchLabel')}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(0)
            }}
            placeholder={t('eduD.students.searchPlaceholder')}
          />
        </label>
      </div>
      {error && (
        <div className="edu-empty" role="alert">
          {error}
        </div>
      )}

      {!error && students.length === 0 ? (
        <div className="edu-empty">{t('eduD.students.empty')}</div>
      ) : (
        <table className="edu-table">
          <caption className="sr-only">{t('eduD.students.tableCaption')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('eduD.common.name')}</th>
              <th scope="col">{t('eduD.common.email')}</th>
              <th scope="col">{t('eduD.students.colAttendance')}</th>
              <th scope="col">{t('eduD.students.colAverage')}</th>
              <th scope="col">{t('eduD.common.status')}</th>
              <th scope="col">
                <span className="sr-only">{t('a11y.menu.actions')}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              // Ligne cliquable : le bouton de la 1re cellule s'étend à toute la ligne (.edu-row-clickable).
              <tr key={s._id} className="edu-row-clickable">
                <td>
                  <button
                    type="button"
                    className="edu-row-link"
                    onClick={() => setProfileStudent(s)}
                    aria-label={t('eduD.students.openProfile', { name: studentDisplayName(s) })}
                  >
                    {studentDisplayName(s)}
                  </button>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{s.email || '—'}</td>
                <td>
                  <span style={{ color: 'var(--good)' }}>{s.attendanceCount}</span>
                  {' / '}
                  <span style={{ color: 'var(--critical)' }}>{s.absenceCount}</span>
                  {' / '}
                  <span style={{ color: 'var(--warning)' }}>{s.lateCount}</span>
                </td>
                <td>{s.averageGrade != null ? s.averageGrade.toFixed(1) : '—'}</td>
                <td>
                  <span className="edu-pill">{t(STUDENT_STATUS_LABEL_KEYS[s.status])}</span>
                </td>
                <td>
                  <button
                    className="edu-btn-icon"
                    title={t('common.delete')}
                    aria-label={t('eduD.students.deleteAria', { name: studentDisplayName(s) })}
                    onClick={async (e) => {
                      e.stopPropagation()
                      const confirmed = await confirmDialog({
                        title: t('eduD.confirm.deleteStudent'),
                        message: t('eduD.students.deleteConfirm', { name: studentDisplayName(s) }),
                        confirmLabel: t('eduD.confirm.deleteStudent'),
                        variant: 'danger',
                      })
                      if (!confirmed) return
                      try {
                        await deleteStudent(s._id)
                        await refresh()
                        onChanged()
                      } catch (err) {
                        setError(err instanceof Error ? err.message : t('eduD.students.deleteFailed'))
                      }
                    }}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {total > STUDENTS_PAGE_SIZE && (
        <div className="edu-row between" style={{ marginTop: 12 }} aria-label={t('eduD.students.pagination')}>
          <button className="edu-btn ghost" disabled={page === 0} onClick={() => setPage((current) => current - 1)}>
            {t('common.previous')}
          </button>
          <span className="edu-sub">
            {t('eduD.students.pageOf', { page: page + 1, total: Math.ceil(total / STUDENTS_PAGE_SIZE) })}
          </span>
          <button
            className="edu-btn ghost"
            disabled={(page + 1) * STUDENTS_PAGE_SIZE >= total}
            onClick={() => setPage((current) => current + 1)}
          >
            {t('common.next')}
          </button>
        </div>
      )}

      {showAdd && (
        <QuickAddStudent
          classId={classId}
          onClose={() => setShowAdd(false)}
          onSaved={async () => {
            setShowAdd(false)
            await refresh()
            onChanged()
          }}
        />
      )}
      {showImport && (
        <CsvImport
          classId={classId}
          onClose={() => setShowImport(false)}
          onImported={async () => {
            setShowImport(false)
            await refresh()
            onChanged()
          }}
        />
      )}
      {profileStudent && (
        <StudentProfileDrawer
          student={profileStudent}
          onClose={() => setProfileStudent(null)}
          onChanged={async () => {
            await refresh()
            onChanged()
          }}
        />
      )}
    </div>
  )
}

export function QuickAddStudent({
  classId,
  onClose,
  onSaved,
}: {
  classId: string
  onClose: () => void
  onSaved: () => void
}) {
  const { t } = useI18n()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fieldId = useId()
  async function submit() {
    if (!form.lastName.trim() || saving) return
    setSaving(true)
    setError(null)
    try {
      await createStudent({ classId, ...form })
      onSaved()
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.error'))
    } finally {
      setSaving(false)
    }
  }
  return (
    <EduDrawer
      open
      onClose={onClose}
      closeOnBackdrop={false}
      className="edu-drawer--narrow"
      title={t('eduD.students.newTitle')}
      closeLabel={t('eduD.students.closeForm')}
      onSubmit={() => void submit()}
      footer={
        <>
          <button type="button" className="edu-btn ghost" onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="edu-btn" disabled={!form.lastName.trim() || saving}>
            {saving ? t('eduD.students.adding') : t('common.add')}
          </button>
        </>
      }
    >
      <div className="edu-grid-2">
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-first`}>{t('eduD.students.firstName')}</label>
          <input
            id={`${fieldId}-first`}
            className="edu-input"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
        </div>
        <div className="edu-form-group">
          <label htmlFor={`${fieldId}-last`}>{t('eduD.common.name')}</label>
          <input
            id={`${fieldId}-last`}
            className="edu-input"
            required
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>
      </div>
      <div className="edu-form-group">
        <label htmlFor={`${fieldId}-email`}>{t('eduD.common.email')}</label>
        <input
          id={`${fieldId}-email`}
          className="edu-input"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      {error && (
        <div role="alert" style={{ color: 'var(--critical)', fontSize: 13 }}>
          {error}
        </div>
      )}
    </EduDrawer>
  )
}

export function CsvImport({
  classId,
  onClose,
  onImported,
}: {
  classId: string
  onClose: () => void
  onImported: () => void
}) {
  const { t } = useI18n()
  const [csv, setCsv] = useState('prenom,nom,email\n')
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [importing, setImporting] = useState(false)
  const [preview, setPreview] = useState<EducationStudentImportResult | null>(null)

  async function runImport(dryRun: boolean) {
    setImporting(true)
    setError(null)
    setResult(null)
    try {
      const response = await importStudentsCsv(classId, csv, { dryRun })
      if (dryRun) {
        setPreview(response)
      } else {
        setResult(
          response.skipped
            ? t('eduD.students.csvImportedSkipped', { inserted: response.inserted || 0, skipped: response.skipped })
            : t('eduD.students.csvImported', { inserted: response.inserted || 0 }),
        )
        setPreview(null)
        setTimeout(onImported, 600)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.error'))
    } finally {
      setImporting(false)
    }
  }

  return (
    <EduDrawer
      open
      onClose={onClose}
      closeOnBackdrop={false}
      className="edu-drawer--medium"
      title={t('eduD.students.csvTitle')}
      closeLabel={t('eduD.students.csvClose')}
      footer={
        <>
          <button type="button" className="edu-btn ghost" onClick={onClose}>
            {t('common.close')}
          </button>
          <button type="button" className="edu-btn ghost" disabled={importing} onClick={() => runImport(true)}>
            {importing ? t('eduD.students.analyzing') : t('eduD.students.preview')}
          </button>
          <button
            type="button"
            className="edu-btn"
            disabled={importing || !preview?.valid}
            onClick={() => runImport(false)}
          >
            {importing ? t('eduD.students.importing') : t('eduD.students.importCount', { count: preview?.valid || 0 })}
          </button>
        </>
      }
    >
      <p className="edu-sub" style={{ marginTop: 0 }}>
        {t('eduD.students.csvHelpColumns')} <code>prenom</code>, <code>nom</code>, <code>email</code>,{' '}
        <code>telephone</code>, <code>id</code>. {t('eduD.students.csvHelpSeparator')} <code>,</code> <code>;</code>{' '}
        {t('eduD.students.csvHelpOrTab')}
      </p>
      <textarea
        className="edu-textarea"
        style={{ minHeight: 240, fontFamily: 'var(--font-mono)', fontSize: 12 }}
        value={csv}
        onChange={(e) => {
          setCsv(e.target.value)
          setPreview(null)
          setResult(null)
        }}
        aria-label={t('eduD.students.csvAria')}
      />
      {error && (
        <div role="alert" style={{ color: 'var(--critical)', fontSize: 13, marginTop: 8 }}>
          {error}
        </div>
      )}
      {result && (
        <div role="status" style={{ color: 'var(--good)', fontSize: 13, marginTop: 8 }}>
          {result}
        </div>
      )}
      {preview && (
        <div className="edu-empty" style={{ marginTop: 10 }}>
          <strong>{t('eduD.students.csvReady', { count: preview.valid || 0 })}</strong>
          <div className="edu-sub">
            {t('eduD.students.csvStats', { total: preview.totalRows || 0, skipped: preview.skipped })}
          </div>
          {preview.errors.length > 0 && (
            <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
              {preview.errors.slice(0, 8).map((rowError) => (
                <li key={`${rowError.row}-${rowError.error}`}>
                  {t('eduD.students.csvRowError', { row: rowError.row, error: rowError.error })}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </EduDrawer>
  )
}
