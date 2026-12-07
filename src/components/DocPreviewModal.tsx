import { useI18n } from '../context/I18nContext'
import Modal from './ui/Modal'
import AccessibleMedia from './ui/AccessibleMedia'

interface DocPreviewModalProps {
  url: string
  name: string
  onClose: () => void
}

function getFileKind(name: string): 'image' | 'pdf' | 'video' | 'other' {
  const lower = name.toLowerCase()
  if (/\.(jpg|jpeg|png|gif|webp|svg|bmp)$/.test(lower)) return 'image'
  if (/\.pdf$/.test(lower)) return 'pdf'
  if (/\.(mp4|mov|avi|webm|mkv)$/.test(lower)) return 'video'
  return 'other'
}

const downloadLinkStyle = {
  padding: '7px 16px',
  borderRadius: 999,
  fontSize: 13,
  background: 'rgba(var(--primary-rgb), 0.12)',
  color: 'var(--primary)',
  border: '1px solid rgba(var(--primary-rgb), 0.25)',
  textDecoration: 'none',
} as const

export default function DocPreviewModal({ url, name, onClose }: DocPreviewModalProps) {
  const { t } = useI18n()
  const kind = getFileKind(name)

  return (
    <Modal
      open
      onClose={onClose}
      title={name}
      size="xl"
      closeLabel={t('shared.docPreview.close')}
      footer={
        <>
          <a href={url} download={name} style={downloadLinkStyle}>
            {t('shared.docPreview.download')}
          </a>
          <button type="button" className="confirm-modal__btn confirm-modal__btn--cancel" onClick={onClose}>
            {t('shared.docPreview.close')}
          </button>
        </>
      }
    >
      <div
        style={{
          height: 'calc(100dvh - 220px)',
          minHeight: 240,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          background: kind === 'pdf' ? 'var(--surface-raised)' : 'var(--surface-sunken)',
        }}
      >
        {kind === 'image' && (
          <img src={url} alt={name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        )}
        {kind === 'pdf' && <iframe src={url} style={{ width: '100%', height: '100%', border: 'none' }} title={name} />}
        {kind === 'video' && (
          <AccessibleMedia kind="video" src={url} title={name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
        )}
        {kind === 'other' && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ marginBottom: 16, opacity: 0.35 }}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
              {t('shared.docPreview.unsupported')}
            </p>
            <a href={url} download={name} style={downloadLinkStyle}>
              {t('shared.docPreview.downloadFile')}
            </a>
          </div>
        )}
      </div>
    </Modal>
  )
}
