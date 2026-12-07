import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import AuditLog from './AuditLog'
import { apiDownload, apiFetch, ApiError } from '../../lib/api'

vi.mock('../../lib/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../lib/api')>()
  return { ...actual, apiFetch: vi.fn(), apiDownload: vi.fn() }
})

const mockedFetch = vi.mocked(apiFetch)
const mockedDownload = vi.mocked(apiDownload)

const actions = {
  actions: [
    { value: 'LOGIN_SUCCESS', label: 'Connexion réussie', family: 'auth', familyLabel: 'Connexion et compte' },
    {
      value: 'MFA_RESET_BY_ADMIN',
      label: '2FA réinitialisée par un administrateur',
      family: 'security',
      familyLabel: 'Sécurité et droits',
    },
    { value: 'FEC_EXPORT', label: 'Export FEC', family: 'accounting', familyLabel: 'Comptabilité et facturation' },
  ],
  families: [
    { value: 'auth', label: 'Connexion et compte' },
    { value: 'security', label: 'Sécurité et droits' },
    { value: 'accounting', label: 'Comptabilité et facturation' },
  ],
}

const page = {
  logs: [
    {
      _id: 'l1',
      action: 'MFA_RESET_BY_ADMIN',
      email: 'boss@venio.test',
      ip: '10.0.0.1',
      userAgent: 'Chrome',
      userId: { _id: 'u1', name: 'Boss', email: 'boss@venio.test', role: 'SUPER_ADMIN' },
      metadata: { summary: '2FA de Ada réinitialisée' },
      createdAt: '2026-12-05T09:00:00.000Z',
    },
  ],
  total: 120,
  page: 1,
  pages: 3,
}

describe('Journal d’audit', () => {
  beforeEach(() => {
    mockedFetch.mockReset()
    mockedDownload.mockReset()
    mockedFetch.mockImplementation((path: string) =>
      Promise.resolve(path === '/api/admin/audit/actions' ? actions : page),
    )
  })

  it('libelle les actions du modèle et propose toutes les actions journalisées', async () => {
    render(<AuditLog />)
    expect(await screen.findByText('2FA réinitialisée par un administrateur', { selector: 'span' })).toBeInTheDocument()
    expect(screen.getByText('2FA de Ada réinitialisée')).toBeInTheDocument()
    const actionSelect = screen.getByLabelText('Action') as HTMLSelectElement
    expect([...actionSelect.options].map((o) => o.value)).toEqual([
      '',
      'LOGIN_SUCCESS',
      'MFA_RESET_BY_ADMIN',
      'FEC_EXPORT',
    ])
    expect(screen.getByText('Page 1 / 3')).toBeInTheDocument()
  })

  it('applique famille, période et auteur, puis pagine', async () => {
    render(<AuditLog />)
    await screen.findByText('Page 1 / 3')
    fireEvent.change(screen.getByLabelText('Famille'), { target: { value: 'security' } })
    expect([...(screen.getByLabelText('Action') as HTMLSelectElement).options].map((o) => o.value)).toEqual([
      '',
      'MFA_RESET_BY_ADMIN',
    ])
    fireEvent.change(screen.getByLabelText('Du'), { target: { value: '2026-12-01' } })
    fireEvent.change(screen.getByLabelText('Au'), { target: { value: '2026-12-07' } })
    fireEvent.change(screen.getByLabelText('Auteur'), { target: { value: 'boss' } })
    fireEvent.click(screen.getByRole('button', { name: 'Filtrer' }))
    await waitFor(() =>
      expect(mockedFetch).toHaveBeenLastCalledWith(
        '/api/admin/audit?family=security&from=2026-12-01&to=2026-12-07&actor=boss&page=1&limit=50',
      ),
    )
    fireEvent.click(screen.getByRole('button', { name: 'Suivant' }))
    await waitFor(() => expect(mockedFetch).toHaveBeenLastCalledWith(expect.stringContaining('page=2')))
  })

  it('exporte en CSV avec les filtres appliqués et explique un refus', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:x')
    URL.revokeObjectURL = vi.fn()
    mockedDownload.mockResolvedValueOnce({ blob: new Blob(['a']), filename: 'journal.csv', contentType: 'text/csv' })
    render(<AuditLog />)
    await screen.findByText('Page 1 / 3')
    fireEvent.click(screen.getByRole('button', { name: 'Exporter en CSV' }))
    await waitFor(() => expect(mockedDownload).toHaveBeenCalledWith('/api/admin/audit/export?'))
    expect(await screen.findByRole('status')).toHaveTextContent('Export CSV téléchargé')

    mockedDownload.mockRejectedValueOnce(new ApiError(403, 'Une vérification MFA récente est requise.'))
    fireEvent.click(screen.getByRole('button', { name: 'Exporter en CSV' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'L’export CSV a échoué (erreur 403) : Une vérification MFA récente est requise.',
    )
  })
})
