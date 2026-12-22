import { Types } from 'mongoose'
import BetaCampaign, { type BetaCampaignStatus } from '../../models/BetaCampaign.js'
import BetaRun from '../../models/BetaRun.js'
import BetaScenario from '../../models/BetaScenario.js'
import DevProject from '../../models/DevProject.js'

export const openFindings = { verdict: { $ne: 'WORKS' }, status: { $in: ['OPEN', 'ACKNOWLEDGED'] } } as const

// La recherche reste littérale, y compris pour un titre comme « [CRM] V2.0 ».
function searchPattern(text: string) {
  const accents: Record<string, string> = {
    a: '[aàâä]',
    c: '[cç]',
    e: '[eéèêë]',
    i: '[iîï]',
    o: '[oôö]',
    u: '[uùûü]',
    y: '[yÿ]',
  }
  const normalized = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  return new RegExp(
    normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[aceiouy]/g, (c) => accents[c]!),
    'i',
  )
}

interface Options {
  project?: string
  status?: BetaCampaignStatus
  search: string
  onlyOpen: boolean
  sort: 'name' | 'oldest' | 'recent'
  page: number
  pageSize: number
}

export async function campaignPage({ project, status, search, onlyOpen, sort, page, pageSize }: Options) {
  // VIEW_BETA ne donne pas accès à l'annuaire dev. Limiter le sélecteur aux
  // projets déjà visibles dans les campagnes, même pour les lecteurs seuls.
  const [projectIds, openIds] = await Promise.all([
    BetaCampaign.distinct('devProject'),
    onlyOpen ? BetaRun.distinct('campaign', openFindings) : undefined,
  ])
  const projects = await DevProject.find({ _id: { $in: projectIds } })
    .select('key name')
    .sort({ key: 1 })
    .lean()
  const scope: Record<string, unknown> = {}
  if (project) scope.devProject = new Types.ObjectId(project)
  if (openIds) scope._id = { $in: openIds }
  if (search) {
    const pattern = searchPattern(search)
    const matchingIds = projects.filter((p) => pattern.test(p.key) || pattern.test(p.name)).map((p) => p._id)
    scope.$or = [{ name: pattern }, { devProject: { $in: matchingIds } }]
  }

  const query = BetaCampaign.find(status ? { ...scope, status } : scope).populate('devProject', 'key name color')
  if (sort === 'name') query.collation({ locale: 'fr', strength: 1, numericOrdering: true }).sort({ name: 1, _id: 1 })
  else if (sort === 'oldest') query.sort({ updatedAt: 1, _id: 1 })
  else query.sort({ updatedAt: -1, _id: -1 })

  // Les compteurs des onglets portent sur toutes les pages du même périmètre.
  const [results, groups] = await Promise.all([
    query
      .skip((page - 1) * pageSize)
      .limit(pageSize + 1)
      .lean(),
    BetaCampaign.aggregate<{ _id: BetaCampaignStatus; total: number }>([
      { $match: scope },
      { $group: { _id: '$status', total: { $sum: 1 } } },
    ]),
  ])
  const totals = { all: 0, RUNNING: 0, DRAFT: 0, CLOSED: 0 }
  for (const group of groups) {
    totals[group._id] = group.total
    totals.all += group.total
  }
  return { results, projects, totals, pageSize }
}

// Même définition que readinessModel. Une démarche OK doit avoir été
// exécutée, sans anomalie ni correction à revalider. Un seul vote bloqué
// ne suffit pas, et plusieurs validations comptent pour une seule démarche.
export function validatedCounts(campaigns: Types.ObjectId[]) {
  return BetaRun.aggregate<{ _id: Types.ObjectId; total: number }>([
    { $match: { campaign: { $in: campaigns }, status: { $ne: 'REJECTED' } } },
    {
      $group: {
        _id: '$scenario',
        executed: { $max: { $ne: ['$verdict', 'BLOCKED'] } },
        unresolved: {
          $max: { $or: [{ $eq: ['$status', 'FIXED'] }, { $in: ['$verdict', ['BROKEN', 'TO_OPTIMIZE']] }] },
        },
      },
    },
    { $match: { executed: true, unresolved: false } },
    { $lookup: { from: BetaScenario.collection.name, localField: '_id', foreignField: '_id', as: 'scenario' } },
    { $unwind: '$scenario' },
    { $match: { 'scenario.archivedAt': null, 'scenario.summaryStatus': 'OK' } },
    { $group: { _id: '$scenario.campaign', total: { $sum: 1 } } },
  ])
}
