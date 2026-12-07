import { pathToFileURL } from 'node:url'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import ToolAccess from '../models/ToolAccess.js'
import { requireEncryptionConfigured } from '../lib/crypto.js'
import { classifyToolPassword, sealToolPassword } from '../lib/security/toolAccessSecret.js'

/**
 * Rechiffre les mots de passe du coffre d'outils restés en clair (audit S-09 :
 * entrées créées ou tournées par l'API agent avant le correctif).
 *
 * Simulation par défaut : rien n'est écrit sans `--apply`. Idempotent : une
 * entrée déjà chiffrée avec la clé courante est laissée telle quelle, et
 * l'écriture est conditionnée à la valeur lue (une rotation concurrente n'est
 * jamais écrasée). Une valeur qui a la forme d'un chiffré sans se déchiffrer
 * est signalée et laissée intacte : elle doit être tournée à la main.
 * Le script n'affiche jamais de mot de passe, seulement des identifiants.
 */
export async function encryptToolAccessPasswords({
  apply = false,
  log = console.log,
}: { apply?: boolean; log?: (message: string) => void } = {}) {
  requireEncryptionConfigured()
  const summary = { scanned: 0, alreadySealed: 0, encrypted: 0, wouldEncrypt: 0, unreadable: 0, failed: 0 }
  log(`Mode : ${apply ? 'EXÉCUTION' : 'SIMULATION (aucune écriture, relancer avec --apply)'}`)

  for await (const tool of ToolAccess.find().select('_id name password').sort({ _id: 1 }).lean().cursor()) {
    summary.scanned++
    const state = classifyToolPassword(tool.password)
    if (state === 'sealed') {
      summary.alreadySealed++
      continue
    }
    if (state === 'unreadable') {
      summary.unreadable++
      log(`À tourner manuellement : ${tool._id} (${tool.name}) — valeur illisible avec la clé courante`)
      continue
    }
    if (!apply) {
      summary.wouldEncrypt++
      log(`À chiffrer : ${tool._id} (${tool.name})`)
      continue
    }
    try {
      const result = await ToolAccess.updateOne(
        { _id: tool._id, password: tool.password },
        { $set: { password: sealToolPassword(tool.password) } },
        { timestamps: false },
      )
      if (result.modifiedCount === 1) summary.encrypted++
      else log(`Ignorée (modifiée entre-temps) : ${tool._id}`)
    } catch (error) {
      summary.failed++
      log(`Échec ${tool._id} : ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  log(
    `Résumé : ${summary.scanned} entrées lues ; ${summary.alreadySealed} déjà chiffrées ; ` +
      `${apply ? `${summary.encrypted} chiffrées` : `${summary.wouldEncrypt} à chiffrer`} ; ` +
      `${summary.unreadable} illisibles ; ${summary.failed} erreurs${apply ? '' : ' (simulation)'}.`,
  )
  return summary
}

export async function main(): Promise<void> {
  dotenv.config()
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error('MONGODB_URI manquant')
  await mongoose.connect(uri, { autoIndex: false, autoCreate: false })
  try {
    const summary = await encryptToolAccessPasswords({ apply: process.argv.includes('--apply') })
    if (summary.failed) process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main().catch((error: unknown) => {
    console.error('Erreur fatale :', error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
}
