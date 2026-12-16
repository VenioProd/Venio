import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { apiFetch } from '../../lib/api'
import ProjectDetail from './ProjectDetail'

vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  apiFetch: vi.fn(),
}))
vi.mock('../../components/ClientProjectChat', () => ({ default: () => null }))
vi.mock('../../components/ProjectCollaborators', () => ({ default: () => null }))
vi.mock('../../components/ProjectInvitations', () => ({ default: () => null }))

const url = '/api/projects/p1'
const responses: Record<string, unknown> = {
  [`${url}?summary=1`]: {
    project: {
      _id: 'p1',
      name: 'Refonte',
      status: 'EN_COURS',
      clientProgress: 42,
      capabilities: {
        canApprovePhase: true,
        canRequestRevision: true,
        canSendMessage: true,
        canViewBilling: true,
        canManageMembers: true,
      },
    },
  },
  [`${url}/documents`]: { documents: [] },
  [`${url}/updates`]: { updates: [] },
  [`${url}/sections`]: { sections: [] },
  [`${url}/items`]: { items: [] },
  [`${url}/phases`]: { phases: [] },
  [`${url}/task-progress`]: { total: 0 },
  [`${url}/activity?limit=15`]: { activities: [] },
}

function renderProject(search = '') {
  return render(
    <MemoryRouter initialEntries={[`/espace-client/projets/p1${search}`]}>
      <Routes>
        <Route path="/espace-client/projets/:id" element={<ProjectDetail />} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vi.mocked(apiFetch).mockReset()
  vi.mocked(apiFetch).mockImplementation((path) => Promise.resolve(responses[path]))
})

describe('Fiche projet client', () => {
  it('relance uniquement le bloc indisponible', async () => {
    let taskRequests = 0
    vi.mocked(apiFetch).mockImplementation((path) => {
      if (path === `${url}/task-progress` && ++taskRequests === 1) return Promise.reject(new Error('Panne'))
      return Promise.resolve(responses[path])
    })
    renderProject('?tab=progress')

    const failure = await screen.findByRole('alert')
    expect(screen.getByText('42%')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Étapes du projet' })).toBeInTheDocument()
    expect(screen.queryByText('Pas de tâches pour le moment')).toBeNull()
    fireEvent.click(within(failure).getByRole('button'))

    expect(await screen.findByText('Pas de tâches pour le moment')).toBeInTheDocument()
    expect(taskRequests).toBe(2)
    expect(vi.mocked(apiFetch).mock.calls.filter(([path]) => path === `${url}/phases`)).toHaveLength(1)
  })

  it('sélectionne l’onglet au clavier et le décale dans la barre horizontale', async () => {
    renderProject('?tab=documents')
    const documents = await screen.findByRole('tab', { name: 'Documents', selected: true })
    const collaborators = screen.getByRole('tab', { name: 'Collaborateurs' })
    const list = screen.getByRole('tablist')
    vi.spyOn(list, 'getBoundingClientRect').mockReturnValue({ left: 0, right: 320 } as DOMRect)
    vi.spyOn(collaborators, 'getBoundingClientRect').mockReturnValue({ left: 480, right: 580 } as DOMRect)
    documents.focus()

    fireEvent.keyDown(documents, { key: 'End' })

    expect(collaborators).toHaveFocus()
    expect(collaborators).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Collaborateurs' })).toHaveAttribute(
      'id',
      collaborators.getAttribute('aria-controls'),
    )
    expect(list.scrollLeft).toBe(260)

    fireEvent.keyDown(collaborators, { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Contenu', selected: true })).toHaveFocus()
  })
})
