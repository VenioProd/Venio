import type { BetaRun, BetaScenario } from '../../../services/beta'
import { featureOf } from '../../beta/recipe'

// Only the stable category leaves the classifier. Never include report text or context.
function cause(run: BetaRun) {
  const text = `${run.title} ${run.body}`.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  if (/\b(droits?|permissions?|roles?|acces|access|forbidden|403|autorisation|habilitations?)\b/.test(text))
    return 'rights'
  if (
    /\b(comptes?|accounts?|identifiants?|mot de passe|password|login|connexion|authentication|authentification|session|401)\b/.test(
      text,
    )
  )
    return 'account'
  if (/\b(donnees?|data|fixtures?|prerequis|preconditions?|prerequisites?|vide|empty)\b/.test(text)) return 'data'
  if (
    /\b(environnement|environment|serveur|server|reseau|network|timeout|indisponible|unavailable|50[0234])\b/.test(text)
  )
    return 'environment'
  if (/\b(navigateur|browser|appareil|device|mobile|safari|chrome|firefox)\b/.test(text)) return 'device'
  return 'other'
}

export function readinessModel(scenarios: BetaScenario[], runs: BetaRun[]) {
  const active = new Map(scenarios.map((s) => [s._id, s]))
  const executed = new Set<string>()
  const unresolved = new Set<string>()
  const critical = new Set<string>()
  const major = new Set<string>()
  const blocked = new Set<string>()
  const causes = new Map<ReturnType<typeof cause>, Set<string>>()
  for (const run of runs) {
    const id = typeof run.scenario === 'string' ? run.scenario : run.scenario?._id
    const scenario = active.get(id)
    if (!scenario || run.status === 'REJECTED') continue
    if (run.verdict !== 'BLOCKED') executed.add(id)
    // Detail and feedback are separate reads. A newer finding must never
    // be counted as validated against an older OK snapshot.
    if (run.status === 'FIXED' || run.verdict === 'BROKEN' || run.verdict === 'TO_OPTIMIZE') unresolved.add(id)
    if (run.status === 'FIXED') continue
    if (run.verdict === 'BROKEN') {
      if (run.severity === 'BLOCKER') critical.add(scenario.identifier)
      if (run.severity === 'MAJOR') major.add(scenario.identifier)
    }
    if (run.verdict === 'BLOCKED') {
      blocked.add(id)
      const key = cause(run)
      const ids = causes.get(key) ?? new Set<string>()
      ids.add(scenario.identifier)
      causes.set(key, ids)
    }
  }

  const features = new Map<string, { total: number; executed: number; validated: number; blocked: number }>()
  const remaining: string[] = []
  let blockedOnly = 0
  for (const scenario of scenarios) {
    const feature = featureOf(scenario)
    const counts = features.get(feature) ?? { total: 0, executed: 0, validated: 0, blocked: 0 }
    counts.total++
    if (executed.has(scenario._id)) {
      counts.executed++
      if (scenario.summaryStatus === 'OK' && !unresolved.has(scenario._id)) {
        counts.validated++
      } else remaining.push(scenario.identifier)
    } else {
      remaining.push(scenario.identifier)
      if (blocked.has(scenario._id)) {
        counts.blocked++
        blockedOnly++
      }
    }
    features.set(feature, counts)
  }
  return {
    validated: scenarios.length - remaining.length,
    remaining,
    executed: executed.size,
    blockedOnly,
    critical,
    major,
    causes: [...causes].sort((a, b) => b[1].size - a[1].size),
    features: [...features].sort(([, a], [, b]) => b.total - b.validated - (a.total - a.validated)),
  }
}
