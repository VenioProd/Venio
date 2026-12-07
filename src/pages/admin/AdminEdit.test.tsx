import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminEdit from './AdminEdit'
import { apiFetch } from '../../lib/api'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('../../context/ToastContext', () => ({ useToast: () => ({ showToast: vi.fn() }) }))
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ user: { _id: 'sa-1', role: 'SUPER_ADMIN' } }) }))

const mockedApiFetch = vi.mocked(apiFetch)

const member = {
  _id: 'u-1',
  name: 'Camille',
  email: 'camille@example.test',
  role: 'COMMERCIAL',
  grantedPermissions: ['manage_tickets'],
  deniedPermissions: ['view_billing'],
}

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/admin/equipe/comptes/u-1']}>
      <Routes>
        <Route path="/admin/equipe/comptes/:userId" element={<AdminEdit />} />
      </Routes>
    </MemoryRouter>,
  )

const patchPayload = () => {
  const call = mockedApiFetch.mock.calls.find(([, init]) => init?.method === 'PATCH')
  return JSON.parse(call![1]!.body as string)
}

describe('fiche d’un membre : dérogations de droits', () => {
  beforeEach(() => {
    mockedApiFetch.mockReset()
    mockedApiFetch.mockImplementation(async (url: string, init?: RequestInit) => {
      if (init?.method === 'PATCH') return { user: member }
      if (url === '/api/admin/admins/u-1') return { user: member }
      return { users: [] }
    })
  })

  it('affiche les dérogations enregistrées par le serveur', async () => {
    renderPage()
    const custom = await screen.findByRole('checkbox', { name: 'Personnaliser les droits' })
    expect(custom).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Gestion des tickets' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Lecture de la facturation' })).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Lecture des tickets' })).toBeChecked()
  })

  it('envoie grantedPermissions et deniedPermissions, jamais customPermissions', async () => {
    renderPage()
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Lecture de la facturation' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Lecture des tickets' }))
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    await waitFor(() => expect(mockedApiFetch.mock.calls.some(([, init]) => init?.method === 'PATCH')).toBe(true))
    const payload = patchPayload()
    expect(payload).not.toHaveProperty('customPermissions')
    expect(payload.grantedPermissions).toEqual(['manage_tickets'])
    expect(payload.deniedPermissions).toEqual(['view_tickets'])
  })

  it('revient aux droits du rôle quand la personnalisation est retirée', async () => {
    renderPage()
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Personnaliser les droits' }))
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    await waitFor(() => expect(mockedApiFetch.mock.calls.some(([, init]) => init?.method === 'PATCH')).toBe(true))
    expect(patchPayload()).toMatchObject({ grantedPermissions: [], deniedPermissions: [] })
  })
})
