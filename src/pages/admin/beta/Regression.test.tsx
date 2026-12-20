import { expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import type { BetaScenario, BetaCampaign } from '../../../services/beta'
import { apiFetch } from '../../../lib/api'
import Regression from './Regression'
import { groupReleases, suggest } from './releaseSuggestions'

vi.mock('../../../lib/api', () => ({ apiFetch: vi.fn() }))
const event = {
  id: 'a',
  identifier: 'A-1',
  title: 'Corriger les devis',
  features: ['école'],
  labels: [],
  createdAt: '2026-10-10T00:00:00Z',
  environment: 'prod',
  run: '1',
  commit: '1234567',
}
const scenario = (
  number: number,
  title: string,
  summaryStatus: BetaScenario['summaryStatus'] = 'OK',
): BetaScenario => ({
  _id: String(number),
  number,
  title,
  summaryStatus,
  description: '',
  campaign: 'c',
  identifier: 'D-' + number,
  steps: [],
  rank: 0,
})
const rows = [
  scenario(1, '[Devis] Voir'),
  scenario(2, '[Ecole] Voir'),
  scenario(3, '[Ecole] Ajouter', 'TO_RETEST'),
  scenario(4, '[Ecole] Modifier', 'BLOCKED'),
  scenario(5, '[CRM] Ouvrir'),
]
it('keeps environments and runs separate', () => {
  expect(
    groupReleases([event, { ...event, id: 'b' }, { ...event, environment: 'test' }, { ...event, run: '2' }]).map(
      (g) => g.length,
    ),
  ).toEqual([2, 1, 1])
})
it('ranks direct matches then title mentions and blocked last, without mutation', () => {
  const snapshot = JSON.stringify(rows)
  expect(suggest(rows, [event], '').map((m) => m.scenario.number)).toEqual([3, 2, 1, 4])
  expect(JSON.stringify(rows)).toBe(snapshot)
  expect(suggest(rows, [], 'crm, voir').map((m) => m.scenario.number)).toEqual([5, 1, 2])
})
it('switches between deliveries, scoped to the current campaign and project', async () => {
  vi.mocked(apiFetch).mockResolvedValueOnce({
    deployments: [event, { ...event, id: 'b', identifier: 'A-2', run: '2', features: ['CRM'], title: 'CRM' }],
  })
  render(
    <Regression
      campaign={{ _id: 'c', devProject: 'project' } as BetaCampaign}
      scenarios={[...rows, { ...scenario(6, '[CRM] Autre'), campaign: 'other' }]}
    />,
  )
  fireEvent.change(await screen.findByRole('combobox'), { target: { value: '1' } })
  expect(screen.getByText('D-5')).toBeTruthy()
  expect(screen.queryByText('D-6')).toBeNull()
  expect(screen.queryByText('D-1')).toBeNull()
  expect(apiFetch).toHaveBeenCalledWith('/api/admin/dev/projects/project/releases')
  expect(apiFetch).toHaveBeenCalledTimes(1)
})
it('keeps completed tickets separate from confirmed releases until explicitly selected', async () => {
  vi.mocked(apiFetch).mockResolvedValueOnce({
    deployments: [],
    recentIssues: [{ identifier: 'A-7', title: 'Corriger les devis', labels: ['CRM'] }],
  })
  render(<Regression campaign={{ _id: 'c', devProject: 'project' } as BetaCampaign} scenarios={rows} />)
  fireEvent.click(await screen.findByText(/Tickets terminés du projet/))
  expect(screen.queryByText('D-5')).toBeNull()
  fireEvent.click(screen.getByRole('checkbox', { name: /A-7/ }))
  expect(screen.getByText('D-5')).toBeTruthy()
  expect(screen.getByText('D-1')).toBeTruthy()
  expect(screen.queryByText('D-2')).toBeNull()
  fireEvent.click(screen.getByRole('checkbox', { name: /A-7/ }))
  expect(screen.queryByText('D-5')).toBeNull()
})
