import { isObjectIdOrHexString } from 'mongoose'
import Message from '../models/Message.js'
import { beforeCreatedAt } from './createdAtCursor.js'

const DEFAULT_PAGE_SIZE = 50
const MAX_PAGE_SIZE = 100

export async function listProjectMessages(
  projectId: string,
  { before, beforeId, limit }: { before?: unknown; beforeId?: unknown; limit?: unknown },
  senderFields: string,
) {
  let pageSize = DEFAULT_PAGE_SIZE
  if (limit !== undefined) {
    if (typeof limit !== 'string' || !/^\d+$/.test(limit) || Number(limit) < 1) return null
    pageSize = Math.min(Number(limit), MAX_PAGE_SIZE)
  }

  if (beforeId === undefined && typeof before === 'string' && isObjectIdOrHexString(before)) {
    const legacy = await Message.findOne({ project: projectId, _id: before }).select('createdAt').lean()
    if (!legacy) return null
    beforeId = before
    before = legacy.createdAt.toISOString()
  }
  const cursor = beforeCreatedAt({ before, beforeId })
  if (!cursor) return null

  const messages = await Message.find({ project: projectId, ...cursor })
    .sort({ createdAt: -1, _id: -1 })
    .limit(pageSize + 1)
    .populate('sender', senderFields)

  const hasMore = messages.length > pageSize
  if (hasMore) messages.pop()
  return { messages: messages.reverse(), hasMore }
}
