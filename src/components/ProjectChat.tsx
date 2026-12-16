import { useLayoutEffect, useRef, useState } from 'react'
import { apiFetch } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useI18n } from '../context/I18nContext'
import { formatDate, formatTime as formatClock } from '../i18n/format'
import UserAvatar from './UserAvatar'
import '../styles/project-chat.css'
import { useVisibleInterval } from '../hooks/useVisibleInterval'
import LoadError from './ui/LoadError'

interface MessageSender {
  _id: string
  name: string
  role: string
  avatarUrl?: string
}

interface ChatMessage {
  _id: string
  content: string
  sender: MessageSender | null
  createdAt: string
}

interface MessagePage {
  messages: ChatMessage[]
  hasMore: boolean
}

interface ProjectChatProps {
  projectId: string
  canComment?: boolean
  admin?: boolean
}

function compareMessages(a: ChatMessage, b: ChatMessage) {
  return a.createdAt.localeCompare(b.createdAt) || a._id.localeCompare(b._id)
}

function mergeMessages(current: ChatMessage[], incoming: ChatMessage[]) {
  const byId = new Map(current.map((message) => [message._id, message]))
  for (const message of incoming) byId.set(message._id, message)
  return [...byId.values()].sort(compareMessages)
}

const ProjectChat = ({ projectId, canComment = true, admin = false }: ProjectChatProps) => {
  const { user } = useAuth()
  const { t } = useI18n()
  const endpoint = `/api/${admin ? 'admin/' : ''}projects/${projectId}/messages`
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [readError, setReadError] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const [loadingOlder, setLoadingOlder] = useState(false)
  const [historyError, setHistoryError] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollUpdate = useRef<'bottom' | { element: Element; top: number } | null>(null)
  const latestFetched = useRef<ChatMessage>()
  const refreshing = useRef(false)

  const fetchBefore = (message: ChatMessage) => {
    const params = new URLSearchParams({ before: message.createdAt, beforeId: message._id })
    return apiFetch<MessagePage>(`${endpoint}?${params}`)
  }

  const refresh = async () => {
    if (refreshing.current) return
    refreshing.current = true
    try {
      const recent = await apiFetch<MessagePage>(endpoint)
      const incoming = [...recent.messages]
      const previousLatest = latestFetched.current
      let page = recent
      while (
        previousLatest &&
        page.hasMore &&
        page.messages[0] &&
        compareMessages(page.messages[0], previousLatest) > 0
      ) {
        page = await fetchBefore(page.messages[0])
        incoming.push(...page.messages)
      }

      const container = containerRef.current
      if (!container || container.scrollHeight - container.scrollTop - container.clientHeight <= 32) {
        scrollUpdate.current ??= 'bottom'
      }
      if (!previousLatest) setHasMore(recent.hasMore)
      latestFetched.current = recent.messages[recent.messages.length - 1]
      setMessages((current) => mergeMessages(current, incoming))
      setReadError(false)
    } catch {
      setReadError(true)
    } finally {
      refreshing.current = false
      setLoading(false)
    }
  }

  useVisibleInterval(refresh, 10000)

  useLayoutEffect(() => {
    const container = containerRef.current
    const update = scrollUpdate.current
    scrollUpdate.current = null
    if (!container || !update) return
    if (update === 'bottom') {
      container.scrollTop = container.scrollHeight
    } else {
      container.scrollTop += update.element.getBoundingClientRect().top - update.top
    }
  }, [messages, loading, hasMore])

  const loadOlder = async () => {
    const oldest = messages[0]
    if (!oldest || !hasMore || loadingOlder) return
    setLoadingOlder(true)
    setHistoryError(false)
    try {
      const page = await fetchBefore(oldest)
      const element = containerRef.current?.querySelector('.project-chat-message')
      if (element) scrollUpdate.current = { element, top: element.getBoundingClientRect().top }
      setMessages((current) => mergeMessages(current, page.messages))
      setHasMore(page.hasMore)
    } catch {
      setHistoryError(true)
    } finally {
      setLoadingOlder(false)
    }
  }

  const handleSend = async () => {
    const content = newMessage.trim()
    if (!content || sending || !canComment) return

    setSending(true)
    setSendError(false)
    try {
      const { message } = await apiFetch<{ message: ChatMessage }>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ content }),
      })
      scrollUpdate.current = 'bottom'
      setMessages((current) => mergeMessages(current, [message]))
      setNewMessage('')
    } catch {
      setSendError(true)
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return formatClock(date, { hour: '2-digit', minute: '2-digit' })
    }
    if (diffDays === 1) {
      return t('shared.chat.yesterdayAt', { time: formatClock(date, { hour: '2-digit', minute: '2-digit' }) })
    }
    return formatDate(date, {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleBadge = (role: string) => {
    if (role === 'CLIENT') return t('shared.chat.roleClient')
    if (role === 'SUPER_ADMIN') return t('shared.chat.roleSuperAdmin')
    if (role === 'ADMIN') return t('shared.chat.roleAdmin')
    if (role === 'VIEWER') return t('shared.chat.roleViewer')
    return role
  }

  const placeholder = canComment ? t('shared.chat.placeholder') : t('shared.chat.placeholderReadOnly')

  if (loading) {
    return (
      <div className="project-chat">
        <div className="project-chat-loading">{t('shared.chat.loading')}</div>
      </div>
    )
  }

  return (
    <div className="project-chat">
      <div className="project-chat-messages" ref={containerRef}>
        {hasMore && (
          <div className="project-chat-history">
            <button type="button" className="portal-button secondary" onClick={loadOlder} disabled={loadingOlder}>
              {loadingOlder ? t('shared.chat.loading') : t('shared.chat.previousMessages')}
            </button>
            {historyError && <p role="alert">{t('shared.chat.historyError')}</p>}
          </div>
        )}
        {readError && <LoadError message={t('shared.chat.readError')} onRetry={refresh} />}
        {messages.length === 0
          ? !readError && (
              <div className="project-chat-empty">
                <div className="project-chat-empty-icon">💬</div>
                <p>{t('shared.chat.empty')}</p>
                <p className="project-chat-empty-sub">
                  {canComment
                    ? t(admin ? 'compB.chat.emptyHint' : 'shared.chat.emptyCanComment')
                    : t('shared.chat.emptyReadOnly')}
                </p>
              </div>
            )
          : messages.map((msg) => {
              const own = msg.sender !== null && msg.sender._id === user?._id
              const name = msg.sender?.name ?? t('shared.chat.unknownSender')
              const avatarClass = `project-chat-avatar${own ? ' own' : ''}`
              const avatar = admin ? (
                <div className={avatarClass}>{getInitials(name)}</div>
              ) : (
                <UserAvatar name={name} avatarUrl={msg.sender?.avatarUrl} className={avatarClass} size={32} />
              )
              return (
                <div key={msg._id} className={`project-chat-message${own ? ' own' : ''}`}>
                  {!own && avatar}
                  <div className="project-chat-bubble">
                    <div className="project-chat-sender">
                      <span className="project-chat-sender-name">{name}</span>
                      {msg.sender && (
                        <span
                          className={`project-chat-role-badge ${msg.sender.role === 'CLIENT' ? 'client' : 'admin'}`}
                        >
                          {getRoleBadge(msg.sender.role)}
                        </span>
                      )}
                    </div>
                    <div className="project-chat-content">{msg.content}</div>
                    <div className="project-chat-time">{formatTime(msg.createdAt)}</div>
                  </div>
                  {own && avatar}
                </div>
              )
            })}
      </div>
      {sendError && (
        <div className="project-chat-send-error">
          <span role="alert">{t('shared.chat.sendError')}</span>
          {canComment && (
            <button type="button" className="portal-button secondary" onClick={handleSend}>
              {t('shell.error.retry')}
            </button>
          )}
        </div>
      )}
      <div className="project-chat-input">
        <textarea
          className="project-chat-textarea"
          placeholder={placeholder}
          aria-label={admin ? placeholder : t('shared.chat.messageLabel')}
          value={newMessage}
          onChange={(e) => {
            setNewMessage(e.target.value)
            setSendError(false)
          }}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={sending || !canComment}
        />
        <button
          type="button"
          className="project-chat-send"
          onClick={handleSend}
          aria-label={t('a11y.send')}
          aria-busy={sending || undefined}
          disabled={!newMessage.trim() || sending || !canComment}
        >
          {sending ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" opacity="0.3" />
              <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 12 12"
                  to="360 12 12"
                  dur="1s"
                  repeatCount="indefinite"
                />
              </path>
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}

export default ProjectChat
