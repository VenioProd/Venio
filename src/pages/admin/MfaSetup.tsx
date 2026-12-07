import './AdminPortal.css'
import PageHeader from '../../components/admin/ui/PageHeader'
import './OrganisationSysteme.css'
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useI18n } from '../../context/I18nContext'
import { apiFetch } from '../../lib/api'
import '../espace-client/ClientPortal.css'
import { safeReturnTo } from '../../lib/returnTo'
import { confirmDialog } from '../../components/ui/dialogs'
import { translate } from '../../i18n'

interface SetupPayload {
  secret: string
  qrDataUrl: string
}

export default function MfaSetup() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { refreshUser } = useAuth()
  const { t } = useI18n()
  const [checking, setChecking] = useState(true)
  const [starting, setStarting] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [alreadyEnabled, setAlreadyEnabled] = useState(false)
  const [setup, setSetup] = useState<SetupPayload | null>(null)
  const [code, setCode] = useState('')
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([])
  const [codesCopied, setCodesCopied] = useState(false)
  const [error, setError] = useState('')
  const returnTo = safeReturnTo(searchParams.get('returnTo'), ['/admin']) ?? '/admin'

  useEffect(() => {
    apiFetch<{ enabled: boolean }>('/api/admin/2fa/status')
      .then(({ enabled }) => setAlreadyEnabled(enabled))
      .catch((err: unknown) => setError((err as Error).message || t('adminAccess.mfa.checkFailed')))
      .finally(() => setChecking(false))
  }, [])

  const startEnrollment = async () => {
    setStarting(true)
    setError('')
    try {
      setSetup(await apiFetch<SetupPayload>('/api/admin/2fa/setup', { method: 'POST' }))
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.mfa.startFailed'))
    } finally {
      setStarting(false)
    }
  }

  const verifyEnrollment = async (event: React.FormEvent) => {
    event.preventDefault()
    setVerifying(true)
    setError('')
    try {
      const result = await apiFetch<{ enabled: true; recoveryCodes: string[] }>('/api/admin/2fa/verify', {
        method: 'POST',
        body: JSON.stringify({ code }),
      })
      setRecoveryCodes(result.recoveryCodes)
      setSetup(null)
    } catch (err: unknown) {
      setError((err as Error).message || t('adminAccess.mfa.invalidCode'))
    } finally {
      setVerifying(false)
    }
  }

  const continueToAdmin = async () => {
    // Codes de secours affichés une seule fois : pas de départ sans copie confirmée (UX-08).
    if (recoveryCodes.length > 0 && !codesCopied) {
      const leave = await confirmDialog({
        title: translate('shell.secret.unsavedTitle'),
        message: translate('shell.secret.unsavedMessage'),
        confirmLabel: translate('shell.secret.unsavedConfirm'),
        cancelLabel: translate('shell.secret.unsavedCancel'),
        variant: 'warning',
      })
      if (!leave) return
    }
    await refreshUser()
    navigate(returnTo, { replace: true })
  }

  if (checking) {
    return <div className="portal-container lot-c-page mfa-page">{t('adminAccess.mfa.checking')}</div>
  }

  return (
    <main className="portal-container lot-c-page mfa-page">
      <section className="portal-card">
        <PageHeader
          eyebrow={t('adminAccess.mfa.eyebrow')}
          title={t('adminAccess.mfa.title')}
          subtitle={t('adminAccess.mfa.intro')}
        />

        {error && (
          <div id="mfa-setup-error" className="admin-error" role="alert">
            {error}
          </div>
        )}

        {alreadyEnabled && recoveryCodes.length === 0 && (
          <div className="portal-list">
            <p>{t('adminAccess.mfa.alreadyActive')}</p>
            <button className="portal-button" type="button" onClick={continueToAdmin}>
              {t('adminAccess.mfa.continueToVenio')}
            </button>
          </div>
        )}

        {!alreadyEnabled && !setup && recoveryCodes.length === 0 && (
          <button className="portal-button" type="button" onClick={startEnrollment} disabled={starting}>
            {starting ? t('adminAccess.mfa.preparing') : t('adminAccess.mfa.configure')}
          </button>
        )}

        {setup && (
          <form className="portal-list" onSubmit={verifyEnrollment}>
            <img
              src={setup.qrDataUrl}
              alt={t('adminAccess.mfa.qrAlt')}
              width={240}
              height={240}
              style={{
                alignSelf: 'center',
                background: 'var(--text-primary)',
                borderRadius: 'var(--r-lg)',
                padding: 8,
              }}
            />
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, overflowWrap: 'anywhere' }}>
              {t('adminAccess.mfa.manualEntry')} <strong>{setup.secret}</strong>
            </p>
            <label htmlFor="mfa-code" style={{ fontWeight: 700 }}>
              {t('adminAccess.mfa.codeLabel')}
            </label>
            <input
              id="mfa-code"
              className="portal-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-describedby={error ? 'mfa-setup-error' : undefined}
              aria-invalid={error ? true : undefined}
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
              minLength={6}
              maxLength={6}
              required
              autoFocus
            />
            <button className="portal-button" type="submit" disabled={verifying || code.length !== 6}>
              {verifying ? t('adminAccess.mfa.verifying') : t('adminAccess.mfa.activate')}
            </button>
          </form>
        )}

        {recoveryCodes.length > 0 && (
          <div className="portal-list">
            <h2>{t('adminAccess.mfa.recoveryTitle')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('adminAccess.mfa.recoveryHint')}</p>
            <pre
              style={{
                padding: 16,
                borderRadius: 'var(--r-lg)',
                background: 'var(--bg-secondary)',
                whiteSpace: 'pre-wrap',
              }}
            >
              {recoveryCodes.join('\n')}
            </pre>
            <button
              className="portal-button"
              type="button"
              onClick={() =>
                void navigator.clipboard
                  .writeText(recoveryCodes.join('\n'))
                  .then(() => setCodesCopied(true))
                  .catch(() => undefined)
              }
            >
              {t('adminAccess.mfa.copyCodes')}
            </button>
            <button className="portal-button" type="button" onClick={continueToAdmin}>
              {t('adminAccess.mfa.savedContinue')}
            </button>
          </div>
        )}
      </section>
    </main>
  )
}
