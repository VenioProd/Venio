import express, { Request, Response, NextFunction } from 'express'
import mongoose from 'mongoose'
import path from 'path'
import fs from 'fs/promises'
import auth from '../../middleware/auth.js'
import requireBrowserSession from '../../middleware/browserSession.js'
import idempotentRequest from '../../middleware/idempotentRequest.js'
import requireMfa from '../../middleware/mfa.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import Project from '../../models/Project.js'
import User from '../../models/User.js'
import BillingDocument from '../../models/BillingDocument.js'
import { canReadProject } from '../../lib/adminProjectAccess.js'
import CompanySettings from '../../models/CompanySettings.js'
import AccountingEntry from '../../models/AccountingEntry.js'
import AccountingLine from '../../models/AccountingLine.js'
import { getNextSequence } from '../../models/Sequence.js'
import { generateBillingPdf } from '../../lib/pdfBilling.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import { sendInvoiceEmail, sendInvoiceReminderEmail, sendQuoteAvailableEmail } from '../../lib/email.js'
import { appUrl, APP_PATHS } from '../../lib/appUrls.js'
import { paymentLinkUrl } from '../../lib/stripe/paymentLinks.js'
import { createNotification } from '../../lib/notifications.js'
import { notifySuperAdmins } from '../../lib/notifyHelpers.js'
import { createSaleEntryFromBilling, buildBillingIdempotencyKey } from '../../lib/accounting/billingToEntry.js'
import ProjectPayment from '../../models/ProjectPayment.js'
import { issueProjectInvoice } from '../../lib/projectFinance/issueInvoice.js'
import { invoicePaymentBalance, markInvoicePaid } from '../../lib/projectFinance/payments.js'
import { expireInvoiceCheckout } from '../../lib/stripe/checkoutSession.js'
import { createPaymentEntryFromBilling } from '../../lib/accounting/paymentToEntry.js'
import { computeBillingTotals } from '../../lib/projectFinance/vatBreakdown.js'
import { assertTransactionsSupported, runInTransaction } from '../../lib/transaction.js'
import { createBillingDocument } from '../../lib/billingDocument.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)
// Les factures suivent le périmètre de lecture du projet, en lecture comme en écriture.
router.use(async (req, res, next) => {
  try {
    if (req.user!.role !== 'COMMERCIAL') return next()
    const [first, second] = req.path.split('/').slice(1).map(decodeURIComponent)
    const byProject = first?.toLowerCase() === 'projects'
    if (!byProject && !mongoose.isObjectIdOrHexString(first)) return next()
    const projectId = byProject
      ? second
      : (await BillingDocument.findById(first).select('project').lean())?.project?.toString()
    if (projectId && !(await canReadProject(req.user!, projectId))) {
      return res.status(404).json({ error: 'Projet non trouvé' })
    }
    return next()
  } catch (err) {
    return next(err)
  }
})

// List billing documents for a project
router.get(
  '/projects/:projectId/billing-documents',
  requirePermission(PERMISSIONS.VIEW_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await Project.findById(req.params.projectId)
      if (!project) {
        return res.status(404).json({ error: 'Project not found' })
      }
      const docs = await BillingDocument.find({ project: project._id }).sort({ createdAt: -1 }).lean()
      return res.json({ documents: docs })
    } catch (err) {
      return next(err)
    }
  },
)

