import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ClientPrivacyPanel from './ClientPrivacyPanel'
import { DialogHost, resetDialogs } from '../../../components/ui/dialogs'
import type { Client } from '../../../types/client.types'

const apiFetch = vi.fn()
const apiDownload = vi.fn()
const showToast = vi.fn()
vi.mock('../../../lib/api', () => ({
  apiFetch: (...args: unknown[]) => apiFetch(...args),
  apiDownload: (...args: unknown[]) => apiDownload(...args),
}))
vi.mock('../../../context/ToastContext', () => ({ useToast: () => ({ showToast }) }))

const client = (extra: Partial<Client> = {}): Client => ({
  _id: 'c1',
  name: 'Jeanne Martin',
  email: 'jeanne@acme.test',
  companyName: 'Acme',
  status: 'ARCHIVE',
  ...extra,
})

beforeEach(() => {
  apiFetch.mockReset()
  apiDownload.mockReset()
  showToast.mockReset()
})
afterEach(() => {
  act(() => resetDialogs())
})

const renderPanel = (props: Partial<Parameters<typeof ClientPrivacyPanel>[0]> = {}) => {
  const onErased = vi.fn()
  render(
    <>
      <ClientPrivacyPanel clientId="c1" client={client()} canErase onErased={onErased} {...props} />
      <DialogHost />
    </>,
  )
  return { onErased }
}

describe('fiche client — export et effacement des données personnelles', () => {
  it('exporte : appelle l’API et télécharge le JSON', async () => {
    apiDownload.mockResolvedValue({ blob: new Blob(['{}']), filename: 'c.json', contentType: 'application/json' })
    Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:x'), revokeObjectURL: vi.fn() })
    renderPanel()
    fireEvent.click(screen.getByRole('button', { name: 'Exporter les données' }))
    await waitFor(() => expect(apiDownload).toHaveBeenCalledWith('/api/admin/clients/c1/personal-data'))
    await waitFor(() => expect(showToast).toHaveBeenCalledWith('Export des données téléchargé.', 'success'))
  })

  it('signale un export en échec', async () => {
    apiDownload.mockRejectedValue(new Error(''))
    renderPanel()
    fireEvent.click(screen.getByRole('button', { name: 'Exporter les données' }))
    await waitFor(() => expect(showToast).toHaveBeenCalledWith('Impossible d’exporter les données du client.', 'error'))
  })

  it('efface seulement après avoir recopié l’adresse e-mail du client', async () => {
    apiFetch.mockResolvedValue({ data: { anonymizedAt: '2026-12-07T10:00:00.000Z' } })
    const { onErased } = renderPanel()
    // Ce qui reste est annoncé avant toute action.
    expect(screen.getAllByText(/Factures, avoirs, devis et écritures comptables/).length).toBeGreaterThan(0)

    fireEvent.click(screen.getByRole('button', { name: 'Effacer les données' }))
    const dialog = await screen.findByRole('alertdialog')
    const confirm = within(dialog).getByRole('button', { name: 'Effacer définitivement' })
    const input = within(dialog).getByLabelText(/tapez l’adresse e-mail du client/)
    expect(confirm).toBeDisabled()

    fireEvent.change(input, { target: { value: 'jeanne@acme' } })
    expect(confirm).toBeDisabled()
    fireEvent.click(confirm)
    expect(apiFetch).not.toHaveBeenCalled()

    fireEvent.change(input, { target: { value: 'jeanne@acme.test' } })
    expect(confirm).toBeEnabled()
    fireEvent.click(confirm)

    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith('/api/admin/clients/c1/erase', {
        method: 'POST',
        body: JSON.stringify({ confirm: true }),
      }),
    )
    await waitFor(() => expect(showToast).toHaveBeenCalledWith('Données personnelles du client effacées.', 'success'))
    expect(onErased).toHaveBeenCalled()
  })

  it('annuler ne déclenche rien', async () => {
    renderPanel()
    fireEvent.click(screen.getByRole('button', { name: 'Effacer les données' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Annuler' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    expect(apiFetch).not.toHaveBeenCalled()
  })

  it('affiche l’erreur du serveur', async () => {
    apiFetch.mockRejectedValue(new Error('Client déjà anonymisé'))
    renderPanel()
    fireEvent.click(screen.getByRole('button', { name: 'Effacer les données' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.change(within(dialog).getByRole('textbox'), { target: { value: 'jeanne@acme.test' } })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Effacer définitivement' }))
    await waitFor(() => expect(showToast).toHaveBeenCalledWith('Client déjà anonymisé', 'error'))
  })

  it('client non archivé : effacement indisponible', () => {
    renderPanel({ client: client({ status: 'ACTIF' }) })
    expect(screen.getByText(/Archivez d’abord le client/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Effacer les données' })).toBeDisabled()
  })

  it('hors super-administrateur : pas de bouton d’effacement, export disponible', () => {
    renderPanel({ canErase: false })
    expect(screen.queryByRole('button', { name: 'Effacer les données' })).toBeNull()
    expect(screen.getByText(/Seul un super-administrateur/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Exporter les données' })).toBeEnabled()
  })

  it('client déjà anonymisé : date d’effacement, plus de bouton', () => {
    renderPanel({ client: client({ anonymizedAt: '2026-12-01T10:00:00.000Z' }) })
    expect(screen.getByText(/Données personnelles effacées le/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Effacer les données' })).toBeNull()
  })
})
