import { useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { formatDate, formatMoney } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import { billingPdfUrl, listBillingDocuments } from '../../services/quotes'
import type { ClientBillingDocument } from '../../types/quote.types'
import { useClientResource } from './useClientResource'
import ClientBlockState from './ClientBlockState'
import './ClientPortal.css'

const TYPE_LABEL_KEYS: Record<string, MessageKey> = {
  QUOTE: 'client.billing.typeQuote',
  INVOICE: 'client.billing.typeInvoice',
}

function invoiceStatus(document: ClientBillingDocument, overdue: boolean): MessageKey {
  if (document.remainingTtcCents === 0) return 'client.billing.paid'
  if (document.status === 'PARTIALLY_PAID') return 'client.billing.partial'
  return overdue ? 'client.billing.overdue' : 'client.billing.pending'
}

const ClientBilling = () => {
  const { projectId = '' } = useParams()
  return <Billing key={projectId} projectId={projectId} />
}

const Billing = ({ projectId }: { projectId: string }) => {
  const { t } = useI18n()
  const billing = useClientResource(
    useCallback(
      async () => ({
        ...(await listBillingDocuments(projectId)),
        checkedAt: Date.now(),
      }),
      [projectId],
    ),
  )
  const documents = billing.data?.documents ?? []
  const totalsByCurrency = new Map<string, number>()
  for (const { currency, remainingTtcCents } of documents) {
    if (remainingTtcCents === null) continue
    totalsByCurrency.set(currency, (totalsByCurrency.get(currency) ?? 0) + remainingTtcCents)
  }
  const checkedAt = billing.data?.checkedAt ?? 0

  return (
    <div className="portal-container">
      <h1>{t('client.billing.title')}</h1>
      {billing.status !== 'ready' ? (
        <ClientBlockState resource={billing} error="client.billing.loadError" />
      ) : documents.length === 0 ? (
        <p>{t('client.billing.empty')}</p>
      ) : (
        <>
          {totalsByCurrency.size > 0 && (
            <p>
              <strong>{t('client.billing.remainingTotal')}</strong>{' '}
              {[...totalsByCurrency].map(([currency, cents]) => formatMoney(cents / 100, currency)).join(' · ')}
            </p>
          )}
          <ul className="portal-list">
            {documents.map((document) => {
              const { dueAt, remainingTtcCents } = document
              const overdue =
                dueAt !== null &&
                remainingTtcCents !== null &&
                remainingTtcCents > 0 &&
                new Date(dueAt).getTime() < checkedAt
              return (
                <li key={document._id}>
                  <strong>{document.number}</strong> — {t(TYPE_LABEL_KEYS[document.type])} —{' '}
                  {formatMoney(document.total, document.currency)}
                  {document.issuedAt && ` — ${t('client.billing.issuedOn', { date: formatDate(document.issuedAt) })}`}
                  {dueAt && ` — ${t('client.billing.dueOn', { date: formatDate(dueAt) })}`}
                  {remainingTtcCents !== null && ` — ${t(invoiceStatus(document, overdue))}`}
                  {overdue && document.status === 'PARTIALLY_PAID' && ` — ${t('client.billing.overdue')}`}{' '}
                  <a href={billingPdfUrl(projectId, document._id)}>{t('client.billing.download')}</a>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}

export default ClientBilling
