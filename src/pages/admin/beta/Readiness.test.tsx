import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import type { BetaRun, BetaScenario } from '../../../services/beta'
import Readiness from './Readiness'
import { readinessModel } from './readinessModel'

function scenario(id: string, summaryStatus: BetaScenario['summaryStatus']): BetaScenario {
  return {
    _id: id,
    campaign: 'c',
    identifier: 'B-' + id,
    title: '[CRM] Recherche',
    description: '',
    steps: [],
    rank: 0,
    number: 1,
    summaryStatus,
  }
}
function run(scenario: string, verdict: BetaRun['verdict'], overrides: Partial<BetaRun> = {}): BetaRun {
  return {
    scenario,
    verdict,
    status: 'OPEN',
    title: 'Droits insuffisants',
    body: 'private@example.test',
    severity: 'BLOCKER',
    ...overrides,
  } as BetaRun
}
describe('Readiness', () => {
  it('exclut les blocages seuls, même corrigés, et les retours rejetés ou archivés', () => {
    const model = readinessModel(
      [scenario('1', 'TO_RETEST'), scenario('2', 'NOT_TESTED'), scenario('3', 'BLOCKED')],
      [
        run('1', 'BLOCKED', { status: 'FIXED' }),
        run('2', 'BROKEN', { status: 'REJECTED' }),
        run('3', 'BLOCKED'),
        run('4', 'BROKEN'),
      ],
    )
    expect(model).toMatchObject({ executed: 0, validated: 0, blockedOnly: 1 })
    expect(model.critical.size).toBe(0)
    expect(model.causes).toEqual([['rights', new Set(['B-3'])]])
  })
  it('distingue les gravités et conserve les corrections à revalider', () => {
    const model = readinessModel(
      [scenario('1', 'KO'), scenario('2', 'TO_RETEST'), scenario('3', 'KO')],
      [
        run('1', 'BROKEN', { status: 'ACKNOWLEDGED' }),
        run('2', 'BROKEN', { status: 'FIXED' }),
        run('3', 'BROKEN', { severity: 'MAJOR' }),
      ],
    )
    expect([...model.critical]).toEqual(['B-1'])
    expect([...model.major]).toEqual(['B-3'])
    expect(model.executed).toBe(3)
    expect(model.validated).toBe(0)
  })
  it('regroupe sans doublons ni texte libre, y compris les blocages individuels', () => {
    const { container } = render(
      <Readiness
        scenarios={[scenario('1', 'OK'), scenario('2', 'BLOCKED')]}
        runs={[
          run('1', 'WORKS'),
          run('1', 'BLOCKED'),
          run('2', 'BLOCKED'),
          run('2', 'BLOCKED', { scenario: { _id: '2', identifier: 'B-2', title: 'private' } }),
        ]}
      />,
    )
    expect(container.textContent).not.toMatch(/private|Droits insuffisants/)
    expect(screen.getByText('Droits et autorisations · 2')).toBeInTheDocument()
    expect(screen.getByText('B-1, B-2')).toBeInTheDocument()
    expect(
      within(screen.getByRole('row', { name: /CRM/ }))
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    ).toEqual(['2', '1', '1', '1', '1'])
  })
  it('ne donne aucun feu vert sans scénario', () => {
    render(<Readiness scenarios={[]} runs={[]} />)
    expect(screen.getByText('Aucune démarche à évaluer.')).toBeInTheDocument()
  })
})
it('ne valide pas une synthèse OK contredite par un retour plus récent', () => {
  const model = readinessModel(
    [scenario('1', 'OK'), scenario('2', 'OK')],
    [run('1', 'WORKS'), run('1', 'BROKEN'), run('2', 'BROKEN', { status: 'FIXED' })],
  )
  expect(model.validated).toBe(0)
  expect(model.critical.size).toBe(1)
})

it('ouvre uniquement les démarches encore à valider, y compris les blocages et les résultats contradictoires', () => {
  const inspect = vi.fn()
  render(
    <Readiness
      onInspect={inspect}
      scenarios={[
        scenario('1', 'OK'),
        scenario('2', 'NOT_TESTED'),
        scenario('3', 'BLOCKED'),
        scenario('4', 'OK'),
        scenario('5', 'TO_RETEST'),
      ]}
      runs={[run('1', 'WORKS'), run('3', 'BLOCKED'), run('4', 'BROKEN'), run('5', 'BROKEN', { status: 'FIXED' })]}
    />,
  )
  expect(screen.getByText('Personne n’a pu la dérouler · 1')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Voir les démarches · Résultat à confirmer' }))
  expect(inspect).toHaveBeenCalledWith('Résultat à confirmer', ['B-4'])
  fireEvent.click(screen.getByRole('button', { name: 'Voir les 4 démarches restantes' }))
  expect(inspect).toHaveBeenCalledWith('Non validées', ['B-2', 'B-3', 'B-4', 'B-5'])
})
