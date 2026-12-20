import { expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { listCampaigns, updateScenario, type BetaCampaign, type BetaScenario } from '../../../services/beta'
import BetaWorkspace from './index'
import ScenarioPanel from './ScenarioPanel'

vi.mock('../../../context/AuthContext', () => ({ useAuth: () => ({ user: { role: 'VIEWER' } }) }))
vi.mock('../../../services/beta', () => ({
  listCampaigns: vi.fn(),
  listTemplates: async () => ({ templates: [] }),
  updateScenario: vi.fn(),
}))

it('relance la page en erreur avec son filtre, sans autoriser un saut de page', async () => {
  const campaign = {
    _id: 'c',
    name: 'Initiale',
    status: 'RUNNING',
    updatedAt: new Date().toISOString(),
  } as BetaCampaign
  vi.mocked(listCampaigns)
    .mockResolvedValueOnce({ campaigns: [], hasNext: false })
    .mockResolvedValueOnce({ campaigns: [campaign], hasNext: true })
    .mockRejectedValueOnce(new Error('Hors ligne'))
    .mockResolvedValueOnce({ campaigns: [{ ...campaign, name: 'Dernière' }], hasNext: false })
  render(
    <MemoryRouter>
      <BetaWorkspace />
    </MemoryRouter>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'En cours' }))
  await screen.findByText('Initiale')
  fireEvent.click(screen.getByRole('button', { name: 'Page suivante' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Hors ligne')
  expect(screen.getByRole('button', { name: 'Page suivante' })).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }))
  await screen.findByText('Dernière')
  expect(vi.mocked(listCampaigns).mock.calls.slice(-2)).toEqual([
    [{ status: 'RUNNING', page: '2' }],
    [{ status: 'RUNNING', page: '2' }],
  ])
})

it('préserve le brouillon quand la page et la recherche masquent sa démarche', async () => {
  const scenarios: BetaScenario[] = Array.from({ length: 26 }, (_, i) => ({
    _id: String(i),
    campaign: 'c',
    number: i,
    identifier: 'B-' + i,
    title: 'Démarche ' + i,
    description: '',
    steps: [],
    rank: i,
    summaryStatus: 'OK',
  }))
  const changed = vi.fn()
  render(<ScenarioPanel campaignId="c" scenarios={scenarios} onChanged={changed} />)
  fireEvent.click(screen.getAllByRole('button', { name: 'Modifier' })[0]!)
  const field = screen.getByLabelText('Ce que le testeur doit faire')
  fireEvent.change(field, { target: { value: 'Brouillon' } })
  fireEvent.click(screen.getByRole('button', { name: 'Page suivante' }))
  expect(screen.getByDisplayValue('Brouillon')).toBe(field)
  expect(screen.getByRole('button', { name: 'Modifier' })).toBeDisabled()
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'introuvable' } })
  expect(screen.getByDisplayValue('Brouillon')).toBe(field)
  fireEvent.submit(field.closest('form')!)
  await waitFor(() => expect(changed).toHaveBeenCalledOnce())
  expect(updateScenario).toHaveBeenCalledWith('0', expect.objectContaining({ title: 'Brouillon' }))
})
