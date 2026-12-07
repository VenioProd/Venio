import path from 'path'
import BillingDocument from '../../models/BillingDocument.js'
import Project from '../../models/Project.js'
import User from '../../models/User.js'
import { createSaleEntryFromBilling } from '../accounting/billingToEntry.js'
import { generateBillingPdf } from '../pdfBilling.js'
import { issuePlainInvoice, issueProjectInvoice } from '../projectFinance/issueInvoice.js'
import { paymentLinkUrl } from '../stripe/paymentLinks.js'
import { assertTransactionsSupported } from '../transaction.js'
import { defaultDueAt } from './invoiceIssuance.js'

const httpError = (status: number, message: string) => Object.assign(new Error(message), { status })

/**
 * Émission (brouillon) ou régénération (document émis) d'un devis, d'une facture ou d'un avoir, avec son PDF.
 * Chemin unique de l'écran d'administration (`POST /api/admin/billing/:id/generate-pdf`) et de l'API agent
 * (`POST /billing/:id/issue`).
 *
 * Facture ou avoir : l'émission passe d'abord (mentions obligatoires, numéro définitif pris au compteur dans
 * la transaction, statut émis), le PDF ensuite pour qu'il porte le numéro définitif. Un PDF en échec se
 * régénère sur le document émis. Lève `InvoiceNotIssuableError` (422) si une mention manque.
 */
export async function generateBillingDocument(docId: string, userId: string) {
  const doc = await BillingDocument.findById(docId)
  if (!doc) throw httpError(404, 'Billing document not found')
  if ((doc.financeLink || doc.creditedInvoice) && doc.status === 'CANCELLED') {
    throw httpError(409, 'Une facture d’échéance annulée ne peut pas être émise')
  }
  if (doc.type === 'INVOICE') await assertTransactionsSupported()
  const project = await Project.findById(doc.project).lean()
  const client = await User.findById(doc.client).lean()
  if (!project || !client) throw httpError(400, 'Project or client not found')

  const wasDraft = doc.status === 'DRAFT'
  doc.issuedAt ||= new Date()
  // Date d'échéance : mention obligatoire de toute facture, posée à l'émission si elle manque.
  if (doc.type === 'INVOICE' && !doc.dueAt) doc.dueAt = await defaultDueAt(doc.issuedAt)

  const storagePathFor = (number: string) =>
    path.join('uploads', 'billing', doc.project.toString(), `${doc.type}-${number.replace(/\//g, '-')}.pdf`)

  let saleEntry: unknown = null
  let accountingWarning: string | null = null
  let storagePath = storagePathFor(doc.number)
  if (doc.financeLink || doc.creditedInvoice) {
    const issued = await issueProjectInvoice(doc, storagePathFor, userId)
    saleEntry = issued.entry
    storagePath = issued.storagePath
  } else if (doc.type === 'INVOICE' && wasDraft) {
    storagePath = (await issuePlainInvoice(doc, storagePathFor)).storagePath
  } else {
    // Devis, ou facture déjà émise dont on régénère le PDF.
    doc.pdfStoragePath = storagePath
    if (wasDraft) doc.status = 'ISSUED'
    await doc.save()
  }
  const issuedDoc = (await BillingDocument.findById(doc._id))!
  await generateBillingPdf(issuedDoc, client, project, storagePath, { paymentUrl: await paymentLinkUrl(issuedDoc) })
  const updated = await BillingDocument.findById(doc._id).lean()

  // Hook comptable : écriture de vente d'une facture simple émise (idempotente).
  if (!doc.financeLink && !doc.creditedInvoice && updated && updated.type === 'INVOICE' && updated.status !== 'DRAFT') {
    try {
      const r = await createSaleEntryFromBilling(updated as any, { userId })
      saleEntry = r.entry
    } catch (err) {
      accountingWarning = `Écriture de vente non générée : ${(err as Error).message}`
    }
  }
  return {
    document: updated,
    accounting: saleEntry ? { saleEntry } : accountingWarning ? { warning: accountingWarning } : undefined,
  }
}
