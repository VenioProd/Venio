import mongoose from 'mongoose'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearDb, setupMongo, teardownMongo } from '../__tests__/helpers/mongoTestEnv.js'
import ToolAccess from '../models/ToolAccess.js'
import { decrypt } from '../lib/crypto.js'
import { sealToolPassword } from '../lib/security/toolAccessSecret.js'
import { encryptToolAccessPasswords } from './encryptToolAccessPasswords.js'

const KEY = 'a'.repeat(64)
const OTHER_KEY = 'b'.repeat(64)
const log = vi.fn()
const addedBy = new mongoose.Types.ObjectId()

async function tool(name: string, password: string) {
  const created = await ToolAccess.create({ name, login: 'ops', password, addedBy, addedByName: 'Test' })
  return String(created._id)
}

async function storedPassword(id: string): Promise<string> {
  return (await ToolAccess.findById(id).lean())!.password
}

describe('encryptToolAccessPasswords (audit S-09)', () => {
  beforeAll(setupMongo)
  afterAll(teardownMongo)
  beforeEach(async () => {
    vi.stubEnv('ENCRYPTION_KEY', KEY)
    log.mockClear()
    await clearDb()
  })

  it('ne fait que simuler par défaut', async () => {
    const plain = await tool('Figma', 'hunter2')
    const summary = await encryptToolAccessPasswords({ log })
    expect(summary).toMatchObject({ scanned: 1, wouldEncrypt: 1, encrypted: 0 })
    expect(await storedPassword(plain)).toBe('hunter2')
    // Le journal ne contient jamais le secret.
    expect(log.mock.calls.flat().join('\n')).not.toContain('hunter2')
  })

  it('chiffre les clairs avec --apply, laisse les chiffrés, et reste idempotent', async () => {
    const plain = await tool('Figma', 'hunter2')
    const sealed = await tool('Notion', sealToolPassword('déjà chiffré'))
    const sealedBefore = await storedPassword(sealed)

    const first = await encryptToolAccessPasswords({ apply: true, log })
    expect(first).toMatchObject({ scanned: 2, encrypted: 1, alreadySealed: 1, failed: 0 })
    expect(decrypt(await storedPassword(plain))).toBe('hunter2')
    expect(await storedPassword(sealed)).toBe(sealedBefore)

    const second = await encryptToolAccessPasswords({ apply: true, log })
    expect(second).toMatchObject({ scanned: 2, encrypted: 0, alreadySealed: 2 })
    expect(decrypt(await storedPassword(plain))).toBe('hunter2')
  })

  it('signale sans la toucher une valeur chiffrée avec une autre clé', async () => {
    vi.stubEnv('ENCRYPTION_KEY', OTHER_KEY)
    const foreign = sealToolPassword('autre clé')
    vi.stubEnv('ENCRYPTION_KEY', KEY)
    const id = await tool('Ancien', foreign)

    const summary = await encryptToolAccessPasswords({ apply: true, log })
    expect(summary).toMatchObject({ unreadable: 1, encrypted: 0 })
    expect(await storedPassword(id)).toBe(foreign)
  })

  it('refuse de tourner sans clé de chiffrement', async () => {
    vi.stubEnv('ENCRYPTION_KEY', '')
    await expect(encryptToolAccessPasswords({ log })).rejects.toThrow('ENCRYPTION_KEY')
  })
})
