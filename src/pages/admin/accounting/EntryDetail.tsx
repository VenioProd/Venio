import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import AccountingLayout from './AccountingLayout'
import { getEntry, validateEntry, deleteEntry, listAuditLogForEntity } from '../../../services/accounting'
import { useAuth } from '../../../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../../../lib/permissions'
import type { IAccountingEntry, IAccountingLine, IAuditEntry } from '../../../types/accounting'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { formatDate, formatDateTime, formatMoney } from '../../../i18n/format'
import { confirmDialog } from '../../../components/ui/dialogs'

const EntryDetail = () => {
  const { t } = useI18n()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const canManage = hasPermission(user, PERMISSIONS.MANAGE_ACCOUNTING)

  const [entry, setEntry] = useState<IAccountingEntry | null>(null)
  const [lines, setLines] = useState<IAccountingLine[]>([])
  const [auditEvents, setAuditEvents] = useState<IAuditEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function reload() {
    if (!id) return
    setLoading(true)
    try {
      const r = await getEntry(id)
      setEntry(r.entry)
      setLines(r.lines || [])
      try {
        const auditR = await listAuditLogForEntity('AccountingEntry', id)
        setAuditEvents(auditR.items || auditR.logs || [])
      } catch {
        setAuditEvents([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    reload()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  async function handleValidate() {
    if (!id) return
    const ok = await confirmDialog({
      title: t('accAccounts.confirm.validateEntry'),
      message: t('accAccounts.entry.confirmValidate'),
      confirmLabel: t('accAccounts.confirm.validateEntry'),
      variant: 'warning',
    })
    if (!ok) return
    try {
      await validateEntry(id)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    }
  }

  async function handleDelete() {
    if (!id) return
    const confirmed = await confirmDialog({
      title: t('accAccounts.confirm.deleteDraft'),
      message: t('accAccounts.entry.confirmDeleteDraft'),
      confirmLabel: t('accAccounts.confirm.deleteDraft'),
      variant: 'danger',
    })
    if (!confirmed) return
    try {
      await deleteEntry(id)
      navigate('/admin/comptabilite/ecritures')
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    }
  }

  if (loading || !entry) {
    return (
      <AccountingLayout title={t('accAccounts.entry.title')}>
        <p style={{ color: 'var(--text-secondary)' }}>{t('accAccounts.common.loading')}</p>
      </AccountingLayout>
    )
  }

  const totalDebit = lines.reduce((s, l) => s + Number(l.debit || 0), 0)
  const totalCredit = lines.reduce((s, l) => s + Number(l.credit || 0), 0)

  return (
    <AccountingLayout
      title={entry.entryNumber}
      subtitle={`${entry.label} — ${formatDate(entry.date)}`}
      actions={
        <>
          <Link to="/admin/comptabilite/ecritures" className="portal-button secondary">
            {t('accAccounts.entry.backToList')}
          </Link>
          {entry.status === 'DRAFT' && canManage && (
            <>
              <button className="portal-button" onClick={handleValidate}>
                {t('accAccounts.entry.validate')}
              </button>
              <button
                className="portal-button secondary"
                onClick={handleDelete}
                style={{ borderColor: 'color-mix(in srgb, var(--critical) 40%, transparent)' }}
              >
                {t('accAccounts.entry.deleteDraft')}
              </button>
            </>
          )}
        </>
      }
    >
      {error && <div className="accounting-message error">{error}</div>}

      <section className="accounting-card">
        <h2>{t('accAccounts.entry.details')}</h2>
        <div className="accounting-form">
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.number')}</label>
            <div className="code" style={{ fontSize: '1rem' }}>
              {entry.entryNumber}
            </div>
          </div>
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.journal')}</label>
            <div className="code">{entry.journalCode}</div>
          </div>
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.date')}</label>
            <div>{formatDate(entry.date)}</div>
          </div>
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.status')}</label>
            <div>
              <span className={`accounting-badge ${entry.status.toLowerCase()}`}>{entry.status}</span>
            </div>
          </div>
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.source')}</label>
            <div>
              <span className={`accounting-badge ${entry.source === 'EXTERNAL' ? 'source-external' : 'locked'}`}>
                {entry.source}
              </span>
            </div>
          </div>
          <div className="accounting-form-field">
            <label>{t('accAccounts.col.piece')}</label>
            <div className="code">{entry.pieceRef || '—'}</div>
          </div>
          <div className="accounting-form-field full">
            <label>{t('accAccounts.col.label')}</label>
            <div>{entry.label}</div>
          </div>
          {entry.notes && (
            <div className="accounting-form-field full">
              <label>{t('accAccounts.col.notes')}</label>
              <div style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }}>{entry.notes}</div>
            </div>
          )}
        </div>
      </section>

      <section className="accounting-card">
        <h2>{t('accAccounts.entry.lines')}</h2>
        <div className="accounting-table-scroll">
          <table className="accounting-table">
            <caption className="sr-only">{t('accAccounts.entry.lines')}</caption>
            <thead>
              <tr>
                <th scope="col">{t('accAccounts.col.account')}</th>
                <th scope="col">{t('accAccounts.col.label')}</th>
                <th scope="col" className="amount">
                  {t('accAccounts.col.debit')}
                </th>
                <th scope="col" className="amount">
                  {t('accAccounts.col.credit')}
                </th>
                <th scope="col">{t('accAccounts.col.reconciliation')}</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l._id}>
                  <td>
                    <span className="code">{l.accountCode}</span>{' '}
                    <span style={{ color: 'var(--text-secondary)' }}>— {l.accountLabel}</span>
                  </td>
                  <td>{l.label}</td>
                  <td className="amount">{formatMoney(Number(l.debit))}</td>
                  <td className="amount">{formatMoney(Number(l.credit))}</td>
                  <td className="code">{l.lettrage || '—'}</td>
                </tr>
              ))}
              <tr>
                <td
                  colSpan={2}
                  style={{
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '0.78rem',
                    letterSpacing: 'normal',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('accAccounts.entry.totals')}
                </td>
                <td className="amount" style={{ fontWeight: 700 }}>
                  {formatMoney(totalDebit)}
                </td>
                <td className="amount" style={{ fontWeight: 700 }}>
                  {formatMoney(totalCredit)}
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {auditEvents.length > 0 && (
        <section className="accounting-card">
          <h2>{t('accAccounts.entry.auditHistory')}</h2>
          <div className="accounting-table-scroll">
            <table className="accounting-table">
              <caption className="sr-only">{t('accAccounts.entry.auditHistory')}</caption>
              <thead>
                <tr>
                  <th scope="col">{t('accAccounts.col.date')}</th>
                  <th scope="col">{t('accAccounts.entry.auditAction')}</th>
                  <th scope="col">{t('accAccounts.entry.auditActor')}</th>
                  <th scope="col">{t('accAccounts.col.details')}</th>
                </tr>
              </thead>
              <tbody>
                {auditEvents.map((ev) => (
                  <tr key={ev._id}>
                    <td style={{ whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>
                      {formatDateTime(ev.createdAt, {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      })}
                    </td>
                    <td>
                      <span className="accounting-badge source-external">{ev.action}</span>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {ev.actor?.userEmail || ev.actor?.externalSourceSlug || ev.actor?.type || '—'}
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{ev.summary || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </AccountingLayout>
  )
}

export default EntryDetail
