import { isObjectIdOrHexString, Types } from 'mongoose'

export function beforeCreatedAt({ before, beforeId }: { before?: unknown; beforeId?: unknown }) {
  if (before === undefined && beforeId === undefined) return {}
  if (typeof before !== 'string' || typeof beforeId !== 'string' || !isObjectIdOrHexString(beforeId)) return null

  const createdAt = new Date(before)
  if (Number.isNaN(createdAt.getTime())) return null
  return {
    $or: [{ createdAt: { $lt: createdAt } }, { createdAt, _id: { $lt: new Types.ObjectId(beforeId) } }],
  }
}
