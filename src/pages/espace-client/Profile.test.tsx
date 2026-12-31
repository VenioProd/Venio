import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuth } from '../../context/AuthContext'
import { apiFetch } from '../../lib/api'
import ClientProfile from './Profile'

vi.mock('../../context/AuthContext', () => ({ useAuth: vi.fn() }))
vi.mock('../../lib/api', () => ({ apiFetch: vi.fn(), apiUpload: vi.fn() }))
vi.mock('../../components/NotificationSettings', () => ({ default: () => null }))
vi.mock('../../components/NotificationPreferencesPanel', () => ({ default: () => null }))
vi.mock('../../components/LanguageSelect', () => ({ default: () => null }))
vi.mock('../../components/ColorThemePicker', () => ({ ColorThemePicker: () => null }))
vi.mock('../../components/LookPicker', () => ({ default: () => null }))

const logout = vi.fn()

describe('ClientProfile — mot de passe (C-03)', () => {
  beforeEach(() => {
    logout.mockReset()
    vi.mocked(useAuth).mockReturnValue({
      user: { _id: 'u1', email: 'camille.durand@example.test', name: 'Camille Durand', role: 'CLIENT' },
      refreshUser: vi.fn(),
      logout,
    } as unknown as ReturnType<typeof useAuth>)
    vi.mocked(apiFetch).mockReset()
    vi.mocked(apiFetch).mockResolvedValue({ message: 'ok' })
  })

  it('déconnecte puis renvoie vers la connexion, le serveur ayant révoqué la session', async () => {
    render(
      <MemoryRouter initialEntries={['/espace-client/profil']}>
        <Routes>
          <Route path="/espace-client/profil" element={<ClientProfile />} />
          <Route path="/espace-client/login" element={<p>Page de connexion</p>} />
        </Routes>
      </MemoryRouter>,
    )
    const [current, next, confirm] = Array.from(document.querySelectorAll('input[type="password"]'))
    fireEvent.change(current!, { target: { value: 'ancien' } })
    fireEvent.change(next!, { target: { value: 'Gentiane-Orbite-58' } })
    fireEvent.change(confirm!, { target: { value: 'Gentiane-Orbite-58' } })
    fireEvent.submit(current!.closest('form')!)

    expect(await screen.findByText('Page de connexion')).toBeInTheDocument()
    expect(apiFetch).toHaveBeenCalledWith('/api/auth/change-password', expect.objectContaining({ method: 'POST' }))
    await waitFor(() => expect(logout).toHaveBeenCalledOnce())
  })

  it('étiquette les champs du profil avec autocomplete et relie l’erreur du mot de passe (A11Y-01, 09, 24)', async () => {
    render(
      <MemoryRouter>
        <ClientProfile />
      </MemoryRouter>,
    )
    expect(screen.getByLabelText('Nom complet')).toHaveAttribute('autocomplete', 'name')
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(/.+/)
    expect(screen.getByLabelText('Téléphone')).toHaveAttribute('autocomplete', 'tel')
    expect(screen.getByLabelText('Site web')).toHaveAttribute('autocomplete', 'url')
    expect(screen.getByLabelText('Entreprise')).toHaveAttribute('autocomplete', 'organization')
    expect(screen.getByLabelText('Mot de passe actuel')).toHaveAttribute('autocomplete', 'current-password')

    fireEvent.change(screen.getByLabelText('Mot de passe actuel'), { target: { value: 'ancien' } })
    fireEvent.change(screen.getByLabelText('Nouveau mot de passe'), { target: { value: 'Gentiane-Orbite-58' } })
    fireEvent.change(screen.getByLabelText('Confirmer le nouveau mot de passe'), {
      target: { value: 'Gentiane-Orbite-59' },
    })
    fireEvent.submit(screen.getByLabelText('Mot de passe actuel').closest('form')!)

    expect(await screen.findByRole('alert')).toHaveTextContent('Les mots de passe ne correspondent pas')
    const confirm = screen.getByLabelText('Confirmer le nouveau mot de passe')
    expect(confirm).toHaveAttribute('aria-invalid', 'true')
    expect(confirm).toHaveAccessibleDescription('Les mots de passe ne correspondent pas')
  })
})
