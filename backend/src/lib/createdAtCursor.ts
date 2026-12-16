import { isObjectIdOrHexString, Types } from 'mongoose'

export function beforeCreatedAt({ before, beforeId }: { before?: unknown; beforeId?: unknown }) {
  if (before === undefined && beforeId === undefined) return {}
  if (typeof before !== 'string') return null

  const createdAt = new Date(before)
  if (Number.isNaN(createdAt.getTime())) return null
  if (beforeId === undefined) return { createdAt: { $lt: createdAt } }
  if (typeof beforeId !== 'string' || !isObjectIdOrHexString(beforeId)) return null
  return {
    $or: [{ createdAt: { $lt: createdAt } }, { createdAt, _id: { $lt: new Types.ObjectId(beforeId) } }],
  }
}
