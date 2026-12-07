import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import type { Types } from 'mongoose'
import User from '../models/User.js'
import ClientContact from '../models/ClientContact.js'
import ClientNote from '../models/ClientNote.js'
import ClientActivity from '../models/ClientActivity.js'
import ClientUpload from '../models/ClientUpload.js'
import Project from '../models/Project.js'
import Message from '../models/Message.js'
import BillingDocument from '../models/BillingDocument.js'
import QuoteProposal from '../models/QuoteProposal.js'
import MobileDevice from '../models/MobileDevice.js'
import PushSubscription from '../models/PushSubscription.js'
import { revokeUserSessions } from './session.js'

/**
 * Droits des personnes pour un client (RGPD, art. 15, 17 et 20 ; constat R-08).
 *
 * - Export : tout ce que l'application détient sur le compte client, en JSON, sans secret (mot de passe, MFA, jetons).
 * - Effacement : le compte est anonymisé, pas supprimé. Projets, messages, documents, factures et devis restent :
 *   ils servent l'exécution du contrat et les obligations comptables (10 ans). La raison sociale reste sur les pièces.
 *   Les données propres à la personne (identité, coordonnées, contacts, notes internes, appareils) sont effacées.
 */

const SAFE_USER_FIELDS =
  'email name title companyName serviceType phone website address tags source status onboardingStatus ' +
  'lastContactAt archivedAt anonymizedAt lastLoginAt lastLoginIp locale appLocale createdAt updatedAt'

export async function buildClientDataExport(clientId: Types.ObjectId | string) {
  const client = await User.findOne({ _id: clientId, role: 'CLIENT' }).select(SAFE_USER_FIELDS).lean()
  if (!client) return null
  const projects = await Project.find({ client: client._id }).select('name status startDate endDate createdAt').lean()
  const projectIds = projects.map((p) => p._id)
  const [contacts, notes, activities, uploads, messages, billingDocuments, quotes, devices, pushSubscriptions] =
    await Promise.all([
      ClientContact.find({ clientId: client._id }).lean(),
      ClientNote.find({ clientId: client._id }).sort({ createdAt: 1 }).lean(),
      ClientActivity.find({ clientId: client._id }).sort({ createdAt: 1 }).lean(),
      ClientUpload.find({ client: client._id })
        .select('project category note originalName mimeType size createdAt')
        .lean(),
      Message.find({ project: { $in: projectIds }, sender: client._id })
        .select('project content createdAt')
        .sort({ createdAt: 1 })
        .lean(),
      BillingDocument.find({ client: client._id })
        .select('type number status issuedAt dueAt total currency createdAt')
        .sort({ createdAt: 1 })
        .lean(),
      QuoteProposal.find({ client: client._id }).select('title status signature createdAt').lean(),
      MobileDevice.find({ userId: client._id })
        .select('name platform model osVersion appVersion lastSeenAt lastIp revokedAt createdAt')
        .lean(),
      PushSubscription.find({ user: client._id }).select('createdAt').lean(),
    ])
  return {
    exportedAt: new Date().toISOString(),
    subject: 'CLIENT',
    client,
    contacts,
    notes,
    activities,
    uploads,
    projects,
    messages,
    billingDocuments,
    quoteProposals: quotes,
    devices,
    pushSubscriptions: pushSubscriptions.length,
  }
}

export class ClientErasureError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

export interface ClientErasureResult {
  anonymizedAt: Date
  deleted: { contacts: number; notes: number; activities: number; devices: number; pushSubscriptions: number }
  kept: string[]
}

/**
 * Efface les données personnelles d'un client archivé. Un client encore actif est refusé : l'effacement suit la fin
 * de la relation, jamais l'inverse. Rejouer sur un client déjà anonymisé est refusé (409).
 */
export async function eraseClientPersonalData(clientId: Types.ObjectId | string): Promise<ClientErasureResult> {
  const client = await User.findOne({ _id: clientId, role: 'CLIENT' })
  if (!client) throw new ClientErasureError(404, 'CLIENT_NOT_FOUND', 'Client introuvable')
  if (client.anonymizedAt) throw new ClientErasureError(409, 'ALREADY_ANONYMIZED', 'Client déjà anonymisé')
  if (client.status !== 'ARCHIVE') {
    throw new ClientErasureError(
      409,
      'CLIENT_NOT_ARCHIVED',
      'Archivez le client avant d’effacer ses données personnelles',
    )
  }

  const now = new Date()
  const id = String(client._id)
  client.email = `anonymise-${id}@anonymise.invalid`
  client.name = 'Client anonymisé'
  client.title = ''
  client.phone = ''
  client.website = ''
  client.address = { line1: '', line2: '', city: '', postalCode: '', country: '' } as typeof client.address
  client.tags = []
  client.lastLoginIp = ''
  client.avatarUrl = ''
  client.isActive = false
  client.twoFactorEnabled = false
  client.set('twoFactorSecret', null)
  client.set('twoFactorRecoveryCodeHashes', [])
  // Mot de passe aléatoire jamais communiqué : le compte ne peut plus servir.
  client.passwordHash = await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 10)
  client.sessionVersion = (client.sessionVersion ?? 0) + 1
  client.anonymizedAt = now
  await client.save()
  await revokeUserSessions(id)

  const [contacts, notes, activities, devices, pushSubscriptions] = await Promise.all([
    ClientContact.deleteMany({ clientId: client._id }),
    ClientNote.deleteMany({ clientId: client._id }),
    ClientActivity.deleteMany({ clientId: client._id }),
    MobileDevice.deleteMany({ userId: client._id }),
    PushSubscription.deleteMany({ user: client._id }),
  ])
  await ClientActivity.create({
    clientId: client._id,
    type: 'CLIENT_ANONYMIZED',
    label: 'Données personnelles effacées (RGPD)',
    payload: {},
    actorId: null,
  })

  return {
    anonymizedAt: now,
    deleted: {
      contacts: contacts.deletedCount,
      notes: notes.deletedCount,
      activities: activities.deletedCount,
      devices: devices.deletedCount,
      pushSubscriptions: pushSubscriptions.deletedCount,
    },
    kept: [
      'Raison sociale (pièces comptables)',
      'Projets, messages et documents (exécution du contrat)',
      'Factures, avoirs et devis (obligation légale de 10 ans)',
    ],
  }
}
