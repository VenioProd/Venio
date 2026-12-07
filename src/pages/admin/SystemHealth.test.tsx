import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SystemHealth from './SystemHealth'
import { fetchSystemHealth, type SystemHealth as SystemHealthData } from '../../services/activityCenter'
import { ApiError } from '../../lib/api'

vi.mock('../../services/activityCenter', () => ({ fetchSystemHealth: vi.fn() }))
const mocked = vi.mocked(fetchSystemHealth)

const health: SystemHealthData = {
  status: 'warning',
  database: { status: 'ok', latencyMs: 3 },
  email: { status: 'ok' },
  push: { status: 'ok' },
  automation: { status: 'ok', schedulerRunning: true, registeredJobs: 54, lastTickAt: null },
  schedulers: { crm: { running: true, lastRunAt: null }, accounting: { running: true, lastRunAt: null } },
  uploads: { status: 'ok', directories: [] },
  integrations: [
    {
      key: 'stripe',
      label: 'Stripe',
      configured: true,
      status: 'warning',
      lastSuccessAt: '2026-12-07T08:00:00.000Z',
      lastFailureAt: '2026-12-07T09:00:00.000Z',
      detail: '2 événements Stripe à reprendre à la main.',
    },
    {
      key: 'nextcloud',
      label: 'Nextcloud',
      configured: false,
      status: 'disabled',
      lastSuccessAt: null,
      lastFailureAt: null,
      detail: 'Non configuré : NEXTCLOUD_URL, NEXTCLOUD_USER et NEXTCLOUD_APP_PASSWORD.',
    },
  ],
  recentErrors: [
    {
      source: 'automation:infra.auto_backup',
      occurredAt: '2026-12-07T00:00:00.000Z',
      automationKey: 'infra.auto_backup',
    },
  ],
  checkedAt: '2026-12-07T10:00:00.000Z',
}

const renderPage = () =>
  render(
    <MemoryRouter>
      <SystemHealth />
    </MemoryRouter>,
  )

describe('SystemHealth', () => {
  beforeEach(() => {
    mocked.mockReset()
  })

  it('affiche la santé des intégrations et relie les erreurs au suivi des automatisations', async () => {
    mocked.mockResolvedValue(health)
    renderPage()
    expect(await screen.findByText('2 événements Stripe à reprendre à la main.')).toBeInTheDocument()
    expect(screen.getByText('Non configuré', { selector: 'span' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voir les automatisations' })).toHaveAttribute(
      'href',
      '/admin/systeme/automatisations?job=infra.auto_backup',
    )
  })

  it('explique un refus d’accès plutôt qu’une erreur générique', async () => {
    mocked.mockImplementation(() => Promise.reject(new ApiError(403, 'Forbidden')))
    renderPage()
    expect(await screen.findByRole('alert')).toHaveTextContent('Accès refusé')
  })

  it('reprend le code et le message d’une erreur serveur', async () => {
    mocked.mockImplementation(() => Promise.reject(new ApiError(503, 'Base indisponible')))
    renderPage()
    expect(await screen.findByRole('alert')).toHaveTextContent('erreur 503')
    expect(screen.getByRole('alert')).toHaveTextContent('Base indisponible')
  })
})
