import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { useAuth } from '../../context/AuthContext'
import { apiFetch } from '../../lib/api'
import { isAdminRole } from '../../lib/permissions'
import { safeReturnTo } from '../../lib/returnTo'
import './ClientPortal.css'
import SecondFactorStep from '../../components/auth/SecondFactorStep'
import PasswordInput from '../../components/auth/PasswordInput'
import FormField from '../../components/FormField'
import PasswordStrengthMeter from '../../components/auth/PasswordStrengthMeter'
import { MIN_PASSWORD_LENGTH } from '../../lib/passwordPolicy'
import type { LoginResult } from '../../types/auth.types'
import '../../styles/login.css'

type Mode = 'login' | 'mfa' | 'forgot' | 'reset'

const ClientLogin = () => {
  const { t } = useI18n()
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const resetToken = searchParams.get('reset')
  // Audit parcours P5 : page de l'espace client à retrouver après connexion
  // (session expirée, invitation à un projet). Chemin interne uniquement.
  const returnTo = safeReturnTo(searchParams.get('returnTo'), ['/espace-client'])
  const [mode, setMode] = useState<Mode>(resetToken ? 'reset' : 'login')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(
    searchParams.get('passwordChanged') === '1' ? t('security.password.changed') : '',
  )
  const [mfaToken, setMfaToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  // Erreur globale de soumission : annoncée (role="alert") et reliée aux champs.
  const errorId = 'client-login-error'
  const fieldErrorProps = error ? { 'aria-describedby': errorId, 'aria-invalid': true as const } : {}
  const errorMessage = error ? (
    <p id={errorId} className="portal-form-error" role="alert">
      {error}
    </p>
  ) : null
  const successMessage = success ? (
    <p className="portal-form-success" role="status">
      {success}
    </p>
  ) : null

  useEffect(() => {
    if (resetToken) setMode('reset')
  }, [resetToken])

  if (user?.role === 'CLIENT') {
    return <Navigate to={returnTo || '/espace-client'} replace />
  }
  if (user?.role && isAdminRole(user.role)) {
    return <Navigate to="/admin" replace />
  }

  const afterSignIn = (result: LoginResult) => {
    if (result.user?.role && isAdminRole(result.user.role)) {
      navigate(result.passwordNeedsUpgrade ? '/admin/securite?renforcer=1' : '/admin', { replace: true })
      return
    }
    if (result.passwordNeedsUpgrade) {
      navigate('/espace-client/securite?renforcer=1', { replace: true })
      return
    }
    navigate(returnTo || '/espace-client', { replace: true })
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = await login(email, password)
      if (result.mfaToken) {
        setMfaToken(result.mfaToken)
        setMode('mfa')
        return
      }
      afterSignIn(result)
    } catch (err: unknown) {
      setError((err as Error).message || t('client.login.signInError'))
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const data = await apiFetch<{ message: string }>('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      })
      setSuccess(data.message)
    } catch (err: unknown) {
      setError((err as Error).message || t('client.login.genericError'))
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const data = await apiFetch<{ message: string }>('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token: resetToken, password: newPassword }),
      })
      setSuccess(`${data.message} ${t('client.login.resetDone')}`)
      setMode('login')
    } catch (err: unknown) {
      setError((err as Error).message || t('client.login.genericError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="portal-container login-page">
      <div className="portal-card">
        {mode === 'login' && (
          <>
            <h1>{t('client.login.title')}</h1>
            <p>{t('client.login.intro')}</p>
            <form onSubmit={handleLogin} className="portal-list">
              <FormField label={t('client.login.emailPlaceholder')} htmlFor="client-login-email">
                <input
                  className="portal-input"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  {...fieldErrorProps}
                />
              </FormField>
              <FormField label={t('client.login.passwordPlaceholder')} htmlFor="client-login-password">
                <PasswordInput
                  className="portal-input"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  {...fieldErrorProps}
                />
              </FormField>
              {errorMessage}
              {successMessage}
              <button className="portal-button" type="submit" disabled={loading}>
                {loading ? t('client.login.signingIn') : t('client.login.signIn')}
              </button>
              <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot')
                    setError('')
                    setSuccess('')
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    fontSize: '14px',
                    textDecoration: 'none',
                  }}
                >
                  {t('client.login.forgotLink')}
                </button>
              </p>
            </form>
          </>
        )}

        {mode === 'mfa' && mfaToken && (
          <>
            <h1>{t('security.login.codeTitle')}</h1>
            <SecondFactorStep
              mfaToken={mfaToken}
              onVerified={afterSignIn}
              onRestart={(message) => {
                setMfaToken(null)
                setMode('login')
                setError(message ?? '')
              }}
            />
          </>
        )}

        {mode === 'forgot' && (
          <>
            <h1>{t('client.login.forgotTitle')}</h1>
            <p>{t('client.login.forgotIntro')}</p>
            <form onSubmit={handleForgotPassword} className="portal-list">
              <FormField label={t('client.login.emailPlaceholder')} htmlFor="client-forgot-email">
                <input
                  className="portal-input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  {...fieldErrorProps}
                />
              </FormField>
              {errorMessage}
              {successMessage}
              <button className="portal-button" type="submit" disabled={loading}>
                {loading ? t('client.login.sending') : t('client.login.sendLink')}
              </button>
              <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setError('')
                    setSuccess('')
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  {t('client.login.backToSignIn')}
                </button>
              </p>
            </form>
          </>
        )}

        {mode === 'reset' && (
          <>
            <h1>{t('client.login.resetTitle')}</h1>
            <p>{t('client.login.resetIntro')}</p>
            <form onSubmit={handleResetPassword} className="portal-list">
              <FormField label={t('client.login.newPasswordPlaceholder')} htmlFor="client-reset-password">
                <PasswordInput
                  className="portal-input"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={MIN_PASSWORD_LENGTH}
                  {...fieldErrorProps}
                />
              </FormField>
              <PasswordStrengthMeter password={newPassword} />
              {errorMessage}
              {successMessage}
              <button className="portal-button" type="submit" disabled={loading}>
                {loading ? t('client.login.resetting') : t('client.login.reset')}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default ClientLogin
