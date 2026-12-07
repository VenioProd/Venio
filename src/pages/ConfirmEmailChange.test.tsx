import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiFetch = vi.fn()
vi.mock('../lib/api', () => ({ apiFetch: (...args: unknown[]) => apiFetch(...args) }))

import ConfirmEmailChange from './ConfirmEmailChange'

const token = 'ab'.repeat(32)

function renderPage() {
  render(
    <HelmetProvider>
      <BrowserRouter>
        <ConfirmEmailChange />
      </BrowserRouter>
    </HelmetProvider>,
  )
}

describe('ConfirmEmailChange', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.history.replaceState({}, '', '/')
  })

  it('retire le jeton de l’adresse et n’appelle l’API qu’au clic', async () => {
    window.history.replaceState({}, '', `/confirmer-email#${token}`)
    apiFetch.mockResolvedValue({ email: 'nouvelle@example.test', loginPath: '/admin/login' })
    renderPage()

    await waitFor(() => expect(window.location.hash).toBe(''))
    expect(apiFetch).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Confirmer la nouvelle adresse' }))
    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith('/api/auth/confirm-email-change', {
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify({ token }),
      }),
    )
    expect(await screen.findByRole('heading', { name: 'Adresse e-mail modifiée' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('nouvelle@example.test')
    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/admin/login')
  })

  it('affiche l’erreur du serveur pour un lien expiré', async () => {
    window.history.replaceState({}, '', `/confirmer-email#${token}`)
    apiFetch.mockRejectedValue(new Error('Lien de confirmation expiré ou invalide.'))
    renderPage()
    fireEvent.click(screen.getByRole('button', { name: 'Confirmer la nouvelle adresse' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Lien de confirmation expiré ou invalide.')
  })

  it('signale un lien sans jeton, sans bouton de confirmation', () => {
    window.history.replaceState({}, '', '/confirmer-email')
    renderPage()
    expect(screen.getByRole('alert')).toHaveTextContent('Ce lien est incomplet')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
