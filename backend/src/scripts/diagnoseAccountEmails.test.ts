import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from '../__tests__/helpers/mongoTestEnv.js'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import AuditLog from '../models/AuditLog.js'
import { diagnoseAccountEmails, legacyNormalizeEmail } from './diagnoseAccountEmails.js'

const log = vi.fn()

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  log.mockReset()
})

describe('ancienne normalisation (express-validator)', () => {
  it.each([
    ['Jean.Dupont+venio@GoogleMail.com', 'jeandupont@gmail.com'],
    ['ana+pro@outlook.com', 'ana@outlook.com'],
    ['ana-pro@yahoo.fr', 'ana@yahoo.fr'],
    ['jean.dupont@exemple.fr', 'jean.dupont@exemple.fr'],
  ])('%s → %s', (input, expected) => {
    expect(legacyNormalizeEmail(input)).toBe(expected)
  })
})

describe('diagnostic des emails de compte', () => {
  it('retrouve l’adresse d’origine par la fiche CRM et les échecs de connexion, sans rien écrire', async () => {
    const lead = await Lead.create({ company: 'ACME', contactEmail: 'Jean.Dupont@gmail.com' })
    const fromLead = await User.create({
      email: 'jeandupont@gmail.com',
      name: 'Jean',
      passwordHash: 'x',
      role: 'CLIENT',
      originLead: lead._id,
    })
    const fromAudit = await User.create({ email: 'marie@gmail.com', name: 'Marie', passwordHash: 'x', role: 'CLIENT' })
    await AuditLog.create({ action: 'LOGIN_FAILED', email: 'Ma.Rie@gmail.com' })
    const atRisk = await User.create({ email: 'paul@hotmail.com', name: 'Paul', passwordHash: 'x', role: 'CLIENT' })
    await User.create({ email: 'claire@exemple.fr', name: 'Claire', passwordHash: 'x', role: 'CLIENT' })

    const before = await User.find().select('email').sort({ _id: 1 }).lean()
    const findings = await diagnoseAccountEmails({ log })

    expect(findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: String(fromLead._id),
          status: 'DETECTED',
          candidates: ['jean.dupont@gmail.com'],
        }),
        expect.objectContaining({ id: String(fromAudit._id), status: 'DETECTED', candidates: ['ma.rie@gmail.com'] }),
        expect.objectContaining({ id: String(atRisk._id), status: 'AT_RISK' }),
      ]),
    )
    expect(findings).toHaveLength(3)
    expect(await User.find().select('email').sort({ _id: 1 }).lean()).toEqual(before)
  })
})
