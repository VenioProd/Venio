import { formatMoney } from '../../../i18n/format'
import type { HomeReceivables, OpenInvoice } from '../../../services/home'

/** Les factures d'un projet sont dans son onglet Détails. */
export const invoicePath = (invoice: OpenInvoice) => `/admin/projets/${invoice.projectId}?tab=details`

export const shortAmount = (value: number, currency = 'EUR') =>
  formatMoney(value, currency, { maximumFractionDigits: 0 })

/** Montants non nuls, chacun dans sa devise : ils ne s'additionnent pas. */
export const listAmounts = (amounts: { currency: string; amount: number }[]) =>
  amounts
    .filter(({ amount }) => amount)
    .map(({ currency, amount }) => shortAmount(amount, currency))
    .join(', ')

export const otherTotals = ({ others = [] }: HomeReceivables) =>
  listAmounts(others.map(({ currency, total }) => ({ currency, amount: total })))
