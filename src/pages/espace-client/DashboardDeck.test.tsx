import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import * as api from '../../lib/api'
import * as changeRequests from '../../services/changeRequests'
import * as vault from '../../services/clientVault'
import DashboardDeck from './DashboardDeck'

vi.mock('../../services/changeRequests')
vi.mock('../../services/clientVault')
vi.mock('../../lib/api', async () => ({
  ...(await vi.importActual<typeof api>('../../lib/api')),
  apiFetch: vi.fn(),
}))
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: { _id: 'u1', name: 'Claire Corbel', role: 'CLIENT' } }),
}))

const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()
const boutique = {
  _id: 'p1',
  name: 'Boutique',
  status: 'EN_COURS',
  clientProgress: 40,
  startDate: inDays(-30),
  endDate: inDays(10),
  createdAt: inDays(-40),
  capabilities: { canViewBilling: true, canManageMembers: true },
}
const invoice = {
  type: 'FACTURE_A_PAYER',
  title: 'Facture 12 à régler',
  detail: '',
  amount: 390,
  currency: 'EUR',
  dueAt: inDays(5),
  project: { id: 'p1', name: 'Boutique' },
  link: '/espace-client/projets/p1/facturation',
}

function serve(items: unknown[], projects: unknown[]) {
  vi.mocked(vault.listClientActionItems).mockResolvedValue({ items } as never)
  vi.mocked(api.apiFetch).mockResolvedValue({ projects })
}
const mount = (style: 'platine' | 'aurore', path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <DashboardDeck style={style} />
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.mocked(vault.listClientDocuments).mockResolvedValue({ documents: [] } as never)
  vi.mocked(changeRequests.listChangeRequests).mockResolvedValue({ changeRequests: [] } as never)
  serve([invoice], [boutique])
})

it('Platine : la molette passe de l’action attendue aux projets, au clavier', async () => {
  mount('platine')
  expect(await screen.findByRole('heading', { name: 'Facture 12 à régler' })).toBeInTheDocument()
  const dial = screen.getByRole('slider')
  await screen.findByRole('link', { name: /Facture 12 à régler/ })
  fireEvent.keyDown(dial, { key: 'PageDown' })
  expect(await screen.findByRole('heading', { name: 'Boutique' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Devis et factures' })).toHaveAttribute(
    'href',
    '/espace-client/projets/p1/facturation',
  )
})

it('Aurore : une facture mise en avant ne fait pas passer sa colonne pour réglée', async () => {
  mount('aurore')
  expect(await screen.findByRole('link', { name: /Facture 12 à régler/ })).toHaveAttribute('href', invoice.link)
  expect(await screen.findByRole('slider', { name: 'Boutique' })).toHaveAttribute(
    'aria-valuetext',
    expect.stringContaining('10 jours'),
  )
  expect(screen.queryByText('Toutes vos factures sont réglées.')).not.toBeInTheDocument()
})

it('n’annonce pas une livraison dépassée au client', async () => {
  serve([], [{ ...boutique, endDate: inDays(-3) }])
  mount('aurore')
  const projects = (await screen.findByText('Boutique')).closest('section')!
  expect(within(projects).queryByText(/jours/)).not.toBeInTheDocument()
  expect(screen.queryByRole('slider')).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Claire')
})

it('dit qu’un bloc est indisponible au lieu de le montrer vide', async () => {
  vi.mocked(vault.listClientActionItems).mockRejectedValue(new Error('boom'))
  mount('platine')
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Réessayer' })).toBeInTheDocument()
})

it('Aurore : ouvre la liste entière quand il y a plus d’actions que la colonne n’en montre', async () => {
  serve(
    Array.from({ length: 6 }, (_, i) => ({ ...invoice, title: `Facture ${i + 1} à régler` })),
    [boutique],
  )
  mount('aurore')
  fireEvent.click(await screen.findByRole('button', { name: 'À faire' }))
  expect(await screen.findByRole('link', { name: /Facture 6 à régler/ })).toBeInTheDocument()
})

it('ne dit pas que tout est réglé à qui est simple membre d’un des projets', async () => {
  serve([], [boutique, { ...boutique, _id: 'p2', capabilities: { canViewBilling: true, canManageMembers: false } }])
  mount('aurore')
  expect(await screen.findAllByText('Boutique')).not.toHaveLength(0)
  expect(screen.queryByText('Toutes vos factures sont réglées.')).not.toBeInTheDocument()
})
