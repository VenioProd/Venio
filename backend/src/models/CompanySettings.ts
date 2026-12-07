import mongoose, { Model } from 'mongoose'
import type { ICompanySettings } from '../types/models/index.js'

// Interface pour les statics du singleton CompanySettings
interface CompanySettingsModel extends Model<ICompanySettings> {
  getOrCreate(): Promise<ICompanySettings>
}

const addressSchema = new mongoose.Schema(
  {
    line1: { type: String, default: '' },
    line2: { type: String, default: '' },
    zip: { type: String, default: '' },
    city: { type: String, default: '' },
    country: { type: String, default: 'France' },
  },
  { _id: false },
)

const ibanSchema = new mongoose.Schema(
  {
    label: { type: String, default: '' },
    iban: { type: String, default: '' },
    bic: { type: String, default: '' },
    bankName: { type: String, default: '' },
    bankAccount: { type: String, default: '' },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true },
)

const companySettingsSchema = new mongoose.Schema<ICompanySettings, CompanySettingsModel>(
  {
    singletonKey: { type: String, default: 'MAIN', unique: true },
    legalName: { type: String, default: 'Venio' },
    legalForm: { type: String, default: '' },
    siret: { type: String, default: '' },
    siren: { type: String, default: '' },
    apeNafCode: { type: String, default: '' },
    rcs: { type: String, default: '' },
    vatNumber: { type: String, default: '' },
    capitalSocial: { type: Number, default: null },
    address: { type: addressSchema, default: () => ({}) },
    contactEmail: { type: String, default: '' },
    contactPhone: { type: String, default: '' },
    website: { type: String, default: '' },
    // Sans lecteur ni écran : aucun logo n'est imprimé (le PDF n'en gère pas).
    // Conservé pour les documents existants ; retiré de la liste modifiable.
    logoPath: { type: String, default: '' },
    fiscalRegime: {
      type: String,
      enum: ['REEL_NORMAL', 'REEL_SIMPLIFIE', 'MICRO'],
      default: 'REEL_NORMAL',
    },
    vatPeriodicity: {
      type: String,
      enum: ['MENSUEL', 'TRIMESTRIEL', 'ANNUEL'],
      default: 'MENSUEL',
    },
    fiscalYearStartMonth: { type: Number, default: 1, min: 1, max: 12 },
    currency: { type: String, default: 'EUR' },
    ibanList: { type: [ibanSchema], default: [] },
    paymentTermsDays: { type: Number, default: 30 },
    // Objectif mensuel de CA facturé HT (euros) suivi par les tableaux de bord.
    // null : non défini (lib/dashboard/revenue.ts retombe alors sur les objectifs commerciaux).
    monthlyRevenueTarget: {
      type: Number,
      default: null,
      validate: {
        validator: (v: number | null) => v === null || (Number.isFinite(v) && v >= 0),
        message: 'L’objectif mensuel de CA doit être un montant positif',
      },
    },
    legalMentions: { type: String, default: '' },
    // Imprimé en pied de chaque facture et devis (lib/pdfBilling.ts).
    invoiceFooterNote: { type: String, default: '' },
    latePaymentRateNote: {
      type: String,
      default:
        'En cas de retard de paiement, application du taux d’intérêt légal BCE + 10 points et indemnité forfaitaire de 40 € (art. L441-10 du Code de commerce).',
    },
    // Calculé à chaque sauvegarde (routes/admin/accounting/settings.ts) ; lu par le tableau de bord comptable.
    isConfigured: { type: Boolean, default: false },
  },
  { timestamps: true },
)

// Récupère ou crée le singleton (clé MAIN)
companySettingsSchema.statics.getOrCreate = async function getOrCreate(): Promise<ICompanySettings> {
  let doc = await this.findOne({ singletonKey: 'MAIN' })
  if (!doc) {
    doc = await this.create({ singletonKey: 'MAIN' })
  }
  return doc
}

export default mongoose.model<ICompanySettings, CompanySettingsModel>('CompanySettings', companySettingsSchema)
