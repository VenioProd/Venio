import type { BetaScenario } from '../../../services/beta'
import { featureOf } from '../../beta/recipe'

export interface ChangeSource {
  identifier: string
  title: string
  labels: string[]
  features?: string[]
}

export interface Deployment extends ChangeSource {
  id: string
  createdAt: string
  environment: string
  commit: string
  run: string
  features: string[]
}

export function groupReleases(events: Deployment[]) {
  const groups = new Map<string, Deployment[]>()
  for (const event of events) {
    const key = event.environment + '/' + (event.run ? 'run/' + event.run : event.commit || event.id)
    const group = groups.get(key) ?? []
    group.push(event)
    groups.set(key, group)
  }
  return Array.from(groups.values())
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
const includesPhrase = (text: string, phrase: string) => (' ' + text + ' ').includes(' ' + phrase + ' ')
const priority = { TO_RETEST: 0, KO: 1, TO_OPTIMIZE: 2, NOT_TESTED: 3, OK: 4, BLOCKED: 5 }

export function suggest(scenarios: BetaScenario[], release: ChangeSource[], manual: string) {
  const terms = manual
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
  const changes = release.map((event) => ({
    source: event.identifier,
    names: [...(event.features ?? []), ...event.labels].map(normalize),
    text: normalize(event.title),
  }))
  return scenarios
    .flatMap((scenario) => {
      const feature = featureOf(scenario)
      const name = normalize(feature)
      const title = normalize(scenario.title)
      const reasons = new Set<string>()
      let strength = 0
      for (const term of terms) {
        const keyword = normalize(term)
        if (keyword && (includesPhrase(name, keyword) || includesPhrase(title, keyword))) {
          strength = Math.max(strength, name === keyword ? 3 : 1)
          reasons.add(term)
        }
      }
      for (const { source, names, text } of changes) {
        if (name && names.includes(name)) {
          strength = 3
          reasons.add(source + ' · ' + feature)
        } else if (name.length >= 3 && includesPhrase(text, name)) {
          strength = Math.max(strength, 2)
          reasons.add(source + ' · ' + feature)
        } else {
          const match = names.find(
            (label) => label.length >= 3 && (includesPhrase(title, label) || includesPhrase(name, label)),
          )
          if (match) {
            strength = Math.max(strength, 1)
            reasons.add(source + ' · ' + match)
          }
        }
      }
      return strength ? [{ scenario, strength, reasons: [...reasons] }] : []
    })
    .sort(
      (a, b) =>
        Number(a.scenario.summaryStatus === 'BLOCKED') - Number(b.scenario.summaryStatus === 'BLOCKED') ||
        b.strength - a.strength ||
        priority[a.scenario.summaryStatus] - priority[b.scenario.summaryStatus] ||
        a.scenario.number - b.scenario.number,
    )
}
