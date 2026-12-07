import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { Socket } from 'socket.io-client'
import { translate } from '../i18n'
import { acquireRealtimeSocket, releaseRealtimeSocket } from '../lib/realtimeSocket'
import {
  fetchConversations as fetchConversationsApi,
  fetchMessages as fetchMessagesApi,
  markConversationRead as markConversationReadApi,
  sendMessage as sendMessageApi,
} from '../services/messaging'
import type { InternalConversation, InternalMessage } from '../types/messaging.types'

interface MessagingContextValue {
  conversations: InternalConversation[]
  activeConversationId: string | null
  messages: InternalMessage[]
  loading: boolean
  connected: boolean
  typingUsers: Record<string, string>
  setActiveConversationId: (id: string | null) => void
  refreshConversations: () => Promise<void>
  loadMessages: (conversationId: string) => Promise<void>
  sendMessage: (content: string, parentMessage?: string | null) => Promise<void>
  markRead: (conversationId: string) => Promise<void>
  emitTyping: (isTyping: boolean) => void
  replaceMessage: (message: InternalMessage) => void
}

const MessagingContext = createContext<MessagingContextValue | null>(null)

function mergeMessage(list: InternalMessage[], message: InternalMessage): InternalMessage[] {
  const index = list.findIndex((item) => item._id === message._id)
  if (index === -1) return [...list, message]
  const next = [...list]
  next[index] = message
  return next
}

export function MessagingProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<InternalConversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<InternalMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [connected, setConnected] = useState(false)
  const [typingUsers, setTypingUsers] = useState<Record<string, string>>({})
  const socketRef = useRef<Socket | null>(null)
  // Lu par les écouteurs du socket, abonnés une seule fois : pas de reconnexion à chaque changement de conversation.
  const activeConversationRef = useRef<string | null>(null)
  activeConversationRef.current = activeConversationId

  // Aucune conversation n'est ouverte d'office : la coque admin ne charge que la liste (badge non lus).
  // Ouvrir une conversation — et donc la marquer lue — reste un geste de l'utilisateur sur la messagerie.
  const refreshConversations = useCallback(async () => {
    const data = await fetchConversationsApi()
    setConversations(data)
  }, [])

  const loadMessages = useCallback(async (conversationId: string) => {
    setLoading(true)
    try {
      const data = await fetchMessagesApi(conversationId)
      setMessages(data)
    } finally {
      setLoading(false)
    }
  }, [])

  const markRead = useCallback(async (conversationId: string) => {
    await markConversationReadApi(conversationId)
    socketRef.current?.emit('message:read', { conversationId })
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation._id === conversationId ? { ...conversation, unreadCount: 0 } : conversation,
      ),
    )
  }, [])

  useEffect(() => {
    refreshConversations().finally(() => setLoading(false))
  }, [refreshConversations])

  useEffect(() => {
    if (!activeConversationId) {
      setMessages([])
      return
    }
    const socket = socketRef.current
    socket?.emit('conversation:join', { conversationId: activeConversationId })
    setTypingUsers({})
    loadMessages(activeConversationId)
      .then(() => markRead(activeConversationId))
      .catch(() => {})
    return () => {
      socket?.emit('conversation:leave', { conversationId: activeConversationId })
    }
  }, [activeConversationId, loadMessages, markRead])

  useEffect(() => {
    const socket = acquireRealtimeSocket()
    socketRef.current = socket

    const onConnect = () => {
      setConnected(true)
      // Salon perdu à la reconnexion : on rejoint la conversation ouverte.
      const conversationId = activeConversationRef.current
      if (conversationId) socket.emit('conversation:join', { conversationId })
    }
    const onDisconnect = () => setConnected(false)
    const onMessageCreated = ({ message }: { message: InternalMessage }) => {
      const isActive = message.conversation === activeConversationRef.current
      setConversations((prev) =>
        prev.map((conversation) =>
          conversation._id === message.conversation
            ? {
                ...conversation,
                lastMessage: message,
                lastMessageAt: message.createdAt,
                unreadCount: isActive ? 0 : conversation.unreadCount + 1,
              }
            : conversation,
        ),
      )
      if (isActive) {
        setMessages((prev) => mergeMessage(prev, message))
        markConversationReadApi(message.conversation).catch(() => {})
      }
    }
    const onTypingStart = ({
      conversationId,
      userId,
      name,
    }: {
      conversationId: string
      userId: string
      name: string
    }) => {
      if (conversationId !== activeConversationRef.current) return
      setTypingUsers((prev) => ({ ...prev, [userId]: name }))
    }
    const onTypingStop = ({ conversationId, userId }: { conversationId: string; userId: string }) => {
      if (conversationId !== activeConversationRef.current) return
      setTypingUsers((prev) => {
        const next = { ...prev }
        delete next[userId]
        return next
      })
    }

    if (socket.connected) onConnect()
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on('message:created', onMessageCreated)
    socket.on('typing:start', onTypingStart)
    socket.on('typing:stop', onTypingStop)

    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
      socket.off('message:created', onMessageCreated)
      socket.off('typing:start', onTypingStart)
      socket.off('typing:stop', onTypingStop)
      socketRef.current = null
      releaseRealtimeSocket()
    }
  }, [])

  const sendMessage = useCallback(
    async (content: string, parentMessage?: string | null) => {
      if (!activeConversationId) return
      const socket = socketRef.current
      if (socket?.connected) {
        await new Promise<void>((resolve, reject) => {
          socket.emit(
            'message:new',
            { conversationId: activeConversationId, content, parentMessage },
            (ack: { ok: boolean; error?: string }) => {
              if (ack.ok) resolve()
              else reject(new Error(ack.error || translate('compB.msg.sendFailed')))
            },
          )
        })
        return
      }
      const message = await sendMessageApi(activeConversationId, content, parentMessage)
      setMessages((prev) => mergeMessage(prev, message))
      await refreshConversations()
    },
    [activeConversationId, refreshConversations],
  )

  const emitTyping = useCallback(
    (isTyping: boolean) => {
      if (!activeConversationId) return
      socketRef.current?.emit(isTyping ? 'typing:start' : 'typing:stop', { conversationId: activeConversationId })
    },
    [activeConversationId],
  )

  const replaceMessage = useCallback((message: InternalMessage) => {
    setMessages((prev) => mergeMessage(prev, message))
  }, [])

  const value = useMemo(
    () => ({
      conversations,
      activeConversationId,
      messages,
      loading,
      connected,
      typingUsers,
      setActiveConversationId,
      refreshConversations,
      loadMessages,
      sendMessage,
      markRead,
      emitTyping,
      replaceMessage,
    }),
    [
      conversations,
      activeConversationId,
      messages,
      loading,
      connected,
      typingUsers,
      refreshConversations,
      loadMessages,
      sendMessage,
      markRead,
      emitTyping,
      replaceMessage,
    ],
  )

  return <MessagingContext.Provider value={value}>{children}</MessagingContext.Provider>
}

export function useMessaging() {
  const ctx = useContext(MessagingContext)
  if (!ctx) throw new Error('useMessaging must be used within MessagingProvider')
  return ctx
}
