import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuth } from '../context/AuthContext'
import { axe } from '../test/axe'
import AdminLogin from './admin/AdminLogin'
import ClientLogin from './espace-client/Login'

vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }))

const login = vi.fn()

function renderAt(path: string, element: React.ReactElement) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path={path} element={<main>{element}</main>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('pages de connexion — axe', () => {
  beforeEach(() => {
    login.mockReset()
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      login,
      logout: vi.fn(),
      verifyMfa: vi.fn(),
    } as unknown as ReturnType<typeof useAuth>)
  })

  it('connexion client : aucun écart axe, y compris après une erreur', async () => {
    login.mockRejectedValue(new Error('Identifiants incorrects'))
    const { container } = renderAt('/espace-client/login', <ClientLogin />)
    expect(await axe(container)).toHaveNoViolations()

    const password = container.querySelector('input[type="password"]') as HTMLInputElement
    fireEvent.change(container.querySelector('input[type="email"]')!, { target: { value: 'client@example.test' } })
    fireEvent.change(password, { target: { value: 'mauvais' } })
    fireEvent.submit(password.closest('form')!)
    await screen.findByRole('alert')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('connexion admin : aucun écart axe', async () => {
    const { container } = renderAt('/admin/login', <AdminLogin />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
