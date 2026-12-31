import { render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AdminTopNav from './AdminTopNav'
import { useAdminBadges } from '../hooks/useAdminBadges'
import * as api from '../lib/api'

const SUPER_ADMIN = {
  _id: 'a1',
  name: 'Raphael',
  email: 'admin@example.test',
  role: 'SUPER_ADMIN',
  permissions: [],
}

const currentUser = { value: { ...SUPER_ADMIN } }

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ user: currentUser.value, logout: vi.fn() }) }))
vi.mock('../context/MessagingContext', () => ({ useMessaging: () => ({ conversations: [] }) }))
vi.mock('../context/NotificationContext', () => ({
  useNotifications: () => ({ unreadCount: 0, notifications: [], markAsRead: vi.fn(), markAllAsRead: vi.fn() }),
}))
vi.mock('../context/ThemeContext', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../context/ThemeContext')>()),
  useTheme: () => ({ theme: 'dark', look: 'bento-dark', setLook: vi.fn() }),
}))
vi.mock('../lib/api', async () => {
  const actual = await vi.importActual<typeof api>('../lib/api')
  return { ...actual, apiFetch: vi.fn() }
})

const Nav = () => <AdminTopNav badges={useAdminBadges()} onPaletteOpen={() => {}} />
const mount = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Nav />
    </MemoryRouter>,
  )
const domains = () => within(screen.getByRole('navigation', { name: 'Domaines' }))

function mockStats(aTraiter: number) {
  vi.mocked(api.apiFetch).mockImplementation((path: string) => {
    if (path === '/api/admin/change-requests/stats') return Promise.resolve({ aTraiter, enCours: 0 })
    return Promise.resolve({ decisions: [] })
  })
}

afterEach(() => {
  vi.clearAllMocks()
  currentUser.value = { ...SUPER_ADMIN }
})

describe('entrée « Demandes clients » de la barre du haut', () => {
  it('affiche le compteur des demandes à qualifier', async () => {
    mockStats(4)
    mount('/admin/demandes/clients')

    expect(await screen.findAllByText('Demandes')).not.toHaveLength(0)
    expect(await screen.findByLabelText('4 demandes à qualifier')).toHaveTextContent('4')
  })

  it('masque le badge quand il n’y a rien à qualifier', async () => {
    mockStats(0)
    mount('/admin/demandes/clients')

    await screen.findAllByText('Demandes')
    await waitFor(() => expect(screen.queryByLabelText(/demandes? à qualifier/)).not.toBeInTheDocument())
  })

  it('conserve l’entrée via Tickets sans badge ni appel aux demandes clients', async () => {
    mockStats(4)
    currentUser.value = { _id: 'r1', name: 'RH', email: 'rh@example.test', role: 'RH', permissions: [] }
    mount('/admin/demandes/clients')

    expect(
      within(screen.getByRole('navigation', { name: 'Clients' })).getByRole('link', { name: 'Demandes' }),
    ).toHaveAttribute('href', '/admin/demandes/equipe')
    await waitFor(() => expect(screen.queryByLabelText(/demandes? à qualifier/)).not.toBeInTheDocument())
    expect(api.apiFetch).not.toHaveBeenCalledWith('/api/admin/change-requests/stats')
  })
})

describe('domaines de la barre du haut', () => {
  it('ouvre l’accueil sur la tuile du domaine et marque le domaine de la page', () => {
    mockStats(0)
    mount('/admin/comptabilite')
    expect(domains().getByRole('link', { name: 'Compter' })).toHaveAttribute('aria-current', 'true')
    expect(domains().getByRole('link', { name: 'Vendre' })).toHaveAttribute('href', '/admin/mon-espace?vue=vendre')
    const modules = within(screen.getByRole('navigation', { name: 'Compter' }))
    expect(modules.getByRole('link', { name: 'Comptabilité' })).toHaveAttribute('aria-current', 'page')
    expect(modules.getByRole('link', { name: 'Vue d’ensemble' })).not.toHaveAttribute('aria-current')
  })

  it('suit la tuile ouverte sur l’accueil', () => {
    mockStats(0)
    mount('/admin/mon-espace?vue=produire')
    expect(domains().getByRole('link', { name: 'Produire' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'Vue d’ensemble' })).toHaveAttribute('aria-current', 'page')
  })

  it('n’affiche pas un domaine dont aucun module n’est permis', () => {
    mockStats(0)
    currentUser.value = { ...SUPER_ADMIN, role: 'RH' }
    mount('/admin/mon-espace')
    expect(domains().queryByRole('link', { name: 'Vendre' })).not.toBeInTheDocument()
  })
})
