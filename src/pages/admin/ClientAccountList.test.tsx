import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ClientAccountList from './ClientAccountList'
import { apiDownload } from '../../lib/api'

const listAdminClients = vi.hoisted(() => vi.fn())
vi.mock('../../services/adminClients', () => ({ listAdminClients }))
vi.mock('../../lib/api', () => ({ apiDownload: vi.fn() }))

const clients = [
  {
    _id: 'c1',
    name: 'Paul Fournier',
    companyName: 'Boulangerie Fournil',
    email: 'paul@fournil.test',
    status: 'ACTIF',
    healthStatus: 'ATTENTION',
    serviceType: 'Site vitrine',
    ownerAdminId: { name: 'Alex Closer' },
  },
  { _id: 'c2', name: 'Léa Marchand', email: 'lea@petale.test', status: 'PROSPECT' },
]

const LocationSearch = () => <output data-testid="search-params">{useLocation().search}</output>

const setup = (entry = '/') =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <ClientAccountList />
      <LocationSearch />
    </MemoryRouter>,
  )

describe('<ClientAccountList />', () => {
  beforeEach(() => {
    listAdminClients.mockReset()
    vi.mocked(apiDownload).mockReset()
    listAdminClients.mockResolvedValue({ clients, meta: { page: 1, totalPages: 1, total: 2 } })
  })

  it('liste les comptes à la charte, avec puces d’état et lien vers le détail', async () => {
    setup()
    const link = await screen.findByRole('link', { name: 'Boulangerie Fournil' })
    expect(link).toHaveAttribute('href', '/admin/comptes-clients/c1')
    expect(screen.getByRole('heading', { level: 1, name: 'Comptes clients' })).toBeInTheDocument()
    const row = link.closest('tr') as HTMLElement
    expect(within(row).getByText('Actif')).toBeInTheDocument()
    expect(within(row).getByText('Attention')).toBeInTheDocument()
    expect(within(row).getByText('Alex Closer')).toBeInTheDocument()
    expect(screen.getByText('Non assigné')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Nouveau compte/ })).toHaveAttribute(
      'href',
      '/admin/comptes-clients/nouveau',
    )
  })

  it('temporise la saisie et conserve les filtres dans l’URL', async () => {
    setup('/?status=ACTIF&page=2')
    await screen.findByText('Boulangerie Fournil')
    const firstSignal: AbortSignal = listAdminClients.mock.calls[0]![1]
    expect(listAdminClients).toHaveBeenLastCalledWith(
      expect.objectContaining({ status: 'ACTIF', page: 2 }),
      firstSignal,
    )
    vi.useFakeTimers()
    try {
      fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'fou' } })
      await act(() => vi.advanceTimersByTimeAsync(200))
      fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'fournil' } })
      await act(() => vi.advanceTimersByTimeAsync(299))
      expect(listAdminClients).toHaveBeenCalledTimes(1)
      expect(firstSignal.aborted).toBe(true)
      await act(() => vi.advanceTimersByTimeAsync(1))
      expect(listAdminClients).toHaveBeenLastCalledWith(
        expect.objectContaining({ q: 'fournil', status: 'ACTIF', page: 1 }),
        expect.any(AbortSignal),
      )
      const params = new URLSearchParams(screen.getByTestId('search-params').textContent!)
      expect(Object.fromEntries(params)).toEqual({ q: 'fournil', status: 'ACTIF' })
    } finally {
      vi.useRealTimers()
    }
    fireEvent.click(screen.getByRole('button', { name: 'Cartes' }))
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.getByRole('link', { name: /Boulangerie Fournil/ })).toHaveAttribute(
      'href',
      '/admin/comptes-clients/c1',
    )
  })

  it('exporte les comptes cochés sur plusieurs pages ou la page courante', async () => {
    vi.mocked(apiDownload).mockResolvedValue({
      blob: new Blob(['Nom']),
      filename: 'clients.csv',
      contentType: 'text/csv',
    })
    const createUrl = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:clients')
    const revokeUrl = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    listAdminClients.mockImplementation(async ({ page }) => ({
      clients: [clients[page - 1]],
      meta: { page, totalPages: 2, total: 2 },
    }))
    setup()
    fireEvent.click(await screen.findByRole('checkbox', { name: /Boulangerie Fournil/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }))
    fireEvent.click(await screen.findByRole('checkbox', { name: /Léa Marchand/ }))
    fireEvent.click(screen.getByRole('button', { name: /^Exporter / }))
    fireEvent.click(screen.getByRole('button', { name: /Exporter la sélection/ }))
    expect(apiDownload).toHaveBeenLastCalledWith(expect.stringContaining('/export.csv'), {
      method: 'POST',
      body: { ids: ['c1', 'c2'] },
    })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Exporter la page' })).toBeEnabled())
    fireEvent.click(screen.getByRole('button', { name: 'Exporter la page' }))
    expect(apiDownload).toHaveBeenLastCalledWith(expect.stringContaining('/export.csv'), {
      method: 'POST',
      body: { ids: ['c2'] },
    })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Exporter la page' })).toBeEnabled())
    expect(click).toHaveBeenCalledTimes(2)
    click.mockRestore()
    createUrl.mockRestore()
    revokeUrl.mockRestore()
  })

  it('affiche l’état vide', async () => {
    listAdminClients.mockResolvedValue({ clients: [], meta: { page: 1, totalPages: 1, total: 0 } })
    setup()
    expect(await screen.findByText('Aucun compte client')).toBeInTheDocument()
  })
})

it('distingue une recherche vide et efface les critères en conservant le tri', async () => {
  listAdminClients.mockResolvedValue({ clients: [], meta: { page: 1, totalPages: 1, total: 0 } })
  setup('/?q=introuvable&status=ACTIF&health=BON&sort=name_asc&page=2')
  expect(await screen.findByText('Aucun compte ne correspond à ces critères')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Réinitialiser' }))
  expect(screen.getByTestId('search-params').textContent).toBe('?sort=name_asc')
})
