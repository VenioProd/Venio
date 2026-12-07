import express, { type Request, type Response, type NextFunction } from 'express'
import auth from '../../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../../middleware/role.js'
import { PERMISSIONS } from '../../../lib/permissions.js'
import CompanySettings from '../../../models/CompanySettings.js'
import type { ICompanySettings } from '../../../types/models/index.js'
import { formatIban, isValidBic, isValidIban } from '../../../lib/iban.js'
import { auditSettingsChange } from '../../../lib/audit/settingsAudit.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)

// Liste blanche des champs autorisés à la mutation
const ALLOWED_FIELDS = [
  'legalName',
  'legalForm',
  'siret',
  'siren',
  'apeNafCode',
  'rcs',
  'vatNumber',
  'capitalSocial',
  'address',
  'contactEmail',
  'contactPhone',
  'website',
  'fiscalRegime',
  'vatPeriodicity',
  'fiscalYearStartMonth',
  'currency',
  'ibanList',
  'paymentTermsDays',
  'monthlyRevenueTarget',
  'legalMentions',
  'invoiceFooterNote',
  'latePaymentRateNote',
] as const

/**
 * Paramétrage jugé complet : de quoi émettre une facture conforme (raison
 * sociale, SIRET, adresse). Calculé ici plutôt que coché par l'écran, qui le
 * forçait à `true` à chaque sauvegarde ; le tableau de bord comptable s'en
 * sert pour inviter à compléter les paramètres.
 */
export function isCompanyConfigured(settings: Pick<ICompanySettings, 'legalName' | 'siret' | 'address'>): boolean {
  return Boolean(settings.legalName?.trim() && settings.siret?.trim() && settings.address?.line1?.trim())
}

const IBAN_MAX = 5
const SIMPLE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s().-]{6,20}$/

type Check<T> = { ok: true; value: T } | { ok: false; error: string; field: string }

interface IbanInput {
  label?: unknown
  iban?: unknown
  bic?: unknown
  bankName?: unknown
  isDefault?: unknown
}

/**
 * Coordonnées bancaires imprimées sur les factures : IBAN contrôlé (clé
 * modulo 97), BIC au format SWIFT s'il est saisi, un seul compte par défaut.
 */
export function validateIbanList(
  value: unknown,
): Check<Array<{ label: string; iban: string; bic: string; bankName: string; isDefault: boolean }>> {
  if (!Array.isArray(value)) return { ok: false, error: 'ibanList : liste attendue', field: 'ibanList' }
  if (value.length > IBAN_MAX) return { ok: false, error: `${IBAN_MAX} comptes au maximum`, field: 'ibanList' }
  const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const out = []
  for (const [index, raw] of (value as IbanInput[]).entries()) {
    const iban = text(raw?.iban, 50)
    if (!isValidIban(iban)) {
      return {
        ok: false,
        error: `IBAN n° ${index + 1} invalide (format ou clé de contrôle)`,
        field: `ibanList.${index}.iban`,
      }
    }
    const bic = text(raw?.bic, 20).replace(/\s+/g, '').toUpperCase()
    if (bic && !isValidBic(bic)) {
      return { ok: false, error: `BIC n° ${index + 1} invalide`, field: `ibanList.${index}.bic` }
    }
    out.push({
      label: text(raw?.label, 60),
      iban: formatIban(iban),
      bic,
      bankName: text(raw?.bankName, 80),
      isDefault: raw?.isDefault === true,
    })
  }
  // Un seul compte par défaut : le premier coché, sinon le premier de la liste.
  const defaultIndex = Math.max(
    0,
    out.findIndex((entry) => entry.isDefault),
  )
  out.forEach((entry, index) => (entry.isDefault = index === defaultIndex))
  return { ok: true, value: out }
}

/** Contrôle des coordonnées de l'agence imprimées sur les factures. */
export function validateContact(body: Record<string, unknown>): { error: string; field: string } | null {
  for (const field of ['contactEmail', 'contactPhone', 'website'] as const) {
    const value = body[field]
    if (value === undefined) continue
    if (typeof value !== 'string') return { error: `${field} : texte attendu`, field }
    const trimmed = value.trim()
    body[field] = trimmed
    if (!trimmed) continue
    if (field === 'contactEmail' && !SIMPLE_EMAIL.test(trimmed)) return { error: 'Adresse e-mail invalide', field }
    if (field === 'contactPhone' && !PHONE.test(trimmed)) return { error: 'Numéro de téléphone invalide', field }
    if (field === 'website' && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(trimmed)) {
      return { error: 'Site web : adresse complète attendue (https://…)', field }
    }
  }
  return null
}

// GET / : récupère le singleton (en le créant à la volée si absent)
router.get(
  '/',
  requirePermission(PERMISSIONS.VIEW_ACCOUNTING),
  async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const settings = await CompanySettings.getOrCreate()
      res.json({ settings })
    } catch (err) {
      next(err)
    }
  },
)

// PATCH / : met à jour les champs autorisés du singleton
router.patch(
  '/',
  requirePermission(PERMISSIONS.MANAGE_ACCOUNTING),
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = { ...((req.body || {}) as Record<string, unknown>) }
      const contactError = validateContact(body)
      if (contactError) {
        res.status(400).json(contactError)
        return
      }
      if (body.ibanList !== undefined) {
        const check = validateIbanList(body.ibanList)
        if (!check.ok) {
          res.status(400).json({ error: check.error, field: check.field })
          return
        }
        body.ibanList = check.value
      }
      const settings = await CompanySettings.getOrCreate()
      const before = settings.toObject()
      for (const key of ALLOWED_FIELDS) {
        if (body[key] !== undefined) {
          // Assignation dynamique : on triche un peu côté TS (objet typé via clés filtrées)
          ;(settings as unknown as Record<string, unknown>)[key] = body[key]
        }
      }
      settings.isConfigured = isCompanyConfigured(settings)
      await (settings as ICompanySettings).save()
      // Identité légale, IBAN, mentions : chaque modification est journalisée (IBAN masqué).
      await auditSettingsChange(req, {
        action: 'COMPANY_SETTINGS_UPDATED',
        entityType: 'CompanySettings',
        entityId: String(settings._id),
        before,
        after: settings.toObject(),
      })
      res.json({ settings })
    } catch (err) {
      next(err)
    }
  },
)

export default router
