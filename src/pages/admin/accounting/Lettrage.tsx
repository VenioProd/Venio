import { useCallback, useEffect, useMemo, useState } from 'react'
import AccountingLayout from './AccountingLayout'
import {
  listAccounts,
  listUnletteredLines,
  listLetteredLines,
  letterLines,
  unletterCode,
} from '../../../services/accounting'
import type { IChartOfAccount, ILetteredData, IUnletteredData } from '../../../types/accounting'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { formatDate as formatDateIntl, formatMoney } from '../../../i18n/format'
import { confirmDialog } from '../../../components/ui/dialogs'

function formatEur(n: unknown): string {
  const value = Number(n)
  if (!Number.isFinite(value)) return '—'
  return formatMoney(value)
}

function formatDate(d: string | undefined | null): string {
  if (!d) return '—'
  return formatDateIntl(d) || '—'
}

const EMPTY_UNLETTERED: IUnletteredData = { account: null, lines: [] }
const EMPTY_LETTERED: ILetteredData = { account: null, groups: [] }

const Lettrage = () => {
  const { t } = useI18n()
  const [lettrableAccounts, setLettrableAccounts] = useState<IChartOfAccount[]>([])
  const [accountCode, setAccountCode] = useState('')

  const [unlettered, setUnlettered] = useState<IUnletteredData>(EMPTY_UNLETTERED)
  const [lettered, setLettered] = useState<ILetteredData>(EMPTY_LETTERED)

  const [accountsLoading, setAccountsLoading] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [success, setSuccess] = useState('')

  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [lettering, setLettering] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setAccountsLoading(true)
      try {
        const all = await listAccounts({ active: true })
        const lettrables = (all || []).filter((a) => a.isLettrable === true)
        if (cancelled) return
        setLettrableAccounts(lettrables)

        const default411 = lettrables.find((a) => a.code === '411000')
        const first = lettrables[0]
        if (default411) setAccountCode(default411.code)
        else if (first) setAccountCode(first.code)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : translate('common.error'))
      } finally {
        if (!cancelled) setAccountsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const reload = useCallback(async () => {
    if (!accountCode) return
    setLoading(true)
    setError('')
    setSelected(new Set())
    try {
      const [u, l] = await Promise.all([listUnletteredLines(accountCode), listLetteredLines(accountCode)])
      setUnlettered(u || EMPTY_UNLETTERED)
      setLettered(l || EMPTY_LETTERED)
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    } finally {
      setLoading(false)
    }
  }, [accountCode])

  useEffect(() => {
    if (accountCode) reload()
  }, [accountCode, reload])

  function toggle(id: string) {
    const s = new Set(selected)
    if (s.has(id)) s.delete(id)
    else s.add(id)
    setSelected(s)
    setInfo('')
    setSuccess('')
  }

  const { totalDebit, totalCredit, diff, balanced } = useMemo(() => {
    let d = 0
    let c = 0
    for (const line of unlettered.lines || []) {
      if (selected.has(line._id)) {
        d += Number(line.debit) || 0
        c += Number(line.credit) || 0
      }
    }
    const delta = d - c
    return {
      totalDebit: d,
      totalCredit: c,
      diff: delta,
      balanced: Math.abs(delta) < 0.01,
    }
  }, [selected, unlettered])

  const suggestionIds = useMemo(() => {
    if (selected.size !== 1) return new Set<string>()
    const [onlyId] = Array.from(selected)
    const src = (unlettered.lines || []).find((l) => l._id === onlyId)
    if (!src) return new Set<string>()
    const target: 'credit' | 'debit' = (Number(src.debit) || 0) > 0 ? 'credit' : 'debit'
    const amount = Number(src.debit) || 0 || Number(src.credit) || 0
    if (!amount) return new Set<string>()
    const ids = new Set<string>()
    for (const l of unlettered.lines || []) {
      if (l._id === onlyId) continue
      const v = Number(l[target]) || 0
      if (Math.abs(v - amount) < 0.01) ids.add(l._id)
    }
    return ids
  }, [selected, unlettered])

  async function handleLetter() {
    if (selected.size < 2) return
    setLettering(true)
    setError('')
    setSuccess('')
    setInfo('')
    try {
      const ids = Array.from(selected)
      const r = await letterLines(ids)
      if (r.partial) {
        setInfo(
          t('accAccounts.recon.partialCreated', {
            code: r.code,
            count: r.lineCount,
            amount: formatEur(Math.abs(Number(r.totalDebit) - Number(r.totalCredit))),
          }),
        )
      } else {
        setSuccess(
          t('accAccounts.recon.created', {
            code: r.code,
            count: r.lineCount,
            amount: formatEur(Number(r.totalDebit)),
          }),
        )
      }
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    } finally {
      setLettering(false)
    }
  }

  async function handleUnletter(code: string) {
    const ok = await confirmDialog({
      title: t('accAccounts.confirm.unreconcile', { code }),
      message: t('accAccounts.recon.confirmUnreconcile', { code }),
      confirmLabel: t('accAccounts.confirm.unreconcile', { code }),
      variant: 'warning',
    })
    if (!ok) return
    setError('')
    setSuccess('')
    setInfo('')
    try {
      const r = await unletterCode(accountCode, code)
      setSuccess(t('accAccounts.recon.removed', { code, count: r.unlinked }))
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : translate('common.error'))
    }
  }

  const account = unlettered.account || lettered.account
  const showSuggestions = suggestionIds.size > 0

  return (
    <AccountingLayout title={t('accAccounts.nav.reconciliation')} subtitle={t('accAccounts.recon.subtitle')}>
      {error && <div className="accounting-message error">{error}</div>}
      {info && <div className="accounting-message info">{info}</div>}
      {success && <div className="accounting-message success">{success}</div>}

      <section className="accounting-card" style={{ marginBottom: 16 }}>
        <div className="accounting-toolbar">
          <div className="accounting-form-field" style={{ flex: 1, minWidth: 280 }}>
            <label htmlFor="lettrage-recon-account">{t('accAccounts.recon.accountLabel')}</label>
            {accountsLoading ? (
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{t('accAccounts.recon.loadingAccounts')}</p>
            ) : lettrableAccounts.length === 0 ? (
              <p
                style={{
                  color: 'color-mix(in srgb, var(--critical) 85%, transparent)',
                  margin: 0,
                  fontSize: '0.88rem',
                }}
              >
                {t('accAccounts.recon.noAccounts')}
              </p>
            ) : (
              <select
                id="lettrage-recon-account"
                className="portal-input"
                value={accountCode}
                onChange={(e) => setAccountCode(e.target.value)}
              >
                {lettrableAccounts.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.code} — {a.label}
                  </option>
                ))}
              </select>
            )}
          </div>
          {account && (
            <div
              style={{
                alignSelf: 'flex-end',
                padding: '8px 12px',
                borderRadius: 'var(--r-md)',
                background: 'color-mix(in srgb, var(--primary) 8%, transparent)',
                border: '1px solid color-mix(in srgb, var(--primary) 25%, transparent)',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
              }}
            >
              <span className="code">{account.code}</span> — {account.label}
              {account.type && <span style={{ marginLeft: 8, color: 'var(--text-secondary)' }}>({account.type})</span>}
            </div>
          )}
        </div>
      </section>

      {!accountCode ? null : loading ? (
        <p style={{ color: 'var(--text-secondary)' }}>{t('accAccounts.common.loading')}</p>
      ) : (
        <>
          <section className="accounting-card" style={{ marginBottom: 16 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.05rem' }}>
                {t('accAccounts.recon.toReconcile')}
                <span
                  style={{
                    marginLeft: 10,
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    fontWeight: 400,
                  }}
                >
                  {t('accAccounts.recon.lineCount', { count: (unlettered.lines || []).length })}
                </span>
              </h2>
              <button className="portal-button" onClick={handleLetter} disabled={selected.size < 2 || lettering}>
                {lettering
                  ? t('accAccounts.recon.reconciling')
                  : selected.size > 0
                    ? t('accAccounts.recon.reconcileSelectionCount', { count: selected.size })
                    : t('accAccounts.recon.reconcileSelection')}
              </button>
            </div>

            {showSuggestions && (
              <div className="accounting-message info" style={{ marginBottom: 12 }}>
                {t('accAccounts.recon.suggestion', { count: suggestionIds.size })}
              </div>
            )}

            {(unlettered.lines || []).length === 0 ? (
              <div className="accounting-empty">
                {t('accAccounts.recon.noLines')}
                <div className="hint">{t('accAccounts.recon.noLinesHint')}</div>
              </div>
            ) : (
              <>
                <div className="accounting-table-scroll">
                  <table className="accounting-table">
                    <caption className="sr-only">{t('accAccounts.recon.toReconcile')}</caption>
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: 32 }}>
                          <span className="sr-only">{t('a11y.selection')}</span>
                        </th>
                        <th scope="col">{t('accAccounts.col.date')}</th>
                        <th scope="col">{t('accAccounts.col.journal')}</th>
                        <th scope="col">{t('accAccounts.ledger.colEntryNumber')}</th>
                        <th scope="col">{t('accAccounts.col.piece')}</th>
                        <th scope="col">{t('accAccounts.col.label')}</th>
                        <th scope="col" className="amount">
                          {t('accAccounts.col.debit')}
                        </th>
                        <th scope="col" className="amount">
                          {t('accAccounts.col.credit')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {unlettered.lines.map((line) => {
                        const isSelected = selected.has(line._id)
                        const isSuggested = suggestionIds.has(line._id)
                        return (
                          <tr
                            key={line._id}
                            style={
                              isSuggested
                                ? {
                                    background: 'color-mix(in srgb, var(--warning) 8%, transparent)',
                                    outline: '1px solid color-mix(in srgb, var(--warning) 35%, transparent)',
                                  }
                                : undefined
                            }
                          >
                            <td>
                              <input
                                type="checkbox"
                                aria-label={t('a11y.selectRow', { name: line.entryNumber ?? line.label })}
                                checked={isSelected}
                                onChange={() => toggle(line._id)}
                              />
                            </td>
                            <td>{formatDate(line.date)}</td>
                            <td className="code">{line.journalCode}</td>
                            <td className="code">{line.entryNumber}</td>
                            <td className="code">{line.pieceRef || '—'}</td>
                            <td>{line.label}</td>
                            <td className="amount">{Number(line.debit) > 0 ? formatEur(line.debit) : '—'}</td>
                            <td className="amount">{Number(line.credit) > 0 ? formatEur(line.credit) : '—'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                <div
                  className={`accounting-totals ${
                    selected.size > 0 && balanced ? 'balanced' : selected.size > 0 ? 'unbalanced' : ''
                  }`}
                  style={{ marginTop: 14 }}
                >
                  <div>
                    <div className="label">{t('accAccounts.recon.selectedDebit')}</div>
                    <div className="value">{formatEur(totalDebit)}</div>
                  </div>
                  <div>
                    <div className="label">{t('accAccounts.recon.selectedCredit')}</div>
                    <div className="value">{formatEur(totalCredit)}</div>
                  </div>
                  <div>
                    <div className="label">{t('accAccounts.recon.difference')}</div>
                    <div className="value">
                      {selected.size === 0 ? (
                        <span style={{ color: 'var(--text-secondary)' }}>—</span>
                      ) : balanced ? (
                        <span className="accounting-badge validated" style={{ fontSize: '0.78rem' }}>
                          {t('accAccounts.trial.balanced')}
                        </span>
                      ) : (
                        <span className="accounting-badge draft" style={{ fontSize: '0.78rem' }}>
                          {t('accAccounts.balanceSheet.imbalance', { amount: formatEur(Math.abs(diff)) })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </section>

          <section className="accounting-card">
            <h2 style={{ margin: '0 0 12px 0', fontSize: '1.05rem' }}>
              {t('accAccounts.recon.reconciled')}
              <span
                style={{
                  marginLeft: 10,
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 400,
                }}
              >
                {t('accAccounts.recon.groupCount', { count: (lettered.groups || []).length })}
              </span>
            </h2>

            {(lettered.groups || []).length === 0 ? (
              <div className="accounting-empty">
                {t('accAccounts.recon.noGroups')}
                <div className="hint">{t('accAccounts.recon.noGroupsHint')}</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {lettered.groups.map((g) => {
                  const groupBalanced = Math.abs(Number(g.totalDebit) - Number(g.totalCredit)) < 0.01
                  return (
                    <div
                      key={g.code}
                      style={{
                        padding: 16,
                        borderRadius: 'var(--r-lg)',
                        background: 'color-mix(in srgb, var(--text-primary) 3%, transparent)',
                        border: '1px solid color-mix(in srgb, var(--primary) 18%, transparent)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 10,
                          flexWrap: 'wrap',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                          <span
                            className="code"
                            style={{
                              fontSize: '1.4rem',
                              fontWeight: 700,
                              color: 'var(--primary)',
                            }}
                          >
                            {g.code}
                          </span>
                          <span
                            style={{
                              color: 'var(--text-secondary)',
                              fontSize: '0.88rem',
                            }}
                          >
                            {t('accAccounts.recon.groupSummary', {
                              count: g.lineCount,
                              debit: formatEur(g.totalDebit),
                              credit: formatEur(g.totalCredit),
                              date: formatDate(g.lettrageDate),
                            })}
                          </span>
                          {!groupBalanced && (
                            <span className="accounting-badge draft" style={{ fontSize: '0.72rem' }}>
                              {t('accAccounts.recon.partial')}
                            </span>
                          )}
                        </div>
                        <div className="accounting-row-actions">
                          <button type="button" className="danger" onClick={() => handleUnletter(g.code)}>
                            {t('accAccounts.recon.unreconcile')}
                          </button>
                        </div>
                      </div>

                      <div className="accounting-table-scroll">
                        <table className="accounting-table">
                          <caption className="sr-only">{t('accAccounts.recon.reconciled')}</caption>
                          <thead>
                            <tr>
                              <th scope="col">{t('accAccounts.col.date')}</th>
                              <th scope="col">{t('accAccounts.col.journal')}</th>
                              <th scope="col">{t('accAccounts.ledger.colEntryNumber')}</th>
                              <th scope="col">{t('accAccounts.col.label')}</th>
                              <th scope="col" className="amount">
                                {t('accAccounts.col.debit')}
                              </th>
                              <th scope="col" className="amount">
                                {t('accAccounts.col.credit')}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {(g.lines || []).map((line) => (
                              <tr key={line._id}>
                                <td>{formatDate(line.date)}</td>
                                <td className="code">{line.journalCode}</td>
                                <td className="code">{line.entryNumber}</td>
                                <td>{line.label}</td>
                                <td className="amount">{Number(line.debit) > 0 ? formatEur(line.debit) : '—'}</td>
                                <td className="amount">{Number(line.credit) > 0 ? formatEur(line.credit) : '—'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </>
      )}
    </AccountingLayout>
  )
}

export default Lettrage
