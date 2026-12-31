import { Link } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { formatAmounts, formatDate, formatMoney } from '../../i18n/format'

/** Encours client renvoyé par /api/admin/dashboard (backend/src/lib/dashboard/revenue.ts). */
export interface ReceivablesSummary {
  outstandingTtc: number
  outstandingCount: number
  others?: { currency: string; total: number; overdue: number }[]
  overdueTtc: number
  overdueCount: number
  averageDaysLate: number
  topOverdue: Array<{
    id: string
    number: string
    projectId: string
    clientName: string | null
    dueAt: string
    remainingTtc: number
    currency: string
    daysLate: number
  }>
  generatedAt: string
}

const money = (n: number, currency = 'EUR') => formatMoney(n, currency, { maximumFractionDigits: 0 })

const amountsOf = (euros: number, others: { currency: string; amount: number }[]) =>
  formatAmounts([{ currency: 'EUR', amount: euros }, ...others])

/** Échu, chaque devise à part. */
export const overdueAmounts = ({ overdueTtc, others = [] }: ReceivablesSummary) =>
  amountsOf(
    overdueTtc,
    others.map(({ currency, overdue }) => ({ currency, amount: overdue })),
  )

const outstandingAmounts = ({ outstandingTtc, others = [] }: ReceivablesSummary) =>
  amountsOf(
    outstandingTtc,
    others.map(({ currency, total }) => ({ currency, amount: total })),
  )

/** Impayés et encours : totaux, retard moyen et plus gros retards, chacun menant à la facture du projet. */
export default function ReceivablesPanel({ data }: { data: ReceivablesSummary }) {
  const { t } = useI18n()
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
        {t('shared.receivables.outstanding', { amount: outstandingAmounts(data), count: data.outstandingCount })}
        <br />
        <strong style={{ color: data.overdueCount > 0 ? 'var(--critical)' : 'var(--text-primary)' }}>
          {t('shared.receivables.overdue', {
            amount: overdueAmounts(data),
            count: data.overdueCount,
            days: data.averageDaysLate,
          })}
        </strong>
      </p>
      {data.topOverdue.length === 0 ? (
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>{t('shared.receivables.empty')}</p>
      ) : (
        <div className="admin-command-stack">
          {data.topOverdue.map((invoice) => (
            <Link
              key={invoice.id}
              to={`/admin/projets/${invoice.projectId}?tab=details`}
              className="admin-command-line"
              aria-label={t('shared.receivables.open', { number: invoice.number })}
            >
              <span className="admin-command-dot" style={{ background: 'var(--critical)' }} />
              <span className="admin-command-line__main">
                <strong>
                  {invoice.number} · {money(invoice.remainingTtc, invoice.currency)}
                </strong>
                <small>
                  {invoice.clientName || t('shared.receivables.clientFallback')} ·{' '}
                  {t('shared.receivables.daysLate', { days: invoice.daysLate })}
                </small>
              </span>
              <time className="danger">{formatDate(invoice.dueAt, { day: '2-digit', month: 'short' })}</time>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
