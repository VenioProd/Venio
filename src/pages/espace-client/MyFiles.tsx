import React, { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useClientResource } from './useClientResource'
import LoadError from '../../components/ui/LoadError'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import { apiFetch } from '../../lib/api'
import { listClientFiles, uploadClientFiles, deleteClientFile, clientFileDownloadUrl } from '../../services/clientFiles'
import { useToast } from '../../context/ToastContext'
import ConfirmModal from '../../components/ConfirmModal'
import FormField from '../../components/FormField'
import type { Project } from '../../types/project.types'
import './ClientPortal.css'

const CATEGORY_LABEL_KEYS: Record<string, MessageKey> = {
  LOGO: 'client.files.catLogo',
  TEXTE: 'client.files.catText',
  PHOTO: 'client.files.catPhoto',
  BRIEF: 'client.files.catBrief',
  AUTRE: 'client.files.catOther',
}

function formatSize(size: number): string {
  if (size < 1024) return translate('client.documents.sizeBytes', { value: size })
  if (size < 1024 * 1024) return translate('client.documents.sizeKb', { value: (size / 1024).toFixed(1) })
  return translate('client.documents.sizeMb', { value: (size / (1024 * 1024)).toFixed(1) })
}

async function loadData() {
  const [data, { projects }] = await Promise.all([
    listClientFiles(),
    apiFetch<{ projects: Project[] }>('/api/projects'),
  ])
  return { ...data, projects }
}
const ClientMyFiles = () => {
  const { t } = useI18n()
  const { showToast } = useToast()
  const resource = useClientResource(loadData)
  const loading = resource.status === 'loading'
  const error = resource.status === 'error'
  const projects = resource.data?.projects ?? []
  const files = resource.data?.files ?? []
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [category, setCategory] = useState('AUTRE')
  const [params] = useSearchParams()
  const [projectId, setProjectId] = useState(params.get('projectId') ?? '')
  const inputRef = useRef<HTMLInputElement>(null)
  const invalid = selectedFiles.length > 10 || selectedFiles.some((file) => file.size > 20 * 1024 * 1024)
  const project = projects.find((p) => p._id === projectId)
  const [note, setNote] = useState('')
  const [uploading, setUploading] = useState(false)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (invalid || uploading || loading || error || selectedFiles.length === 0) return
    setUploading(true)
    try {
      const formData = new FormData()
      selectedFiles.forEach((file) => formData.append('files', file))
      if (project) formData.append('projectId', project._id)
      formData.append('category', category)
      if (note.trim()) formData.append('note', note.trim())

      await uploadClientFiles(formData)
      if (inputRef.current) inputRef.current.value = ''
      setSelectedFiles([])
      setNote('')
      showToast(t('client.files.uploaded'), 'success')
      await resource.reload()
    } catch (err: unknown) {
      showToast((err as Error).message || t('client.files.uploadError'), 'error')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    if (!pendingDeleteId) return
    try {
      await deleteClientFile(pendingDeleteId)
      resource.setData(
        (current) => current && { ...current, files: current.files.filter((f) => f.id !== pendingDeleteId) },
      )
      showToast(t('client.files.deleted'), 'success')
    } catch (err: unknown) {
      showToast((err as Error).message || t('client.files.deleteError'), 'error')
    } finally {
      setPendingDeleteId(null)
    }
  }

  return (
    <div className="portal-container">
      <header className="client-page-heading">
        <h1>{t('client.files.title')}</h1>
        <Link to="/espace-client/documents" className="client-inline-link">
          {t('client.files.received')}
        </Link>
      </header>
      {error && <LoadError message={t('client.files.loadError')} onRetry={resource.reload} />}
      <div className="client-file-layout">
        <div className="portal-card">
          <form onSubmit={handleUpload} className="client-upload">
            <FormField
              label={t('client.files.filesLabel')}
              htmlFor="client-files-input"
              hint={t('client.files.limits')}
            >
              <input
                className="portal-input"
                type="file"
                ref={inputRef}
                disabled={uploading}
                multiple
                onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
              />
            </FormField>
            {selectedFiles.length > 0 && (
              <p className="client-selection">
                {selectedFiles.map((file) => file.name + ' (' + formatSize(file.size) + ')').join(' · ')}
              </p>
            )}
            {invalid && (
              <p role="alert" className="portal-form-error">
                {t('client.files.invalid')}
              </p>
            )}
            <FormField label={t('client.files.categoryLabel')} htmlFor="client-files-category">
              <select
                className="portal-input"
                disabled={uploading}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {Object.entries(CATEGORY_LABEL_KEYS).map(([value, labelKey]) => (
                  <option key={value} value={value}>
                    {t(labelKey)}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t('client.files.projectLabel')} htmlFor="client-files-project">
              <select
                className="portal-input"
                disabled={uploading || loading}
                value={project?._id ?? ''}
                onChange={(e) => setProjectId(e.target.value)}
              >
                <option value="">{t('client.files.noProject')}</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label={t('client.files.noteLabel')} htmlFor="client-files-note">
              <textarea
                className="portal-input"
                placeholder={t('client.files.notePlaceholder')}
                rows={2}
                disabled={uploading}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </FormField>
            <button
              className="portal-button"
              type="submit"
              disabled={loading || Boolean(error) || uploading || invalid || selectedFiles.length === 0}
            >
              {uploading ? t('client.files.uploading') : t('client.files.upload')}
            </button>
          </form>
        </div>

        <section>
          <h2 className="client-section-title">{t('client.files.history')}</h2>
          {error ? null : loading ? (
            <div className="portal-spinner" />
          ) : files.length === 0 ? (
            <div className="client-dashboard-empty">
              <h3>{t('client.files.emptyTitle')}</h3>
              <p>{t('client.files.emptyBody')}</p>
            </div>
          ) : (
            <div className="portal-list">
              {files.map((file) => (
                <div key={file.id} className="portal-card client-file-row">
                  <div>
                    <span className="portal-badge">
                      {CATEGORY_LABEL_KEYS[file.category] ? t(CATEGORY_LABEL_KEYS[file.category]) : file.category}
                    </span>
                    <span className="client-upload-project">{projects.find((p) => p._id === file.project)?.name}</span>
                    <h3 style={{ margin: '8px 0 4px' }}>{file.originalName}</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 13 }}>
                      {formatDate(file.createdAt)} · {formatSize(file.size)}
                      {file.note && ` · ${file.note}`}
                    </p>
                  </div>
                  <div className="client-file-actions">
                    <a
                      className="portal-button secondary"
                      aria-label={t('client.billing.download') + ' · ' + file.originalName}
                      href={clientFileDownloadUrl(file.id)}
                    >
                      {t('client.billing.download')}
                    </a>
                    <button
                      type="button"
                      className="client-inline-link client-remove"
                      aria-label={t('client.files.delete') + ' · ' + file.originalName}
                      onClick={() => setPendingDeleteId(file.id)}
                    >
                      {t('client.files.delete')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <ConfirmModal
        isOpen={pendingDeleteId !== null}
        title={t('client.files.confirmTitle')}
        message={[
          files.find((file) => file.id === pendingDeleteId)?.originalName,
          t('client.files.confirmMessage'),
        ].join(' — ')}
        confirmLabel={t('client.files.delete')}
        cancelLabel={t('client.files.cancel')}
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  )
}

export default ClientMyFiles
