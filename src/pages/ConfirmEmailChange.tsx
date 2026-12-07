import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { apiFetch } from '../lib/api'
import { useI18n } from '../context/I18nContext'
import './PaymentPage.css'

/**
 * Lien reçu à la nouvelle adresse e-mail (audit options-réglages C-09).
 * La confirmation demande un clic : un antivirus de messagerie qui ouvre le
 * lien tout seul ne doit pas suffire à changer l'adresse du compte.
 */
export default function ConfirmEmailChange() {
  const { t } = useI18n()
  const navigate = useNavigate()
  // Jeton porté par le fragment (jamais envoyé au serveur ni dans le Referer) ;
  // lu une fois puis retiré de la barre d'adresse et de l'historique.
  const [token] = useState(() => window.location.hash.replace(/^#/, ''))
  useEffect(() => {
    if (window.location.hash) navigate(window.location.pathname, { replace: true })
  }, [navigate])
  const [done, setDone] = useState<{ email: string; loginPath: string } | null>(null)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const sending = useRef(false)

  const confirm = async () => {
    if (!token || sending.current) return
    sending.current = true
    setPending(true)
    setError('')
    try {
      const result = await apiFetch<{ email: string; loginPath: string }>('/api/auth/confirm-email-change', {
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify({ token }),
      })
      setDone(result)
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : t('pubForms.emailChange.failed'))
      sending.current = false
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="payment-page">
      <Helmet>
        <title>{t('pubForms.emailChange.pageTitle')}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Helmet>
      <section className="payment-panel">
        <p>VENIO</p>
        {done ? (
          <>
            <h1>{t('pubForms.emailChange.doneTitle')}</h1>
            <p role="status">{t('pubForms.emailChange.doneText', { email: done.email })}</p>
            <Link to={done.loginPath}>{t('pubForms.emailChange.login')}</Link>
          </>
        ) : (
          <>
            <h1>{t('pubForms.emailChange.title')}</h1>
            {token ? (
              <>
                <p>{t('pubForms.emailChange.intro')}</p>
                <button type="button" disabled={pending} onClick={() => void confirm()}>
                  {pending ? t('pubForms.emailChange.confirming') : t('pubForms.emailChange.confirm')}
                </button>
              </>
            ) : (
              <p role="alert">{t('pubForms.emailChange.missing')}</p>
            )}
          </>
        )}
        {error && <p role="alert">{error}</p>}
      </section>
    </main>
  )
}
