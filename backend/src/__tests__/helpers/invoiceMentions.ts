import CompanySettings from '../../models/CompanySettings.js'
import User from '../../models/User.js'

/**
 * Réglages d'agence complets : toutes les mentions obligatoires d'une facture française sont présentes, de sorte
 * que l'émission (lib/billing/invoiceIssuance.ts) passe. Les tests de facturation qui émettent l'appellent.
 */
export const COMPLETE_COMPANY_SETTINGS = {
  legalName: 'Venio SAS',
  legalForm: 'SAS au capital de 1 000 €',
  siret: '12345678900012',
  siren: '123456789',
  rcs: 'Paris 123 456 789',
  vatNumber: 'FR12123456789',
  address: { line1: '1 rue de la Paix', zip: '75002', city: 'Paris', country: 'France' },
  legalMentions: 'TVA non applicable, art. 293 B du CGI (prestations exonérées uniquement).',
}

export const CLIENT_ADDRESS = { line1: '10 avenue du Client', postalCode: '69001', city: 'Lyon', country: 'France' }

/** Contact de facturation complet pour un payeur tiers (adresse comprise). */
export const billingContact = (name: string, email: string) => ({
  name,
  email,
  addressLine1: '5 place du Payeur',
  postalCode: '33000',
  city: 'Bordeaux',
  country: 'France',
})

/** Pose les réglages d'agence complets et l'adresse de facturation des clients donnés. */
export async function seedInvoiceMentions(
  clientIds: (string | import('mongoose').Types.ObjectId)[] = [],
  extra: Record<string, unknown> = {},
) {
  await CompanySettings.updateOne(
    { singletonKey: 'MAIN' },
    { $set: { ...COMPLETE_COMPANY_SETTINGS, ...extra } },
    { upsert: true },
  )
  if (clientIds.length > 0) await User.updateMany({ _id: { $in: clientIds } }, { $set: { address: CLIENT_ADDRESS } })
}
