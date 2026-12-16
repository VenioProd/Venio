import { isObjectIdOrHexString, type QueryFilter } from 'mongoose'
import Message from '../models/Message.js'
import type { IMessage } from '../types/models/index.js'

const DEFAULT_PAGE_SIZE = 50
const MAX_PAGE_SIZE = 100

export async function listProjectMessages(
  projectId: string,
  { before, limit }: { before?: unknown; limit?: unknown },
  senderFields: string,
) {
  let pageSize = DEFAULT_PAGE_SIZE
  if (limit !== undefined) {
    if (typeof limit !== 'string' || !/^\d+$/.test(limit) || Number(limit) < 1) return null
    pageSize = Math.min(Number(limit), MAX_PAGE_SIZE)
  }

  const filter: QueryFilter<IMessage> = { project: projectId }
  if (before !== undefined) {
    if (typeof before !== 'string' || !before.trim()) return null
    if (isObjectIdOrHexString(before)) {
      const cursor = await Message.findOne({ project: projectId, _id: before }).select('createdAt').lean()
      if (!cursor) return null
      filter.$or = [
        { createdAt: { $lt: cursor.createdAt } },
        { createdAt: cursor.createdAt, _id: { $lt: cursor._id } },
      ]
    } else {
      const date = new Date(before)
      if (Number.isNaN(date.getTime())) return null
      filter.createdAt = { $lt: date }
    }
  }

  const messages = await Message.find(filter)
    .sort({ createdAt: -1, _id: -1 })
    .limit(pageSize + 1)
    .populate('sender', senderFields)

  const hasMore = messages.length > pageSize
  if (hasMore) messages.pop()
  return { messages: messages.reverse(), hasMore }
}
