import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ClientDashboard from './Dashboard'
import { apiFetch } from '../../lib/api'
import * as clientVaultService from '../../services/clientVault'
import { useAuth } from '../../context/AuthContext'

vi.mock('../../services/clientVault')
vi.mock('../../lib/api', async () => {
  const actual = await vi.importActual<typeof import('../../lib/api')>('../../lib/api')
  return { ...actual, apiFetch: vi.fn() }
})
vi.mock('../../context/AuthContext', async () => {
  const actual = await vi.importActual<typeof import('../../context/AuthContext')>('../../context/AuthContext')
  return { ...actual, useAuth: vi.fn() }
})

function renderDashboard() {
  return render(
    <MemoryRouter>
      <ClientDashboard />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vi.mocked(useAuth).mockReturnValue({
    user: { id: 'u1', name: 'Client Test', email: 'c@test.fr', role: 'CLIENT' } as never,
    loading: false,
    login: vi.fn(),
    logout: vi.fn(),
    refreshUser: vi.fn(),
  } as never)
  vi.mocked(apiFetch).mockImplementation((path: string) => {
    if (path === '/api/projects') return Promise.resolve({ projects: [] })
    if (path === '/api/client/change-requests') return Promise.resolve({ changeRequests: [] })
    return Promise.resolve({})
  })
})

describe('Dashboard — bloc À faire', () => {
  it('masque le bloc quand action-items est vide', async () => {
    vi.mocked(clientVaultService.listClientActionItems).mockResolvedValue({ items: [] })
    renderDashboard()
    await waitFor(() => expect(screen.getByText('Mes projets')).toBeInTheDocument())
    expect(screen.queryByText(/À faire/)).not.toBeInTheDocument()
  })

  it('affiche une proposition à signer et une facture à régler', async () => {
    vi.mocked(clientVaultService.listClientActionItems).mockResolvedValue({
      items: [
        {
          type: 'DEVIS_A_SIGNER',
          title: 'Proposition « Refonte » à signer',
          detail: '',
          project: { id: 'p1', name: 'Refonte' },
          link: '/espace-client/projets/p1/propositions/1',
          dueAt: '2026-09-12T00:00:00.000Z',
          amount: 4800,
          currency: 'EUR',
          createdAt: '2026-08-01T00:00:00.000Z',
        },
        {
          type: 'FACTURE_A_PAYER',
          title: 'Facture FAC-002 à régler',
          detail: '',
          project: { id: 'p1', name: 'Refonte' },
          link: '/espace-client/projets/p1/facturation',
          dueAt: null,
          amount: 1200,
          currency: 'EUR',
          createdAt: '2026-08-02T00:00:00.000Z',
        },
      ],
    })
    renderDashboard()
    await waitFor(() => expect(screen.getByText('Proposition « Refonte » à signer')).toBeInTheDocument())
    expect(screen.getByText('Facture FAC-002 à régler')).toBeInTheDocument()
    expect(screen.getByText(/À faire/)).toBeInTheDocument()
    const owed = screen.getByRole('heading', { name: 'Reste à régler' }).closest('section')!
    expect(owed).toHaveTextContent(/1\s200\s€/)
  })

  it('affiche les liens directs de validation et garde un libellé neutre pour un type inconnu', async () => {
    vi.mocked(clientVaultService.listClientActionItems).mockResolvedValue({
      items: [
        {
          type: 'ETAPE_A_VALIDER',
          title: 'Étape « Maquettes » à valider',
          detail: '',
          project: { id: 'p1', name: 'Refonte' },
          link: '/espace-client/projets/p1?tab=progress#phase-a',
          dueAt: null,
          amount: null,
          currency: 'EUR',
          createdAt: '2026-08-03T00:00:00.000Z',
        },
        {
          type: 'DEMANDE_A_CONFIRMER',
          title: 'Livraison à confirmer',
          detail: '',
          project: null,
          link: '/espace-client/demandes/d1',
          dueAt: null,
          amount: null,
          currency: 'EUR',
          createdAt: '2026-08-03T00:00:00.000Z',
        },
        {
          type: 'AUTRE_ACTION' as never,
          title: 'Autre action',
          detail: '',
          project: null,
          link: '/espace-client',
          dueAt: null,
          amount: null,
          currency: 'EUR',
          createdAt: '2026-08-03T00:00:00.000Z',
        },
      ],
    })
    renderDashboard()
    expect(
      await screen.findByRole('link', { name: 'Examiner l’étape : Étape « Maquettes » à valider' }),
    ).toHaveAttribute('href', '/espace-client/projets/p1?tab=progress#phase-a')
    expect(screen.getByRole('link', { name: 'Vérifier la livraison : Livraison à confirmer' })).toHaveAttribute(
      'href',
      '/espace-client/demandes/d1',
    )
    expect(screen.getByRole('link', { name: 'Voir : Autre action' })).toHaveAttribute('href', '/espace-client')
  })

  it('isole une panne des actions et ne relance que ce bloc', async () => {
    vi.mocked(apiFetch).mockClear()
    vi.mocked(clientVaultService.listClientActionItems).mockClear()
    vi.mocked(clientVaultService.listClientActionItems)
      .mockRejectedValueOnce(new Error('Panne'))
      .mockResolvedValueOnce({ items: [] })
    renderDashboard()

    const failure = await screen.findByRole('alert')
    expect(await screen.findByText('Mes projets')).toBeInTheDocument()
    fireEvent.click(within(failure).getByRole('button'))

    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument())
    expect(clientVaultService.listClientActionItems).toHaveBeenCalledTimes(2)
    expect(vi.mocked(apiFetch).mock.calls.filter(([path]) => path === '/api/projects')).toHaveLength(1)
  })
})
