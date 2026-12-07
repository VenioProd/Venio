import PageHeader from '../../components/admin/ui/PageHeader'
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { ApiError, apiDownload, apiFetch, apiUpload } from '../../lib/api'
import { Plus, Check, X, Trash2, Calendar, User, ChevronDown, ChevronUp, Paperclip, MessageSquare } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { confirmDialog } from '../../components/ui/dialogs'
import Modal from '../../components/ui/Modal'
import AccessibleMedia from '../../components/ui/AccessibleMedia'
import { findCaptionsSibling } from '../../lib/webvtt'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import BulkActionBar, { type BulkAction } from '../../components/admin/ui/BulkActionBar'
import QuickSelect from '../../components/admin/ui/QuickSelect'
import { RowCheckbox } from '../../components/admin/ui/RowCheckbox'
import { useBulkRunner, type BulkResult } from '../../components/admin/ui/useBulkRunner'
import { useMultiSelect } from '../../components/admin/ui/useMultiSelect'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'
import './DecisionsList.css'

type DecisionStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'IMPROVEMENT'
type DecisionCategory = 'BUDGET' | 'EMBAUCHE' | 'PROJET' | 'PARTENARIAT' | 'AUTRE'
type DecisionPriority = 'BASSE' | 'NORMALE' | 'HAUTE' | 'URGENTE'

interface UserRef {
  _id: string
  name?: string
  email?: string
  avatarUrl?: string
}

interface DecisionAttachment {
  originalName: string
  mimeType: string
  size: number
}

interface Decision {
  _id: string
  title: string
  description: string
  category: DecisionCategory
  priority: DecisionPriority
  status: DecisionStatus
  submittedBy: UserRef | string
  submittedByName: string
  decidedBy?: string | UserRef
  decidedByName?: string
  decisionComment?: string
  decidedAt?: string
  context?: string
  options?: string[]
  recommendation?: string
  deadline?: string
  attachments?: DecisionAttachment[]
  recipients?: UserRef[]
  createdAt: string
  updatedAt: string
}

function formatFileSize(bytes: number): string {
  if (!bytes) return ''
  const units = [
    translate('adminOps.decisions.unitByte'),
    translate('adminOps.decisions.unitKb'),
    translate('adminOps.decisions.unitMb'),
  ]
  let size = bytes,
    i = 0
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024
    i++
  }
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

interface FilePreview {
  objectUrl: string
  name: string
  mimeType: string
  /** Sous-titres WebVTT joints à la décision sous le même nom (« video.vtt »). */
  captions?: string | null
}

async function fetchDecisionBlob(
  decisionId: string,
  index: number,
): Promise<{ blob: Blob; error?: never } | { error: string; blob?: never }> {
  try {
    const { blob } = await apiDownload(`/api/admin/decisions/${decisionId}/attachments/${index}/download`)
    return { blob }
  } catch (err) {
    if (err instanceof ApiError)
      return { error: err.message || translate('adminOps.decisions.errorStatus', { status: err.status }) }
    return { error: translate('adminOps.decisions.downloadError') }
  }
}

