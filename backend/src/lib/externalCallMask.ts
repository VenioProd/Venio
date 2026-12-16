import type { Types } from 'mongoose'
import Interaction from '../models/Interaction.js'
import User from '../models/User.js'
import { EXTERNAL_SALES_ROLE } from './externalSales.js'

interface MaskableLead {
  _id: Types.ObjectId
  externalRep?: Types.ObjectId | null
  closingHandoff?: unknown
  lastCallOutcome?: string | null
  lastCallAt?: Date | null
  lostComment?: string
}

export async function maskExternalLastCall<T extends MaskableLead>(leads: T[]): Promise<T[]> {
  const withCalls = leads.filter((lead) => lead.lastCallAt || lead.lastCallOutcome)
  if (!withCalls.length) return leads
  const externals = await User.distinct('_id', { role: EXTERNAL_SALES_ROLE })
  const handedOff = withCalls.filter((lead) => lead.closingHandoff && lead.externalRep)
  const rows = await Interaction.aggregate<{ _id: Types.ObjectId; outcome: string | null; occurredAt: Date }>([
    {
      $match: {
        subjectType: 'LEAD',
        kind: 'CALL',
        subjectId: { $in: withCalls.map((lead) => lead._id) },
        $or: [
          { author: { $nin: externals } },
          ...handedOff.map((lead) => ({ subjectId: lead._id, author: lead.externalRep })),
        ],
      },
    },
    { $sort: { occurredAt: -1, _id: -1 } },
    { $group: { _id: '$subjectId', outcome: { $first: '$outcome' }, occurredAt: { $first: '$occurredAt' } } },
  ])
  const team = new Map(rows.map((row) => [String(row._id), row]))
  for (const lead of withCalls) {
    const last = team.get(String(lead._id))
    if (last?.occurredAt.getTime() !== lead.lastCallAt?.getTime() || last?.outcome !== lead.lastCallOutcome) {
      lead.lostComment = ''
    }
    lead.lastCallOutcome = last?.outcome || null
    lead.lastCallAt = last?.occurredAt ?? null
  }
  return leads
}