// Create quote for a project (auto number, default line from budget)
router.post(
  '/projects/:projectId/quotes',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await Project.findById(req.params.projectId).lean()
      if (!project) {
        return res.status(404).json({ error: 'Project not found' })
      }
      const client = await User.findById(project.client).lean()
      if (!client) {
        return res.status(400).json({ error: 'Client not found' })
      }

      const { value, formatted } = await getNextSequence('quoteNumber', {
        prefix: 'DEV-',
        padding: 4,
      })
      const budgetAmount = (project as any).budget?.amount ?? 0
      const currency = (project as any).budget?.currency || 'EUR'
      const rawLines =
        req.body?.lines && Array.isArray(req.body.lines) && req.body.lines.length > 0
          ? req.body.lines.map((l: any) => ({
              description: l.description || (project as any).name || 'Prestation',
              quantity: Number(l.quantity) || 1,
              unitPrice: Number(l.unitPrice) || budgetAmount,
              taxRate: Number(l.taxRate) || 0,
              total: l.total === undefined || l.total === null ? undefined : Number(l.total),
            }))
          : [
              {
                description: (project as any).summary || (project as any).name || 'Prestation',
                quantity: 1,
                unitPrice: budgetAmount,
                taxRate: 0,
              },
            ]

      const { lines, subtotal, taxTotal, total } = computeBillingTotals(rawLines)

      const doc = await runInTransaction((session) =>
        createBillingDocument(
          {
            type: 'QUOTE',
            number: formatted,
            project: project._id,
            client: project.client,
            status: 'DRAFT',
            lines,
            subtotal,
            taxTotal,
            total,
            currency,
            note: req.body?.note || '',
            createdBy: req.user!.id,
          },
          session,
        ),
      )

      const fullDoc = await BillingDocument.findById(doc._id).lean()

      // Notif aux super admins
      notifySuperAdmins({
        type: 'BILLING_QUOTE_CREATED',
        title: `Nouveau devis ${formatted}`,
        message: `${(project as any).name} — ${total.toLocaleString('fr-FR')} ${currency}`,
        link: APP_PATHS.adminProjectTab(project._id, 'billing'),
        metadata: { documentId: String(doc._id), projectId: String(project._id) },
        excludeUserId: req.user!.id,
      }).catch(() => {})

      return res.status(201).json({ document: fullDoc })
    } catch (err) {
      return next(err)
    }
  },
)

// Create invoice for a project (auto number)
router.post(
  '/projects/:projectId/invoices',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await Project.findById(req.params.projectId).lean()
      if (!project) {
        return res.status(404).json({ error: 'Project not found' })
      }

      const { formatted } = await getNextSequence('invoiceNumber', {
        prefix: 'FAC-',
        padding: 4,
      })

      const budgetAmount = (project as any).budget?.amount ?? (project as any).billing?.amountInvoiced ?? 0
      const currency = (project as any).budget?.currency || 'EUR'
      const rawLines =
        req.body?.lines && Array.isArray(req.body.lines) && req.body.lines.length > 0
          ? req.body.lines.map((l: any) => ({
              description: l.description || (project as any).name || 'Prestation',
              quantity: Number(l.quantity) || 1,
              unitPrice: Number(l.unitPrice) || budgetAmount,
              taxRate: Number(l.taxRate) || 0,
              total: l.total === undefined || l.total === null ? undefined : Number(l.total),
            }))
          : [
              {
                description: (project as any).summary || (project as any).name || 'Prestation',
                quantity: 1,
                unitPrice: budgetAmount,
                taxRate: 0,
              },
            ]

      const { lines, subtotal, taxTotal, total } = computeBillingTotals(rawLines)

      const doc = await runInTransaction((session) =>
        createBillingDocument(
          {
            type: 'INVOICE',
            number: formatted,
            project: project._id,
            client: project.client,
            status: 'DRAFT',
            lines,
            subtotal,
            taxTotal,
            total,
            currency,
            dueAt: req.body?.dueAt ? new Date(req.body.dueAt) : null,
            note: req.body?.note || '',
            createdBy: req.user!.id,
          },
          session,
        ),
      )

      const fullDoc = await BillingDocument.findById(doc._id).lean()

      // Notif aux super admins
      notifySuperAdmins({
        type: 'BILLING_INVOICE_CREATED',
        title: `Nouvelle facture ${formatted}`,
        message: `${(project as any).name} — ${total.toLocaleString('fr-FR')} ${currency}`,
        link: APP_PATHS.adminProjectTab(project._id, 'billing'),
        metadata: { documentId: String(doc._id), projectId: String(project._id) },
        excludeUserId: req.user!.id,
      }).catch(() => {})

      return res.status(201).json({ document: fullDoc })
    } catch (err) {
      return next(err)
    }
  },
)

// Get one billing document
router.get(
  '/:id',
  requirePermission(PERMISSIONS.VIEW_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id).lean()
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      return res.json({ document: doc })
    } catch (err) {
      return next(err)
    }
  },
)

