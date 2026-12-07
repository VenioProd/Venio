import BillingDocument from '../../models/BillingDocument.js'
import type { IBillingDocument } from '../../types/models/index.js'
import { createSaleEntryFromBilling } from '../accounting/billingToEntry.js'
import { assertInvoiceIssuable, assignDefinitiveInvoiceNumber, markIssuing } from '../billing/invoiceIssuance.js'
import { runInTransaction } from '../transaction.js'
import { invoiceAmountsCents } from './invoicing.js'
import { moneyError } from './money.js'
import { assertInvoiceHasNoReceipts } from './payments.js'

/**
 * Émet une facture d'échéance ou un avoir (ou réémet son PDF s'il est déjà émis), en une transaction :
 * mentions obligatoires contrôlées, numéro définitif pris au compteur, écriture de vente, passage au statut
 * émis. Le chemin du PDF dépend du numéro définitif : `storagePathFor` le calcule une fois celui-ci connu.
 */
export function issueProjectInvoice(
  doc: IBillingDocument,
  storagePathFor: (number: string) => string,
  userId: string,
): Promise<{ entry: unknown; number: string; storagePath: string }> {
  return runInTransaction(async (session) => {
    let original = null
    if (doc.creditedInvoice) {
      await BillingDocument.updateOne({ _id: doc.creditedInvoice }, { $currentDate: { updatedAt: true } }, { session })
      original = await BillingDocument.findById(doc.creditedInvoice).session(session)
      if (!original) throw moneyError('Facture d’origine introuvable')
      await assertInvoiceHasNoReceipts(original, session)
    }
    const current = await BillingDocument.findById(doc._id).session(session)
    if (!current || current.status !== doc.$locals.loadedStatus) {
      const err = moneyError('Le statut du document a changé ; rechargez-le')
      err.status = 409
      throw err
    }
    current.issuedAt = doc.issuedAt
    current.dueAt = doc.dueAt
    if (current.status === 'DRAFT') {
      await assertInvoiceIssuable(current, session)
      await assignDefinitiveInvoiceNumber(current, session)
      markIssuing(current)
    }
    const storagePath = storagePathFor(current.number)
    current.pdfStoragePath = storagePath
    const sale = await createSaleEntryFromBilling(current, { userId, session })
    if (current.status === 'DRAFT') current.status = 'ISSUED'
    await current.save({ session })
    if (original?.financeLink?.kind === 'INSTALLMENT') {
      const credits = await BillingDocument.find({
        creditedInvoice: original._id,
        status: { $in: ['ISSUED', 'SENT', 'PAID'] },
      }).session(session)
      const creditedHt = credits.reduce((sum, credit) => sum - invoiceAmountsCents(credit).htCents, 0)
      if (creditedHt === invoiceAmountsCents(original).htCents) {
        await BillingDocument.updateOne({ _id: original._id }, { $set: { financeKey: null } }, { session })
      }
    }
    return { entry: sale.entry, number: current.number, storagePath }
  })
}

/**
 * Émet une facture simple (hors échéancier) : mentions contrôlées, numéro définitif et statut émis dans la
 * même transaction. L'écriture de vente reste créée après, comme avant (idempotente).
 */
export function issuePlainInvoice(
  doc: IBillingDocument,
  storagePathFor: (number: string) => string,
): Promise<{ number: string; storagePath: string }> {
  return runInTransaction(async (session) => {
    const current = await BillingDocument.findById(doc._id).session(session)
    if (!current || current.status !== 'DRAFT') {
      const err = moneyError('Le statut du document a changé ; rechargez-le')
      err.status = 409
      throw err
    }
    current.issuedAt = doc.issuedAt
    current.dueAt = doc.dueAt
    await assertInvoiceIssuable(current, session)
    await assignDefinitiveInvoiceNumber(current, session)
    markIssuing(current)
    const storagePath = storagePathFor(current.number)
    current.pdfStoragePath = storagePath
    current.status = 'ISSUED'
    await current.save({ session })
    return { number: current.number, storagePath }
  })
}
