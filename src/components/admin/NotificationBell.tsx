import { useState, useRef, useEffect, useId, type FocusEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '../../context/NotificationContext'
import { useI18n } from '../../context/I18nContext'
import '../../styles/notifications.css'

type NotificationBellProps = {
  onNavigate?: () => void
}

const NotificationBell = ({ onNavigate }: NotificationBellProps) => {
  const { t } = useI18n()
  const { unreadCount, notifications, markAsRead, markAllAsRead } = useNotifications()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const panelId = useId()
  const titleId = `${panelId}-title`

  // Dialogue non modal (A11Y-11) : le focus entre dans le panneau à l'ouverture,
  // Échap le referme et rend le focus à la cloche, sortir du panneau au clavier le referme.
  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const focusInside = dropdownRef.current?.contains(document.activeElement)
      if (!focusInside) return
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const onWrapperBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null
    if (next && !dropdownRef.current?.contains(next)) setOpen(false)
  }

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const handleNotifClick = async (notif: { _id: string; link: string; isRead: boolean }) => {
    if (!notif.isRead) {
      await markAsRead(notif._id)
    }
    if (notif.link) {
      navigate(notif.link)
      onNavigate?.()
    }
    setOpen(false)
  }

  const formatTimeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return t('compB.bell.now')
    if (minutes < 60) return t('compB.bell.minutesAgo', { n: minutes })
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return t('compB.bell.hoursAgo', { n: hours })
    const days = Math.floor(hours / 24)
    return t('compB.bell.daysAgo', { n: days })
  }

  return (
    <div className="notif-bell-wrapper" ref={dropdownRef} onBlur={onWrapperBlur}>
      <button
        ref={triggerRef}
        type="button"
        className="notif-bell-btn"
        onClick={() => setOpen(!open)}
        aria-label={unreadCount > 0 ? t('compB.bell.titleUnread', { count: unreadCount }) : t('compB.bell.title')}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? panelId : undefined}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="notif-bell-icon"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && <span className="notif-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          className="notif-dropdown"
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
        >
          <div className="notif-dropdown-header">
            <span id={titleId} className="notif-dropdown-title">
              {t('compB.bell.title')}
            </span>
            {unreadCount > 0 && (
              <button type="button" className="notif-mark-all" onClick={markAllAsRead}>
                {t('compB.bell.markAllRead')}
              </button>
            )}
          </div>

          <div className="notif-dropdown-list">
            {notifications.length === 0 ? (
              <div className="notif-empty">{t('compB.bell.empty')}</div>
            ) : (
              notifications.map((notif) => (
                <button
                  type="button"
                  key={notif._id}
                  className={`notif-item ${!notif.isRead ? 'notif-item-unread' : ''}`}
                  onClick={() => handleNotifClick(notif)}
                >
                  <div className="notif-item-content">
                    <span className="notif-item-title">{notif.title}</span>
                    {notif.message && (
                      <span className="notif-item-message">
                        {notif.message.length > 60 ? notif.message.slice(0, 60) + '...' : notif.message}
                      </span>
                    )}
                  </div>
                  <span className="notif-item-time">{formatTimeAgo(notif.createdAt)}</span>
                </button>
              ))
            )}
          </div>
          <button
            type="button"
            className="notif-mark-all notif-view-all"
            onClick={() => {
              navigate('/admin/inbox/notifications')
              onNavigate?.()
              setOpen(false)
            }}
          >
            {t('bulk.notif.openAll')}
          </button>
        </div>
      )}
    </div>
  )
}

export default NotificationBell
