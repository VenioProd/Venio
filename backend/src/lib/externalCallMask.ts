import type { Types } from 'mongoose'
import Interaction from '../models/Interaction.js'

interface MaskableLead {
  _id: Types.ObjectId
  externalRep?: Types.ObjectId | null
  closingHandoff?: unknown
  lastCallOutcome?: string | null
  lastCallAt?: Date | null
  lostComment?: string
}

/**
 * Fiche de l'équipe créditée à un externe, pas encore transmise : son appel n'est pas lisible par l'équipe
 * (même règle que l'historique et les compteurs). Si c'est lui qui a appelé en dernier, la fiche montre le dernier
 * appel de l'équipe et pas sa note de perte.
 */
export async function maskExternalLastCall<T extends MaskableLead>(leads: T[]): Promise<T[]> {
  const pending = leads.filter((lead) => lead.externalRep && !lead.closingHandoff && lead.lastCallAt)
  if (!pending.length) return leads
  const rows = await Interaction.aggregate<{ _id: Types.ObjectId; outcome: string | null; occurredAt: Date }>([
    {
      $match: {
        subjectType: 'LEAD',
        kind: 'CALL',
        $or: pending.map((lead) => ({ subjectId: lead._id, author: { $ne: lead.externalRep } })),
      },
    },
    { $sort: { occurredAt: -1, _id: -1 } },
    { $group: { _id: '$subjectId', outcome: { $first: '$outcome' }, occurredAt: { $first: '$occurredAt' } } },
  ])
  const team = new Map(rows.map((row) => [String(row._id), row]))
  for (const lead of pending) {
    const last = team.get(String(lead._id))
    if (last && last.occurredAt >= lead.lastCallAt!) continue
    lead.lastCallOutcome = last?.outcome || null
    lead.lastCallAt = last?.occurredAt ?? null
    lead.lostComment = ''
  }
  return leads
}
