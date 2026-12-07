import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import mongoose from 'mongoose'
import CrmSettings, { invalidateCrmSettingsCache } from '../models/CrmSettings.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

// Cache mémoire de CrmSettings.getSettings() (audit perf B7) : lectures
// servies sans aller en base pendant la durée de vie, copie par appel,
// invalidation à chaque écriture Mongoose.

let finds = 0

beforeAll(async () => {
  await setupMongo()
})
afterAll(async () => {
  mongoose.set('debug', false)
  delete process.env.CRM_SETTINGS_CACHE_TTL_MS
  await teardownMongo()
})
beforeEach(async () => {
  process.env.CRM_SETTINGS_CACHE_TTL_MS = '60000'
  await clearDb()
  invalidateCrmSettingsCache()
  finds = 0
  mongoose.set('debug', (collection: string, method: string) => {
    if (collection === 'crmsettings' && method.startsWith('find')) finds += 1
  })
})
afterEach(() => {
  mongoose.set('debug', false)
})

describe('CrmSettings.getSettings', () => {
  it('crée le document au premier appel', async () => {
    const settings = await CrmSettings.getSettings()
    expect(await CrmSettings.countDocuments()).toBe(1)
    expect((await CrmSettings.getSettings())._id.toString()).toBe(settings._id.toString())
  })

  it('sert les lectures suivantes depuis la mémoire', async () => {
    await CrmSettings.create({})
    await CrmSettings.getSettings()
    expect(finds).toBe(1)
    await CrmSettings.getSettings()
    await CrmSettings.getSettings()
    expect(finds).toBe(1)
  })

  it('mutualise les lectures simultanées', async () => {
    await CrmSettings.create({})
    invalidateCrmSettingsCache()
    finds = 0
    await Promise.all([CrmSettings.getSettings(), CrmSettings.getSettings(), CrmSettings.getSettings()])
    expect(finds).toBe(1)
  })

  it('renvoie un objet simple, copié à chaque appel', async () => {
    const first = await CrmSettings.getSettings()
    expect(first).not.toBeInstanceOf(mongoose.Document)
    expect(first._id).toBeInstanceOf(mongoose.Types.ObjectId)
    first.coldLeadThresholdDays = 99
    first.lostReasons.push('Modifié par un appelant')

    const second = await CrmSettings.getSettings()
    expect(second.coldLeadThresholdDays).toBe(7)
    expect(second.lostReasons).not.toContain('Modifié par un appelant')
  })

  it('applique les valeurs par défaut des champs absents du document stocké', async () => {
    await CrmSettings.collection.insertOne({ coldLeadAlertEnabled: false })
    invalidateCrmSettingsCache()

    const settings = await CrmSettings.getSettings()
    expect(settings.coldLeadAlertEnabled).toBe(false)
    expect(settings.coldLeadThresholdDays).toBe(7)
    expect(Array.isArray(settings.lostReasons)).toBe(true)
  })

  it('est invalidé par updateSettings', async () => {
    expect((await CrmSettings.getSettings()).coldLeadThresholdDays).toBe(7)
    await CrmSettings.updateSettings({ coldLeadThresholdDays: 3 })
    expect((await CrmSettings.getSettings()).coldLeadThresholdDays).toBe(3)
  })

  it('est invalidé par une mise à jour Mongoose directe (findOneAndUpdate, updateOne)', async () => {
    const { _id } = await CrmSettings.getSettings()
    await CrmSettings.findOneAndUpdate({ _id }, { $push: { callScriptTags: 'SCRIPT_X' } })
    expect((await CrmSettings.getSettings()).callScriptTags).toContain('SCRIPT_X')

    await CrmSettings.updateOne({ _id }, { $set: { staleLeadThresholdDays: 21 } })
    expect((await CrmSettings.getSettings()).staleLeadThresholdDays).toBe(21)
  })

  it('est invalidé par save() sur un document', async () => {
    await CrmSettings.getSettings()
    const doc = (await CrmSettings.findOne())!
    doc.coldLeadThresholdDays = 11
    await doc.save()
    expect((await CrmSettings.getSettings()).coldLeadThresholdDays).toBe(11)
  })

  it('relit la base une fois la durée de vie écoulée', async () => {
    process.env.CRM_SETTINGS_CACHE_TTL_MS = '1'
    await CrmSettings.getSettings()
    // Écriture hors Mongoose : seule l'expiration la rend visible.
    await CrmSettings.collection.updateOne({}, { $set: { coldLeadThresholdDays: 5 } })
    await new Promise((resolve) => setTimeout(resolve, 5))
    expect((await CrmSettings.getSettings()).coldLeadThresholdDays).toBe(5)
  })

  it('ne met rien en cache quand la durée de vie vaut 0', async () => {
    process.env.CRM_SETTINGS_CACHE_TTL_MS = '0'
    await CrmSettings.getSettings()
    await CrmSettings.collection.updateOne({}, { $set: { coldLeadThresholdDays: 4 } })
    expect((await CrmSettings.getSettings()).coldLeadThresholdDays).toBe(4)
  })
})
