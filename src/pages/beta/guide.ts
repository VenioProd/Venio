import type { TesterRun } from '../../services/betaTester'
import { personalStatus } from './recipe'
import { pickScenarioToResume } from './progress'

type MyRuns = Record<string, Pick<TesterRun, 'status' | 'verdict'> | undefined>
type Scenario = { _id: string; summaryStatus?: string }

export function personalProgress(scenarios: Scenario[], mine: MyRuns) {
  let executed = 0
  let blocked = 0
  for (const { _id } of scenarios) {
    const run = mine[_id]
    if (personalStatus(run) === 'NOT_TESTED') continue
    if (run?.verdict === 'BLOCKED') blocked++
    else if (run) executed++
  }
  return { executed, blocked }
}

// Un blocage n'est pas une invitation à recommencer immédiatement.
// Le testeur peut toujours revenir manuellement sur un verdict.
export function suggestScenario<T extends Scenario>(
  scenarios: T[],
  mine: MyRuns,
  checked: Record<string, number[] | undefined>,
  currentId: string | null = null,
) {
  const offset = scenarios.findIndex((s) => s._id === currentId)
  const pending = [...scenarios.slice(offset + 1), ...scenarios.slice(0, Math.max(offset, 0))].filter((s) =>
    ['NOT_TESTED', 'TO_RETEST'].includes(personalStatus(mine[s._id])),
  )
  // Pendant le parcours, avancer dans l’ordre pour ne pas revenir en boucle
  // sur une revalidation que le testeur vient de passer.
  if (currentId && offset >= 0) return pending[0]
  const started = pending.filter((s) => checked[s._id]?.length)
  if (started.length) {
    const id = pickScenarioToResume(started, new Set(), checked)
    return started.find((s) => s._id === id)
  }
  return (
    pending.find((s) => mine[s._id]?.status === 'FIXED') ??
    pending.find((s) => s.summaryStatus === 'TO_RETEST') ??
    pending[0]
  )
}
