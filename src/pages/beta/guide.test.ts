import { expect, it } from 'vitest'
import { personalProgress, suggestScenario } from './guide'

const rows = ['a', 'b', 'c', 'd'].map((_id) => ({ _id }))
const blocked = { verdict: 'BLOCKED', status: 'OPEN' } as const
const fixed = { verdict: 'BROKEN', status: 'FIXED' } as const
const works = { verdict: 'WORKS', status: 'OPEN' } as const

it('reprend le travail en cours puis les corrections avant une démarche vierge', () => {
  const mine = { c: fixed, d: blocked }
  expect(suggestScenario(rows, mine, { b: [1], d: [1, 2] })?._id).toBe('b')
  expect(suggestScenario(rows, mine, {})?._id).toBe('c')
  expect(suggestScenario(rows, mine, {}, 'c')?._id).toBe('a')
})

it('respecte la sélection et reprend au début sans boucler sur un blocage', () => {
  expect(suggestScenario(rows.slice(1), { d: blocked }, {}, 'c')?._id).toBe('b')
  expect(suggestScenario(rows.slice(1), { b: works, d: blocked }, {}, 'c')).toBeUndefined()
  expect(suggestScenario(rows.slice(1), { b: works, d: blocked }, {}, 'a')?._id).toBe('c')
})

it('distingue les exécutions des blocages sans compter les archives', () => {
  expect(personalProgress(rows, { a: works, b: fixed, d: blocked, archived: works })).toEqual({
    executed: 2,
    blocked: 1,
  })
})

it('ignore les verdicts rejetés dans les compteurs et les propose à nouveau', () => {
  const mine = { a: { ...blocked, status: 'REJECTED' as const } }
  expect(personalProgress(rows, mine)).toEqual({ executed: 0, blocked: 0 })
  expect(suggestScenario(rows, mine, {})?._id).toBe('a')
})

it('passe une revalidation sans y revenir immédiatement après chaque démarche', () => {
  const mine = { a: fixed }
  expect(suggestScenario(rows, mine, { a: [1] }, 'b')?._id).toBe('c')
  expect(suggestScenario(rows, mine, { a: [1] }, 'd')?._id).toBe('a')
})
