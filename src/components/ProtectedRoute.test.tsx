import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import ProtectedRoute from './ProtectedRoute'

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }))

function LoginProbe() {
  const location = useLocation()
  return <p>Connexion {location.search}</p>
}

function renderAt(entry: string, user: unknown) {
  vi.mocked(useAuth).mockReturnValue({ user, loading: false } as unknown as ReturnType<typeof useAuth>)
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/espace-client/login" element={<LoginProbe />} />
        <Route
          path="/espace-client/projets/:id"
          element={
            <ProtectedRoute role="CLIENT" redirectTo="/espace-client/login">
              <p>Projet</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>,
  )
}

// Audit parcours P5 : la page demandée est conservée pour après la connexion.
describe('ProtectedRoute', () => {
  it('envoie un visiteur non connecté vers la connexion avec la page demandée', () => {
    renderAt('/espace-client/projets/p1?onglet=factures', null)
    expect(screen.getByText('Connexion ?returnTo=%2Fespace-client%2Fprojets%2Fp1%3Fonglet%3Dfactures')).toBeTruthy()
  })

  it('ne propose pas de retour à un compte connecté sans le bon rôle', () => {
    renderAt('/espace-client/projets/p1', { role: 'ADMIN' })
    expect(screen.getByText('Connexion')).toBeTruthy()
  })
})