// Update billing document (status, dates, lines)
router.patch(
  '/:id',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  (req: Request, res: Response, next: NextFunction) => {
    if (req.body?.status === 'PAID') return requirePermission(PERMISSIONS.MANAGE_ACCOUNTING)(req, res, next)
    next()
  },
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body || {}
      let doc = await BillingDocument.findById(req.params.id)
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      if (body.status === 'PARTIALLY_PAID') {
        return res.status(400).json({ error: 'Le statut partiellement payé est calculé depuis les encaissements' })
      }
      const markPaid = doc.type === 'INVOICE' && body.status === 'PAID'
      // Sans transactions, le paiement échouerait après l'enregistrement des autres champs.
      if (markPaid) await assertTransactionsSupported()

      // Une session Checkout ouverte resterait payable après l'annulation.
      if (body.status === 'CANCELLED' && doc.type === 'INVOICE') await expireInvoiceCheckout(String(doc._id))
      if (body.status !== undefined && !markPaid) {
        doc.status = body.status
      }
      if (body.paidAt !== undefined && !markPaid) {
        doc.paidAt = body.paidAt ? new Date(body.paidAt) : null
      }
      if (body.dueAt !== undefined) {
        doc.dueAt = body.dueAt ? new Date(body.dueAt) : null
      }
      if (body.note !== undefined) {
        doc.note = body.note
      }
      if (body.lines && Array.isArray(body.lines)) {
        const totals = computeBillingTotals(
          body.lines.map((l: any) => ({
            description: l.description || '',
            quantity: Number(l.quantity) || 1,
            unitPrice: Number(l.unitPrice) || 0,
            taxRate: Number(l.taxRate) || 0,
            total: l.total === undefined || l.total === null ? undefined : Number(l.total),
          })),
        )
        doc.lines = totals.lines
        doc.subtotal = totals.subtotal
        doc.taxTotal = totals.taxTotal
        doc.total = totals.total
      }
      await doc.save()

      let paymentEntry: unknown = null
      if (markPaid) {
        const result = await markInvoicePaid({
          invoice: doc,
          method: body.method,
          paidAt: body.paidAt,
          userId: req.user!.id,
        })
        if (result) paymentEntry = await AccountingEntry.findById(result.payment.entry).lean()
        doc = (await BillingDocument.findById(doc._id))!
      }

      return res.json({
        document: doc.toObject(),
        accounting: paymentEntry ? { paymentEntry } : undefined,
      })
    } catch (err) {
      return next(err)
    }
  },
)

// Mark as sent
router.post(
  '/:id/send',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id)
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      const payerEmail = doc.payer?.billingContact.email?.trim()
      if (doc.type === 'INVOICE' && doc.payer && doc.payer.kind !== 'CLIENT' && !payerEmail) {
        return res.status(400).json({ error: 'Renseignez l’e-mail de facturation du payeur avant l’envoi' })
      }
      const client = doc.client ? await User.findById(doc.client) : null
      const recipientEmail = payerEmail || client?.email
      // Le client lit ses factures et devis dans la facturation de son projet :
      // jamais un lien sous /admin (réservé à l'équipe).
      const clientBillingUrl = appUrl(APP_PATHS.clientProjectBilling(doc.project))
      if (!['PARTIALLY_PAID', 'PAID'].includes(doc.status)) {
        doc.status = 'SENT'
        doc.sentAt = new Date()
        await doc.save()
      }

      // Auto-email client when invoice is sent
      if (doc.type === 'INVOICE') {
        if (recipientEmail) {
          // Un payeur tiers n'a pas de compte client : il garde le lien de paiement.
          const downloadUrl = !doc.payer || doc.payer.kind === 'CLIENT' ? clientBillingUrl : undefined
          const amountStr = `${doc.total.toLocaleString('fr-FR')} ${doc.currency}`
          const dueDateStr = doc.dueAt ? doc.dueAt.toLocaleDateString('fr-FR') : 'Non définie'
          sendInvoiceEmail({
            to: recipientEmail,
            name: doc.payer?.billingContact.name || client?.name || recipientEmail,
            invoiceNumber: doc.number,
            amount: amountStr,
            dueDate: dueDateStr,
            downloadUrl,
            paymentUrl: await paymentLinkUrl(doc),
          }).catch(() => {})
        }
      } else if (doc.type === 'QUOTE' && recipientEmail) {
        const project = await Project.findById(doc.project).select('name').lean()
        sendQuoteAvailableEmail({
          to: recipientEmail,
          name: doc.payer?.billingContact.name || client?.name || recipientEmail,
          quoteLabel: doc.number,
          amount: `${doc.total.toLocaleString('fr-FR')} ${doc.currency}`,
          projectName: project?.name,
          viewUrl: clientBillingUrl,
        }).catch(() => {})
      }

      // Notif client (in-app — l'email peut être désactivé)
      if (doc.client && (!doc.payer || doc.payer.kind === 'CLIENT')) {
        createNotification({
          recipient: doc.client,
          type: 'BILLING_DOCUMENT_SENT',
          title: doc.type === 'INVOICE' ? `Nouvelle facture` : `Nouveau devis`,
          message: `${doc.number} — ${doc.total.toLocaleString('fr-FR')} ${doc.currency}`,
          link: APP_PATHS.clientProjectBilling(doc.project),
          metadata: { documentId: String(doc._id) },
        }).catch(() => {})
      }
      // Notif super admins (traçabilité)
      notifySuperAdmins({
        type: 'BILLING_DOCUMENT_SENT',
        title: `${doc.type === 'INVOICE' ? 'Facture' : 'Devis'} ${doc.number} envoyé(e)`,
        message: `Envoyé(e) au client`,
        link: APP_PATHS.adminProjectTab(doc.project, 'billing'),
        metadata: { documentId: String(doc._id) },
        excludeUserId: req.user!.id,
      }).catch(() => {})

      return res.json({ document: doc.toObject() })
    } catch (err) {
      return next(err)
    }
  },
)

