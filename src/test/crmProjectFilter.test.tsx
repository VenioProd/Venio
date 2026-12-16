import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom'
import CrmBoard from '../pages/admin/crm-board'
import { apiFetch } from '../lib/api'
import { DEFAULT_WORKLIST_THRESHOLDS } from '../pages/admin/crm-board/constants'
import { DEFAULT_FOLLOW_UP } from '../pages/admin/crm-board/worklist/helpers'

vi.mock('../lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { _id: 'admin', role: 'SUPER_ADMIN', permissions: [] } }),
}))

const leads = [
  { _id: 'arrow', company: 'École migrée', project: 'ARROW', status: 'LEAD' },
  { _id: 'artosera', company: 'Galerie Artosera', project: 'ARTOSERA', status: 'LEAD' },
  { _id: 'legacy', company: 'Lead historique', project: '', status: 'LEAD' },
]

function Location() {
  const location = useLocation()
  const navigate = useNavigate()
  return (
    <>
      <output data-testid="location">{location.search}</output>
      <button onClick={() => navigate('/admin/crm?project=ARTOSERA')}>Ouvrir Artosera</button>
    </>
  )
}

function renderBoard(query: string) {
  return render(
    <MemoryRouter initialEntries={[`/admin/crm${query}`]}>
      <CrmBoard />
      <Location />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(apiFetch).mockImplementation(async (path) => {
    if (path === '/api/admin/admins') return { users: [] }
    const { pathname, searchParams } = new URL(path, 'http://localhost')
    const project = searchParams.get('project')
    const projectLeads = leads.filter((lead) => !project || lead.project === project)
    if (pathname === '/api/admin/crm/leads' && searchParams.get('paged') === 'true') {
      const status = searchParams.get('status')
      return { leads: projectLeads.filter((lead) => !status || lead.status === status), nextCursor: null }
    }
    if (pathname === '/api/admin/crm/worklist')
      return {
        groups: {
          overdue: searchParams.get('countsOnly') === 'true' ? [] : projectLeads,
          today: [],
          upcoming: [],
          drifting: [],
        },
        counts: { overdue: projectLeads.length, today: 0, upcoming: 0, drifting: 0 },
        thresholds: DEFAULT_WORKLIST_THRESHOLDS,
        followUp: DEFAULT_FOLLOW_UP,
        lostReasons: [],
      }
    throw new Error(`Unexpected API request: ${path}`)
  })
})

describe('CRM principal — filtre Projet et anciennes écoles Arrow', () => {
  it('lit ?project=ARROW, conserve le filtre en Kanban et permet de l’effacer', async () => {
    renderBoard('?project=ARROW')
    expect(await screen.findByText('École migrée')).toBeInTheDocument()
    expect(screen.queryByText('Galerie Artosera')).not.toBeInTheDocument()
    expect(screen.queryByText('Lead historique')).not.toBeInTheDocument()
    expect(screen.queryByText(/Transférer vers Arrow/)).not.toBeInTheDocument()
    expect(vi.mocked(apiFetch).mock.calls.every(([path]) => !path.includes('arrow-prospection'))).toBe(true)

    fireEvent.click(screen.getByTitle('Vue Kanban'))
    expect(await screen.findByText('École migrée')).toBeInTheDocument()
    expect(screen.queryByText('Galerie Artosera')).not.toBeInTheDocument()
    // Filtres repliés par défaut : le projet actif a sa place dans l'en-tête du CRM.
    fireEvent.click(screen.getByRole('button', { name: 'Filtres' }))
    fireEvent.change(screen.getByRole('combobox', { name: 'Projet' }), { target: { value: '' } })
    expect(await screen.findByText('Galerie Artosera')).toBeInTheDocument()
    expect(screen.getByText('Lead historique')).toBeInTheDocument()
    // Le filtre Projet a quitté l'URL ; la vue active y reste.
    expect(screen.getByTestId('location')).toHaveTextContent('?mode=kanban')
  })

  it('filtre aussi la file, suit les changements d’URL et garde les autres paramètres', async () => {
    renderBoard('?project=ARROW&mode=file')
    expect(await screen.findByText('École migrée')).toBeInTheDocument()
    expect(screen.queryByText('Galerie Artosera')).not.toBeInTheDocument()
    fireEvent.change(screen.getByRole('combobox', { name: 'Projet' }), { target: { value: 'ARTOSERA' } })
    expect(screen.queryByText('École migrée')).not.toBeInTheDocument()
    expect(await screen.findByText('Galerie Artosera')).toBeInTheDocument()
    expect(screen.getByTestId('location')).toHaveTextContent('project=ARTOSERA&mode=file')
    fireEvent.click(screen.getByTitle('Tableau enrichi'))
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('?project=ARTOSERA'))
  })

  it('suit un changement de projet dans l’URL après montage et ignore une valeur inconnue', async () => {
    renderBoard('?project=INCONNU')
    expect(await screen.findByText('École migrée')).toBeInTheDocument()
    expect(screen.getByText('Galerie Artosera')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Ouvrir Artosera'))
    expect(await screen.findByText('Galerie Artosera')).toBeInTheDocument()
    expect(screen.queryByText('École migrée')).not.toBeInTheDocument()
  })
})
