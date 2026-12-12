import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { listDevProjects } from '../../../services/dev'
import BetaWorkspace from './index'

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ user: { role: 'VIEWER', deniedPermissions: ['view_dev'] } }),
}))
vi.mock('../../../services/dev', () => ({ listDevProjects: vi.fn() }))
vi.mock('../../../services/beta', () => ({
  listCampaigns: async () => ({
    campaigns: [{ _id: 'c', name: 'Recette témoin', status: 'RUNNING', updatedAt: new Date().toISOString() }],
  }),
}))
it('affiche la liste avec le seul droit de lecture bêta', async () => {
  render(
    <MemoryRouter>
      <BetaWorkspace />
    </MemoryRouter>,
  )
  await screen.findByText('Recette témoin')
  expect(listDevProjects).not.toHaveBeenCalled()
  expect(screen.queryByText('Nouvelle campagne')).toBeNull()
})
