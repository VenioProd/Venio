import mongoose, { type ClientSession, type Types } from 'mongoose'
import { getNextSequence } from '../../models/Sequence.js'
import { PROVISIONAL_INVOICE_PREFIX } from '../../models/BillingDocument.js'
import CompanySettings from '../../models/CompanySettings.js'
import Subsidiary from '../../models/Subsidiary.js'
import User from '../../models/User.js'
import type { IBillingDocument, ICompanySettings } from '../../types/models/index.js'
import { billingBuyer, type FacturXClient } from '../facturx.js'

/**
 * Émission d'une facture (R-05 et R-13 de l'audit RGPD et facturation du 7 décembre 2026).
 *
 * Numérotation (art. 242 nonies A, annexe II CGI : série chronologique et continue) :
 * - un brouillon de facture ou d'avoir porte un numéro provisoire `BROUILLON-<id>` qui ne consomme rien ;
 * - le numéro définitif `FAC-####` est pris à l'émission, dans la même transaction que le passage au statut
 *   émis : compteur incrémenté atomiquement (`findOneAndUpdate` + `$inc`), annulé avec la transaction si
 *   l'émission échoue. Pas de trou, et l'ordre des numéros suit l'ordre des émissions ;
 * - un brouillon ancien qui a déjà un numéro `FAC-` le garde (compatibilité : on ne renumérote jamais) ;
 *   il ne peut plus être supprimé, seulement annulé, pour que son numéro reste dans la série.
 *
 * Mentions obligatoires (art. L441-9 C. com., art. 242 nonies A CGI) : l'émission est refusée tant que les
 * données de l'agence ou du client manquent (`invoiceIssueProblems`).
 */

export { PROVISIONAL_INVOICE_PREFIX }
export const INVOICE_SEQUENCE = 'invoiceNumber'
export const INVOICE_PREFIX = 'FAC-'
export const INVOICE_PADDING = 4

export function provisionalInvoiceNumber(id: Types.ObjectId | string): string {
  return `${PROVISIONAL_INVOICE_PREFIX}${String(id)}`
}

export function isProvisionalInvoiceNumber(number: unknown): boolean {
  return typeof number === 'string' && number.startsWith(PROVISIONAL_INVOICE_PREFIX)
}

/**
 * Donne au document son numéro définitif s'il n'en a pas encore. Exige une session de transaction : le
 * compteur ne doit avancer que si l'émission est validée.
 */
export async function assignDefinitiveInvoiceNumber(
  doc: Pick<IBillingDocument, 'type' | 'number'>,
  session: ClientSession,
): Promise<string> {
  if (doc.type !== 'INVOICE' || !isProvisionalInvoiceNumber(doc.number)) return doc.number
  if (!session?.inTransaction()) {
    throw Object.assign(new Error('Le numéro définitif d’une facture s’attribue dans une transaction'), {
      status: 500,
    })
  }
  const { formatted } = await getNextSequence(INVOICE_SEQUENCE, {
    prefix: INVOICE_PREFIX,
    padding: INVOICE_PADDING,
    session,
  })
  doc.number = formatted
  return formatted
}

export interface IssueProblem {
  code: string
  label: string
}

const blank = (value: unknown) => typeof value !== 'string' || !value.trim()
const digits = (value: unknown) => String(value ?? '').replace(/\s+/g, '')

/** Mention d'exonération ou de non-application de la TVA, cherchée dans les mentions de l'agence et la note. */
const VAT_EXEMPTION_RE = /tva non applicable|293\s*b|exon[ée]r|autoliquidation|art(icle)?\.?\s*(259|262|283)/i

type SettingsLike = Partial<
  Pick<
    ICompanySettings,
    | 'legalName'
    | 'legalForm'
    | 'siret'
    | 'siren'
    | 'vatNumber'
    | 'address'
    | 'latePaymentRateNote'
    | 'legalMentions'
    | 'invoiceFooterNote'
    | 'paymentTermsDays'
  >
> | null

/**
 * Ce qui empêche d'émettre la facture ou l'avoir `doc` : liste vide si tout y est.
 *
 * Agence : dénomination, forme juridique, adresse, SIREN ou SIRET valide, numéro de TVA intracommunautaire
 * si de la TVA est facturée (sinon mention d'exonération), conditions de pénalités de retard et indemnité
 * forfaitaire de 40 €. Client : nom ou raison sociale et adresse. Document : au moins une ligne et une date
 * d'échéance (posée à l'émission depuis le délai de paiement de l'agence si elle manque).
 */
