import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import RetentionReportSection from './RetentionReportSection'

const apiFetch = vi.fn()
vi.mock('../../../lib/api', () => ({ apiFetch: (...args: unknown[]) => apiFetch(...args) }))

const response = (purgeEnabled: boolean) => ({
  purgeEnabled,
  report: {
    dryRun: true,
    mode: 'SIMULATION',
    retentionMonths: 36,
    callRetentionMonths: 24,
    cutoff: '2023-12-07T00:00:00.000Z',
    eligible: 12,
    anonymized: 0,
    failed: 0,
    categories: [
      { key: 'leads', label: 'x', retention: 'x', action: 'x', due: 12, processed: 0, automatic: false },
      { key: 'calls', label: 'x', retention: 'x', action: 'x', due: 340, processed: 0, automatic: false },
      { key: 'recordings', label: 'x', retention: 'x', action: 'x', due: 3, processed: 0, automatic: false },
      {
        key: 'transcripts',
        label: 'x',
        retention: '12 mois (transcriptions), 12 mois (analyses)',
        action: 'x',
        due: 7,
        processed: 0,
        automatic: true,
      },
      { key: 'auditLogs', label: 'x', retention: '730 jours', action: 'x', due: 0, processed: 0, automatic: true },
    ],
    summary: [],
  },
})

beforeEach(() => {
  apiFetch.mockReset()
})

describe('rapport de conservation', () => {
  it('affiche la simulation par traitement et l’état de la purge, sans aucun contrôle d’activation', async () => {
    apiFetch.mockResolvedValue(response(false))
    render(<RetentionReportSection canManage />)

    const leadsRow = (await screen.findByRole('rowheader', { name: 'Leads non gagnés inactifs' })).closest('tr')!
    expect(within(leadsRow).getByText('36 mois sans échange ni modification')).toBeInTheDocument()
    expect(within(leadsRow).getByText('12')).toBeInTheDocument()
    const callsRow = screen.getByRole('rowheader', { name: 'Appels (numéro composé)' }).closest('tr')!
    expect(within(callsRow).getByText('24 mois')).toBeInTheDocument()
    expect(within(callsRow).getByText('340')).toBeInTheDocument()
    const auditRow = screen.getByRole('rowheader', { name: 'Journal d’audit' }).closest('tr')!
    expect(within(auditRow).getByText('730 jours')).toBeInTheDocument()
    expect(within(auditRow).getByText('Automatique')).toBeInTheDocument()
    expect(apiFetch).toHaveBeenCalledWith('/api/admin/crm/retention/report')

    const state = screen.getByRole('group', { name: 'Purge réelle' })
    expect(within(state).getByText('Désactivée')).toBeInTheDocument()
    expect(within(state).getByText(/appartient au propriétaire/)).toBeInTheDocument()
    expect(screen.getByText(/Calculé le/)).toBeInTheDocument()

    // Lecture seule : ni case, ni interrupteur, ni bouton qui activerait ou lancerait une purge.
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
    expect(screen.queryAllByRole('switch')).toHaveLength(0)
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.textContent)).toEqual(['Recalculer'])
    for (const b of buttons) expect(b.textContent).not.toMatch(/activ|purg|lancer|enable|run/i)
    // Aucune écriture vers le serveur.
    expect(apiFetch.mock.calls.every(([, opts]) => !(opts as RequestInit | undefined)?.method)).toBe(true)
  })

  it('reflète une purge activée, toujours sans contrôle', async () => {
    apiFetch.mockResolvedValue(response(true))
    render(<RetentionReportSection canManage />)
    const state = await screen.findByRole('group', { name: 'Purge réelle' })
    expect(within(state).getByText('Activée')).toBeInTheDocument()
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
  })

  it('recalcule à la demande', async () => {
    apiFetch.mockResolvedValue(response(false))
    render(<RetentionReportSection canManage />)
    await screen.findByRole('group', { name: 'Purge réelle' })
    fireEvent.click(screen.getByRole('button', { name: 'Recalculer' }))
    await waitFor(() => expect(apiFetch).toHaveBeenCalledTimes(2))
  })

  it('hors administration du CRM : message, aucun appel', () => {
    render(<RetentionReportSection canManage={false} />)
    expect(screen.getByText(/réservé aux administrateurs du CRM/)).toBeInTheDocument()
    expect(apiFetch).not.toHaveBeenCalled()
    expect(screen.queryByRole('button')).toBeNull()
  })
})
