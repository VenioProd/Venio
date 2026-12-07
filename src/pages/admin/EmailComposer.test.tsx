import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import EmailComposer from './EmailComposer'
import { ToastProvider } from '../../context/ToastContext'
import { resetDialogs } from '../../components/ui/dialogs'

const apiFetch = vi.fn()
vi.mock('../../lib/api', () => ({ apiFetch: (...args: unknown[]) => apiFetch(...args) }))

function setup() {
  render(
    <ToastProvider>
      <MemoryRouter>
        <EmailComposer />
      </MemoryRouter>
    </ToastProvider>,
  )
}

async function fillDraft() {
  await waitFor(() => expect(apiFetch).toHaveBeenCalledWith('/api/admin/email-composer/recipients'))
  for (const email of ['a@example.test', 'b@example.test']) {
    const input = screen.getByPlaceholderText('email@exemple.com')
    fireEvent.change(input, { target: { value: email } })
    fireEvent.keyDown(input, { key: 'Enter' })
  }
  fireEvent.change(screen.getByPlaceholderText("Objet de l'email..."), { target: { value: 'Lancement' } })
  fireEvent.change(screen.getByPlaceholderText('Écrivez votre message ici...'), { target: { value: 'Bonjour' } })
}

describe('EmailComposer — confirmation de l’envoi groupé (UX-06)', () => {
  beforeEach(() => {
    apiFetch.mockReset()
    apiFetch.mockImplementation(async (path: string) => {
      if (path === '/api/admin/email-composer/recipients')
        return { admins: [], clients: [], fromEmail: 'equipe@venio.test' }
      return { sent: 2, failed: 0, results: [] }
    })
  })
  afterEach(() => {
    act(() => resetDialogs())
  })

  it('récapitule destinataires, objet et expéditeur avant d’envoyer', async () => {
    setup()
    await fillDraft()
    fireEvent.click(screen.getByRole('button', { name: /^Envoyer/ }))

    const dialog = await screen.findByRole('alertdialog', { name: 'Envoyer l’e-mail groupé' })
    expect(dialog).toHaveTextContent('« Lancement »')
    expect(dialog).toHaveTextContent('equipe@venio.test')
    expect(dialog).toHaveTextContent('2 destinataires')
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    expect(apiFetch).not.toHaveBeenCalledWith('/api/admin/email-composer/send', expect.anything())

    fireEvent.click(screen.getByRole('button', { name: /^Envoyer/ }))
    fireEvent.click(await screen.findByRole('button', { name: 'Envoyer à 2 destinataires' }))
    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith(
        '/api/admin/email-composer/send',
        expect.objectContaining({ method: 'POST' }),
      ),
    )
  })
})
