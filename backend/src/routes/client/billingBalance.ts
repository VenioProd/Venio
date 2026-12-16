import BillingDocument from '../../models/BillingDocument.js'
import { invoicePaymentBalance } from '../../lib/projectFinance/payments.js'
import type { IBillingDocument } from '../../types/models/index.js'

export async function clientInvoiceRemainingCents(invoice: IBillingDocument) {
  if (invoice.type !== 'INVOICE' || invoice.creditedInvoice || invoice.total < 0) return null
  if (invoice.total === 0) return 0
  const invoiceForBalance =
    invoice.subtotal === 0 && invoice.taxTotal === 0
      ? BillingDocument.hydrate({ ...invoice.toObject(), subtotal: invoice.total })
      : invoice
  const { remainingTtcCents } = await invoicePaymentBalance(invoiceForBalance, null)
  return Math.max(0, remainingTtcCents)
}