function forceDownload(objectUrl: string, name: string) {
  const a = document.createElement('a')
  a.href = objectUrl
  a.download = name
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

function FilePreviewModal({ preview, onClose }: { preview: FilePreview; onClose: () => void }) {
  const { t } = useI18n()
  const isImage = preview.mimeType?.startsWith('image/')
  const isPdf = preview.mimeType === 'application/pdf'
  const isVideo = preview.mimeType?.startsWith('video/')
  const isAudio = preview.mimeType?.startsWith('audio/')

  // Modal fournit rôle, titre relié, Échap, piège et restitution du focus (A11Y-03, A11Y-08).
  return (
    <Modal
      open
      onClose={onClose}
      title={preview.name}
      size="xl"
      headerActions={
        <button
          type="button"
          onClick={() => forceDownload(preview.objectUrl, preview.name)}
          className="decisions-list__download"
        >
          {t('adminOps.decisions.download')}
        </button>
      }
    >
      <div className="decisions-list__preview-body">
        {isImage && <img src={preview.objectUrl} alt={preview.name} className="decisions-list__preview-img" />}
        {isPdf && <iframe src={preview.objectUrl} title={preview.name} className="decisions-list__preview-frame" />}
        {(isVideo || isAudio) && (
          <AccessibleMedia
            kind={isVideo ? 'video' : 'audio'}
            src={preview.objectUrl}
            title={preview.name}
            captions={preview.captions}
            className="decisions-list__preview-video"
          />
        )}
        {!isImage && !isPdf && !isVideo && !isAudio && (
          <div className="decisions-list__preview-fallback">
            <Paperclip size={48} className="decisions-list__preview-icon" />
            <p className="decisions-list__preview-name">{preview.name}</p>
            <button
              type="button"
              onClick={() => forceDownload(preview.objectUrl, preview.name)}
              className="decisions-list__preview-download"
            >
              {t('adminOps.decisions.download')}
            </button>
          </div>
        )}
      </div>
    </Modal>
  )
}

const PRIORITY_COLORS: Record<DecisionPriority, string> = {
  BASSE: 'var(--text-muted)',
  NORMALE: 'var(--primary)',
  HAUTE: 'var(--warning)',
  URGENTE: 'var(--critical)',
}

const CATEGORIES: DecisionCategory[] = ['BUDGET', 'EMBAUCHE', 'PROJET', 'PARTENARIAT', 'AUTRE']
const PRIORITIES: DecisionPriority[] = ['BASSE', 'NORMALE', 'HAUTE', 'URGENTE']

const STATUS_META: Record<
  Exclude<DecisionStatus, 'PENDING'>,
  { label: MessageKey; color: string; background: string }
> = {
  APPROVED: {
    label: 'adminOps.decisions.statusApproved',
    color: 'var(--good)',
    background: 'color-mix(in srgb, var(--good) 8%, transparent)',
  },
  REJECTED: {
    label: 'adminOps.decisions.statusRejected',
    color: 'var(--critical)',
    background: 'color-mix(in srgb, var(--critical) 8%, transparent)',
  },
  IMPROVEMENT: {
    label: 'adminOps.decisions.statusImprovement',
    color: 'var(--warning)',
    background: 'color-mix(in srgb, var(--warning) 10%, transparent)',
  },
}

type Tab = 'PENDING' | 'APPROVED' | 'REJECTED' | 'IMPROVEMENT' | 'MINE' | 'ARCHIVED'

const TABS: { key: Tab; label: MessageKey }[] = [
  { key: 'PENDING', label: 'adminOps.decisions.tabPending' },
  { key: 'APPROVED', label: 'adminOps.decisions.tabApproved' },
  { key: 'IMPROVEMENT', label: 'adminOps.decisions.tabImprovement' },
  { key: 'REJECTED', label: 'adminOps.decisions.tabRejected' },
  { key: 'MINE', label: 'adminOps.decisions.tabMine' },
  { key: 'ARCHIVED', label: 'bulk.view.archived' },
]

// Les valeurs (BUDGET, BASSE…) sont envoyées à l'API : seul le libellé affiché est traduit.
const CATEGORY_LABEL_KEYS = {
  BUDGET: 'adminOps.decisions.categoryBudget',
  EMBAUCHE: 'adminOps.decisions.categoryHiring',
  PROJET: 'adminOps.decisions.categoryProject',
  PARTENARIAT: 'adminOps.decisions.categoryPartnership',
  AUTRE: 'adminOps.decisions.categoryOther',
} as const satisfies Record<DecisionCategory, MessageKey>

const PRIORITY_LABEL_KEYS = {
  BASSE: 'adminOps.decisions.priorityLow',
  NORMALE: 'adminOps.decisions.priorityNormal',
  HAUTE: 'adminOps.decisions.priorityHigh',
  URGENTE: 'adminOps.decisions.priorityUrgent',
} as const satisfies Record<DecisionPriority, MessageKey>

function getSubmitterId(d: Decision): string {
  return typeof d.submittedBy === 'string' ? d.submittedBy : d.submittedBy?._id || ''
}

export default function DecisionsList() {
  const { t } = useI18n()
  const { user } = useAuth()
  const { showToast } = useToast()
  const isSuperAdmin = ['SUPER_ADMIN', 'PDG'].includes(user?.role || '')
  const currentUserId = user?._id || ''

  const [tab, setTab] = useState<Tab>('PENDING')
  const [decisions, setDecisions] = useState<Decision[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [actingId, setActingId] = useState<string | null>(null)
  const [savingCommentId, setSavingCommentId] = useState<string | null>(null)
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({})
  const [showCreate, setShowCreate] = useState(false)
  const [preview, setPreview] = useState<FilePreview | null>(null)
  const previewUrlRef = useRef<string | null>(null)

  const openPreview = async (
    decisionId: string,
    index: number,
    name: string,
    mimeType: string,
    attachments: { originalName: string }[] = [],
  ) => {
    const result = await fetchDecisionBlob(decisionId, index)
    if (result.error || !result.blob) {
      showToast(result.error ?? t('common.error'), 'error')
      return
    }
    // Vidéo ou audio : sous-titres WebVTT joints sous le même nom, s'il y en a.
    let captions: string | null = null
    const captionsIndex =
      /^(video|audio)\//.test(mimeType) && attachments[index]
        ? findCaptionsSibling(attachments[index], attachments)
        : -1
    if (captionsIndex >= 0) {
      const vtt = await fetchDecisionBlob(decisionId, captionsIndex)
      captions = vtt.blob ? await vtt.blob.text() : null
    }
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    const url = URL.createObjectURL(result.blob)
    previewUrlRef.current = url
    setPreview({ objectUrl: url, name, mimeType, captions })
  }

  const closePreview = () => {
    setPreview(null)
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
  }

  const loadDecisions = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (tab === 'MINE') {
        params.set('mine', 'true')
      } else if (tab === 'ARCHIVED') {
        params.set('archived', 'true')
      } else {
        params.set('status', tab)
      }
      const data = await apiFetch<{ decisions: Decision[] }>(`/api/admin/decisions?${params.toString()}`)
      const nextDecisions = data.decisions || []
      setDecisions(nextDecisions)
      setCommentDrafts((prev) =>
        nextDecisions.reduce<Record<string, string>>((acc, decision) => {
          acc[decision._id] = prev[decision._id] ?? decision.decisionComment ?? ''
          return acc
        }, {}),
      )
    } catch (err) {
      setError((err as Error).message || translate('adminOps.decisions.loadError'))
    } finally {
      setLoading(false)
    }
  }, [tab])

  useEffect(() => {
    loadDecisions()
  }, [loadDecisions])

  // Sélection groupée : seules les décisions que l'on peut supprimer (auteur ou SUPER_ADMIN) sont cochables.
  const canBulk = useCallback(
    (d: Decision) => user?.role === 'SUPER_ADMIN' || (!!currentUserId && getSubmitterId(d) === currentUserId),
    [user?.role, currentUserId],
  )
  const selectable = useMemo(() => decisions.filter(canBulk), [decisions, canBulk])
  const select = useMultiSelect(selectable, (d) => d._id)
  const { deselect } = select
  const handleBulkDone = useCallback(
    async (result: BulkResult) => {
      deselect(result.succeeded)
      await loadDecisions()
    },
    [deselect, loadDecisions],
  )
  const bulk = useBulkRunner({ endpoint: '/api/admin/decisions/bulk', onDone: handleBulkDone })
  const bulkIds = useMemo(() => [...select.selected], [select.selected])
  const quickFilters = useMemo(() => {
    const limit = Date.now() - 30 * 24 * 60 * 60 * 1000
    return [
      {
        id: 'decided',
        label: t('bulk.quick.decided'),
        ids: selectable.filter((d) => d.status !== 'PENDING').map((d) => d._id),
      },
      {
        id: 'older30',
        label: t('bulk.quick.older30'),
        ids: selectable.filter((d) => new Date(d.createdAt).getTime() < limit).map((d) => d._id),
      },
    ]
  }, [selectable, t])
  const bulkActions: BulkAction[] = [
    tab === 'ARCHIVED'
      ? { id: 'unarchive', label: t('bulk.action.unarchive'), onSelect: () => bulk.run(bulkIds, 'unarchive') }
      : { id: 'archive', label: t('bulk.action.archive'), onSelect: () => bulk.run(bulkIds, 'archive') },
    { id: 'delete', label: t('bulk.action.delete'), danger: true, onSelect: () => bulk.run(bulkIds, 'delete') },
  ]

  const handleApprove = async (id: string) => {
    setActingId(id)
    try {
      const comment = (commentDrafts[id] || '').trim()
      await apiFetch(`/api/admin/decisions/${id}/approve`, {
        method: 'POST',
        body: JSON.stringify(comment ? { comment } : {}),
      })
      await loadDecisions()
    } catch (err) {
      showToast((err as Error).message || t('common.error'), 'error')
    } finally {
      setActingId(null)
    }
  }

  const handleImprove = async (id: string) => {
    setActingId(id)
    try {
      const comment = (commentDrafts[id] || '').trim()
      await apiFetch(`/api/admin/decisions/${id}/improve`, {
        method: 'POST',
        body: JSON.stringify(comment ? { comment } : {}),
      })
      await loadDecisions()
    } catch (err) {
      showToast((err as Error).message || t('common.error'), 'error')
    } finally {
      setActingId(null)
    }
  }

  const handleReject = async (id: string) => {
    setActingId(id)
    try {
      const comment = (commentDrafts[id] || '').trim()
      await apiFetch(`/api/admin/decisions/${id}/reject`, {
        method: 'POST',
        body: JSON.stringify(comment ? { comment } : {}),
      })
      await loadDecisions()
    } catch (err) {
      showToast((err as Error).message || t('common.error'), 'error')
    } finally {
      setActingId(null)
    }
  }

  const handleSaveComment = async (id: string) => {
    setSavingCommentId(id)
    try {
      const comment = (commentDrafts[id] || '').trim()
      const data = await apiFetch<{ decision: Decision }>(`/api/admin/decisions/${id}/comment`, {
        method: 'PATCH',
        body: JSON.stringify({ comment }),
      })
      setDecisions((prev) => prev.map((decision) => (decision._id === id ? data.decision : decision)))
      setCommentDrafts((prev) => ({ ...prev, [id]: data.decision.decisionComment || '' }))
      showToast(t('adminOps.decisions.commentSaved'), 'success')
    } catch (err) {
      showToast((err as Error).message || t('common.error'), 'error')
    } finally {
      setSavingCommentId(null)
    }
  }

  const handleDelete = async (id: string) => {
    const confirmed = await confirmDialog({
      title: t('adminOps.decisions.deleteTitle'),
      message: t('adminOps.decisions.confirmDelete'),
      confirmLabel: t('adminOps.decisions.deleteAction'),
      variant: 'danger',
    })
    if (!confirmed) return
    setActingId(id)
    try {
      await apiFetch(`/api/admin/decisions/${id}`, { method: 'DELETE' })
      await loadDecisions()
    } catch (err) {
      showToast((err as Error).message || t('common.error'), 'error')
    } finally {
      setActingId(null)
    }
  }

  return (
    <div className="portal-container pilotage-page decisions-page">
      <PageHeader
        eyebrow={t('adminOps.pilotage.zone.overview')}
        title={t('adminOps.decisions.title')}
        subtitle={t('adminOps.decisions.subtitle')}
        actions={
          <div className="admin-quick-actions">
            <button type="button" className="portal-button" onClick={() => setShowCreate(true)}>
              <Plus size={14} className="decisions-list__icon-lead" />
              {t('adminOps.decisions.newDecision')}
            </button>
          </div>
        }
      />

      {/* Onglets */}
      <div className="decisions-list__tabs">
        {TABS.map((tabDef) => (
          <button
            key={tabDef.key}
            type="button"
            className={`${tab === tabDef.key ? 'portal-button' : 'portal-button secondary'} decisions-list__tab`}
            onClick={() => setTab(tabDef.key)}
          >
            {t(tabDef.label)}
          </button>
        ))}
      </div>

      {!loading && !error && <QuickSelect select={select} filters={quickFilters} total={selectable.length} />}

      {loading ? (
        <p className="decisions-list__muted">{t('adminOps.decisions.loading')}</p>
      ) : error ? (
        <p className="decisions-list__error">{error}</p>
      ) : decisions.length === 0 ? (
        <div className="admin-stat-card decisions-list__empty">
          <p className="decisions-list__empty-text">{t('adminOps.decisions.empty')}</p>
        </div>
      ) : (
        <div className="decisions-list__list">
          {decisions.map((d) => {
            const expanded = expandedId === d._id
            const submitterId = getSubmitterId(d)
            const isOwner = submitterId && currentUserId && submitterId === currentUserId
            const deadlineDate = d.deadline ? new Date(d.deadline) : null
            const overdue = deadlineDate && deadlineDate < new Date() && d.status === 'PENDING'
            return (
              <div key={d._id} className="decision-card">
                <div className="decision-card-layout">
                  {canBulk(d) && <RowCheckbox id={d._id} name={d.title} select={select} />}
                  <span
                    title={d.priority in PRIORITY_LABEL_KEYS ? t(PRIORITY_LABEL_KEYS[d.priority]) : d.priority}
                    className="decisions-list__priority-dot"
                    style={{ background: PRIORITY_COLORS[d.priority] }}
                  />
                  <div className="decisions-list__body">
                    <div className="decisions-list__head">
                      <strong className="decisions-list__title">{d.title}</strong>
                      <span className="admin-badge">
                        {d.category in CATEGORY_LABEL_KEYS ? t(CATEGORY_LABEL_KEYS[d.category]) : d.category}
                      </span>
                    </div>
                    <p className="decisions-list__desc">
                      {!expanded && d.description.length > 200 ? d.description.slice(0, 200) + '…' : d.description}
                    </p>
                    <div className="decisions-list__meta">
                      <span className="decisions-list__meta-item">
                        <User size={11} /> {d.submittedByName}
                      </span>
                      <span>{formatDate(d.createdAt)}</span>
                      {deadlineDate && (
                        <span
                          className="decisions-list__meta-item"
                          style={{ color: overdue ? 'var(--critical)' : undefined }}
                        >
                          <Calendar size={11} />
                          {t('adminOps.decisions.deadline', { date: formatDate(deadlineDate) })}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setExpandedId(expanded ? null : d._id)}
                        className="decisions-list__toggle"
                      >
                        {expanded ? (
                          <>
                            <ChevronUp size={12} /> {t('adminOps.decisions.collapse')}
                          </>
                        ) : (
                          <>
                            <ChevronDown size={12} /> {t('adminOps.decisions.details')}
                          </>
                        )}
                      </button>
                    </div>

                    {expanded && (
                      <div className="decisions-list__details">
                        {d.context && (
                          <div>
                            <div className="decisions-list__label">{t('adminOps.decisions.contextLabel')}</div>
                            <div className="decisions-list__muted">{d.context}</div>
                          </div>
                        )}
                        {d.options && d.options.length > 0 && (
                          <div>
                            <div className="decisions-list__label">{t('adminOps.decisions.optionsLabel')}</div>
                            <ul className="decisions-list__options">
                              {d.options.map((opt, i) => (
                                <li key={i}>{opt}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {d.recommendation && (
                          <div>
                            <div className="decisions-list__label">{t('adminOps.decisions.recommendationLabel')}</div>
                            <div className="decisions-list__muted">{d.recommendation}</div>
                          </div>
                        )}
                        {/* Destinataires */}
                        {d.recipients && d.recipients.length > 0 && (
                          <div>
                            <div className="decisions-list__label">{t('adminOps.decisions.recipientsLabel')}</div>
                            <div className="decisions-list__chips">
                              {d.recipients.map((r) => (
                                <span key={typeof r === 'string' ? r : r._id} className="decisions-list__recipient">
                                  {typeof r === 'string' ? r : r.name || r.email}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {/* Pièces jointes */}
                        {d.attachments && d.attachments.length > 0 && (
                          <div>
                            <div className="decisions-list__label">
                              <Paperclip size={10} className="decisions-list__icon-lead" />
                              {t('adminOps.decisions.attachmentsLabel')}
                            </div>
                            <div className="decisions-list__attachments">
                              {d.attachments.map((a, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => openPreview(d._id, idx, a.originalName, a.mimeType, d.attachments)}
                                  className="decisions-list__attachment"
                                >
                                  <Paperclip size={12} />
                                  <span className="decisions-list__attachment-name">{a.originalName}</span>
                                  {a.size > 0 && (
                                    <span className="decisions-list__attachment-size">{formatFileSize(a.size)}</span>
                                  )}
                                  <span className="decisions-list__attachment-eye">👁</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {d.status === 'PENDING' && (
                          <div className="decisions-list__comment-box">
                            <div className="decisions-list__label decisions-list__label--loose">
                              {t('adminOps.decisions.decisionCommentLabel')}
                            </div>
                            {isSuperAdmin ? (
                              <>
                                <textarea
                                  className="portal-input"
                                  aria-label={t('adminOps.decisions.decisionCommentLabel')}
                                  value={commentDrafts[d._id] ?? d.decisionComment ?? ''}
                                  onChange={(event) =>
                                    setCommentDrafts((prev) => ({ ...prev, [d._id]: event.target.value }))
                                  }
                                  rows={3}
                                  maxLength={2000}
                                  placeholder={t('adminOps.decisions.commentPlaceholder')}
                                />
                                <div className="decisions-list__comment-footer">
                                  <span className="decisions-list__hint">{t('adminOps.decisions.commentHint')}</span>
                                  <button
                                    type="button"
                                    className="portal-button secondary decisions-list__save"
                                    disabled={savingCommentId === d._id}
                                    onClick={() => handleSaveComment(d._id)}
                                  >
                                    {savingCommentId === d._id
                                      ? t('adminOps.decisions.saving')
                                      : t('adminOps.decisions.save')}
                                  </button>
                                </div>
                              </>
                            ) : d.decisionComment ? (
                              <div className="decisions-list__muted">« {d.decisionComment} »</div>
                            ) : (
                              <div className="decisions-list__muted">{t('adminOps.decisions.noComment')}</div>
                            )}
                          </div>
                        )}
                        {d.status !== 'PENDING' && (
                          <div
                            className="decisions-list__verdict"
                            style={{ background: STATUS_META[d.status].background }}
                          >
                            <div className="decisions-list__label" style={{ color: STATUS_META[d.status].color }}>
                              {t(STATUS_META[d.status].label)}
                            </div>
                            <div className="decisions-list__verdict-text">
                              {t('adminOps.decisions.decidedBy', { name: '\u0000' })
                                .split('\u0000')
                                .flatMap((part, i) =>
                                  i === 0 ? [part] : [<strong key="by">{d.decidedByName || '—'}</strong>, part],
                                )}
                              {d.decidedAt && t('adminOps.decisions.decidedOn', { date: formatDate(d.decidedAt) })}
                            </div>
                            {d.decisionComment && (
                              <div className="decisions-list__verdict-comment">« {d.decisionComment} »</div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="decisions-list__actions">
                    {isSuperAdmin && d.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          className="portal-button decisions-list__action"
                          style={{ background: 'var(--good)', borderColor: 'var(--good)' }}
                          disabled={actingId === d._id}
                          onClick={() => handleApprove(d._id)}
                        >
                          <Check size={12} className="decisions-list__icon-action" />
                          {t('adminOps.decisions.approve')}
                        </button>
                        <button
                          type="button"
                          className="portal-button secondary decisions-list__action"
                          style={{ color: 'var(--warning)', borderColor: 'var(--warning)' }}
                          disabled={actingId === d._id}
                          onClick={() => handleImprove(d._id)}
                        >
                          <MessageSquare size={12} className="decisions-list__icon-action" />
                          {t('adminOps.decisions.statusImprovement')}
                        </button>
                        <button
                          type="button"
                          className="portal-button secondary decisions-list__action"
                          style={{ color: 'var(--critical)', borderColor: 'var(--critical)' }}
                          disabled={actingId === d._id}
                          onClick={() => handleReject(d._id)}
                        >
                          <X size={12} className="decisions-list__icon-action" />
                          {t('adminOps.decisions.reject')}
                        </button>
                      </>
                    )}
                    {isOwner && d.status === 'PENDING' && (
                      <button
                        type="button"
                        className="portal-button secondary decisions-list__action"
                        disabled={actingId === d._id}
                        onClick={() => handleDelete(d._id)}
                      >
                        <Trash2 size={12} className="decisions-list__icon-action" />
                        {t('common.delete')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {showCreate && (
        <CreateDecisionModal
          onClose={() => setShowCreate(false)}
          onCreated={() => {
            setShowCreate(false)
            setTab('PENDING')
            loadDecisions()
          }}
        />
      )}
      {preview && <FilePreviewModal preview={preview} onClose={closePreview} />}
      <BulkActionBar count={select.count} actions={bulkActions} onClear={select.clear} busy={bulk.busy} />
      {bulk.ConfirmDialog}
    </div>
  )
}

// ─── Modale de création ─────────────────────────────────────────────────────

interface CreateModalProps {
  onClose: () => void
  onCreated: () => void
}

function CreateDecisionModal({ onClose, onCreated }: CreateModalProps) {
  const { t } = useI18n()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<DecisionCategory>('AUTRE')
  const [priority, setPriority] = useState<DecisionPriority>('NORMALE')
  const [context, setContext] = useState('')
  const [optionsText, setOptionsText] = useState('')
  const [recommendation, setRecommendation] = useState('')
  const [deadline, setDeadline] = useState('')
  const [fileNames, setFileNames] = useState<string[]>([])
  const [selectedRecipients, setSelectedRecipients] = useState<UserRef[]>([])
  const [allUsers, setAllUsers] = useState<UserRef[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const fieldId = useId()

  useEffect(() => {
    apiFetch<{ users: UserRef[] }>('/api/admin/messaging/users')
      .then((d) => setAllUsers(d.users))
      .catch(() => {})
  }, [])

  const parsedOptions = useMemo(
    () =>
      optionsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 10),
    [optionsText],
  )

  const toggleRecipient = (u: UserRef) => {
    setSelectedRecipients((prev) =>
      prev.some((r) => r._id === u._id) ? prev.filter((r) => r._id !== u._id) : [...prev, u],
    )
  }

  const handleSubmit = async () => {
    if (title.trim().length < 3 || title.trim().length > 200) {
      setErr(t('adminOps.decisions.errTitleLength'))
      return
    }
    if (!description.trim()) {
      setErr(t('adminOps.decisions.errDescriptionRequired'))
      return
    }
    setSubmitting(true)
    setErr(null)
    try {
      const form = new FormData()
      form.append('title', title.trim())
      form.append('description', description.trim())
      form.append('category', category)
      form.append('priority', priority)
      if (context.trim()) form.append('context', context.trim())
      if (parsedOptions.length > 0) form.append('options', JSON.stringify(parsedOptions))
      if (recommendation.trim()) form.append('recommendation', recommendation.trim())
      if (deadline) form.append('deadline', deadline)
      if (selectedRecipients.length > 0) form.append('recipients', JSON.stringify(selectedRecipients.map((r) => r._id)))
      const inputFiles = fileInputRef.current?.files
      if (inputFiles) Array.from(inputFiles).forEach((f) => form.append('files', f))

      await apiUpload('/api/admin/decisions', form)
      onCreated()
    } catch (e2) {
      setErr((e2 as Error).message || t('common.error'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!submitting) onClose()
      }}
      title={t('adminOps.decisions.modalTitle')}
      closeOnBackdrop={false}
      onSubmit={() => void handleSubmit()}
      footer={
        <>
          <button type="button" className="portal-button secondary" onClick={onClose} disabled={submitting}>
            {t('common.cancel')}
          </button>
          <button type="submit" className="portal-button" disabled={submitting}>
            {submitting ? t('adminOps.decisions.sending') : t('adminOps.decisions.submit')}
          </button>
        </>
      }
    >
      <div className="decisions-list__form">
        <div className="dm-field">
          <label className="dm-label" htmlFor={`${fieldId}-title`}>
            {t('adminOps.decisions.titleLabel')}
          </label>
          <input
            id={`${fieldId}-title`}
            className="portal-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            minLength={3}
            maxLength={200}
            placeholder={t('adminOps.decisions.titlePlaceholder')}
          />
        </div>

        <div className="dm-field">
          <label className="dm-label" htmlFor={`${fieldId}-description`}>
            {t('adminOps.decisions.descriptionLabel')}
          </label>
          <textarea
            id={`${fieldId}-description`}
            className="portal-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={3}
            placeholder={t('adminOps.decisions.descriptionPlaceholder')}
          />
        </div>

        <div className="dm-row">
          <div className="dm-field">
            <label className="dm-label" htmlFor={`${fieldId}-category`}>
              {t('adminOps.decisions.categoryLabel')}
            </label>
            <select
              id={`${fieldId}-category`}
              className="portal-input"
              value={category}
              onChange={(e) => setCategory(e.target.value as DecisionCategory)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(CATEGORY_LABEL_KEYS[c])}
                </option>
              ))}
            </select>
          </div>
          <div className="dm-field">
            <label className="dm-label" htmlFor={`${fieldId}-priority`}>
              {t('adminOps.decisions.priorityLabel')}
            </label>
            <select
              id={`${fieldId}-priority`}
              className="portal-input"
              value={priority}
              onChange={(e) => setPriority(e.target.value as DecisionPriority)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {t(PRIORITY_LABEL_KEYS[p])}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="dm-field">
          <label className="dm-label" htmlFor={`${fieldId}-context`}>
            {t('adminOps.decisions.contextLabel')} <small>{t('adminOps.decisions.optional')}</small>
          </label>
          <textarea
            id={`${fieldId}-context`}
            className="portal-input"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={2}
            placeholder={t('adminOps.decisions.contextPlaceholder')}
          />
        </div>

        <div className="dm-field">
          <label className="dm-label" htmlFor={`${fieldId}-options`}>
            {t('adminOps.decisions.optionsLabel')}{' '}
            <small>{t('adminOps.decisions.optionsHint', { count: parsedOptions.length })}</small>
          </label>
          <textarea
            id={`${fieldId}-options`}
            className="portal-input"
            value={optionsText}
            onChange={(e) => setOptionsText(e.target.value)}
            rows={3}
            placeholder={t('adminOps.decisions.optionsPlaceholder')}
          />
        </div>

        <div className="dm-row">
          <div className="dm-field">
            <label className="dm-label" htmlFor={`${fieldId}-recommendation`}>
              {t('adminOps.decisions.recommendationLabel')} <small>{t('adminOps.decisions.optional')}</small>
            </label>
            <textarea
              id={`${fieldId}-recommendation`}
              className="portal-input"
              value={recommendation}
              onChange={(e) => setRecommendation(e.target.value)}
              rows={2}
              placeholder={t('adminOps.decisions.recommendationPlaceholder')}
            />
          </div>
          <div className="dm-field">
            <label className="dm-label" htmlFor={`${fieldId}-deadline`}>
              {t('adminOps.decisions.deadlineLabel')} <small>{t('adminOps.decisions.optional')}</small>
            </label>
            <input
              id={`${fieldId}-deadline`}
              className="portal-input"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>
        </div>

        <div className="dm-field">
          <span className="dm-label" id={`${fieldId}-recipients`}>
            {t('adminOps.decisions.addressTo')} <small>{t('adminOps.decisions.addressToHint')}</small>
          </span>
          <div className="dm-chips" role="group" aria-labelledby={`${fieldId}-recipients`}>
            {allUsers.length === 0 ? (
              <span className="decisions-list__users-loading">{t('adminOps.decisions.loading')}</span>
            ) : (
              allUsers.map((u) => {
                const sel = selectedRecipients.some((r) => r._id === u._id)
                return (
                  <button
                    key={u._id}
                    type="button"
                    aria-pressed={sel}
                    className={`dm-chip${sel ? ' on' : ''}`}
                    onClick={() => toggleRecipient(u)}
                  >
                    {u.name || u.email}
                  </button>
                )
              })
            )}
          </div>
        </div>

        <div className="dm-field">
          <span className="dm-label" id={`${fieldId}-files`}>
            {t('adminOps.decisions.attachmentsLabel')} <small>{t('adminOps.decisions.attachmentsHint')}</small>
          </span>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="decisions-list__file-input"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              const names = Array.from(e.target.files || []).map((f) => f.name)
              setFileNames(names)
            }}
          />
          <button
            type="button"
            className="dm-file-btn"
            aria-describedby={`${fieldId}-files`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip size={14} aria-hidden="true" />
            <span>
              {fileNames.length === 0
                ? t('adminOps.decisions.filesPrompt')
                : t('adminOps.decisions.filesSelected', { count: fileNames.length })}
            </span>
          </button>
          {fileNames.length > 0 && (
            <div className="dm-file-list">
              {fileNames.map((name, i) => (
                <div key={i} className="dm-file-item">
                  <Paperclip size={11} aria-hidden="true" />
                  <span className="dm-fname">{name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {err && (
          <p className="dm-error" role="alert">
            {err}
          </p>
        )}
      </div>
    </Modal>
  )
}