router.post(
  '/:id/remind',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  idempotentRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id)
      if (!doc) return res.status(404).json({ error: 'Billing document not found' })
      // Un avoir est une facture de montant négatif : il n'y a rien à réclamer.
      if (
        doc.type !== 'INVOICE' ||
        doc.creditedInvoice ||
        !['ISSUED', 'SENT', 'PARTIALLY_PAID'].includes(doc.status) ||
        !doc.dueAt ||
        doc.dueAt.getTime() >= Date.now()
      ) {
        return res.status(409).json({ error: 'Cette facture n’est pas en retard', code: 'INVOICE_NOT_OVERDUE' })
      }
      const payerEmail = doc.payer?.billingContact.email?.trim()
      if (doc.payer && doc.payer.kind !== 'CLIENT' && !payerEmail) {
        return res.status(400).json({ error: 'Renseignez l’e-mail de facturation du payeur avant l’envoi' })
      }
      const client = await User.findById(doc.client)
      const recipientEmail = payerEmail || client?.email
      if (!recipientEmail) return res.status(400).json({ error: 'Aucun e-mail de facturation' })

      const balance = await invoicePaymentBalance(doc, null)
      if (balance.remainingTtcCents <= 0) {
        return res.status(409).json({ error: 'Cette facture n’a plus rien à régler', code: 'NOTHING_DUE' })
      }
      const result = await sendInvoiceReminderEmail({
        to: recipientEmail,
        name: doc.payer?.billingContact.name || client?.name || recipientEmail,
        invoiceNumber: doc.number,
        amount: `${(balance.remainingTtcCents / 100).toLocaleString('fr-FR')} ${doc.currency}`,
        daysPastDue: Math.floor((Date.now() - doc.dueAt.getTime()) / 86400000),
      })
      if (!result.sent)
        return res.status(503).json({ error: 'Relance non envoyée : e-mail indisponible', code: 'EMAIL_UNAVAILABLE' })

      doc.reminderSentAt = new Date()
      await doc.save()
      return res.json({ document: doc.toObject() })
    } catch (err) {
      return next(err)
    }
  },
)

// Generate PDF and store path
router.post(
  '/:id/generate-pdf',
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id)
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      if ((doc.financeLink || doc.creditedInvoice) && doc.status === 'CANCELLED') {
        return res.status(409).json({ error: 'Une facture d’échéance annulée ne peut pas être émise' })
      }
      if (doc.type === 'INVOICE') await assertTransactionsSupported()
      const project = await Project.findById(doc.project).lean()
      const client = await User.findById(doc.client).lean()
      if (!project || !client) {
        return res.status(400).json({ error: 'Project or client not found' })
      }

      const wasDraft = doc.status === 'DRAFT'
      doc.issuedAt ||= new Date()
      if (doc.type === 'INVOICE' && doc.financeLink && !doc.dueAt) {
        const settings = await CompanySettings.findOne({ singletonKey: 'MAIN' }).lean()
        doc.dueAt = new Date(doc.issuedAt)
        doc.dueAt.setUTCDate(doc.dueAt.getUTCDate() + (settings?.paymentTermsDays ?? 30))
      }

      const filename = `${doc.type}-${doc.number.replace(/\//g, '-')}.pdf`
      const storagePath = path.join('uploads', 'billing', doc.project.toString(), filename)
      await generateBillingPdf(doc, client, project, storagePath, { paymentUrl: await paymentLinkUrl(doc) })

      let saleEntry: unknown = null
      let accountingWarning: string | null = null
      if (doc.financeLink || doc.creditedInvoice) {
        saleEntry = await issueProjectInvoice(doc, storagePath, req.user!.id)
      } else {
        doc.pdfStoragePath = storagePath
        if (wasDraft) doc.status = 'ISSUED'
        await doc.save()
      }
      const updated = await BillingDocument.findById(doc._id).lean()

      // Hook comptable : générer l'écriture de vente si c'est une facture émise
      if (
        !doc.financeLink &&
        !doc.creditedInvoice &&
        updated &&
        updated.type === 'INVOICE' &&
        (wasDraft || updated.status !== 'DRAFT')
      ) {
        try {
          const r = await createSaleEntryFromBilling(updated as any, { userId: req.user!.id })
          saleEntry = r.entry
        } catch (err) {
          accountingWarning = `Écriture de vente non générée : ${(err as Error).message}`
        }
      }

      return res.json({
        document: updated,
        accounting: saleEntry ? { saleEntry } : accountingWarning ? { warning: accountingWarning } : undefined,
      })
    } catch (err) {
      return next(err)
    }
  },
)

