import { Link } from 'react-router-dom'
import PageHeader from '../../components/admin/ui/PageHeader'
import { useEffect, useState, useRef } from 'react'
import { apiFetch } from '../../lib/api'
import { useToast } from '../../context/ToastContext'
import { useI18n } from '../../context/I18nContext'
import { confirmDialog } from '../../components/ui/dialogs'
import { useUnsavedChanges } from '../../hooks/useUnsavedChanges'
import type { MessageKey } from '../../i18n'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'
import './EmailComposer.css'

interface Recipient {
  _id: string
  name: string
  email: string
  role?: string
  companyName?: string
  tags?: string[]
}

interface SendResult {
  email: string
  success: boolean
  error?: string
}

const ROLE_LABEL_KEYS: Record<string, MessageKey> = {
  SUPER_ADMIN: 'adminOps.email.roleSuper',
  ADMIN: 'adminOps.email.roleContributor',
  RH: 'adminOps.email.roleHr',
  VIEWER: 'adminOps.email.roleViewer',
}

/** Met en valeur le nombre dans un texte déjà traduit (« 3 destinataires »). */
function EmphasizedCount({ text, count }: { text: string; count: number }) {
  const at = text.indexOf(String(count))
  if (at === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <strong className="email-composer__count-emphasis">{count}</strong>
      {text.slice(at + String(count).length)}
    </>
  )
}

