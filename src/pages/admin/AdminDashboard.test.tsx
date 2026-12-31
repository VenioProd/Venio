import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AdminDashboard from './AdminDashboard'
import { apiFetch } from '../../lib/api'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: { _id: 'admin-1', name: 'Admin', email: 'admin@example.test', role: 'ADMIN', permissions: [] },
  }),
}))

const mockedApiFetch = vi.mocked(apiFetch)

const dashboard = {
  myTasks: [],
  myBriefs: [],
  overdueTasks: [],
  tasksByStatus: {},
  activeProjectCount: 2,
  totalRevenue: 0,
  pipelineValue: 0,
  pendingDecisionCount: 0,
  staleProjectCount: 0,
  hotLeads: [],
  recentProjects: [],
  generatedAt: '2026-07-12T09:30:00.000Z',
  cockpitMeta: {
    source: 'api/admin/dashboard',
    generatedAt: '2026-07-12T09:30:00.000Z',
    freshnessSlaMinutes: 5,
    staleProjectThresholdDays: 14,
    hotLeadFollowUpHours: 48,
  },
}

describe('VENIO-102 — cockpit frais et préférences non PII', () => {
  beforeEach(() => {
    localStorage.clear()
    mockedApiFetch.mockReset()
    mockedApiFetch.mockImplementation((path: string) => {
      if (path === '/api/admin/dashboard') return Promise.resolve(dashboard)
      if (path === '/api/admin/internal-projects') return Promise.resolve({ projects: [] })
      return Promise.resolve({ missions: [] })
    })
  })

  it('shows source/freshness, keeps a calm cockpit quiet, and persists display-only preferences', async () => {
    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    )

    await waitFor(() => expect(screen.getByText('Mode calme')).toBeInTheDocument())
    expect(screen.getByText(/source api\/admin\/dashboard/i)).toBeInTheDocument()
    expect(screen.queryByText('Tâches en retard')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Personnaliser' }))
    fireEvent.click(screen.getByRole('button', { name: 'Compact' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Raccourcis' }))

    expect(JSON.parse(localStorage.getItem('venio-admin-command-dashboard-prefs-v1') || '{}')).toEqual({
      density: 'compact',
      showContext: true,
      showShortcuts: false,
    })
  })

  it('masque le KPI pipeline quand le serveur le retient (pas de view_crm)', async () => {
    const renderWith = async (pipelineValue: number | null) => {
      mockedApiFetch.mockImplementation((path: string) => {
        if (path === '/api/admin/dashboard') return Promise.resolve({ ...dashboard, pipelineValue })
        if (path === '/api/admin/internal-projects') return Promise.resolve({ projects: [] })
        return Promise.resolve({ missions: [] })
      })
      const view = render(
        <MemoryRouter>
          <AdminDashboard />
        </MemoryRouter>,
      )
      await waitFor(() => expect(screen.getByText('Mode calme')).toBeInTheDocument())
      return view
    }
    const withCrm = await renderWith(12000)
    expect(screen.getByText('Pipeline')).toBeInTheDocument()
    withCrm.unmount()
    await renderWith(null)
    expect(screen.queryByText('Pipeline')).not.toBeInTheDocument()
  })
})

describe('CA facturé et impayés sur la vue business (audit DASH-06, DASH-10)', () => {
  const renderWith = async (extra: Record<string, unknown>) => {
    mockedApiFetch.mockReset()
    mockedApiFetch.mockImplementation((path: string) => {
      if (path === '/api/admin/dashboard') return Promise.resolve({ ...dashboard, ...extra })
      if (path === '/api/admin/internal-projects') return Promise.resolve({ projects: [] })
      return Promise.resolve({ missions: [] })
    })
    const view = render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    )
    await waitFor(() => expect(screen.getByText('Mode calme')).toBeInTheDocument())
    return view
  }

  it('affiche le CA à un ADMIN dès que le serveur le renvoie, et le masque sinon', async () => {
    const withBilling = await renderWith({ totalRevenue: 12500 })
    expect(screen.getByText('CA facturé HT · mois')).toBeInTheDocument()
    withBilling.unmount()
    await renderWith({ totalRevenue: null })
    expect(screen.queryByText('CA facturé HT · mois')).not.toBeInTheDocument()
  })

  it('liste les impayés échus avec un lien vers la facture du projet', async () => {
    await renderWith({
      totalRevenue: 0,
      receivables: {
        outstandingTtc: 1800,
        outstandingCount: 2,
        overdueTtc: 1200,
        overdueCount: 1,
        averageDaysLate: 12,
        topOverdue: [
          {
            id: 'inv-1',
            number: 'F-2026-001',
            projectId: 'proj-1',
            clientName: 'Acme',
            dueAt: '2026-06-30T00:00:00.000Z',
            remainingTtc: 1200,
            currency: 'EUR',
            daysLate: 12,
          },
        ],
        generatedAt: '2026-07-12T09:30:00.000Z',
      },
    })
    expect(screen.getByText('Impayés échus')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voir la facture F-2026-001' })).toHaveAttribute(
      'href',
      '/admin/projets/proj-1?tab=details',
    )
  })
})
