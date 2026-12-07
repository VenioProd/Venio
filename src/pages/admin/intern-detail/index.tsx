import PageHeader from '../../../components/admin/ui/PageHeader'
import '../OrganisationSysteme.css'
import { useEffect, useId, useState, useCallback } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { apiFetch, apiUpload } from '../../../lib/api'
import { useToast } from '../../../context/ToastContext'
import { useAuth } from '../../../context/AuthContext'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { useConfirm } from '../../../hooks/useConfirm'
import {
  REPORT_STATUS_CONFIG,
  STATUS_CONFIG,
  INTERN_DAYS,
  INTERN_DAY_LABEL_KEYS,
  formatDate,
  formatDateTime,
  formatFileSize,
  isImage,
} from '../intern-list/types'
import type { ActivityReport } from '../intern-list/types'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import './InternDetail.css'
import DocPreviewModal from '../../../components/DocPreviewModal'
import Modal from '../../../components/ui/Modal'
import NewTabHint from '../../../components/ui/NewTabHint'

interface InternUser {
  _id: string
  name: string
  email: string
  phone?: string
  lastLoginAt?: string
}

interface InternFull {
  _id: string
  userId: InternUser
  type?: 'STAGIAIRE' | 'ALTERNANT'
  poste: string
  departement: string
  dateDebut: string
  dateFin: string
  tuteur: { _id: string; name: string; email: string } | null
  ecole: string
  formation: string
  notes: string
  joursPresence: string[]
  status: 'ACTIF' | 'TERMINE' | 'ANNULE'
  nextcloudUsername?: string
  nextcloudPassword?: string
  conventions?: { filename: string; originalName: string; size: number; uploadedAt: string }[]
  createdBy: { _id: string; name: string } | null
  createdAt: string
  updatedAt: string
}

interface InternStats {
  totalReports: number
  reportsThisWeek: number
  validatedReports: number
  pendingReports: number
  validationRate: number
  lastActivity: string | null
  daysSinceLastReport: number | null
  progress: number
  daysRemaining: number
  totalDays: number
  elapsedDays: number
}

interface InternDetailData {
  intern: InternFull
  stats: InternStats
  reports: ActivityReport[]
}

const InternDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const { t } = useI18n()
  const fieldId = useId()
  const isSuperAdmin = user?.role === 'SUPER_ADMIN'
  const { confirm, ConfirmDialog } = useConfirm()

  const [data, setData] = useState<InternDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState(false)
  const [adminsError, setAdminsError] = useState(false)
  const [editing, setEditing] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [reportView, setReportView] = useState<'cards' | 'liste'>('cards')
  const [expandedReport, setExpandedReport] = useState<string | null>(null)
  const [commentModal, setCommentModal] = useState<{ reportId: string; status: string } | null>(null)
  const [commentText, setCommentText] = useState('')
  const [conventionUploading, setConventionUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<{ url: string; name: string } | null>(null)

  const [form, setForm] = useState({
    type: 'STAGIAIRE' as 'STAGIAIRE' | 'ALTERNANT',
    poste: '',
    departement: '',
    dateDebut: '',
    dateFin: '',
    tuteur: '',
    ecole: '',
    formation: '',
    notes: '',
    status: '' as string,
    joursPresence: [] as string[],
  })
  const [admins, setAdmins] = useState<{ _id: string; name: string }[]>([])

  const loadData = useCallback(async () => {
    setLoading(true)
    setDataError(false)
    try {
      const res = await apiFetch<InternDetailData>(`/api/admin/interns/${id}/detail`)
      setData(res)
      setForm({
        poste: res.intern.poste,
        departement: res.intern.departement,
        dateDebut: res.intern.dateDebut.split('T')[0],
        dateFin: res.intern.dateFin.split('T')[0],
        type: res.intern.type || 'STAGIAIRE',
        tuteur: res.intern.tuteur?._id || '',
        ecole: res.intern.ecole,
        formation: res.intern.formation,
        notes: res.intern.notes,
        joursPresence: res.intern.joursPresence?.length
          ? res.intern.joursPresence
          : ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
        status: res.intern.status,
      })
    } catch {
      setDataError(true)
    } finally {
      setLoading(false)
    }
  }, [id])

  const loadAdmins = useCallback(async () => {
    if (!isSuperAdmin) return
    setAdminsError(false)
    try {
      const d = await apiFetch<{ users: { _id: string; name: string }[] }>('/api/admin/admins')
      setAdmins(d.users || [])
    } catch {
      setAdminsError(true)
    }
  }, [isSuperAdmin])

  useEffect(() => {
    loadData()
    loadAdmins()
  }, [loadData, loadAdmins])

  const handleSave = async () => {
    setSubmitting(true)
    try {
      await apiFetch(`/api/admin/interns/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          type: form.type,
          poste: form.poste,
          departement: form.departement,
          dateDebut: form.dateDebut,
          dateFin: form.dateFin,
          tuteur: form.tuteur || null,
          ecole: form.ecole,
          formation: form.formation,
          notes: form.notes,
          joursPresence: form.joursPresence,
          status: form.status,
        }),
      })
      setEditing(false)
      loadData()
    } catch (err: any) {
      showToast(err.message || t('shell.error.actionFailed'), 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    const ok = await confirm({
      message: translate('intern.delete.confirmIntern'),
      title: translate('intern.delete.title'),
      variant: 'danger',
    })
    if (!ok) return
    try {
      await apiFetch(`/api/admin/interns/${id}`, { method: 'DELETE' })
      navigate('/admin/equipe/membres')
    } catch {
      showToast(t('shell.error.actionFailed'), 'error')
    }
  }

  const handleValidateReport = async (reportId: string, status: string, commentaire?: string) => {
    try {
      const fd = new FormData()
      fd.append('status', status)
      if (commentaire !== undefined) fd.append('commentaireAdmin', commentaire)
      await apiUpload(`/api/admin/interns/reports/${reportId}`, fd, { method: 'PATCH' })
      void loadData()
      return true
    } catch {
      showToast(t('shell.error.actionFailed'), 'error')
      return false
    }
  }

  const handleSubmitComment = async () => {
    if (!commentModal) return
    if (!(await handleValidateReport(commentModal.reportId, commentModal.status, commentText))) return
    setCommentModal(null)
    setCommentText('')
  }

  const handleConventionUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setConventionUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      await apiUpload(`/api/admin/interns/${id}/convention`, fd)
      loadData()
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('shell.error.actionFailed'), 'error')
    } finally {
      setConventionUploading(false)
      e.target.value = ''
    }
  }

  const handleConventionDelete = async (filename: string, originalName: string) => {
    const ok = await confirm({
      message: translate('intern.detail.confirmDeleteFile', { name: originalName }),
      title: translate('intern.delete.title'),
      variant: 'danger',
    })
    if (!ok) return
    try {
      await apiFetch(`/api/admin/interns/${id}/convention/${encodeURIComponent(filename)}`, { method: 'DELETE' })
      loadData()
    } catch {
      showToast(t('shell.error.actionFailed'), 'error')
    }
  }

  const errorNotice = (dataError || adminsError) && (
    <div role="alert">
      <p>{t('shell.error.loadFailed')}</p>
      <button
        type="button"
        onClick={() => {
          if (dataError) void loadData()
          if (adminsError) void loadAdmins()
        }}
      >
        {t('shell.error.retry')}
      </button>
    </div>
  )

  if (loading)
    return (
      <div className="portal-container lot-c-page intern-detail-page intern-detail__loading">
        {t('intern.list.loading')}
      </div>
    )
  if (!data) return <div className="portal-container lot-c-page intern-detail-page">{errorNotice}</div>

  const { intern, stats, reports } = data
  const statusCfg = STATUS_CONFIG[intern.status]

  return (
    <div className="portal-container lot-c-page intern-detail-page">
      {errorNotice}
      {ConfirmDialog}

      {previewUrl && (
        <DocPreviewModal url={previewUrl.url} name={previewUrl.name} onClose={() => setPreviewUrl(null)} />
      )}

      {/* Modal commentaire */}
      <Modal
        open={Boolean(commentModal)}
        onClose={() => setCommentModal(null)}
        title={t('intern.comment.title')}
        closeLabel={t('intern.comment.close')}
        closeOnBackdrop={!commentText.trim()}
        footer={
          <>
            <button
              type="button"
              className="confirm-modal__btn confirm-modal__btn--cancel"
              onClick={() => setCommentModal(null)}
            >
              {t('intern.comment.cancel')}
            </button>
            <button
              type="button"
              className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info"
              onClick={handleSubmitComment}
            >
              {t('intern.comment.send')}
            </button>
          </>
        }
      >
        <div className="ticket-form-field">
          <label htmlFor="intern-comment-text">{t('intern.comment.label')}</label>
          <textarea
            id="intern-comment-text"
            rows={4}
            placeholder={t('intern.detail.commentPlaceholder')}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
        </div>
      </Modal>

      {/* Hero */}
      <PageHeader
        eyebrow={t('adminOps.zone.team')}
        title={intern.userId.name}
        subtitle={
          <>
            <span>
              {intern.poste}
              {intern.departement ? ` — ${intern.departement}` : ''}
            </span>
            <span className="lot-c-chips">
              <span className="intern-detail__chip intern-detail__chip--type">
                {intern.type === 'ALTERNANT' ? t('intern.type.apprentice') : t('intern.type.intern')}
              </span>
              <span
                className="intern-detail__chip"
                style={{
                  background: `color-mix(in srgb, ${statusCfg.color} 13.3%, transparent)`,
                  color: statusCfg.color,
                }}
              >
                {t(statusCfg.labelKey)}
              </span>
            </span>
          </>
        }
        actions={
          <>
            <Link to="/admin/equipe/membres" className="ticket-back-btn">
              <svg
                aria-hidden="true"
                focusable="false"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              {t('intern.detail.backToTeam')}
            </Link>
            <div className="intern-detail__actions">
              {isSuperAdmin && !editing && (
                <>
                  <button className="ticket-new-btn intern-detail__btn-md" onClick={() => setEditing(true)}>
                    {t('intern.card.edit')}
                  </button>
                  <button className="ticket-back-btn intern-detail__btn-danger" onClick={handleDelete}>
                    {t('intern.card.delete')}
                  </button>
                </>
              )}
            </div>
          </>
        }
      />

      {/* Stats cards */}
      <div className="ticket-stats intern-detail__stats">
        <StatCard
          value={String(stats.totalReports)}
          label={t('intern.detail.statTotalReports')}
          color="var(--primary)"
        />
        <StatCard value={String(stats.reportsThisWeek)} label={t('intern.dash.thisWeek')} color="var(--good)" />
        <StatCard
          value={`${stats.validationRate}%`}
          label={t('intern.detail.statValidationRate')}
          color="var(--primary)"
        />
        <StatCard
          value={String(stats.pendingReports)}
          label={t('intern.detail.statPending')}
          color={stats.pendingReports > 0 ? 'var(--warning)' : 'var(--text-muted)'}
        />
        <StatCard
          value={
            stats.daysSinceLastReport === null
              ? '—'
              : stats.daysSinceLastReport === 0
                ? t('intern.dash.today')
                : t('intern.detail.daysShort', { count: stats.daysSinceLastReport })
          }
          label={t('intern.dash.colLastReport')}
          color={
            stats.daysSinceLastReport === null
              ? 'var(--text-muted)'
              : stats.daysSinceLastReport > 3
                ? 'var(--critical)'
                : stats.daysSinceLastReport > 1
                  ? 'var(--warning)'
                  : 'var(--good)'
          }
        />
      </div>

      {/* Infos + Edit */}
      <div className="portal-card intern-detail__card">
        <div className="intern-detail__card-body">
          <div className="intern-detail__section-head">
            <h3 className="intern-detail__title intern-detail__title--primary">{t('intern.detail.infoTitle')}</h3>
            {editing && (
              <div className="intern-detail__actions">
                <button className="ticket-new-btn intern-detail__btn-sm" onClick={handleSave} disabled={submitting}>
                  {submitting ? t('intern.settings.saving') : t('intern.settings.save')}
                </button>
                <button className="ticket-back-btn intern-detail__btn-sm" onClick={() => setEditing(false)}>
                  {t('intern.card.cancel')}
                </button>
              </div>
            )}
          </div>

          {!editing ? (
            <div className="intern-detail__info-grid">
              <InfoField label={t('intern.card.fieldEmail')} value={intern.userId.email} />
              <InfoField label={t('intern.card.fieldPhone')} value={intern.userId.phone || '—'} />
              <InfoField label={t('intern.detail.mission')} value={intern.poste} />
              <InfoField label={t('intern.form.department')} value={intern.departement || '—'} />
              <InfoField label={t('intern.detail.startDate')} value={formatDate(intern.dateDebut)} />
              <InfoField label={t('intern.detail.endDate')} value={formatDate(intern.dateFin)} />
              <InfoField label={t('intern.card.fieldTutor')} value={intern.tuteur?.name || '—'} />
              <InfoField label={t('intern.card.fieldSchool')} value={intern.ecole || '—'} />
              <InfoField label={t('intern.card.fieldTraining')} value={intern.formation || '—'} />
              <InfoField
                label={t('intern.form.presenceDays')}
                value={
                  intern.joursPresence?.length
                    ? intern.joursPresence
                        .map((j) =>
                          INTERN_DAY_LABEL_KEYS[j]
                            ? t(INTERN_DAY_LABEL_KEYS[j])
                            : j.charAt(0).toUpperCase() + j.slice(1),
                        )
                        .join(', ')
                    : '—'
                }
              />
              <InfoField label={t('intern.detail.status')} value={t(statusCfg.labelKey)} color={statusCfg.color} />
              <InfoField label={t('intern.detail.createdBy')} value={intern.createdBy?.name || '—'} />
              <InfoField
                label={t('intern.detail.daysRemaining')}
                value={
                  stats.daysRemaining > 0
                    ? t('intern.detail.daysCount', { count: stats.daysRemaining })
                    : t('intern.status.finished')
                }
                color={
                  stats.daysRemaining <= 7
                    ? 'var(--critical)'
                    : stats.daysRemaining <= 30
                      ? 'var(--warning)'
                      : undefined
                }
              />
            </div>
          ) : (
            <div className="ticket-form">
              <div className="ticket-form-row">
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-fieldType`}>{t('intern.card.fieldType')}</label>
                  <select
                    id={`${fieldId}-fieldType`}
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as 'STAGIAIRE' | 'ALTERNANT' })}
                    className="intern-detail__select"
                  >
                    <option value="STAGIAIRE">{t('intern.type.intern')}</option>
                    <option value="ALTERNANT">{t('intern.type.apprentice')}</option>
                  </select>
                </div>
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-mission`}>{t('intern.detail.mission')}</label>
                  <input
                    id={`${fieldId}-mission`}
                    value={form.poste}
                    onChange={(e) => setForm({ ...form, poste: e.target.value })}
                  />
                </div>
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-department`}>{t('intern.form.department')}</label>
                  <input
                    id={`${fieldId}-department`}
                    value={form.departement}
                    onChange={(e) => setForm({ ...form, departement: e.target.value })}
                  />
                </div>
              </div>
              <div className="ticket-form-row">
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-startDate`}>{t('intern.detail.startDate')}</label>
                  <input
                    id={`${fieldId}-startDate`}
                    type="date"
                    value={form.dateDebut}
                    onChange={(e) => setForm({ ...form, dateDebut: e.target.value })}
                  />
                </div>
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-endDate`}>{t('intern.detail.endDate')}</label>
                  <input
                    id={`${fieldId}-endDate`}
                    type="date"
                    value={form.dateFin}
                    onChange={(e) => setForm({ ...form, dateFin: e.target.value })}
                  />
                </div>
              </div>
              <div className="ticket-form-row">
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-fieldTutor`}>{t('intern.card.fieldTutor')}</label>
                  <select
                    id={`${fieldId}-fieldTutor`}
                    value={form.tuteur}
                    onChange={(e) => setForm({ ...form, tuteur: e.target.value })}
                  >
                    <option value="">{t('intern.detail.noTutor')}</option>
                    {admins.map((a) => (
                      <option key={a._id} value={a._id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-status`}>{t('intern.detail.status')}</label>
                  <select
                    id={`${fieldId}-status`}
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="ACTIF">{t('intern.status.active')}</option>
                    <option value="TERMINE">{t('intern.status.finished')}</option>
                    <option value="ANNULE">{t('intern.status.cancelled')}</option>
                  </select>
                </div>
              </div>
              <div className="ticket-form-row">
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-school`}>{t('intern.form.school')}</label>
                  <input
                    id={`${fieldId}-school`}
                    value={form.ecole}
                    onChange={(e) => setForm({ ...form, ecole: e.target.value })}
                  />
                </div>
                <div className="ticket-form-field">
                  <label htmlFor={`${fieldId}-fieldTraining`}>{t('intern.card.fieldTraining')}</label>
                  <input
                    id={`${fieldId}-fieldTraining`}
                    value={form.formation}
                    onChange={(e) => setForm({ ...form, formation: e.target.value })}
                  />
                </div>
              </div>
              <div className="ticket-form-field">
                <label htmlFor={`${fieldId}-internalNotes`}>{t('intern.form.internalNotes')}</label>
                <textarea
                  id={`${fieldId}-internalNotes`}
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="ticket-form-field">
                <span id={`${fieldId}-presenceDays`} className="intern-detail__presence-label">
                  {t('intern.form.presenceDays')}
                </span>
                <div role="group" aria-labelledby={`${fieldId}-presenceDays`} className="intern-detail__presence-group">
                  {INTERN_DAYS.map((jour) => {
                    const checked = form.joursPresence.includes(jour)
                    return (
                      <button
                        type="button"
                        key={jour}
                        aria-pressed={checked}
                        onClick={() => {
                          const next = checked
                            ? form.joursPresence.filter((j) => j !== jour)
                            : [...form.joursPresence, jour]
                          setForm({ ...form, joursPresence: next })
                        }}
                        className="intern-detail__day"
                        style={{
                          background: checked
                            ? 'color-mix(in srgb, var(--primary) 15%, transparent)'
                            : 'color-mix(in srgb, var(--text-primary) 4%, transparent)',
                          border: `1px solid ${checked ? 'var(--primary)' : 'color-mix(in srgb, var(--text-primary) 10%, transparent)'}`,
                          color: checked ? 'var(--primary)' : 'var(--text-secondary)',
                        }}
                      >
                        {t(INTERN_DAY_LABEL_KEYS[jour])}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Barre de progression du stage */}
          <div className="intern-detail__progress">
            <div className="intern-detail__progress-head">
              <span className="intern-detail__progress-label">{t('intern.card.progress')}</span>
              <span className="intern-detail__progress-label">{stats.progress}%</span>
            </div>
            <div className="intern-detail__progress-track">
              <div
                className="intern-detail__progress-bar"
                style={{
                  width: `${stats.progress}%`,
                  background:
                    stats.progress >= 90
                      ? 'var(--critical)'
                      : stats.progress >= 70
                        ? 'var(--warning)'
                        : 'var(--primary)',
                }}
              />
            </div>
            <div className="intern-detail__progress-dates">
              <span className="intern-detail__muted-xs">{formatDate(intern.dateDebut)}</span>
              <span className="intern-detail__muted-xs">{formatDate(intern.dateFin)}</span>
            </div>
          </div>

          {/* Notes internes */}
          {intern.notes && !editing && (
            <div className="intern-detail__notes">
              <span className="intern-detail__eyebrow">{t('intern.form.internalNotes')}</span>
              <p className="intern-detail__notes-text">{intern.notes}</p>
            </div>
          )}

          {/* Compte Nextcloud */}
          {!editing && intern.nextcloudUsername && (
            <div className="intern-detail__nextcloud">
              <div className="intern-detail__nc-head">
                <span className="intern-detail__eyebrow">{t('intern.detail.nextcloudAccount')}</span>
                <a
                  href="https://cloud.susanoo.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="intern-detail__nc-link"
                >
                  {t('intern.detail.openNextcloud')}
                  <NewTabHint />
                </a>
              </div>
              <div className="intern-detail__nc-grid">
                <div>
                  <span className="intern-detail__field-label">{t('intern.detail.username')}</span>
                  <code className="intern-detail__code">{intern.nextcloudUsername}</code>
                </div>
                {intern.nextcloudPassword && (
                  <div>
                    <span className="intern-detail__field-label">{t('intern.detail.initialPassword')}</span>
                    <code className="intern-detail__code">{intern.nextcloudPassword}</code>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Conventions de stage */}
      <div className="portal-card intern-detail__card">
        <div className="intern-detail__card-body">
          <div className="intern-detail__section-head intern-detail__section-head--tight">
            <h3 className="intern-detail__title intern-detail__title--warning">
              {t('intern.detail.agreementsTitle')}
              {(intern.conventions?.length ?? 0) > 0 && (
                <span className="intern-detail__count">
                  {t('intern.detail.agreementsCount', { count: intern.conventions!.length })}
                </span>
              )}
            </h3>
            <label
              className="intern-detail__upload"
              style={{
                background: conventionUploading
                  ? 'color-mix(in srgb, var(--text-primary) 6%, transparent)'
                  : 'color-mix(in srgb, var(--primary) 15%, transparent)',
                color: conventionUploading ? 'var(--text-muted)' : 'var(--primary)',
                cursor: conventionUploading ? 'not-allowed' : 'pointer',
              }}
            >
              {conventionUploading ? t('intern.card.sending') : t('intern.detail.addAgreement')}
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="intern-detail__file-input"
                onChange={handleConventionUpload}
                disabled={conventionUploading}
              />
            </label>
          </div>

          {(intern.conventions?.length ?? 0) === 0 ? (
            <p className="intern-detail__empty">{t('intern.detail.noAgreement')}</p>
          ) : (
            <div className="intern-detail__conv-list">
              {intern.conventions!.map((conv) => (
                <div key={conv.filename} className="intern-detail__conv">
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--warning)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="intern-detail__conv-icon"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <div className="intern-detail__conv-body">
                    <div className="intern-detail__conv-name">{conv.originalName}</div>
                    <div className="intern-detail__conv-meta">
                      {formatFileSize(conv.size)} — {formatDate(conv.uploadedAt)}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setPreviewUrl({
                        url: `/api/admin/interns/conventions/files/${conv.filename}`,
                        name: conv.originalName,
                      })
                    }
                    className="intern-detail__conv-btn intern-detail__conv-btn--view"
                  >
                    {t('intern.detail.view')}
                  </button>
                  <a
                    href={`/api/admin/interns/conventions/files/${conv.filename}`}
                    download={conv.originalName}
                    className="intern-detail__conv-btn intern-detail__conv-btn--download"
                  >
                    {t('intern.detail.download')}
                  </a>
                  {isSuperAdmin && (
                    <button
                      onClick={() => handleConventionDelete(conv.filename, conv.originalName)}
                      className="intern-detail__conv-delete"
                    >
                      {t('intern.card.delete')}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rapports d'activite */}
      <div className="intern-detail__reports-head">
        <h3 className="intern-detail__title intern-detail__title--default">
          {t('intern.detail.reportsTitle', { count: reports.length })}
        </h3>
        <div className="intern-detail__view-toggle">
          {(['cards', 'liste'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setReportView(v)}
              className="intern-detail__view-btn"
              style={{
                background:
                  reportView === v ? 'var(--primary)' : 'color-mix(in srgb, var(--text-primary) 6%, transparent)',
                color: reportView === v ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {v === 'cards' ? t('intern.detail.viewCards') : t('intern.reports.viewList')}
            </button>
          ))}
        </div>
      </div>

      {reports.length === 0 ? (
        <p className="intern-detail__no-reports">{t('intern.detail.noReports')}</p>
      ) : reportView === 'liste' ? (
        /* ── VUE LISTE (tableau) ── */
        <div className="intern-detail__table-wrap">
          <table className="intern-detail__table">
            <caption className="sr-only">{t('intern.detail.reportsTitle', { count: reports.length })}</caption>
            <thead>
              <tr className="intern-detail__thead-row">
                {[
                  t('intern.dash.logDate'),
                  t('intern.detail.status'),
                  t('intern.detail.colTasks'),
                  t('intern.detail.colFiles'),
                  t('intern.report.summary'),
                  t('intern.detail.colActions'),
                ].map((h) => (
                  <th scope="col" key={h} className="intern-detail__th">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => {
                const sCfg = REPORT_STATUS_CONFIG[report.status]
                return (
                  <tr
                    key={report._id}
                    className="intern-detail__row"
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = 'color-mix(in srgb, var(--text-primary) 3%, transparent)')
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="intern-detail__td intern-detail__td--date">{formatDate(report.date)}</td>
                    <td className="intern-detail__td">
                      <span
                        className="intern-detail__badge"
                        style={{
                          background: `color-mix(in srgb, ${sCfg.color} 13.3%, transparent)`,
                          color: sCfg.color,
                        }}
                      >
                        {t(sCfg.labelKey)}
                      </span>
                    </td>
                    <td className="intern-detail__td intern-detail__td--muted">{report.taches.length}</td>
                    <td className="intern-detail__td intern-detail__td--muted">{report.attachments.length}</td>
                    <td className="intern-detail__td intern-detail__td--summary">
                      {report.contenu.length > 80 ? report.contenu.slice(0, 80) + '...' : report.contenu}
                    </td>
                    <td className="intern-detail__td">
                      <div className="intern-detail__row-actions">
                        <button
                          onClick={() => setExpandedReport(expandedReport === report._id ? null : report._id)}
                          className="intern-detail__mini-btn intern-detail__mini-btn--primary"
                        >
                          {expandedReport === report._id ? t('intern.comment.close') : t('intern.detail.view')}
                        </button>
                        {isSuperAdmin && report.status === 'SOUMIS' && (
                          <button
                            onClick={() => handleValidateReport(report._id, 'VALIDE')}
                            className="intern-detail__mini-btn intern-detail__mini-btn--good"
                          >
                            {t('intern.report.validate')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Detail expanded en dessous du tableau */}
          {expandedReport &&
            (() => {
              const report = reports.find((r) => r._id === expandedReport)
              if (!report) return null
              const sCfg = REPORT_STATUS_CONFIG[report.status]
              return (
                <div className="portal-card intern-detail__expanded" style={{ borderLeft: `3px solid ${sCfg.color}` }}>
                  <div className="intern-detail__expanded-body">
                    <div className="intern-detail__expanded-head">
                      <span className="intern-detail__strong">{formatDate(report.date)}</span>
                      <span
                        className="intern-detail__badge"
                        style={{
                          background: `color-mix(in srgb, ${sCfg.color} 13.3%, transparent)`,
                          color: sCfg.color,
                        }}
                      >
                        {t(sCfg.labelKey)}
                      </span>
                    </div>
                    <p className="intern-detail__content">{report.contenu}</p>
                    {report.taches.length > 0 && (
                      <ul className="intern-detail__tasks">
                        {report.taches.map((task, i) => (
                          <li key={i} className="intern-detail__task">
                            {task}
                          </li>
                        ))}
                      </ul>
                    )}
                    {report.attachments.length > 0 && (
                      <div className="intern-detail__files">
                        {report.attachments.map((f, i) => (
                          <button
                            key={i}
                            onClick={() =>
                              setPreviewUrl({
                                url: `/api/admin/interns/reports/files/${f.filename}`,
                                name: f.originalName,
                              })
                            }
                            className="intern-detail__file-btn"
                          >
                            {f.originalName} <span className="intern-detail__muted-xs">({formatFileSize(f.size)})</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {report.commentaireAdmin && (
                      <div className="intern-detail__comment">
                        <span className="intern-detail__eyebrow">{t('intern.report.adminComment')}</span>
                        <p className="intern-detail__comment-text">{report.commentaireAdmin}</p>
                      </div>
                    )}
                    {report.status === 'VALIDE' && report.validePar && (
                      <div className="intern-detail__validated">
                        {report.valideAt
                          ? t('intern.report.validatedByOn', {
                              name: report.validePar.name,
                              date: formatDateTime(report.valideAt),
                            })
                          : t('intern.report.validatedBy', { name: report.validePar.name })}
                      </div>
                    )}
                  </div>
                </div>
              )
            })()}
        </div>
      ) : (
        /* ── VUE CARDS (existante) ── */
        <div className="ticket-list">
          {reports.map((report) => {
            const expanded = expandedReport === report._id
            const sCfg = REPORT_STATUS_CONFIG[report.status]
            return (
              <div key={report._id} className="ticket-card" style={{ borderLeft: `3px solid ${sCfg.color}` }}>
                <button
                  type="button"
                  className="ticket-card-header intern-detail__report-toggle"
                  aria-expanded={expanded}
                  onClick={() => setExpandedReport(expanded ? null : report._id)}
                >
                  <span className="intern-detail__report-main">
                    <span className="intern-detail__strong">{formatDate(report.date)}</span>
                    {report.taches.length > 0 && (
                      <span className="intern-detail__task-count">
                        {t('intern.reports.taskCount', { count: report.taches.length })}
                      </span>
                    )}
                  </span>
                  <span className="intern-detail__report-meta">
                    {report.attachments.length > 0 && (
                      <span className="intern-detail__muted-sm">
                        {t('intern.detail.fileCount', { count: report.attachments.length })}
                      </span>
                    )}
                    <span
                      className="intern-detail__badge"
                      style={{
                        background: `color-mix(in srgb, ${sCfg.color} 13.3%, transparent)`,
                        color: sCfg.color,
                      }}
                    >
                      {t(sCfg.labelKey)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="intern-detail__chevron"
                      style={{ transform: expanded ? 'rotate(180deg)' : 'none' }}
                    >
                      &#9660;
                    </span>
                  </span>
                </button>
                {expanded && (
                  <div className="intern-detail__report-body">
                    <div className="intern-detail__block">
                      <span className="intern-detail__muted-xs">{t('intern.report.summary')}</span>
                      <p className="intern-detail__summary-text">{report.contenu}</p>
                    </div>
                    {report.taches.length > 0 && (
                      <div className="intern-detail__block">
                        <span className="intern-detail__muted-xs">{t('intern.report.tasksDone')}</span>
                        <ul className="intern-detail__tasks-cards">
                          {report.taches.map((task, i) => (
                            <li key={i} className="intern-detail__task">
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {report.attachments.length > 0 && (
                      <div className="intern-detail__block">
                        <span className="intern-detail__muted-xs">{t('intern.report.attachments')}</span>
                        <div className="intern-detail__files-cards">
                          {report.attachments.map((f, i) => (
                            <button
                              key={i}
                              onClick={() =>
                                setPreviewUrl({
                                  url: `/api/admin/interns/reports/files/${f.filename}`,
                                  name: f.originalName,
                                })
                              }
                              className="intern-detail__file-btn intern-detail__file-btn--icon"
                            >
                              {isImage(f.mimetype) ? '~img' : '~doc'} {f.originalName}
                              <span className="intern-detail__muted-xs">({formatFileSize(f.size)})</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {report.commentaireAdmin && (
                      <div className="intern-detail__comment">
                        <span className="intern-detail__eyebrow">{t('intern.report.adminComment')}</span>
                        <p className="intern-detail__comment-text">{report.commentaireAdmin}</p>
                      </div>
                    )}
                    {report.status === 'VALIDE' && report.validePar && (
                      <div className="intern-detail__validated intern-detail__validated--spaced">
                        {report.valideAt
                          ? t('intern.report.validatedByOn', {
                              name: report.validePar.name,
                              date: formatDateTime(report.valideAt),
                            })
                          : t('intern.report.validatedBy', { name: report.validePar.name })}
                      </div>
                    )}
                    {isSuperAdmin && (
                      <div className="intern-detail__report-actions">
                        {report.status === 'SOUMIS' && (
                          <button
                            className="ticket-new-btn intern-detail__btn-sm"
                            onClick={() => handleValidateReport(report._id, 'VALIDE')}
                          >
                            {t('intern.report.validate')}
                          </button>
                        )}
                        <button
                          className="ticket-back-btn intern-detail__btn-sm"
                          onClick={() => {
                            setCommentModal({ reportId: report._id, status: report.status })
                            setCommentText(report.commentaireAdmin || '')
                          }}
                        >
                          {t('intern.report.comment')}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

const StatCard = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <div className="ticket-stat-card intern-detail__stat">
    <span className="intern-detail__stat-value" style={{ color }}>
      {value}
    </span>
    <span className="intern-detail__stat-label">{label}</span>
  </div>
)

const InfoField = ({ label, value, color }: { label: string; value: string; color?: string }) => (
  <div>
    <span className="intern-detail__field-label">{label}</span>
    <span className="intern-detail__field-value" style={{ color: color || 'var(--text-primary)' }}>
      {value}
    </span>
  </div>
)

export default InternDetail
