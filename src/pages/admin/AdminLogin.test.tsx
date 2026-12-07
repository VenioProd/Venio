import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuth } from '../../context/AuthContext'
import AdminLogin from './AdminLogin'

vi.mock('../../context/AuthContext', () => ({ useAuth: vi.fn() }))
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  apiFetch: vi.fn(),
}))

const login = vi.fn()
const verifyMfa = vi.fn()
const logout = vi.fn()

function renderLogin(entry = '/admin/login') {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/admin/crm" element={<p>CRM demandé</p>} />
        <Route path="/admin/mfa-setup" element={<MfaProbe />} />
        <Route path="/commercial" element={<p>Accueil commercial</p>} />
        <Route path="/commercial/leads" element={<p>Leads commerciaux</p>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<p>Accueil admin</p>} />
        <Route path="/admin/securite" element={<p>Page sécurité</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

function MfaProbe() {
  const location = useLocation()
  return <p>MFA {location.search}</p>
}

function submitPassword() {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'admin@example.test' } })
  fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'Gentiane-Orbite-58' } })
  fireEvent.submit(screen.getByLabelText('Mot de passe').closest('form')!)
}

describe('AdminLogin — connexion en deux temps', () => {
  beforeEach(() => {
    login.mockReset()
    verifyMfa.mockReset()
    vi.mocked(useAuth).mockReturnValue({ user: null, login, verifyMfa, logout } as unknown as ReturnType<
      typeof useAuth
    >)
  })

  it('demande le code 2FA puis ouvre l’administration', async () => {
    login.mockResolvedValue({ requires2FA: true, mfaRequired: true, mfaToken: 'mfa_tok' })
    verifyMfa.mockResolvedValue({ user: { role: 'ADMIN' } })
    renderLogin()
    submitPassword()

    const codeInput = await screen.findByLabelText('Code à 6 chiffres')
    expect(login).toHaveBeenCalledWith('admin@example.test', 'Gentiane-Orbite-58')
    fireEvent.change(codeInput, { target: { value: '123456' } })
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier' }))

    expect(await screen.findByText('Accueil admin')).toBeInTheDocument()
    expect(verifyMfa).toHaveBeenCalledWith('mfa_tok', { code: '123456' })
  })

  it('envoie vers l’écran Sécurité quand le mot de passe est à renforcer', async () => {
    login.mockResolvedValue({ user: { role: 'ADMIN' }, passwordNeedsUpgrade: true })
    renderLogin()
    submitPassword()
    expect(await screen.findByText('Page sécurité')).toBeInTheDocument()
  })

  it('revient à la saisie du mot de passe depuis l’étape du code', async () => {
    login.mockResolvedValue({ mfaRequired: true, mfaToken: 'mfa_tok' })
    renderLogin()
    submitPassword()
    fireEvent.click(await screen.findByRole('button', { name: 'Retour' }))
    await waitFor(() => expect(screen.getByLabelText('Mot de passe')).toBeVisible())
  })

  // Audit parcours P5 : retour à la page demandée après une session expirée.
  it('revient sur la page admin demandée après connexion', async () => {
    login.mockResolvedValue({ user: { role: 'ADMIN' } })
    renderLogin('/admin/login?returnTo=%2Fadmin%2Fcrm')
    submitPassword()
    expect(await screen.findByText('CRM demandé')).toBeInTheDocument()
  })

  it('transmet le retour à l’enrôlement MFA obligatoire', async () => {
    login.mockResolvedValue({ user: { role: 'ADMIN' }, mfaEnrollmentRequired: true })
    renderLogin('/admin/login?returnTo=%2Fadmin%2Fcrm')
    submitPassword()
    expect(await screen.findByText('MFA ?returnTo=%2Fadmin%2Fcrm')).toBeInTheDocument()
  })

  it('ramène un commercial externe sur sa page /commercial', async () => {
    login.mockResolvedValue({ user: { role: 'COMMERCIAL_EXTERNE' } })
    renderLogin('/admin/login?returnTo=%2Fcommercial%2Fleads')
    submitPassword()
    expect(await screen.findByText('Leads commerciaux')).toBeInTheDocument()
  })

  it('n’envoie pas un commercial externe vers un retour admin', async () => {
    login.mockResolvedValue({ user: { role: 'COMMERCIAL_EXTERNE' } })
    renderLogin('/admin/login?returnTo=%2Fadmin%2Fcrm')
    submitPassword()
    expect(await screen.findByText('Accueil commercial')).toBeInTheDocument()
  })

  it.each(['https://evil.test/admin', '//evil.test/admin', '/\\evil.test/admin', 'javascript:alert(1)'])(
    'ignore un retour externe : %s',
    async (returnTo) => {
      login.mockResolvedValue({ user: { role: 'ADMIN' } })
      renderLogin(`/admin/login?returnTo=${encodeURIComponent(returnTo)}`)
      submitPassword()
      expect(await screen.findByText('Accueil admin')).toBeInTheDocument()
    },
  )
})

describe('AdminLogin — accessibilité des champs (A11Y-01, 08, 09, 24)', () => {
  beforeEach(() => {
    login.mockReset()
    vi.mocked(useAuth).mockReturnValue({ user: null, login, verifyMfa, logout } as unknown as ReturnType<
      typeof useAuth
    >)
  })

  it('relie les libellés visibles aux champs et renseigne l’autocomplete', () => {
    renderLogin()
    expect(screen.getByLabelText('Email')).toHaveAttribute('autocomplete', 'username')
    expect(screen.getByLabelText('Mot de passe')).toHaveAttribute('autocomplete', 'current-password')
  })

  it('nomme le bouton d’affichage du mot de passe et expose son état', () => {
    renderLogin()
    const toggle = screen.getByRole('button', { name: 'Afficher le mot de passe' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByLabelText('Mot de passe')).toHaveAttribute('type', 'text')
  })

  it('annonce l’erreur de connexion et la relie aux champs', async () => {
    login.mockRejectedValue(new Error('Identifiants invalides'))
    renderLogin()
    submitPassword()
    expect(await screen.findByRole('alert')).toHaveTextContent('Identifiants invalides')
    const password = screen.getByLabelText('Mot de passe')
    expect(password).toHaveAttribute('aria-invalid', 'true')
    expect(password).toHaveAccessibleDescription('Identifiants invalides')
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Identifiants invalides')
  })

  it('étiquette le champ du mot de passe oublié', () => {
    renderLogin()
    fireEvent.click(screen.getByRole('button', { name: 'Mot de passe oublie ?' }))
    expect(screen.getByLabelText('Votre email')).toHaveAttribute('autocomplete', 'email')
  })

  it('étiquette le nouveau mot de passe en réinitialisation', () => {
    renderLogin('/admin/login?reset=tok')
    expect(screen.getByLabelText('Nouveau mot de passe (12 caractères min.)')).toHaveAttribute(
      'autocomplete',
      'new-password',
    )
  })
})