export default function EmailComposer() {
  const { t } = useI18n()
  const { showToast } = useToast()

  const [admins, setAdmins] = useState<Recipient[]>([])
  const [fromEmail, setFromEmail] = useState<string>('')
  const [loadingRecipients, setLoadingRecipients] = useState(true)

  const [selectedEmails, setSelectedEmails] = useState<Set<string>>(new Set())
  const [customEmail, setCustomEmail] = useState('')
  const [customEmails, setCustomEmails] = useState<string[]>([])
  const [search, setSearch] = useState('')

  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  // Contenu déjà envoyé : il ne compte plus comme saisie à protéger.
  const [sentSnapshot, setSentSnapshot] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [ctaLabel, setCtaLabel] = useState('')
  const [showCta, setShowCta] = useState(false)
  const [preview, setPreview] = useState(false)

  const [sending, setSending] = useState(false)
  const [results, setResults] = useState<SendResult[] | null>(null)

  const customInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    apiFetch<{ admins: Recipient[]; clients: Recipient[] }>('/api/admin/email-composer/recipients')
      .then((d) => {
        setAdmins(d.admins || [])
        setFromEmail((d as { fromEmail?: string }).fromEmail || '')
      })
      .catch(() => {})
      .finally(() => setLoadingRecipients(false))
  }, [])

  const filteredList = admins.filter(
    (r) =>
      !search ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()),
  )

  const totalSelected = selectedEmails.size + customEmails.length

  const toggleEmail = (email: string) => {
    setSelectedEmails((prev) => {
      const next = new Set(prev)
      if (next.has(email)) next.delete(email)
      else next.add(email)
      return next
    })
  }

  const selectAllAdmins = () => {
    const emails = admins.map((r) => r.email)
    if (emails.length === 0) return
    setSelectedEmails((prev) => {
      const next = new Set(prev)
      const allIn = emails.every((e) => next.has(e))
      if (allIn) emails.forEach((e) => next.delete(e))
      else emails.forEach((e) => next.add(e))
      return next
    })
  }

  const addCustomEmail = () => {
    const val = customEmail.trim().toLowerCase()
    if (!val) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showToast(t('adminOps.email.invalidAddress'), 'error')
      return
    }
    if (!customEmails.includes(val) && !selectedEmails.has(val)) setCustomEmails((prev) => [...prev, val])
    setCustomEmail('')
    customInputRef.current?.focus()
  }

  // Rédaction en cours protégée à la navigation et à la fermeture d'onglet (UX-04).
  const draftDirty = (subject.trim() !== '' || body.trim() !== '') && `${subject}\n${body}` !== sentSnapshot
  useUnsavedChanges(draftDirty && !sending)

  const handleSend = async () => {
    if (totalSelected === 0) {
      showToast(t('adminOps.email.noRecipient'), 'error')
      return
    }
    if (!subject.trim()) {
      showToast(t('adminOps.email.subjectRequired'), 'error')
      return
    }
    if (!body.trim()) {
      showToast(t('adminOps.email.bodyRequired'), 'error')
      return
    }

    const recipients = [...Array.from(selectedEmails), ...customEmails]
    // Envoi externe et irréversible : récapitulatif avant de partir (audit UX-06).
    const confirmed = await confirmDialog({
      title: t('adminOps.email.confirmTitle'),
      message: fromEmail
        ? t('adminOps.email.confirmMessageFrom', {
            count: recipients.length,
            subject: subject.trim(),
            email: fromEmail,
          })
        : t('adminOps.email.confirmMessage', { count: recipients.length, subject: subject.trim() }),
      confirmLabel: t('adminOps.email.confirmAction', { count: recipients.length }),
      variant: 'warning',
    })
    if (!confirmed) return
    setSending(true)
    setResults(null)
    try {
      const data = await apiFetch<{
        sent: number
        failed: number
        results: SendResult[]
        blocked?: { email: string }[]
      }>('/api/admin/email-composer/send', {
        method: 'POST',
        body: JSON.stringify({
          subject,
          body,
          recipients,
          ...(showCta && ctaUrl && ctaLabel ? { ctaUrl, ctaLabel } : {}),
        }),
      })
      const blocked = data.blocked ?? []
      setSentSnapshot(`${subject}\n${body}`)
      setResults([
        ...(data.results ?? []),
        ...blocked.map(
          (b) => ({ email: b.email, success: false, error: t('adminOps.email.blockedDnc') }) as SendResult,
        ),
      ])
      if (blocked.length > 0)
        showToast(t('adminOps.email.blockedSummary', { count: blocked.length, sent: data.sent }), 'warning')
      else if (data.failed === 0) showToast(t('adminOps.email.sentOk', { count: data.sent }), 'success')
      else showToast(t('adminOps.email.sentPartial', { sent: data.sent, failed: data.failed }), 'warning')
    } catch (err: unknown) {
      showToast((err as Error).message || t('adminOps.email.sendError'), 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="portal-container pilotage-page email-composer-page">
      {/* ── Header ── */}
      <PageHeader
        eyebrow={t('adminOps.pilotage.zone.inbox')}
        title={t('adminOps.email.title')}
        subtitle={t('adminOps.email.subtitle')}
        actions={
          <>
            <Link className="portal-button secondary pilotage-back-link" to="/admin">
              {t('common.back')}
            </Link>
            {fromEmail && <span className="email-sender-chip">{t('adminOps.email.from', { email: fromEmail })}</span>}
            <div className="email-send-actions">
              {totalSelected > 0 && (
                <span className="email-composer__recipient-count">
                  <EmphasizedCount
                    text={t('adminOps.email.recipientCount', { count: totalSelected })}
                    count={totalSelected}
                  />
                </span>
              )}
              <button
                className="portal-button"
                onClick={handleSend}
                disabled={sending || totalSelected === 0 || !subject.trim() || !body.trim()}
                style={{ opacity: sending || totalSelected === 0 || !subject.trim() || !body.trim() ? 0.4 : 1 }}
              >
                {sending ? (
                  <>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="email-composer__spinner"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    {t('adminOps.email.sending')}
                  </>
                ) : (
                  <>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    {t('adminOps.email.send')}
                  </>
                )}
              </button>
            </div>
          </>
        }
      />

      <div className="email-composer-grid">
        {/* ── Panneau destinataires ── */}
        <div className="portal-card email-composer__recipients-card">
          {/* Header du panel */}
          <div className="email-composer__panel-header">
            <span className="email-composer__panel-title">{t('adminOps.email.recipientsTitle')}</span>
            <span
              className="email-composer__selected-badge"
              style={{
                background: totalSelected > 0 ? 'rgba(var(--primary-rgb), 0.15)' : 'var(--border-color)',
                color: totalSelected > 0 ? 'var(--primary-light)' : 'var(--ink-ghost)',
                border: totalSelected > 0 ? '1px solid rgba(var(--primary-rgb), 0.3)' : '1px solid var(--line-strong)',
              }}
            >
              {t('adminOps.email.selectedCount', { count: totalSelected })}
            </span>
          </div>

          <div className="email-composer__panel-body">
            {/* Recherche */}
            <div className="ticket-form-field email-composer__search-field">
              <input
                aria-label={t('adminOps.email.searchPlaceholder')}
                type="text"
                placeholder={t('adminOps.email.searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Bouton tout sélectionner */}
            <div className="email-composer__select-all-wrap">
              <button onClick={selectAllAdmins} className="email-composer__select-all">
                {admins.length > 0 && admins.every((a) => selectedEmails.has(a.email))
                  ? t('adminOps.email.deselectAll')
                  : t('adminOps.email.selectTeam', { count: admins.length })}
              </button>
            </div>

            {/* Chips cliquables — membres */}
            {loadingRecipients ? (
              <div className="email-composer__empty">{t('common.loading')}</div>
            ) : (
              <div className="email-composer__recipient-list">
                {filteredList.length === 0 ? (
                  <div className="email-composer__empty">{t('adminOps.email.noResults')}</div>
                ) : (
                  filteredList.map((r) => {
                    const selected = selectedEmails.has(r.email)
                    return (
                      <button
                        key={r.email}
                        type="button"
                        onClick={() => toggleEmail(r.email)}
                        className="email-composer__recipient"
                        style={{
                          background: selected ? 'rgba(var(--primary-rgb), 0.12)' : 'var(--bg-card)',
                          border: selected
                            ? '1px solid rgba(var(--primary-rgb), 0.35)'
                            : '1px solid var(--border-color)',
                        }}
                      >
                        {/* Avatar */}
                        <div
                          className="email-composer__avatar"
                          style={{
                            background: selected ? 'rgba(var(--primary-rgb), 0.25)' : 'var(--border-color)',
                            color: selected ? 'var(--primary-light)' : 'var(--text-secondary)',
                          }}
                        >
                          {r.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="email-composer__recipient-info">
                          <div
                            className="email-composer__recipient-name"
                            style={{ color: selected ? 'var(--ink-body)' : 'var(--text-secondary)' }}
                          >
                            {r.name}
                            {r.tags?.includes('STAGIAIRE') && (
                              <span className="email-composer__intern-tag">{t('adminOps.email.internTag')}</span>
                            )}
                          </div>
                          <div className="email-composer__recipient-email">{r.email}</div>
                        </div>
                        {/* Indicateur sélection */}
                        <div
                          className="email-composer__check"
                          style={{
                            background: selected ? 'var(--primary)' : 'var(--border-color)',
                            border: selected ? 'none' : '1px solid var(--line-strong)',
                          }}
                        >
                          {selected && (
                            <svg
                              aria-hidden="true"
                              focusable="false"
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="var(--text-primary)"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </div>
                      </button>
                    )
                  })
                )}
              </div>
            )}

            {/* Adresse externe */}
            <div className="email-composer__external">
              <div className="email-composer__external-label">{t('adminOps.email.externalAddress')}</div>
              <div className="email-composer__external-row">
                <div className="ticket-form-field email-composer__external-field">
                  <input
                    aria-label={t('adminOps.email.externalPlaceholder')}
                    ref={customInputRef}
                    type="email"
                    placeholder={t('adminOps.email.externalPlaceholder')}
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomEmail())}
                  />
                </div>
                <button
                  type="button"
                  aria-label={t('common.add')}
                  onClick={addCustomEmail}
                  className="email-composer__add-btn"
                >
                  +
                </button>
              </div>
              {customEmails.length > 0 && (
                <div className="email-composer__custom-list">
                  {customEmails.map((e) => (
                    <span key={e} className="email-composer__custom-chip">
                      {e}
                      <button
                        type="button"
                        aria-label={t('a11y.removeItem', { name: e })}
                        onClick={() => setCustomEmails((p) => p.filter((x) => x !== e))}
                        className="email-composer__custom-remove"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Panneau rédaction ── */}
        <div className="email-composer__compose">
          {/* Objet */}
          <div className="portal-card email-composer__card">
            <div className="ticket-form-field email-composer__field-flush">
              <label htmlFor="email-composer-email-subject">{t('adminOps.email.subjectLabel')}</label>
              <input
                id="email-composer-email-subject"
                type="text"
                placeholder={t('adminOps.email.subjectPlaceholder')}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="email-composer__subject-input"
              />
            </div>
          </div>

          {/* Corps */}
          <div className="portal-card email-composer__card">
            <div className="email-composer__body-head">
              <label className="email-composer__body-label">{t('adminOps.email.bodyLabel')}</label>
              <button onClick={() => setPreview((p) => !p)} className="ticket-back-btn email-composer__preview-toggle">
                {preview ? (
                  <>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>{' '}
                    {t('adminOps.email.edit')}
                  </>
                ) : (
                  <>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>{' '}
                    {t('adminOps.email.preview')}
                  </>
                )}
              </button>
            </div>

            {preview ? (
              <div className="email-composer__preview">
                {body.trim() ? (
                  body.split('\n').map((line, i) =>
                    line.trim() ? (
                      <p key={i} className="email-composer__preview-line">
                        {line}
                      </p>
                    ) : (
                      <br key={i} />
                    ),
                  )
                ) : (
                  <span className="email-composer__preview-empty">{t('adminOps.email.noContent')}</span>
                )}
                {showCta && ctaUrl && ctaLabel && (
                  <div className="email-composer__preview-cta-wrap">
                    <span className="email-composer__preview-cta">{ctaLabel}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="ticket-form-field email-composer__field-flush">
                <textarea
                  aria-label={t('adminOps.email.bodyPlaceholder')}
                  placeholder={t('adminOps.email.bodyPlaceholder')}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="email-composer__body-textarea"
                />
              </div>
            )}
          </div>

          {/* Bouton CTA optionnel */}
          <div className="portal-card email-composer__card--compact">
            <label className="email-composer__cta-toggle">
              <input
                type="checkbox"
                checked={showCta}
                onChange={(e) => setShowCta(e.target.checked)}
                className="email-composer__cta-checkbox"
              />
              <span className="email-composer__cta-toggle-text">{t('adminOps.email.ctaToggle')}</span>
            </label>
            {showCta && (
              <div className="ticket-form-row email-composer__cta-row">
                <div className="ticket-form-field email-composer__field-flush">
                  <label htmlFor="email-composer-email-cta-label">{t('adminOps.email.ctaLabelLabel')}</label>
                  <input
                    id="email-composer-email-cta-label"
                    type="text"
                    placeholder={t('adminOps.email.ctaLabelPlaceholder')}
                    value={ctaLabel}
                    onChange={(e) => setCtaLabel(e.target.value)}
                  />
                </div>
                <div className="ticket-form-field email-composer__field-flush">
                  <label htmlFor="email-composer-email-cta-url">{t('adminOps.email.ctaUrlLabel')}</label>
                  <input
                    id="email-composer-email-cta-url"
                    type="url"
                    placeholder="https://..."
                    value={ctaUrl}
                    onChange={(e) => setCtaUrl(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Résultats */}
          {results && (
            <div className="portal-card email-composer__card">
              <div className="email-composer__results-title">
                <svg
                  aria-hidden="true"
                  focusable="false"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                {t('adminOps.email.resultsTitle')}
                <span className="email-composer__results-ok">{results.filter((r) => r.success).length} ✓</span>
                {results.filter((r) => !r.success).length > 0 && (
                  <span className="email-composer__results-ko">{results.filter((r) => !r.success).length} ✗</span>
                )}
              </div>
              <div className="email-composer__results-list">
                {results.map((r) => (
                  <div
                    key={r.email}
                    className="email-composer__result"
                    style={{
                      background: r.success
                        ? 'color-mix(in srgb, var(--good) 6%, transparent)'
                        : 'color-mix(in srgb, var(--critical) 6%, transparent)',
                      border: `1px solid ${r.success ? 'color-mix(in srgb, var(--good) 20%, transparent)' : 'color-mix(in srgb, var(--critical) 20%, transparent)'}`,
                    }}
                  >
                    <span
                      className="email-composer__result-icon"
                      style={{ color: r.success ? 'var(--good)' : 'var(--critical)' }}
                    >
                      {r.success ? '✓' : '✗'}
                    </span>
                    <span
                      className="email-composer__result-email"
                      style={{ color: r.success ? 'var(--good)' : 'var(--critical)' }}
                    >
                      {r.email}
                    </span>
                    {r.error && <span className="email-composer__result-error">{r.error}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