export function invoiceIssueProblems(
  doc: Pick<IBillingDocument, 'type' | 'lines' | 'taxTotal' | 'subtotal' | 'note' | 'dueAt'>,
  buyer: FacturXClient | null,
  settings: SettingsLike,
): IssueProblem[] {
  if (doc.type !== 'INVOICE') return []
  const problems: IssueProblem[] = []
  const add = (code: string, label: string) => problems.push({ code, label })
  const s = settings ?? {}

  if (blank(s.legalName)) add('COMPANY_LEGAL_NAME', 'Dénomination sociale de l’agence')
  if (blank(s.legalForm)) add('COMPANY_LEGAL_FORM', 'Forme juridique de l’agence')
  if (blank(s.address?.line1) || blank(s.address?.zip) || blank(s.address?.city))
    add('COMPANY_ADDRESS', 'Adresse complète de l’agence (rue, code postal, ville)')
  const siret = digits(s.siret)
  const siren = digits(s.siren)
  if (!/^\d{14}$/.test(siret) && !/^\d{9}$/.test(siren)) add('COMPANY_SIREN', 'SIREN ou SIRET de l’agence')
  const chargesVat = (doc.lines ?? []).some((line) => Number(line.taxRate) > 0) || Number(doc.taxTotal) !== 0
  if (chargesVat && blank(s.vatNumber))
    add('COMPANY_VAT_NUMBER', 'Numéro de TVA intracommunautaire de l’agence (de la TVA est facturée)')
  if (!chargesVat && Number(doc.subtotal) !== 0) {
    const text = [s.legalMentions, s.invoiceFooterNote, doc.note].filter(Boolean).join('\n')
    if (!VAT_EXEMPTION_RE.test(text))
      add(
        'VAT_EXEMPTION_MENTION',
        'Mention d’exonération de TVA (par exemple « TVA non applicable, art. 293 B du CGI ») dans les mentions légales de l’agence ou la note',
      )
  }
  const lateNote = String(s.latePaymentRateNote ?? '')
  if (!/retard|p[ée]nalit/i.test(lateNote)) add('LATE_PAYMENT_PENALTIES', 'Taux des pénalités de retard')
  if (!/40\s*(€|euros?)/i.test(lateNote))
    add('RECOVERY_INDEMNITY', 'Indemnité forfaitaire pour frais de recouvrement de 40 €')
  if (
    !doc.dueAt &&
    !(Number(s.paymentTermsDays) >= 0 && s.paymentTermsDays !== null && s.paymentTermsDays !== undefined)
  )
    add('DUE_DATE', 'Date d’échéance (ou délai de paiement de l’agence)')
  if ((doc.lines ?? []).length === 0) add('LINES', 'Au moins une ligne de prestation')

  if (blank(buyer?.companyName) && blank(buyer?.name)) add('CLIENT_NAME', 'Nom ou raison sociale du client')
  if (blank(buyer?.address?.line1) || blank(buyer?.address?.zip) || blank(buyer?.address?.city))
    add('CLIENT_ADDRESS', 'Adresse de facturation du client (rue, code postal, ville)')
  return problems
}

export class InvoiceNotIssuableError extends Error {
  status = 422
  code = 'INVOICE_MENTIONS_MISSING'
  constructor(public readonly missing: IssueProblem[]) {
    super(`Facture non émise, mentions obligatoires manquantes : ${missing.map((p) => p.label).join(' ; ')}`)
  }
}

/** Charge l'agence, le client (ou le payeur) et refuse l'émission s'il manque une mention obligatoire. */
export async function assertInvoiceIssuable(doc: IBillingDocument, session: ClientSession | null = null) {
  if (doc.type !== 'INVOICE') return
  const settings = (await CompanySettings.findOne({ singletonKey: 'MAIN' }).session(session).lean()) as SettingsLike
  const client = doc.client
    ? await User.findById(doc.client).select('name companyName email address').session(session).lean()
    : null
  const subsidiary =
    doc.payer?.kind === 'SUBSIDIARY' && !doc.payer.billingContact?.name?.trim()
      ? await Subsidiary.findById(doc.payer.subsidiary).select('name').session(session).lean()
      : null
  const buyer = billingBuyer(doc.payer, client as FacturXClient | null, subsidiary)
  const problems = invoiceIssueProblems(doc, buyer, settings)
  if (problems.length > 0) throw new InvoiceNotIssuableError(problems)
}

/** Échéance par défaut : date d'émission + délai de paiement de l'agence (30 jours sans réglage). */
export async function defaultDueAt(issuedAt: Date, session: ClientSession | null = null): Promise<Date> {
  const settings = await CompanySettings.findOne({ singletonKey: 'MAIN' })
    .select('paymentTermsDays')
    .session(session)
    .lean()
  const dueAt = new Date(issuedAt)
  dueAt.setUTCDate(dueAt.getUTCDate() + (settings?.paymentTermsDays ?? 30))
  return dueAt
}

/** Marque le document comme émis par le service d'émission (le modèle refuse toute autre sortie du brouillon). */
export function markIssuing(doc: mongoose.Document): void {
  doc.$locals.issuing = true
}
