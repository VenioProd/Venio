import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../context/I18nContext'
import Modal from './ui/Modal'

const CANVAS_SIZE = 300

interface AvatarCropModalProps {
  file: File
  onConfirm: (blob: Blob) => void
  onCancel: () => void
}

const AvatarCropModal = ({ file, onConfirm, onCancel }: AvatarCropModalProps) => {
  const { t } = useI18n()
  const [imgUrl, setImgUrl] = useState<string | null>(null)
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null)
  const [imgNatural, setImgNatural] = useState({ w: 0, h: 0 })
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)
  const dragging = useRef(false)
  const dragStart = useRef({ mx: 0, my: 0, ox: 0, oy: 0 })

  useEffect(() => {
    const url = URL.createObjectURL(file)
    setImgUrl(url)
    const img = new Image()
    img.onload = () => {
      const minScale = Math.max(CANVAS_SIZE / img.naturalWidth, CANVAS_SIZE / img.naturalHeight)
      setImgEl(img)
      setImgNatural({ w: img.naturalWidth, h: img.naturalHeight })
      setScale(minScale)
      setOffset({ x: 0, y: 0 })
    }
    img.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])

  const clamp = (ox: number, oy: number, s: number) => {
    const sw = imgNatural.w * s
    const sh = imgNatural.h * s
    const mx = Math.max(0, (sw - CANVAS_SIZE) / 2)
    const my = Math.max(0, (sh - CANVAS_SIZE) / 2)
    return { x: Math.min(mx, Math.max(-mx, ox)), y: Math.min(my, Math.max(-my, oy)) }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true
    dragStart.current = { mx: e.clientX, my: e.clientY, ox: offset.x, oy: offset.y }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return
    const dx = e.clientX - dragStart.current.mx
    const dy = e.clientY - dragStart.current.my
    setOffset(clamp(dragStart.current.ox + dx, dragStart.current.oy + dy, scale))
  }

  const handleMouseUp = () => {
    dragging.current = false
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    if (!imgNatural.w) return
    const minScale = Math.max(CANVAS_SIZE / imgNatural.w, CANVAS_SIZE / imgNatural.h)
    const next = Math.min(4, Math.max(minScale, scale - e.deltaY * 0.001))
    setScale(next)
    setOffset((prev) => clamp(prev.x, prev.y, next))
  }

  const handleConfirm = () => {
    if (!imgEl) return
    const canvas = document.createElement('canvas')
    canvas.width = CANVAS_SIZE
    canvas.height = CANVAS_SIZE
    const ctx = canvas.getContext('2d')!
    ctx.beginPath()
    ctx.arc(CANVAS_SIZE / 2, CANVAS_SIZE / 2, CANVAS_SIZE / 2, 0, 2 * Math.PI)
    ctx.clip()
    const sw = imgEl.naturalWidth * scale
    const sh = imgEl.naturalHeight * scale
    ctx.drawImage(imgEl, (CANVAS_SIZE - sw) / 2 + offset.x, (CANVAS_SIZE - sh) / 2 + offset.y, sw, sh)
    canvas.toBlob(
      (blob) => {
        if (blob) onConfirm(blob)
      },
      'image/jpeg',
      0.92,
    )
  }

  const sw = imgNatural.w * scale
  const sh = imgNatural.h * scale
  const imgX = (CANVAS_SIZE - sw) / 2 + offset.x
  const imgY = (CANVAS_SIZE - sh) / 2 + offset.y

  return (
    <Modal
      open
      onClose={onCancel}
      title={t('shared.avatarCrop.title')}
      description={t('shared.avatarCrop.hint')}
      size="sm"
      closeOnBackdrop={false}
      footer={
        <>
          <button type="button" className="confirm-modal__btn confirm-modal__btn--cancel" onClick={onCancel}>
            {t('common.cancel')}
          </button>
          <button
            type="button"
            className="confirm-modal__btn confirm-modal__btn--confirm confirm-modal__btn--info"
            onClick={handleConfirm}
            disabled={!imgEl}
          >
            {t('common.confirm')}
          </button>
        </>
      }
    >
      <div
        style={{
          width: CANVAS_SIZE,
          height: CANVAS_SIZE,
          maxWidth: '100%',
          margin: '16px auto 0',
          borderRadius: '50%',
          overflow: 'hidden',
          cursor: imgEl ? 'grab' : 'default',
          position: 'relative',
          border: '2px solid var(--primary, #0ea5e9)',
          background: 'rgba(255,255,255,0.04)',
          userSelect: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        {imgUrl && imgEl ? (
          <img
            src={imgUrl}
            alt={t('shared.avatarCrop.previewAlt')}
            draggable={false}
            style={{
              position: 'absolute',
              width: sw,
              height: sh,
              left: imgX,
              top: imgY,
              pointerEvents: 'none',
            }}
          />
        ) : (
          <span style={{ fontSize: '13px', color: 'var(--text-muted, #888)' }}>{t('common.loading')}</span>
        )}
      </div>
    </Modal>
  )
}

export default AvatarCropModal
