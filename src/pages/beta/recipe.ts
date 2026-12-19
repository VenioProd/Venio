import type { BetaScenarioStatus } from '../../services/beta'
import type { TesterRun } from '../../services/betaTester'

export interface RecipeItem {
  _id: string
  title: string
  identifier: string
  description: string
  summaryStatus: string
}

// Le module est optionnel sur les anciennes recettes. Ne jamais utiliser un
// profil, un compte ou un prérequis comme libellé de fonctionnalité.
export function featureOf({ title, description }: Pick<RecipeItem, 'title' | 'description'>): string {
  const explicit = description?.match(
    /(?:^|[.\n;]\s*)(?:fonctionnalité|feature|module)\s*:\s*([^.;\n]{1,70})(?=[.;\n]|$)/iu,
  )
  const tag = title.match(/^\[([^\]]{1,70})\]/u)?.[1]?.replace(/[-_ ]\d+$/u, '')
  const prefix = title.match(/^([^:|–—]{2,45}?)(?:\s+[-–—|]\s+|\s*:\s+)/u)?.[1]
  return (explicit?.[1] ?? tag ?? prefix ?? '').trim()
}

export const normalizeSearch = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

export function personalStatus(run?: Pick<TesterRun, 'status' | 'verdict'>): BetaScenarioStatus {
  if (!run || run.status === 'REJECTED') return 'NOT_TESTED'
  if (run.status === 'FIXED') return 'TO_RETEST'
  return run.verdict === 'WORKS' ? 'OK' : run.verdict === 'BROKEN' ? 'KO' : run.verdict
}
