import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AutomationsMonitor, { type AutomationJob } from './AutomationsMonitor'
import { apiFetch, ApiError } from '../../lib/api'

vi.mock('../../lib/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../lib/api')>()
  return { ...actual, apiFetch: vi.fn() }
})

const mockedApiFetch = vi.mocked(apiFetch)

const job = (overrides: Partial<AutomationJob>): AutomationJob => ({
  key: 'task.auto_archive',
  title: 'Archivage des tâches',
  domain: 'task',
  triggerType: 'cron',
  schedule: '03:00',
  enabled: true,
  canTrigger: true,
  status: 'SUCCESS',
  runningSince: null,
  lastRun: {
    status: 'SUCCESS',
    startedAt: '2026-12-07T02:00:00.000Z',
    finishedAt: '2026-12-07T02:00:01.000Z',
    durationMs: 1200,
    triggerSource: 'scheduler',
    errorMessage: null,
  },
  nextRunAt: '2026-12-08T02:00:00.000Z',
  stats30d: { runs: 30, failed: 0 },
  ...overrides,
})

const overview = {
  generatedAt: '2026-12-07T10:00:00.000Z',
  jobs: [
    job({}),
    job({
      key: 'infra.auto_backup',
      title: 'Sauvegarde automatique MongoDB',
      domain: 'infra',
      status: 'FAILED',
      canTrigger: false,
      lastRun: {
        status: 'FAILED',
        startedAt: '2026-12-07T00:00:00.000Z',
        finishedAt: null,
        durationMs: null,
        triggerSource: 'scheduler',
        errorMessage: 'BACKUP_FAILED:MONGODUMP_NOT_FOUND',
      },
      stats30d: { runs: 3, failed: 1 },
    }),
    job({ key: 'crm.sequences', title: 'Séquences CRM', domain: 'crm', status: 'RUNNING' }),
  ],
  backup: {
    lastSuccessAt: '2026-12-05T00:00:00.000Z',
    lastFailureAt: '2026-12-07T00:00:00.000Z',
    lastFailureMessage: 'Sauvegarde impossible : l’outil mongodump est introuvable sur le serveur.',
    count: 1,
    running: false,
  },
}

function renderPage(path = '/admin/systeme/automatisations') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AutomationsMonitor />
    </MemoryRouter>,
  )
}

describe('AutomationsMonitor', () => {
  beforeEach(() => {
    mockedApiFetch.mockReset()
    mockedApiFetch.mockImplementation((path: string) => {
      if (path === '/api/admin/automations/overview') return Promise.resolve(overview)
      if (path === '/api/admin/backups')
        return Promise.resolve({
          backups: [{ name: 'venio-backup-2026-12-05.archive.gz', date: '2026-12-05T00:00:00.000Z', sizeMB: 12.5 }],
        })
      return Promise.resolve({ status: 'SUCCESS' })
    })
  })

  it('liste les tâches, leur statut, l’échec et les sauvegardes', async () => {
    renderPage()
    await waitFor(() => expect(screen.getByText('Archivage des tâches')).toBeInTheDocument())
    expect(screen.getByText('3 tâches · 1 en échec')).toBeInTheDocument()
    expect(screen.getByText('BACKUP_FAILED:MONGODUMP_NOT_FOUND')).toBeInTheDocument()
    expect(screen.getAllByText('En cours').length).toBeGreaterThan(0)
    expect(screen.getByText('venio-backup-2026-12-05.archive.gz')).toBeInTheDocument()
    expect(screen.getByText(/Dernière sauvegarde planifiée en échec/)).toBeInTheDocument()
    // Lancement manuel : seulement quand l'API l'autorise au rôle.
    expect(screen.getByRole('button', { name: 'Lancer maintenant : Archivage des tâches' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Lancer maintenant : Sauvegarde automatique MongoDB' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Lancer maintenant : Séquences CRM' })).toBeDisabled()
  })

  it('filtre les tâches en échec et préremplit la recherche depuis ?job=', async () => {
    renderPage('/admin/systeme/automatisations?job=crm.sequences')
    await waitFor(() => expect(screen.getByText('Séquences CRM')).toBeInTheDocument())
    expect(screen.queryByText('Archivage des tâches')).not.toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '' } })
    expect(screen.getByText('Archivage des tâches')).toBeInTheDocument()
  })

  it('lance une tâche après confirmation, via la route existante', async () => {
    renderPage()
    await waitFor(() => expect(screen.getByText('Archivage des tâches')).toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: 'Lancer maintenant : Archivage des tâches' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Lancer' }))
    await waitFor(() =>
      expect(mockedApiFetch).toHaveBeenCalledWith(
        '/api/admin/automations/task.auto_archive/trigger',
        expect.objectContaining({ method: 'POST' }),
      ),
    )
    expect(await screen.findByText('« Archivage des tâches » exécutée : Réussie.')).toBeInTheDocument()
  })

  it('désactive une tâche après confirmation, réservé aux rôles autorisés', async () => {
    renderPage()
    await waitFor(() => expect(screen.getByText('Archivage des tâches')).toBeInTheDocument())
    expect(screen.queryByRole('button', { name: 'Désactiver Sauvegarde automatique MongoDB' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Désactiver Archivage des tâches' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Désactiver' }))
    await waitFor(() =>
      expect(mockedApiFetch).toHaveBeenCalledWith(
        '/api/admin/automations/task.auto_archive/settings',
        expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ enabled: false }) }),
      ),
    )
    expect(await screen.findByText('« Archivage des tâches » est désactivée.')).toBeInTheDocument()
  })

  it('affiche un message d’erreur explicite quand l’API refuse', async () => {
    mockedApiFetch.mockImplementation((path: string) => {
      if (path === '/api/admin/automations/overview') return Promise.reject(new ApiError(403, 'Forbidden'))
      return Promise.reject(new ApiError(500, 'Erreur serveur'))
    })
    renderPage()
    expect(await screen.findByText('Impossible de charger les automatisations (403) : Forbidden')).toBeInTheDocument()
    expect(screen.getByText('Impossible de lister les sauvegardes (500) : Erreur serveur')).toBeInTheDocument()
  })
})