// GET /:id/accounting-entries : liste les écritures comptables liées à une facture
router.get(
  '/:id/accounting-entries',
  requirePermission(PERMISSIONS.VIEW_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id).lean()
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      const saleKey = buildBillingIdempotencyKey(doc._id, 'sale')
      const paymentKey = buildBillingIdempotencyKey(doc._id, 'payment')
      const entries = await AccountingEntry.find({
        idempotencyKey: { $in: [saleKey, paymentKey] },
      })
        .sort({ date: 1 })
        .lean()
      // Joindre les lignes pour chaque écriture
      const result: Array<Record<string, unknown>> = []
      for (const e of entries) {
        const lines = await AccountingLine.find({ entry: e._id }).sort({ sortIndex: 1 }).lean()
        result.push({ ...e, lines })
      }
      return res.json({ entries: result })
    } catch (err) {
      return next(err)
    }
  },
)

// POST /:id/generate-accounting : déclenche manuellement la génération
// d'écritures (sale + optionnellement payment si la facture est PAID).
// Idempotent grâce à billing:sale:<id> / billing:payment:<id>.
router.post(
  '/:id/generate-accounting',
  requireBrowserSession,
  requirePermission(PERMISSIONS.MANAGE_BILLING),
  requirePermission(PERMISSIONS.MANAGE_ACCOUNTING),
  requireMfa,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id).lean()
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      if (doc.type !== 'INVOICE') {
        return res.status(400).json({ error: 'Only invoices can generate accounting entries' })
      }
      if (['DRAFT', 'CANCELLED'].includes(doc.status)) {
        return res.status(409).json({ error: 'Émettez la facture avant de générer ses écritures' })
      }
      await assertTransactionsSupported()
      const result: {
        sale: { entry: unknown; alreadyExisted: boolean } | null
        payment: { entry: unknown; alreadyExisted: boolean } | null
        paymentError?: string
      } = { sale: null, payment: null }
      try {
        const r = await createSaleEntryFromBilling(doc as any, { userId: req.user!.id })
        result.sale = { entry: r.entry, alreadyExisted: r.alreadyExisted || false }
      } catch (err) {
        const status = (err as { status?: number }).status
        return res.status(status || 500).json({ error: (err as Error).message })
      }
      if (doc.status === 'PAID' && !(await ProjectPayment.exists({ invoice: doc._id }))) {
        try {
          const r = await createPaymentEntryFromBilling(doc as any, { userId: req.user!.id })
          result.payment = { entry: r.entry, alreadyExisted: r.alreadyExisted || false }
        } catch (err) {
          result.paymentError = (err as Error).message
        }
      }
      return res.json(result)
    } catch (err) {
      return next(err)
    }
  },
)

// Serve PDF
router.get(
  '/:id/pdf',
  requirePermission(PERMISSIONS.VIEW_BILLING),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const doc = await BillingDocument.findById(req.params.id).lean()
      if (!doc) {
        return res.status(404).json({ error: 'Billing document not found' })
      }
      if (!doc.pdfStoragePath) {
        return res.status(404).json({ error: 'PDF not generated yet' })
      }
      const absolutePath = path.resolve(process.cwd(), doc.pdfStoragePath)
      try {
        await fs.access(absolutePath)
      } catch {
        return res.status(404).json({ error: 'PDF file not found' })
      }
      res.setHeader('Content-Type', 'application/pdf')
      res.sendFile(absolutePath)
    } catch (err) {
      return next(err)
    }
  },
)

export default router
