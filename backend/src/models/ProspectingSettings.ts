import mongoose, { Schema } from 'mongoose'

/** Réglages uniques de la prospection, et dernière présence du poste d'agents. */
export interface IProspectingSettings {
  key: 'default'
  senderName: string
  signature: string
  pitch: string
  dailyEmailLimit: number
  followUpDays: number
  sendingPaused: boolean
  workerName: string
  workerSeenAt: Date | null
}

const schema = new Schema<IProspectingSettings>(
  {
    key: { type: String, default: 'default', unique: true },
    senderName: { type: String, default: 'Venio', trim: true, maxlength: 80 },
    signature: { type: String, default: '', maxlength: 1000 },
    pitch: { type: String, default: '', maxlength: 2000 },
    // Volontairement bas : une adresse neuve qui envoie beaucoup finit en indésirable.
    dailyEmailLimit: { type: Number, default: 30, min: 1, max: 200 },
    followUpDays: { type: Number, default: 5, min: 1, max: 60 },
    sendingPaused: { type: Boolean, default: false },
    workerName: { type: String, default: '', maxlength: 120 },
    workerSeenAt: { type: Date, default: null },
  },
  { timestamps: true },
)

const ProspectingSettings = mongoose.model<IProspectingSettings>('ProspectingSettings', schema)

export async function getProspectingSettings(): Promise<IProspectingSettings> {
  return ProspectingSettings.findOneAndUpdate(
    { key: 'default' },
    { $setOnInsert: { key: 'default' } },
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
  ).lean<IProspectingSettings>() as Promise<IProspectingSettings>
}

export default ProspectingSettings
