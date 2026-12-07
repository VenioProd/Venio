import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import AccountingLayout from './AccountingLayout'
import {
  getAccountingSettings,
  updateAccountingSettings,
  listFiscalYears,
  createFiscalYear,
  closeFiscalYear,
  seedPCG,
  listExternalSources,
  createExternalSource,
  rotateExternalSourceKey,
  deleteExternalSource,
} from '../../../services/accounting'
import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import type { ICompanySettings, IFiscalYear, IExternalSource } from '../../../types/accounting'
import FiscalYearsSection from './settings-sections/FiscalYearsSection'
import { IntegrationsSection } from './settings-sections/integrations-section'
import {
  CreateIntegrationModal,
  RevokeIntegrationModal,
  CredentialsModal,
} from './settings-sections/integrations-modals'
import { useI18n } from '../../../context/I18nContext'
import type { MessageKey } from '../../../i18n'
import { confirmDialog } from '../../../components/ui/dialogs'
import { isValidBic, isValidIban } from '../../../lib/iban'
import type { ICompanyIban } from '../../../types/accounting'

const SLUG_REGEX = /^[a-z0-9][a-z0-9-]+$/

interface GeneratedCredentials {
  apiKey: string
  webhookSecret: string
  sourceSlug: string
  sourceName: string
  warning?: string
  context: 'created' | 'rotated'
}

const FISCAL_REGIMES: { value: string; labelKey: MessageKey }[] = [
  { value: 'REEL_NORMAL', labelKey: 'accVat.settings.regimeNormal' },
  { value: 'REEL_SIMPLIFIE', labelKey: 'accVat.settings.regimeSimplified' },
  { value: 'MICRO', labelKey: 'accVat.settings.regimeMicro' },
]

const VAT_PERIODICITIES: { value: string; labelKey: MessageKey }[] = [
  { value: 'MENSUEL', labelKey: 'accVat.settings.periodMonthly' },
  { value: 'TRIMESTRIEL', labelKey: 'accVat.settings.periodQuarterly' },
  { value: 'ANNUEL', labelKey: 'accVat.settings.periodAnnual' },
]

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

function monthName(month: number, locale: string): string {
  const name = new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2020, month - 1, 1)),
  )
  return name.charAt(0).toUpperCase() + name.slice(1)
}

interface NewYearForm {
  code: string
  label: string
  startDate: string
  endDate: string
}

const EMPTY_IBAN: ICompanyIban = { label: '', iban: '', bic: '', bankName: '', isDefault: false }

/** Erreur de saisie d'un compte, avant l'envoi (le serveur refait le même contrôle). */
function ibanError(entry: ICompanyIban, t: (key: MessageKey) => string): string | null {
  if (!isValidIban(entry.iban || '')) return t('accVat.settings.ibanInvalid')
  if (entry.bic && !isValidBic(entry.bic)) return t('accVat.settings.bicInvalid')
  return null
}

