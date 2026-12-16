import type { ClientSession, Types } from 'mongoose'
import Interaction from '../models/Interaction.js'
import Lead from '../models/Lead.js'
import User from '../models/User.js'
import { ADMIN_ROLES, isInternalCrmMember } from './permissions.js'

interface MaskableLead {
  _id: Types.ObjectId
  lastCallOutcome?: string | null
  lastCallAt?: Date | null
  lostComment?: string
}

export async function visibleTeamCalls(session: ClientSession | null = null) {
  const members = await User.find({ role: { $in: ADMIN_ROLES }, isActive: { $ne: false } })
    .select('role grantedPermissions deniedPermissions')
    .session(session)
    .lean()
  return {
    author: { $in: members.filter(isInternalCrmMember).map((member) => member._id) },
    teamCallHidden: { $ne: true },
    callUndo: { $exists: false },
  }
}

export async function maskExternalLastCall<T extends MaskableLead>(
  leads: T[],
  session: ClientSession | null = null,
): Promise<T[]> {
  const withCalls = leads.filter((lead) => lead.lastCallAt || lead.lastCallOutcome)
  if (!withCalls.length) return leads
  const visible = await visibleTeamCalls(session)
  const match = { subjectType: 'LEAD', kind: 'CALL' }
  const lookup = { from: Interaction.collection.name, localField: '_id', foreignField: 'subjectId' }
  const order = { occurredAt: -1 as const, _id: -1 as const }
  const rows = await Lead.aggregate<{
    _id: Types.ObjectId
    team: { outcome?: string; occurredAt: Date }[]
    recorded: { hidden: boolean }[]
  }>([
    { $match: { _id: { $in: withCalls.map((lead) => lead._id) } } },
    {
      $lookup: {
        ...lookup,
        pipeline: [
          { $match: { ...match, ...visible } },
          { $sort: order },
          { $limit: 1 },
          { $project: { outcome: 1, occurredAt: 1 } },
        ],
        as: 'team',
      },
    },
    {
      $lookup: {
        ...lookup,
        let: { at: '$lastCallAt', outcome: { $ifNull: ['$lastCallOutcome', null] } },
        pipeline: [
          {
            $match: {
              ...match,
              $expr: {
                $and: [{ $eq: ['$occurredAt', '$$at'] }, { $eq: [{ $ifNull: ['$outcome', null] }, '$$outcome'] }],
              },
            },
          },
          { $sort: order },
          { $limit: 1 },
          {
            $project: {
              hidden: {
                $or: [
                  { $eq: ['$teamCallHidden', true] },
                  { $ne: [{ $type: '$callUndo' }, 'missing'] },
                  { $not: [{ $in: [{ $ifNull: ['$author', null] }, visible.author.$in] }] },
                ],
              },
            },
          },
        ],
        as: 'recorded',
      },
    },
    { $project: { team: 1, recorded: 1 } },
  ]).session(session)
  const byLead = new Map(rows.map((row) => [String(row._id), row]))
  for (const lead of withCalls) {
    const row = byLead.get(String(lead._id))
    if (row?.recorded[0]?.hidden) lead.lostComment = ''
    lead.lastCallOutcome = row?.team[0]?.outcome || null
    lead.lastCallAt = row?.team[0]?.occurredAt ?? null
  }
  return leads
}
