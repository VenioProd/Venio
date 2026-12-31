import { formatAmounts, formatMoney } from '../../../i18n/format'
import type { HomeReceivables, OpenInvoice } from '../../../services/home'

/** Les factures d'un projet sont dans son onglet Détails. */
export const invoicePath = (invoice: OpenInvoice) => `/admin/projets/${invoice.projectId}?tab=details`

export const shortAmount = (value: number, currency = 'EUR') =>
  formatMoney(value, currency, { maximumFractionDigits: 0 })

/** Reste dû hors euros, ou une chaîne vide. */
export const otherTotals = ({ others = [] }: HomeReceivables) =>
  others.length ? formatAmounts(others.map(({ currency, total }) => ({ currency, amount: total }))) : ''
