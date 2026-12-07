import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ClientAccountNew from './ClientAccountNew'
import { createAdminClient } from '../../services/adminClients'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn().mockResolvedValue({ users: [] }) }))
vi.mock('../../services/adminClients', () => ({ createAdminClient: vi.fn() }))
vi.mock('../../context/ToastContext', () => ({ useToast: () => ({ showToast: vi.fn() }) }))

const fill = (password: string) => {
  fireEvent.change(screen.getByPlaceholderText('Nom de la société'), { target: { value: 'ACME' } })
  fireEvent.change(screen.getByPlaceholderText('Nom complet'), { target: { value: 'Jean Dupont' } })
  fireEvent.change(screen.getByPlaceholderText('email@exemple.com'), { target: { value: 'jean@acme.fr' } })
  fireEvent.change(screen.getByPlaceholderText('Mot de passe sécurisé'), { target: { value: password } })
  fireEvent.click(screen.getByRole('button', { name: 'Créer le compte' }))
}

// Audit parcours A4 : le front acceptait 6 caractères, le serveur en exige 12.
describe('création de compte client : mot de passe', () => {
  beforeEach(() => {
    vi.mocked(createAdminClient).mockReset()
    vi.mocked(createAdminClient).mockResolvedValue({ client: { _id: 'c1' } } as never)
  })

  it('refuse moins de 12 caractères sur le champ, sans appeler le serveur', () => {
    render(
      <MemoryRouter>
        <ClientAccountNew />
      </MemoryRouter>,
    )
    fill('court-11car')
    expect(screen.getByText('Minimum 12 caractères.')).toBeInTheDocument()
    expect(createAdminClient).not.toHaveBeenCalled()
  })

  it('accepte 12 caractères', async () => {
    render(
      <MemoryRouter>
        <ClientAccountNew />
      </MemoryRouter>,
    )
    fill('assez-long-12')
    await waitFor(() => expect(createAdminClient).toHaveBeenCalled())
  })
})
