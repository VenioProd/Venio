import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { alertDialog } from '../components/ui/dialogs'
import { translate } from '../i18n'
import { ApiError, apiFetch } from '../lib/api'
import { resolveUserPermissions } from '../lib/permissions'
import { readUnloadVerdicts, storeUnloadVerdicts } from '../services/home'
import { detachPushSubscription } from '../services/pushNotifications'
import type { AuthContextValue, LoginResult, SecondFactorInput, User } from '../types/auth.types'

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const loadUser = async (): Promise<User | null> => {
    try {
      const data = await apiFetch<{ user: User }>('/api/auth/me')
      const permissions = resolveUserPermissions(data.user)
      const normalizedUser = { ...data.user, permissions } as User
      setUser(normalizedUser)
      // Sync locale preference from backend if set
      if (normalizedUser.locale) {
        try {
          localStorage.setItem('venio-lang', normalizedUser.locale)
        } catch {}
      }
      return normalizedUser
    } catch (err) {
      if (
        window.location.pathname === '/admin/login' &&
        Object.keys(readUnloadVerdicts()).length &&
        err instanceof ApiError &&
        err.status === 401
      ) {
        storeUnloadVerdicts({})
        void alertDialog(translate('home.undo.accountChanged'))
      }
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Authentication is represented exclusively by the HttpOnly session cookie.
    // /me lets the server decide whether a browser session is still active.
    loadUser()
  }, [])

  const login = async (email: string, password: string, totpCode?: string) => {
    const data = await apiFetch<LoginResult>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, ...(totpCode ? { totpCode } : {}) }),
    })
    if (data.mfaRequired || data.requires2FA) {
      return { requires2FA: true, mfaRequired: true, mfaToken: data.mfaToken }
    }
    const currentUser = await loadUser()
    return {
      user: currentUser,
      mfaEnrollmentRequired: data.mfaEnrollmentRequired,
      mfaGraceUntil: data.mfaGraceUntil,
      passwordNeedsUpgrade: data.passwordNeedsUpgrade,
    }
  }

  // Second temps de la connexion 2FA : le jeton du premier temps et un code.
  const verifyMfa = async (mfaToken: string, factor: SecondFactorInput) => {
    const data = await apiFetch<LoginResult>('/api/auth/mfa/verify', {
      method: 'POST',
      body: JSON.stringify({ mfaToken, ...factor }),
    })
    const currentUser = await loadUser()
    return {
      user: currentUser,
      mfaEnrollmentRequired: data.mfaEnrollmentRequired,
      mfaGraceUntil: data.mfaGraceUntil,
      passwordNeedsUpgrade: data.passwordNeedsUpgrade,
    }
  }

  const logout = async () => {
    try {
      const pushEndpoint = await detachPushSubscription()
      await apiFetch('/api/auth/logout', {
        method: 'POST',
        ...(pushEndpoint ? { body: JSON.stringify({ pushEndpoint }) } : {}),
      })
    } catch {
      // Clear local state even when an expired session has already been rejected.
    }
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      verifyMfa,
      logout,
      refreshUser: loadUser,
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
