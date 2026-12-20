import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiFetch = vi.fn()

vi.mock('../lib/api', () => ({ apiFetch: (...args: unknown[]) => apiFetch(...args) }))

import NotificationPreferencesPanel from './NotificationPreferencesPanel'

const on = { inApp: true, push: true, email: true }

describe('NotificationPreferencesPanel', () => {
  it('masque la colonne e-mail quand le canal est suspendu', async () => {
    apiFetch.mockResolvedValueOnce({
      automaticEmailEnabled: false,
      preferences: { TASK_ASSIGNED: on },
      types: ['TASK_ASSIGNED'],
    })
    render(<NotificationPreferencesPanel />)
    expect(await screen.findByText(/notifications automatiques par e-mail/)).toBeInTheDocument()
    expect(screen.getAllByRole('columnheader')).toHaveLength(3)
  })
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('affiche le libellé du registre serveur, jamais le nom technique, et seulement les canaux réglables', async () => {
    apiFetch.mockResolvedValueOnce({
      preferences: { TASK_ASSIGNED: on, QUOTE_PROPOSAL_SENT: on },
      types: ['TASK_ASSIGNED', 'QUOTE_PROPOSAL_SENT'],
      catalog: [
        {
          type: 'TASK_ASSIGNED',
          label: 'Tâche assignée',
          labelEn: 'Task assigned',
          channels: ['inApp', 'push', 'email'],
        },
        { type: 'QUOTE_PROPOSAL_SENT', label: 'Devis à signer', labelEn: 'Quote to sign', channels: ['inApp', 'push'] },
      ],
    })

    render(<NotificationPreferencesPanel />)

    expect(await screen.findByText('Devis à signer')).toBeInTheDocument()
    expect(screen.queryByText('QUOTE_PROPOSAL_SENT')).not.toBeInTheDocument()
    // Le devis n'a pas d'e-mail réglable (envoi transactionnel) : pas d'interrupteur.
    expect(screen.queryByLabelText('Devis à signer — Email')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Devis à signer — Push')).toBeInTheDocument()
    expect(screen.getByLabelText('Tâche assignée — Email')).toBeInTheDocument()
  })

  it('« Aucun » sur l’e-mail ne touche que les types qui ont un e-mail', async () => {
    apiFetch.mockResolvedValueOnce({
      preferences: { TASK_ASSIGNED: on, QUOTE_PROPOSAL_SENT: on },
      types: ['TASK_ASSIGNED', 'QUOTE_PROPOSAL_SENT'],
      catalog: [
        {
          type: 'TASK_ASSIGNED',
          label: 'Tâche assignée',
          labelEn: 'Task assigned',
          channels: ['inApp', 'push', 'email'],
        },
        { type: 'QUOTE_PROPOSAL_SENT', label: 'Devis à signer', labelEn: 'Quote to sign', channels: ['inApp', 'push'] },
      ],
    })
    apiFetch.mockResolvedValueOnce({
      preferences: { TASK_ASSIGNED: { ...on, email: false }, QUOTE_PROPOSAL_SENT: on },
      types: ['TASK_ASSIGNED', 'QUOTE_PROPOSAL_SENT'],
    })

    render(<NotificationPreferencesPanel />)
    await screen.findByText('Devis à signer')

    fireEvent.click(screen.getByTitle('Tout désactiver pour Email'))

    await waitFor(() => expect(apiFetch).toHaveBeenCalledTimes(2))
    const body = JSON.parse((apiFetch.mock.calls[1]![1] as { body: string }).body)
    expect(body).toEqual({ preferences: { TASK_ASSIGNED: { email: false } } })
  })
})
