import React, { useState, useRef, useId } from 'react'
import Modal from '../ui/Modal'
import { apiUpload } from '../../lib/api'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import '../../pages/admin/AdminPortal.css'

const CATEGORY_CONFIG: Record<string, { labelKey: MessageKey; color: string }> = {
  QUESTION: { labelKey: 'compB.ticket.categoryQuestion', color: '#0ea5e9' },
  DEMANDE: { labelKey: 'compB.ticket.categoryRequest', color: '#9b9b9b' },
  PROBLEME: { labelKey: 'compB.ticket.categoryProblem', color: '#ef4444' },
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} ${translate('compB.fileUnit.b')}`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} ${translate('compB.fileUnit.kb')}`
  return `${(bytes / (1024 * 1024)).toFixed(1)} ${translate('compB.fileUnit.mb')}`
}

const TicketFab = () => {
  const { t } = useI18n()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ message: '', category: 'QUESTION' })
  const [files, setFiles] = useState<File[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const fieldId = useId()

  const removeFile = (idx: number) => setFiles((prev) => prev.filter((_, i) => i !== idx))

  const handleClose = () => {
    if (!submitting) {
      setShowForm(false)
      setFiles([])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.message.trim()) return
    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('message', form.message)
      fd.append('category', form.category)
      files.forEach((f) => fd.append('files', f))
      await apiUpload('/api/admin/tickets', fd)
      setForm({ message: '', category: 'QUESTION' })
      setFiles([])
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        setShowForm(false)
      }, 1500)
    } catch {
      /* silent */
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Bouton "+" flottant */}
      <button
        type="button"
        className="ticket-fab"
        onClick={() => setShowForm(true)}
        title={t('compB.ticket.newRequest')}
        aria-label={t('compB.ticket.newRequest')}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>

      {/* Modal formulaire rapide */}
      <Modal
        open={showForm}
        onClose={handleClose}
        title={t('compB.ticket.newRequest')}
        size="sm"
        closeOnBackdrop={false}
      >
        {success ? (
          <div role="status" style={{ textAlign: 'center', padding: '32px 0', color: '#22c55e' }}>
            <svg
              aria-hidden="true"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{ marginBottom: 12 }}
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p style={{ fontSize: 16, fontWeight: 600 }}>{t('compB.ticket.sentTitle')}</p>
            <p style={{ fontSize: 13, opacity: 0.6 }}>{t('compB.ticket.sentText')}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="ticket-quick-form">
            <div className="ticket-form-field">
              <label htmlFor={`${fieldId}-category`}>{t('compB.ticket.categoryLabel')}</label>
              <select
                id={`${fieldId}-category`}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {Object.entries(CATEGORY_CONFIG).map(([k, v]) => (
                  <option key={k} value={k}>
                    {t(v.labelKey)}
                  </option>
                ))}
              </select>
            </div>
            <div className="ticket-form-field">
              <label htmlFor={`${fieldId}-message`}>{t('compB.ticket.messageLabel')}</label>
              <textarea
                id={`${fieldId}-message`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t('compB.ticket.messagePlaceholder')}
                rows={5}
                required
                data-autofocus
              />
            </div>

            {/* Fichiers joints */}
            {files.length > 0 && (
              <div className="ticket-file-previews">
                {files.map((f, i) => (
                  <div key={i} className="ticket-file-preview">
                    {f.type.startsWith('image/') ? (
                      <img src={URL.createObjectURL(f)} alt={f.name} />
                    ) : (
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    )}
                    <span className="ticket-file-preview-name">{f.name}</span>
                    <span style={{ fontSize: 11, opacity: 0.4 }}>{formatFileSize(f.size)}</span>
                    <button
                      type="button"
                      className="ticket-file-remove"
                      onClick={() => removeFile(i)}
                      aria-label={t('a11y.removeItem', { name: f.name })}
                      title={t('a11y.removeItem', { name: f.name })}
                      style={{ minWidth: 24, minHeight: 24, alignItems: 'center', justifyContent: 'center' }}
                    >
                      <svg
                        aria-hidden="true"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  aria-hidden="true"
                  onChange={(e) => {
                    if (e.target.files) setFiles((prev) => [...prev, ...Array.from(e.target.files!)])
                    e.target.value = ''
                  }}
                />
                <button type="button" className="ticket-attach-btn" onClick={() => fileInputRef.current?.click()}>
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                  {t('compB.ticket.attach')}
                </button>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="ticket-cancel-btn" onClick={handleClose}>
                  {t('common.cancel')}
                </button>
                <button type="submit" className="ticket-submit-btn" disabled={submitting || !form.message.trim()}>
                  {submitting ? t('compB.ticket.sending') : t('compB.ticket.send')}
                </button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </>
  )
}

export default TicketFab
