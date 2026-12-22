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
  render(<ScenarioPanel canManage campaignId="c" scenarios={scenarios} onChanged={changed} />)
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

it('atteint directement la page 58 et retrouve une démarche hors de la page courante', () => {
  const scenarios: BetaScenario[] = Array.from({ length: 1450 }, (_, i) => ({
    _id: String(i),
    campaign: 'c',
    number: i,
    identifier: 'REC-' + (i + 1),
    title: '[CRM] Dossier ' + i,
    description: '',
    steps: [{ order: 1, instruction: 'Modifier la fiche', expected: 'Enregistrée' }],
    rank: i,
    summaryStatus: 'OK',
  }))
  render(<ScenarioPanel canManage={false} campaignId="c" scenarios={scenarios} onChanged={vi.fn()} />)
  fireEvent.change(screen.getByLabelText('Aller à la page'), { target: { value: '57' } })
  expect(screen.getByText('REC-1450')).toBeInTheDocument()
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(25)
  expect(screen.queryByText('Modifier')).toBeNull()
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'REC-1000' } })
  expect(screen.getByText('REC-1000')).toBeInTheDocument()
  expect(screen.queryByLabelText('Aller à la page')).toBeNull()
  fireEvent.click(screen.getByText('Réinitialiser'))
  expect(screen.getByLabelText('Aller à la page')).toHaveValue('0')
})

it('combine les critères sur toutes les pages et écarte les réponses obsolètes', async () => {
  const campaign = {
    _id: 'c',
    name: 'Échéance',
    status: 'RUNNING',
    updatedAt: new Date().toISOString(),
    counts: { validated: 3, scenarios: 8, testers: 2, openFindings: 1 },
  } as BetaCampaign
  const listing = {
    campaigns: [campaign],
    hasNext: true,
    pageSize: 25,
    projects: [{ _id: 'p', key: 'VNO', name: 'Venio' }],
    totals: { all: 56, RUNNING: 41, DRAFT: 10, CLOSED: 5 },
  }
  let resolvePending!: (response: typeof listing) => void
  const pending = new Promise<typeof listing>((resolve) => {
    resolvePending = resolve
  })
  vi.mocked(listCampaigns).mockReset().mockResolvedValue(listing)
  render(
    <MemoryRouter>
      <BetaWorkspace />
    </MemoryRouter>,
  )
  expect(await screen.findByText('3 sur 8 validées')).toBeInTheDocument()
  fireEvent.change(screen.getByLabelText('Aller à la page'), { target: { value: '2' } })
  await waitFor(() => expect(listCampaigns).toHaveBeenLastCalledWith(expect.objectContaining({ page: '3' })))
  fireEvent.click(screen.getByRole('button', { name: 'En cours 41' }))
  fireEvent.change(screen.getByLabelText('Filtrer par projet'), { target: { value: 'p' } })
  fireEvent.change(screen.getByLabelText('Trier les campagnes'), { target: { value: 'name' } })
  fireEvent.click(screen.getByRole('button', { name: 'Retours ouverts' }))
  vi.mocked(listCampaigns).mockReturnValueOnce(pending)
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'echeance' } })
  await waitFor(() =>
    expect(listCampaigns).toHaveBeenLastCalledWith({
      page: '1',
      status: 'RUNNING',
      devProject: 'p',
      sort: 'name',
      open: '1',
      q: 'echeance',
    }),
  )
  vi.mocked(listCampaigns).mockResolvedValueOnce({
    ...listing,
    campaigns: [],
    hasNext: false,
    totals: { all: 0, RUNNING: 0, DRAFT: 0, CLOSED: 0 },
  })
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'inconnu' } })
  const reset = await screen.findByRole('button', { name: 'Afficher toutes les campagnes' })
  resolvePending(listing)
  await pending
  expect(screen.queryByText('Échéance')).not.toBeInTheDocument()
  fireEvent.click(reset)
  expect(await screen.findByText('Échéance')).toBeInTheDocument()
  expect(screen.getByRole('searchbox')).toHaveValue('')
  expect(listCampaigns).toHaveBeenLastCalledWith({ page: '1' })
})
