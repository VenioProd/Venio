import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import mongoose from 'mongoose'
import User from '../models/User.js'
import InternalConversation from '../models/InternalConversation.js'
import InternalConversationMember from '../models/InternalConversationMember.js'
import InternalMessage from '../models/InternalMessage.js'
import { listConversations } from '../services/internalMessaging.js'
import type { JwtPayload } from '../types/express.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

// listConversations (audit perf B1) : dernier message et non-lus calculés sans
// relire l'historique, avec les mêmes résultats qu'avant.

let me: JwtPayload
let other: mongoose.Types.ObjectId
const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000)

async function conversation(name: string, members: Array<{ user: unknown; lastReadAt?: Date | null }>) {
  const created = await InternalConversation.create({
    type: 'GROUP',
    name,
    visibility: 'PRIVATE',
    memberKey: name,
    createdBy: other,
  })
  await InternalConversationMember.insertMany(
    members.map((member) => ({ conversation: created._id, user: member.user, lastReadAt: member.lastReadAt ?? null })),
  )
  return created
}

async function message(
  conversationId: import('mongoose').Types.ObjectId | string,
  sender: import('mongoose').Types.ObjectId | string,
  content: string,
  createdAt: Date,
  extra = {},
) {
  return InternalMessage.create({ conversation: conversationId, sender, content, createdAt, ...extra })
}

beforeAll(async () => {
  await setupMongo()
  await Promise.all([InternalMessage.init(), InternalConversation.init(), InternalConversationMember.init()])
})
afterAll(async () => {
  mongoose.set('debug', false)
  await teardownMongo()
})
beforeEach(async () => {
  await clearDb()
  const meDoc = await User.create({ email: 'me@example.test', name: 'Moi', role: 'ADMIN', passwordHash: 'x' })
  const otherDoc = await User.create({ email: 'o@example.test', name: 'Autre', role: 'ADMIN', passwordHash: 'x' })
  me = { id: String(meDoc._id), role: 'ADMIN', email: 'me@example.test', name: 'Moi' }
  other = otherDoc._id
})
afterEach(() => {
  mongoose.set('debug', false)
})

describe('listConversations', () => {
  it('renvoie le dernier message hors fil, avec son auteur', async () => {
    const conv = await conversation('alpha', [{ user: me.id }, { user: other }])
    const root = await message(conv._id, other, 'premier', minutesAgo(30))
    await message(conv._id, me.id, 'dernier', minutesAgo(10))
    // Une réponse de fil plus récente n'est pas le « dernier message » de la conversation.
    await message(conv._id, other, 'réponse', minutesAgo(1), { parentMessage: root._id })

    const list = await listConversations(me)
    const alpha = list.find((item) => item.name === 'alpha')!
    const last = alpha.lastMessage as { content: string; sender: { name: string } }
    expect(last.content).toBe('dernier')
    expect(last.sender.name).toBe('Moi')
  })

  it('compte les non-lus des autres après la date de lecture, hors messages supprimés', async () => {
    const read = await conversation('lue', [{ user: me.id, lastReadAt: minutesAgo(20) }, { user: other }])
    await message(read._id, other, 'avant lecture', minutesAgo(30))
    await message(read._id, other, 'après 1', minutesAgo(10))
    await message(read._id, other, 'après 2', minutesAgo(5))
    await message(read._id, me.id, 'le mien', minutesAgo(4))
    await message(read._id, other, 'supprimé', minutesAgo(3), { deletedAt: new Date() })

    const never = await conversation('jamais-lue', [{ user: me.id, lastReadAt: null }, { user: other }])
    await message(never._id, other, 'un', minutesAgo(10))
    await message(never._id, other, 'deux', minutesAgo(9))

    const notMember = await InternalConversation.create({
      type: 'CHANNEL',
      name: 'Annonces',
      slug: 'annonces',
      memberKey: 'annonces',
      visibility: 'PUBLIC',
      createdBy: other,
    })
    await message(notMember._id, other, 'public', minutesAgo(2))

    const list = await listConversations(me)
    const byName = new Map(list.map((item) => [item.name, item]))
    expect(byName.get('lue')!.unreadCount).toBe(2)
    expect(byName.get('jamais-lue')!.unreadCount).toBe(2)
    expect(byName.get('Annonces')!.unreadCount).toBe(0)
    expect(byName.get('Annonces')!.membership).toBeNull()
    expect((byName.get('Annonces')!.lastMessage as { content: string }).content).toBe('public')
    expect(byName.get('Général')!.lastMessage).toBeNull()
  })

  it('ne relit pas l’historique : volume de lecture indépendant du nombre de messages', async () => {
    const conv = await conversation('bavarde', [{ user: me.id, lastReadAt: minutesAgo(1) }, { user: other }])
    await InternalMessage.insertMany(
      Array.from({ length: 500 }, (_, i) => ({
        conversation: conv._id,
        sender: other,
        content: `m${i}`,
        createdAt: minutesAgo(600 - i),
      })),
    )
    await listConversations(me) // crée le canal général et l'adhésion

    const messageOps: string[] = []
    mongoose.set('debug', (collection: string, method: string) => {
      if (collection === 'internalmessages' || collection === 'internalconversations') {
        messageOps.push(`${collection}.${method}`)
      }
    })
    const list = await listConversations(me)
    mongoose.set('debug', false)

    expect(list.find((item) => item.name === 'bavarde')!.unreadCount).toBe(0)
    // Une agrégation pour les derniers messages, une pour les non-lus : plus de find() de tout l'historique
    // ni de countDocuments par conversation.
    expect(messageOps.filter((op) => op.startsWith('internalmessages.'))).toEqual(['internalmessages.aggregate'])
    expect(messageOps).not.toContain('internalmessages.find')
    expect(messageOps).not.toContain('internalmessages.countDocuments')

    const plan = await InternalConversation.aggregate([
      { $match: { _id: conv._id } },
      {
        $lookup: {
          from: InternalMessage.collection.collectionName,
          let: { conversationId: '$_id' },
          pipeline: [
            { $match: { $expr: { $eq: ['$conversation', '$$conversationId'] }, parentMessage: null } },
            { $sort: { createdAt: -1 } },
            { $limit: 1 },
          ],
          as: 'last',
        },
      },
    ]).explain('executionStats')
    const lookup = (plan as unknown as { stages: Array<Record<string, unknown>> }).stages.find((stage) => stage.$lookup)
    expect(lookup?.totalDocsExamined).toBe(1)
    expect(lookup?.collectionScans).toBe(0)
  })
})
