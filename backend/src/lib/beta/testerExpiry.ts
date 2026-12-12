import type { Types } from 'mongoose'
import BetaCampaign from '../../models/BetaCampaign.js'
import BetaTester from '../../models/BetaTester.js'

/**
 * Le lien testeur expire avec la campagne quand elle a une date de fin, et un
 * mois après l'émission sinon : un lien oublié ne doit pas rester valable
 * indéfiniment.
 *
 * L'échéance suit la campagne (audit parcours B1) : elle est recalculée quand
 * la date de fin change et à chaque renouvellement du lien. Jusqu'ici elle
 * était figée à l'invitation, si bien qu'une campagne prolongée gardait des
 * liens morts sans réparation possible.
 */
export const DEFAULT_TESTER_TTL_MS = 30 * 24 * 60 * 60 * 1000

export function testerExpiryFor(campaign: { endsAt?: Date | null }, now: Date = new Date()): Date {
  return campaign.endsAt ?? new Date(now.getTime() + DEFAULT_TESTER_TTL_MS)
}

/** Échéance d'un lien émis maintenant pour cette campagne (invitation, renouvellement). */
export async function testerExpiryForCampaign(
  campaignId: Types.ObjectId | string,
  now: Date = new Date(),
): Promise<Date> {
  const campaign = await BetaCampaign.findById(campaignId).select('endsAt').lean()
  return testerExpiryFor(campaign ?? {}, now)
}

/** Aligne les liens de tous les testeurs de la campagne sur sa nouvelle date de fin. */
export async function syncTesterExpiries(
  campaign: { _id: Types.ObjectId | string; endsAt?: Date | null },
  now: Date = new Date(),
): Promise<number> {
  const { modifiedCount } = await BetaTester.updateMany(
    { campaign: campaign._id },
    { $set: { expiresAt: testerExpiryFor(campaign, now) } },
  )
  return modifiedCount ?? 0
}

/** Vrai si la date de fin a changé (null compris). */
export function endsAtChanged(before: Date | null | undefined, after: Date | null | undefined): boolean {
  return (before?.getTime() ?? null) !== (after?.getTime() ?? null)
}

/** Une modification sans rapport avec la date reste possible sur une campagne expirée. */
export function invalidCampaignEnd(
  campaign: { status: string; endsAt?: Date | null },
  patch: { status?: unknown; endsAt?: unknown },
): boolean {
  if (patch.endsAt != null && !campaign.endsAt) return true
  return (
    campaign.status === 'RUNNING' &&
    (patch.status === 'RUNNING' || patch.endsAt !== undefined) &&
    campaign.endsAt != null &&
    campaign.endsAt.getTime() <= Date.now()
  )
}
