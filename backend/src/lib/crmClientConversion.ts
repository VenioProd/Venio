import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import Lead from '../models/Lead.js'
import LeadActivity from '../models/LeadActivity.js'
import Project from '../models/Project.js'
import { createClientFolders } from './nextcloud.js'
import { autoCreateProjectFromLead, logLeadActivity } from './crmAutomations.js'
import logger from './logger.js'
import { PLACEHOLDER_EMAIL_DOMAIN, sendClientInvitation } from './clientInvitation.js'
import { normalizeAccountEmail } from './accountEmail.js'

export async function assertWonClientEmail(
  lead: { contactEmail?: string; clientAccountId?: unknown },
  session?: import('mongoose').ClientSession,
): Promise<void> {
  const email = normalizeAccountEmail(lead.contactEmail)
  if (!email) return
  if (
    lead.clientAccountId &&
    (await User.exists({ _id: lead.clientAccountId, role: 'CLIENT' }).session(session ?? null))
  )
    return
  if (await User.exists({ email, role: { $ne: 'CLIENT' } }).session(session ?? null)) {
    throw Object.assign(new Error('Cet e-mail appartient déjà à un compte non client'), {
      status: 409,
      code: 'CLIENT_EMAIL_CONFLICT',
    })
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Adresse utilisable pour un compte client (et donc pour l'invitation d'activation). */
export function isValidClientEmail(value: unknown): boolean {
  return EMAIL_RE.test(normalizeAccountEmail(value))
}

export const CLIENT_EMAIL_REQUIRED = 'CLIENT_EMAIL_REQUIRED'

/**
 * Un lead gagné sans adresse valide et sans compte déjà lié ne devient pas un compte client sans décision
 * explicite : sans adresse, pas d'invitation d'activation, donc pas d'accès à l'espace client.
 */
export async function needsClientEmail(lead: { contactEmail?: string; clientAccountId?: unknown }): Promise<boolean> {
  if (isValidClientEmail(lead.contactEmail)) return false
  if (lead.clientAccountId && (await User.exists({ _id: lead.clientAccountId, role: 'CLIENT' }))) return false
  return true
}

/**
 * Compte client d'un lead gagné : créé (avec invitation d'activation) ou relié.
 *
 * Sans adresse e-mail valide, la conversion est refusée (`CLIENT_EMAIL_REQUIRED`, 400) sauf choix explicite
 * `withoutPortalAccess` : le compte est alors créé sans accès à l'espace client (adresse technique, aucune
 * invitation) ; l'accès s'ouvre plus tard en renseignant l'adresse puis en renvoyant l'invitation.
 */
export async function ensureClientForWonLead(
  lead: any,
  actorId: string | null = null,
  enableActivityLog: boolean = true,
  opts: { withoutPortalAccess?: boolean } = {},
): Promise<any> {
  if (!lead || lead.status !== 'WON') return null
  await assertWonClientEmail(lead)

  let client: any = null
  let didCreateClient = false
  let didLinkClient = false

  if (lead.clientAccountId) {
    client = await User.findOne({ _id: lead.clientAccountId, role: 'CLIENT' })
  }
  if (!client && !isValidClientEmail(lead.contactEmail) && !opts.withoutPortalAccess) {
    throw Object.assign(
      new Error(
        'Ce lead n’a pas d’adresse e-mail valide : renseignez-la pour ouvrir l’espace client, ou créez le compte sans accès à l’espace client',
      ),
      { status: 400, code: CLIENT_EMAIL_REQUIRED },
    )
  }
  // Une adresse mal formée ne sert jamais d'identifiant de compte.
  const normalizedEmail = isValidClientEmail(lead.contactEmail) ? normalizeAccountEmail(lead.contactEmail) : ''

  if (!client && normalizedEmail) {
    client = await User.findOne({ email: normalizedEmail, role: 'CLIENT' })
  }

  if (client) {
    const updatePayload: Record<string, any> = {}

    if (!client.companyName && lead.company) updatePayload.companyName = lead.company
    if (!client.serviceType && lead.serviceType) updatePayload.serviceType = lead.serviceType
    if (!client.phone && lead.contactPhone) updatePayload.phone = lead.contactPhone
    // Pas de propriétaire attribué à un compte existant : la propriété d'un
    // client ouvre des droits (devis), et le lier par son email ne prouve rien.
    if (!client.name && (lead.contactName || lead.company)) {
      updatePayload.name = lead.contactName || lead.company
    }

    if (Object.keys(updatePayload).length > 0) {
      client = await User.findByIdAndUpdate(client._id, { $set: updatePayload }, { new: true })
    }
  } else {
    // Secret aléatoire jamais communiqué : le client choisit son mot de passe
    // par l'invitation d'activation envoyée ci-dessous.
    const passwordHash = await bcrypt.hash(crypto.randomBytes(32).toString('base64url'), 10)
    client = await User.create({
      email: normalizedEmail || `client-${lead._id}${PLACEHOLDER_EMAIL_DOMAIN}`,
      passwordHash,
      name: lead.contactName || lead.company,
      companyName: lead.company,
      serviceType: lead.serviceType || '',
      phone: lead.contactPhone || '',
      role: 'CLIENT',
      source: lead.source ? mapLeadSourceToClientSource(lead.source) : 'AUTRE',
      status: 'ACTIF',
      onboardingStatus: 'A_FAIRE',
      healthStatus: 'BON',
      ownerAdminId: lead.assignedTo || actorId || null,
      originLead: lead._id,
    })
    didCreateClient = true

    // Create Nextcloud folders for the new client (fire-and-forget)
    createClientFolders(client.companyName || client.name, client._id.toString()).catch((err: Error) => {
      logger.error({ data: err.message || err }, '[Nextcloud] Error creating client folders from CRM:')
    })
  }

  if (!lead.clientAccountId || lead.clientAccountId.toString() !== client._id.toString()) {
    lead.clientAccountId = client._id
    await lead.save()
    didLinkClient = true
  }

  if (enableActivityLog && (didCreateClient || didLinkClient)) {
    await logLeadActivity(
      lead._id,
      'CONVERTED',
      `Lead converti en client: ${client.name}`,
      { clientId: client._id },
      actorId,
    )
  }

  // Un compte créé ici n'a pas de mot de passe connu : sans invitation, le
  // client ne pourrait jamais se connecter (audit parcours, P4).
  if (didCreateClient) {
    const invitation = await sendClientInvitation(client).catch((err: Error) => {
      logger.error({ data: err.message || err }, '[crm] Invitation d’activation du client impossible')
      return { sent: false as const, reason: 'EMAIL_FAILED' as const }
    })
    if (enableActivityLog) {
      const label = invitation.sent
        ? `Invitation d’activation envoyée à ${client.email}`
        : invitation.reason === 'NO_EMAIL'
          ? 'Compte client sans email : invitation impossible, renseigner l’adresse puis renvoyer l’invitation'
          : `Invitation d’activation non envoyée à ${client.email} : la renvoyer depuis la fiche client`
      await logLeadActivity(
        lead._id,
        'CLIENT_INVITATION',
        label,
        { clientId: client._id, invitation: invitation.sent },
        actorId,
      )
    }
  }

  return client
}

/**
 * Projet issu d'un lead gagné, créé une seule fois : un lead n'a qu'un projet
 * « auto-crm ». Rend `null` si un projet est déjà rattaché au lead ou s'il
 * n'a pas de compte client.
 */
export async function ensureProjectForWonLead(lead: any, actorId: string | null = null): Promise<any> {
  if (!lead || lead.status !== 'WON') return null
  if (await Project.exists({ sourceLead: lead._id })) return null
  return autoCreateProjectFromLead(lead, actorId)
}

export interface WonLeadOutcome {
  /** Vrai si ce passage a obtenu le verrou et mené la conversion. */
  processed: boolean
  client: any
  project: any
}

/**
 * Conversion d'un lead gagné (compte client + projet), au plus une fois.
 *
 * Plusieurs chemins mènent à WON (fiche admin, action groupée, API agent,
 * règle d'automatisation) et peuvent se croiser : le verrou est pris par une
 * mise à jour conditionnelle atomique sur `wonProcessedAt`. Un seul appel
 * l'obtient ; les autres rendent `processed: false` sans rien créer. En cas
 * d'échec, le verrou est relâché pour qu'un passage ultérieur à WON réessaie.
 *
 * `wonProcessedAt` est déclaré dans le schéma Lead (`models/Lead.ts`, défaut
 * `null`) : les écritures passent par le schéma, sans `strict: false`.
 */
export async function processWonLead(
  lead: any,
  actorId: string | null = null,
  enableActivityLog: boolean = true,
): Promise<WonLeadOutcome> {
  const none: WonLeadOutcome = { processed: false, client: null, project: null }
  if (!lead || lead.status !== 'WON') return none

  // Sans adresse valide, la conversion automatique attend : le verrou n'est pas pris, et la prochaine écriture
  // du lead gagné (adresse renseignée) la relance. La conversion sans accès espace client reste un choix
  // explicite (route de conversion). Une seule trace dans l'historique.
  if (await needsClientEmail(lead)) {
    if (enableActivityLog && !(await LeadActivity.exists({ leadId: lead._id, type: CLIENT_EMAIL_REQUIRED }))) {
      await logLeadActivity(
        lead._id,
        CLIENT_EMAIL_REQUIRED,
        'Lead gagné sans adresse e-mail valide : compte client non créé. Renseignez l’adresse, ou convertissez le lead sans accès à l’espace client.',
        {},
        actorId,
      )
    }
    return none
  }

  const claimed = await Lead.findOneAndUpdate(
    { _id: lead._id, status: 'WON', wonProcessedAt: null },
    { $set: { wonProcessedAt: new Date() } },
    { new: true, projection: { _id: 1 } },
  ).lean()
  if (!claimed) return none

  const release = () => Lead.updateOne({ _id: lead._id }, { $set: { wonProcessedAt: null } }).catch(() => undefined)

  let client: any
  try {
    client = await ensureClientForWonLead(lead, actorId, enableActivityLog)
  } catch (err) {
    await release()
    throw err
  }

  let project: any = null
  try {
    project = await ensureProjectForWonLead(lead, actorId)
  } catch (err) {
    // Le compte client est créé : l'échec du projet ne doit pas faire échouer
    // la mise à jour du lead. Le verrou relâché permet de retenter plus tard.
    logger.warn({ data: (err as Error).message }, '[crm] Échec de création du projet du lead gagné')
    await release()
  }
  return { processed: true, client, project }
}

// Helper to map lead source to client source enum
function mapLeadSourceToClientSource(leadSource: string) {
  const sourceMap: Record<string, import('../types/enums.js').UserSource> = {
    Ads: 'INBOUND',
    Site: 'INBOUND',
    Referral: 'REFERRAL',
    'Réseaux sociaux': 'INBOUND',
    Email: 'OUTBOUND',
    Autre: 'AUTRE',
  }
  return sourceMap[leadSource] || 'AUTRE'
}