const AccountingSettings = () => {
  const { t, locale } = useI18n()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_ACCOUNTING)
  const canLock = hasPermission(user, PERMISSIONS.LOCK_ACCOUNTING)

  const [settings, setSettings] = useState<ICompanySettings | null>(null)
  const [fiscalYears, setFiscalYears] = useState<IFiscalYear[]>([])
  const [externalSources, setExternalSources] = useState<IExternalSource[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [newYear, setNewYear] = useState<NewYearForm>({
    code: '',
    label: '',
    startDate: '',
    endDate: '',
  })

  // Intégrations externes
  const [credentials, setCredentials] = useState<GeneratedCredentials | null>(null)
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [revokeTarget, setRevokeTarget] = useState<IExternalSource | null>(null)
  const [rotatingId, setRotatingId] = useState<string | null>(null)

  async function reload() {
    setLoading(true)
    setError('')
    try {
      const [s, fy, sources] = await Promise.all([
        getAccountingSettings(),
        listFiscalYears(),
        listExternalSources().catch(() => [] as IExternalSource[]),
      ])
      setSettings(s)
      setFiscalYears(fy)
      setExternalSources(sources)
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.common.error'))
    } finally {
      setLoading(false)
    }
  }

  async function reloadExternalSources() {
    try {
      const sources = await listExternalSources()
      setExternalSources(sources)
    } catch {
      // ignore — section facultative
    }
  }

  async function copyToClipboard(value: string, fieldKey: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(fieldKey)
      setTimeout(() => {
        setCopiedField((current) => (current === fieldKey ? null : current))
      }, 1500)
    } catch {
      // ignore
    }
  }

  async function handleCreateIntegration(payload: {
    slug: string
    name: string
    description?: string
    autoValidateAll: boolean
  }): Promise<string | null> {
    try {
      const result = await createExternalSource(payload)
      setCredentials({
        apiKey: result.apiKey,
        webhookSecret: result.webhookSecret,
        sourceSlug: result.source.slug,
        sourceName: result.source.name,
        warning: result.warning,
        context: 'created',
      })
      setCreateOpen(false)
      setSuccess(t('accVat.settings.integrationCreated', { name: result.source.name }))
      await reloadExternalSources()
      return null
    } catch (err) {
      return err instanceof Error ? err.message : t('accVat.settings.createError')
    }
  }

  async function handleRotate(source: IExternalSource) {
    const ok = await confirmDialog({
      title: t('accVat.confirm.rotateKeys'),
      message: t('accVat.settings.confirmRotate', { name: source.name }),
      confirmLabel: t('accVat.confirm.rotateKeys'),
      variant: 'warning',
    })
    if (!ok) return
    setRotatingId(source._id)
    setError('')
    setSuccess('')
    try {
      const result = await rotateExternalSourceKey(source._id)
      setCredentials({
        apiKey: result.apiKey,
        webhookSecret: result.webhookSecret,
        sourceSlug: source.slug,
        sourceName: source.name,
        warning: result.warning,
        context: 'rotated',
      })
      await reloadExternalSources()
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.settings.rotateError'))
    } finally {
      setRotatingId(null)
    }
  }

  async function handleRevoke(source: IExternalSource): Promise<string | null> {
    try {
      await deleteExternalSource(source._id)
      setRevokeTarget(null)
      setSuccess(t('accVat.settings.integrationRevoked', { name: source.name }))
      await reloadExternalSources()
      return null
    } catch (err) {
      return err instanceof Error ? err.message : t('accVat.settings.revokeError')
    }
  }

  useEffect(() => {
    reload()
  }, [])

  async function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!settings) return
    setError('')
    setSuccess('')
    const invalid = (settings.ibanList || []).map((entry) => ibanError(entry, t)).find(Boolean)
    if (invalid) {
      setError(invalid)
      return
    }
    setSaving(true)
    try {
      const updated = await updateAccountingSettings(settings)
      setSettings(updated)
      setSuccess(t('accVat.settings.saved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.common.error'))
    } finally {
      setSaving(false)
    }
  }

  async function handleSeed() {
    const ok = await confirmDialog({
      title: t('accVat.confirm.seed'),
      message: t('accVat.settings.confirmSeed'),
      confirmLabel: t('accVat.confirm.seed'),
      variant: 'info',
    })
    if (!ok) return
    setError('')
    setSuccess('')
    try {
      const r = await seedPCG()
      setSuccess(
        t('accVat.settings.seeded', {
          accounts: r.created.accounts,
          journals: r.created.journals,
          vatRates: r.created.vatRates,
        }),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.common.error'))
    }
  }

  async function handleCreateYear(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    try {
      await createFiscalYear({
        code: newYear.code,
        label: newYear.label,
        startDate: newYear.startDate,
        endDate: newYear.endDate,
      })
      setNewYear({ code: '', label: '', startDate: '', endDate: '' })
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.common.error'))
    }
  }

  async function handleClose(id: string) {
    const ok = await confirmDialog({
      title: t('accVat.confirm.closeYear'),
      message: t('accVat.settings.confirmClose'),
      confirmLabel: t('accVat.confirm.closeYear'),
      variant: 'danger',
    })
    if (!ok) return
    try {
      await closeFiscalYear(id)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : t('accVat.common.error'))
    }
  }

  if (loading || !settings) {
    return (
      <AccountingLayout title={t('accVat.settings.title')}>
        <p style={{ color: 'var(--text-secondary)' }}>{t('accVat.common.loading')}</p>
      </AccountingLayout>
    )
  }

  return (
    <AccountingLayout title={t('accVat.settings.title')} subtitle={t('accVat.settings.subtitle')}>
      {error && <div className="accounting-message error">{error}</div>}
      {success && <div className="accounting-message success">{success}</div>}

      <section className="accounting-card">
        <h2>{t('accVat.settings.initHeading')}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t('accVat.settings.initText')}</p>
        <button className="portal-button" onClick={handleSeed} disabled={!canManage} style={{ marginTop: 8 }}>
          {t('accVat.settings.initButton')}
        </button>
      </section>

      <form className="accounting-card" onSubmit={handleSave}>
        <h2>{t('accVat.settings.legalHeading')}</h2>
        <div className="accounting-form">
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-legal-name">{t('accVat.settings.legalName')}</label>
            <input
              id="settings-settings-legal-name"
              className="portal-input"
              value={settings.legalName || ''}
              onChange={(e) => setSettings({ ...settings, legalName: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-legal-form">{t('accVat.settings.legalForm')}</label>
            <input
              id="settings-settings-legal-form"
              className="portal-input"
              value={settings.legalForm || ''}
              onChange={(e) => setSettings({ ...settings, legalForm: e.target.value })}
              placeholder={t('accVat.settings.legalFormPlaceholder')}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-siret">SIRET</label>
            <input
              id="settings-siret"
              className="portal-input"
              value={settings.siret || ''}
              onChange={(e) => setSettings({ ...settings, siret: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-siren">SIREN</label>
            <input
              id="settings-siren"
              className="portal-input"
              value={settings.siren || ''}
              onChange={(e) => setSettings({ ...settings, siren: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-vat-number">{t('accVat.settings.vatNumber')}</label>
            <input
              id="settings-settings-vat-number"
              className="portal-input"
              value={settings.vatNumber || ''}
              onChange={(e) => setSettings({ ...settings, vatNumber: e.target.value })}
              placeholder="FR12345678901"
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-ape-naf">{t('accVat.settings.apeNaf')}</label>
            <input
              id="settings-settings-ape-naf"
              className="portal-input"
              value={settings.apeNafCode || ''}
              onChange={(e) => setSettings({ ...settings, apeNafCode: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-rcs">RCS</label>
            <input
              id="settings-rcs"
              className="portal-input"
              value={settings.rcs || ''}
              onChange={(e) => setSettings({ ...settings, rcs: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-share-capital">{t('accVat.settings.shareCapital')}</label>
            <input
              id="settings-settings-share-capital"
              type="number"
              className="portal-input"
              value={settings.capitalSocial ?? ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  capitalSocial: e.target.value === '' ? null : Number(e.target.value),
                })
              }
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field full">
            <label htmlFor="settings-settings-address-line1">{t('accVat.settings.addressLine1')}</label>
            <input
              id="settings-settings-address-line1"
              className="portal-input"
              value={settings.address?.line1 || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, line1: e.target.value },
                })
              }
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-zip">{t('accVat.settings.zip')}</label>
            <input
              id="settings-settings-zip"
              className="portal-input"
              value={settings.address?.zip || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, zip: e.target.value },
                })
              }
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-city">{t('accVat.settings.city')}</label>
            <input
              id="settings-settings-city"
              className="portal-input"
              value={settings.address?.city || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, city: e.target.value },
                })
              }
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-country">{t('accVat.settings.country')}</label>
            <input
              id="settings-settings-country"
              className="portal-input"
              value={settings.address?.country || t('accVat.settings.countryDefault')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  address: { ...settings.address, country: e.target.value },
                })
              }
              disabled={!canManage}
            />
          </div>
        </div>

        <h2 style={{ marginTop: 28 }}>{t('accVat.settings.contactHeading')}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 0 }}>
          {t('accVat.settings.contactHint')}
        </p>
        <div className="accounting-form">
          <div className="accounting-form-field">
            <label htmlFor="company-contact-email">{t('accVat.settings.contactEmail')}</label>
            <input
              id="company-contact-email"
              type="email"
              className="portal-input"
              value={settings.contactEmail || ''}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="company-contact-phone">{t('accVat.settings.contactPhone')}</label>
            <input
              id="company-contact-phone"
              type="tel"
              className="portal-input"
              value={settings.contactPhone || ''}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="company-website">{t('accVat.settings.website')}</label>
            <input
              id="company-website"
              type="url"
              className="portal-input"
              placeholder="https://"
              value={settings.website || ''}
              onChange={(e) => setSettings({ ...settings, website: e.target.value })}
              disabled={!canManage}
            />
          </div>
        </div>

        <h2 style={{ marginTop: 28 }}>{t('accVat.settings.bankHeading')}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 0 }}>
          {t('accVat.settings.bankHint')}
        </p>
        {(settings.ibanList || []).length === 0 && (
          <p className="accounting-empty" style={{ padding: '8px 0' }}>
            {t('accVat.settings.bankEmpty')}
          </p>
        )}
        {(settings.ibanList || []).map((entry, index) => {
          const update = (patch: Partial<ICompanyIban>) =>
            setSettings({
              ...settings,
              ibanList: (settings.ibanList || []).map((item, i) =>
                i === index ? { ...item, ...patch } : patch.isDefault ? { ...item, isDefault: false } : item,
              ),
            })
          const problem = entry.iban ? ibanError(entry, t) : null
          return (
            <fieldset key={index} className="accounting-form" style={{ border: 0, padding: 0, marginBottom: 12 }}>
              <legend style={{ gridColumn: '1 / -1', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {t('accVat.settings.bankAccountN', { n: index + 1 })}
              </legend>
              <div className="accounting-form-field">
                <label htmlFor={`iban-label-${index}`}>{t('accVat.settings.bankLabel')}</label>
                <input
                  id={`iban-label-${index}`}
                  className="portal-input"
                  value={entry.label || ''}
                  onChange={(e) => update({ label: e.target.value })}
                  disabled={!canManage}
                />
              </div>
              <div className="accounting-form-field">
                <label htmlFor={`iban-bank-${index}`}>{t('accVat.settings.bankName')}</label>
                <input
                  id={`iban-bank-${index}`}
                  className="portal-input"
                  value={entry.bankName || ''}
                  onChange={(e) => update({ bankName: e.target.value })}
                  disabled={!canManage}
                />
              </div>
              <div className="accounting-form-field">
                <label htmlFor={`iban-iban-${index}`}>IBAN</label>
                <input
                  id={`iban-iban-${index}`}
                  className="portal-input"
                  value={entry.iban || ''}
                  placeholder="FR76 …"
                  aria-invalid={problem ? true : undefined}
                  aria-describedby={problem ? `iban-error-${index}` : undefined}
                  onChange={(e) => update({ iban: e.target.value })}
                  disabled={!canManage}
                />
                {problem && (
                  <small id={`iban-error-${index}`} role="alert" style={{ color: 'var(--critical)' }}>
                    {problem}
                  </small>
                )}
              </div>
              <div className="accounting-form-field">
                <label htmlFor={`iban-bic-${index}`}>BIC</label>
                <input
                  id={`iban-bic-${index}`}
                  className="portal-input"
                  value={entry.bic || ''}
                  onChange={(e) => update({ bic: e.target.value })}
                  disabled={!canManage}
                />
              </div>
              <div className="accounting-form-field" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input
                    type="radio"
                    name="default-iban"
                    checked={Boolean(entry.isDefault)}
                    onChange={() => update({ isDefault: true })}
                    disabled={!canManage}
                  />
                  {t('accVat.settings.bankDefault')}
                </label>
                {canManage && (
                  <button
                    type="button"
                    className="portal-button secondary"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        ibanList: (settings.ibanList || []).filter((_, i) => i !== index),
                      })
                    }
                  >
                    {t('accVat.settings.bankRemove')}
                  </button>
                )}
              </div>
            </fieldset>
          )
        })}
        {canManage && (settings.ibanList || []).length < 5 && (
          <button
            type="button"
            className="portal-button secondary"
            onClick={() =>
              setSettings({
                ...settings,
                ibanList: [
                  ...(settings.ibanList || []),
                  { ...EMPTY_IBAN, isDefault: (settings.ibanList || []).length === 0 },
                ],
              })
            }
          >
            {t('accVat.settings.bankAdd')}
          </button>
        )}

        <h2 style={{ marginTop: 28 }}>{t('accVat.settings.taxHeading')}</h2>
        <div className="accounting-form">
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-regime">{t('accVat.settings.regime')}</label>
            <select
              id="settings-settings-regime"
              className="portal-input"
              value={settings.fiscalRegime || 'REEL_NORMAL'}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  fiscalRegime: e.target.value as ICompanySettings['fiscalRegime'],
                })
              }
              disabled={!canManage}
            >
              {FISCAL_REGIMES.map((r) => (
                <option key={r.value} value={r.value}>
                  {t(r.labelKey)}
                </option>
              ))}
            </select>
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-vat-periodicity">{t('accVat.settings.vatPeriodicity')}</label>
            <select
              id="settings-settings-vat-periodicity"
              className="portal-input"
              value={settings.vatPeriodicity || 'MENSUEL'}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  vatPeriodicity: e.target.value as ICompanySettings['vatPeriodicity'],
                })
              }
              disabled={!canManage}
            >
              {VAT_PERIODICITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {t(p.labelKey)}
                </option>
              ))}
            </select>
          </div>
          <div className="accounting-form-field">
            <label htmlFor="fiscal-start-month">{t('accVat.settings.fiscalStartMonth')}</label>
            <select
              id="fiscal-start-month"
              className="portal-input"
              value={settings.fiscalYearStartMonth || 1}
              onChange={(e) => setSettings({ ...settings, fiscalYearStartMonth: Number(e.target.value) })}
              disabled={!canManage}
            >
              {MONTHS.map((month) => (
                <option key={month} value={month}>
                  {monthName(month, locale)}
                </option>
              ))}
            </select>
            <small style={{ color: 'var(--text-muted)' }}>{t('accVat.settings.fiscalStartMonthHint')}</small>
          </div>
          <div className="accounting-form-field">
            <label htmlFor="settings-settings-payment-terms">{t('accVat.settings.paymentTerms')}</label>
            <input
              id="settings-settings-payment-terms"
              type="number"
              min="0"
              className="portal-input"
              value={settings.paymentTermsDays ?? 30}
              onChange={(e) => setSettings({ ...settings, paymentTermsDays: Number(e.target.value) })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field">
            <label htmlFor="monthly-revenue-target">{t('accVat.settings.monthlyRevenueTarget')}</label>
            <input
              id="monthly-revenue-target"
              type="number"
              min="0"
              step="100"
              className="portal-input"
              value={settings.monthlyRevenueTarget ?? ''}
              placeholder={t('accVat.settings.monthlyRevenueTargetPlaceholder')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  monthlyRevenueTarget: e.target.value === '' ? null : Math.max(0, Number(e.target.value)),
                })
              }
              disabled={!canManage}
            />
            <small style={{ color: 'var(--text-muted)' }}>{t('accVat.settings.monthlyRevenueTargetHint')}</small>
          </div>
          <div className="accounting-form-field full">
            <label htmlFor="settings-settings-late-note">{t('accVat.settings.lateNote')}</label>
            <textarea
              id="settings-settings-late-note"
              className="portal-input"
              rows={2}
              value={settings.latePaymentRateNote || ''}
              onChange={(e) => setSettings({ ...settings, latePaymentRateNote: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field full">
            <label htmlFor="settings-settings-legal-mentions">{t('accVat.settings.legalMentions')}</label>
            <textarea
              id="settings-settings-legal-mentions"
              className="portal-input"
              rows={3}
              value={settings.legalMentions || ''}
              onChange={(e) => setSettings({ ...settings, legalMentions: e.target.value })}
              disabled={!canManage}
            />
          </div>
          <div className="accounting-form-field full">
            <label htmlFor="invoice-footer-note">{t('accVat.settings.invoiceFooterNote')}</label>
            <textarea
              id="invoice-footer-note"
              className="portal-input"
              rows={2}
              maxLength={500}
              value={settings.invoiceFooterNote || ''}
              onChange={(e) => setSettings({ ...settings, invoiceFooterNote: e.target.value })}
              disabled={!canManage}
            />
            <small style={{ color: 'var(--text-muted)' }}>{t('accVat.settings.invoiceFooterNoteHint')}</small>
          </div>
        </div>

        <div className="accounting-toolbar" style={{ marginTop: 20, justifyContent: 'flex-end' }}>
          <button type="submit" className="portal-button" disabled={!canManage || saving}>
            {saving ? t('accVat.settings.saving') : t('common.save')}
          </button>
        </div>
      </form>

      <FiscalYearsSection
        fiscalYears={fiscalYears}
        newYear={newYear}
        setNewYear={setNewYear}
        canLock={canLock}
        canManage={canManage}
        onClose={handleClose}
        onCreate={handleCreateYear}
      />

      <IntegrationsSection
        canManage={canManage}
        sources={externalSources}
        rotatingId={rotatingId}
        onOpenCreate={() => setCreateOpen(true)}
        onRotate={handleRotate}
        onRequestRevoke={setRevokeTarget}
      />

      {createOpen && (
        <CreateIntegrationModal
          existingSlugs={externalSources.map((s) => s.slug)}
          onCancel={() => setCreateOpen(false)}
          onSubmit={handleCreateIntegration}
        />
      )}

      {revokeTarget && (
        <RevokeIntegrationModal source={revokeTarget} onCancel={() => setRevokeTarget(null)} onConfirm={handleRevoke} />
      )}

      {credentials && (
        <CredentialsModal
          credentials={credentials}
          copiedField={copiedField}
          onCopy={copyToClipboard}
          onClose={() => setCredentials(null)}
        />
      )}
    </AccountingLayout>
  )
}

export default AccountingSettings
