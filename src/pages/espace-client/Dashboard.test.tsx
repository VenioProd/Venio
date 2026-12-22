import { describe, expect, it, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import * as api from '../../lib/api'
import * as changeRequests from '../../services/changeRequests'
import ClientDashboard from './Dashboard'

vi.mock('../../services/changeRequests')
vi.mock('../../lib/api', async () => {
  const actual = await vi.importActual<typeof api>('../../lib/api')
  return { ...actual, apiFetch: vi.fn() }
})
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: { _id: 'u1', name: 'Claire Corbel', role: 'CLIENT' } }),
}))

function makeRequest(overrides: Record<string, unknown>) {
  return {
    _id: 'cr1',
    title: 'Module de réservation',
    description: '',
    pageUrl: '',
    priority: 'NORMALE',
    status: 'EN_COURS',
    qualification: null,
    refusalReason: '',
    client: 'u1',
    createdBy: 'u1',
    createdByName: 'Claire Corbel',
    project: null,
    replies: [],
    statusHistory: [],
    deliveredAt: null,
    validatedAt: null,
    createdAt: '2026-08-14T09:00:00.000Z',
    updatedAt: '2026-08-14T09:00:00.000Z',
    ...overrides,
  }
}

function mockList(list: ReturnType<typeof makeRequest>[]) {
  vi.mocked(changeRequests.listChangeRequests).mockResolvedValue({ changeRequests: list } as unknown as Awaited<
    ReturnType<typeof changeRequests.listChangeRequests>
  >)
}

beforeEach(() => {
  vi.mocked(api.apiFetch).mockImplementation((path: string) => {
    if (path === '/api/projects') return Promise.resolve({ projects: [] })
    return Promise.resolve({ progress: {} })
  })
})

describe('section « Vos demandes en cours »', () => {
  it('liste jusqu’à trois demandes actives', async () => {
    mockList([
      makeRequest({ _id: 'a', title: 'Demande A' }),
      makeRequest({ _id: 'b', title: 'Demande B', status: 'LIVREE' }),
      makeRequest({ _id: 'c', title: 'Demande C', status: 'SOUMISE' }),
      makeRequest({ _id: 'd', title: 'Demande D', status: 'PLANIFIEE' }),
      makeRequest({ _id: 'e', title: 'Demande terminée', status: 'VALIDEE' }),
    ])

    render(
      <MemoryRouter>
        <ClientDashboard />
      </MemoryRouter>,
    )

    expect(await screen.findByText('Vos demandes en cours')).toBeInTheDocument()
    expect(screen.getByText('Demande A')).toBeInTheDocument()
    expect(screen.getByText('Demande C')).toBeInTheDocument()
    expect(screen.queryByText('Demande D')).not.toBeInTheDocument()
    expect(screen.queryByText('Demande terminée')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /toutes vos demandes/i })).toHaveAttribute(
      'href',
      '/espace-client/demandes',
    )
  })

  it('affiche un état vide et permet de créer une demande quand le compte n’en a aucune', async () => {
    mockList([])

    render(
      <MemoryRouter>
        <ClientDashboard />
      </MemoryRouter>,
    )

    expect(await screen.findByText('Vous n’avez aucune demande en cours.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /nouvelle demande/i })).toHaveAttribute(
      'href',
      '/espace-client/demandes/nouvelle',
    )
  })

  it('affiche une erreur locale et permet de réessayer tout en affichant les projets', async () => {
    mockList([])
    vi.mocked(changeRequests.listChangeRequests).mockRejectedValueOnce(new Error('boom'))

    render(
      <MemoryRouter>
        <ClientDashboard />
      </MemoryRouter>,
    )

    const error = await screen.findByRole('alert')
    expect(within(error).getByText('Vos demandes sont indisponibles.')).toBeInTheDocument()
    expect(await screen.findByText('Mes projets')).toBeInTheDocument()

    fireEvent.click(within(error).getByRole('button', { name: 'Réessayer' }))

    expect(await screen.findByText('Vous n’avez aucune demande en cours.')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

it('permet de filtrer puis de retrouver tous les projets, avec les raccourcis autorisés', async () => {
  mockList([])
  vi.mocked(api.apiFetch).mockImplementation(async (path) =>
    path === '/api/projects'
      ? {
          projects: [
            {
              _id: 'p1',
              name: 'Boutique',
              status: 'EN_COURS',
              clientProgress: 45,
              capabilities: { canViewBilling: true },
            },
            {
              _id: 'p2',
              name: 'Logo',
              status: 'TERMINE',
              clientProgress: 100,
              capabilities: { canViewBilling: false },
            },
          ],
        }
      : { items: [] },
  )
  render(
    <MemoryRouter>
      <ClientDashboard />
    </MemoryRouter>,
  )
  expect(await screen.findByText('Boutique')).toBeInTheDocument()
  expect(screen.getByText('Aucune action attendue de votre part.')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Devis et factures' })).toHaveAttribute(
    'href',
    '/espace-client/projets/p1/facturation',
  )
  fireEvent.click(screen.getByRole('button', { name: 'Filtrer et trier' }))
  fireEvent.change(screen.getByDisplayValue(/Tous les statuts/), { target: { value: 'TERMINE' } })
  expect(screen.queryByText('Boutique')).toBeNull()
  expect(screen.getByRole('link', { name: 'Messages' })).toHaveAttribute(
    'href',
    '/espace-client/projets/p2?tab=messages',
  )
  expect(screen.queryByRole('link', { name: 'Devis et factures' })).toBeNull()
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Boutique' } })
  expect(screen.getByText('Aucun résultat')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Réinitialiser les filtres'))
  expect(screen.getAllByRole('article')).toHaveLength(2)
})
