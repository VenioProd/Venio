import { Link } from 'react-router-dom'
import BentoList from '../../../../components/bento/BentoList'
import type { TileState } from '../../../../components/bento/layout'
import { useI18n } from '../../../../context/I18nContext'
import { formatAmounts, formatDate, formatMoney } from '../../../../i18n/format'
import type { HomeReceivables, OpenInvoice } from '../../../../services/home'
import { invoicePath, otherTotals, shortAmount } from '../invoices'

const BAR_PARTS = 6

/** Part de chaque facture dans le total ; les plus petites sont réunies. */
function InvoiceBar({ invoices }: { invoices: OpenInvoice[] }) {
  const parts = invoices.slice(0, BAR_PARTS - 1).map((i) => ({ amount: i.remainingTtc, late: i.overdue }))
  const rest = invoices.slice(BAR_PARTS - 1)
  if (rest.length)
    parts.push({ amount: rest.reduce((sum, i) => sum + i.remainingTtc, 0), late: rest.every((i) => i.overdue) })
  return (
    <div className="bt-share" aria-hidden="true">
      {parts.map((part, i) => (
        <i key={i} data-late={part.late || undefined} style={{ flexGrow: part.amount }} />
      ))}
    </div>
  )
}

/** Tuile bleu ciel : l'argent à recevoir. */
export default function ReceivablesTile({ state, data }: { state: TileState; data: HomeReceivables }) {
  const { t } = useI18n()
  const { invoices, total, overdue, others = [] } = data
  const late = invoices.filter((invoice) => invoice.overdue)
  const lateAmount = formatAmounts([
    { currency: 'EUR', amount: overdue },
    ...others.map(({ currency, overdue: amount }) => ({ currency, amount })),
  ])
  const otherAmounts = otherTotals(data)
  const note =
    late.length === 0
      ? t(invoices.length ? 'home.bento.owed.onTime' : 'home.bento.owed.none')
      : late.length === 1
        ? t('home.bento.owed.lateOne', { amount: lateAmount, name: late[0]!.clientName ?? late[0]!.number })
        : t('home.bento.owed.lateMany', { amount: lateAmount, count: late.length })

  const when = (invoice: OpenInvoice) => {
    if (!invoice.dueAt) return t('home.bento.owed.noDate')
    const date = formatDate(invoice.dueAt, { day: 'numeric', month: 'long' })
    return invoice.overdue
      ? t('home.bento.owed.lateSince', { date, count: invoice.daysLate })
      : t('home.bento.owed.dueOn', { date })
  }

  return (
    <>
      <h2>{t('home.bento.owed.title')}</h2>
      <p className="bt-huge bt-figure">{shortAmount(total)}</p>
      <div className="bt-foot">
        {total > 0 && <InvoiceBar invoices={invoices.filter((invoice) => invoice.currency === 'EUR')} />}
        {otherAmounts && <p>{t('home.bento.owed.others', { amounts: otherAmounts })}</p>}
        <p>{note}</p>
      </div>
      {state === 'open' && (
        <>
          <div className="bt-scroll">
            <BentoList
              label={t('home.bento.owed.title')}
              rows={invoices.map((invoice) => ({
                id: invoice.id,
                title: invoice.clientName ?? invoice.number,
                detail: invoice.clientName ? `${invoice.number}, ${when(invoice)}` : when(invoice),
                value: formatMoney(invoice.remainingTtc, invoice.currency),
                to: invoicePath(invoice),
              }))}
            />
          </div>
          {late[0] && (
            <div className="bt-actions">
              <Link className="bt-btn bt-btn--main" to={invoicePath(late[0])}>
                {t('home.bento.owed.openLate', { name: late[0].clientName ?? late[0].number })}
              </Link>
            </div>
          )}
        </>
      )}
    </>
  )
}
