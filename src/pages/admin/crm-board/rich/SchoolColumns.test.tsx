import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import RichLeadTable from './RichLeadTable'
import LeadEnrichedPanel from './LeadEnrichedPanel'
import { COLUMN_MAP, trialState } from './columns'
import { resetSoftwareOptionsCache } from './SchoolFields'
import type { Lead } from '../../../../types/crm.types'

const apiFetch = vi.hoisted(() => vi.fn())
vi.mock('../../../../lib/api', () => ({ apiFetch }))

const DAY = 86_400_000
const inDays = (n: number) => new Date(Date.now() + n * DAY).toISOString()
const admins = [{ _id: 'u1', name: 'Raphaël B.', email: 'r@x.fr', role: 'SUPER_ADMIN' }]
const school: Lead = {
  _id: 's1',
  company: 'École Horizon',
  status: 'CONTACTED',
  city: 'Lyon',
  schoolGroup: 'IONIS',
  studentCount: 450,
  currentSoftware: ['Net-Yparéo', 'Moodle', 'Pronote', 'Edusign'],
  trialEndsAt: inDays(5),
  lastComment: {
    _id: 'n1',
    body: 'Rappeler après la rentrée de janvier, la directrice est intéressée par le module absences',
    at: '2026-11-20T10:00:00.000Z',
  },
  notes: 'notes historiques',
}

const COLUMNS = ['company', 'city', 'schoolGroup', 'studentCount', 'currentSoftware', 'trialEndsAt', 'comment']

const setup = (extra: Partial<Parameters<typeof RichLeadTable>[0]> = {}) => {
  const props = {
    project: '',
    onProjectChange: vi.fn(),
    leads: [school],
    admins,
    adminsById: { u1: admins[0] },
    canManageCrm: true,
    onOpenLead: vi.fn(),
    onReload: vi.fn().mockResolvedValue(undefined),
    onError: vi.fn(),
    ...extra,
  }
  render(
    <MemoryRouter initialEntries={['/admin/crm?mode=liste']}>
      <RichLeadTable {...props} />
    </MemoryRouter>,
  )
  return props
}

beforeEach(() => {
  apiFetch.mockReset()
  apiFetch.mockResolvedValue({ items: [] })
  localStorage.clear()
  localStorage.setItem('venio.crm.columns.v2', JSON.stringify(COLUMNS))
  resetSoftwareOptionsCache()
})

describe('colonnes de prospection écoles', () => {
  it('affiche ville, groupe, effectif, logiciels et fin d’essai', () => {
    setup()
    const row = screen.getAllByRole('row')[1]
    expect(within(row).getByText('Lyon')).toBeInTheDocument()
    expect(within(row).getByText('IONIS')).toBeInTheDocument()
    expect(within(row).getByText('450')).toBeInTheDocument()
    expect(within(row).getByText('Net-Yparéo')).toBeInTheDocument()
    expect(within(row).getByText('+1')).toBeInTheDocument()
    expect(row.querySelector('[data-trial="soon"]')).not.toBeNull()
  })

  it('signale une fin d’essai proche ou dépassée', () => {
    const now = new Date()
    expect(trialState(inDays(3), now)).toBe('soon')
    expect(trialState(inDays(-1), now)).toBe('past')
    expect(trialState(inDays(30), now)).toBeNull()
    expect(trialState(null, now)).toBeNull()
  })

  it('exporte les logiciels séparés par des points-virgules', () => {
    const ctx = { t: (k: string) => k, adminsById: {}, now: new Date() } as never
    expect(COLUMN_MAP.currentSoftware.csv(school, ctx)).toBe('Net-Yparéo; Moodle; Pronote; Edusign')
    expect(COLUMN_MAP.comment.csv(school, ctx)).toBe(school.lastComment!.body)
  })
})

describe('colonne Commentaire', () => {
  it('affiche le dernier commentaire tronqué avec le texte complet en infobulle', () => {
    setup()
    const last = screen.getByTitle(/la directrice est intéressée par le module absences/)
    expect(last.textContent).toMatch(/…$/)
  })

  it('ajoute un commentaire avec Entrée sans ouvrir la fiche', async () => {
    apiFetch.mockImplementation((url: string) =>
      url.startsWith('/api/admin/interactions/')
        ? Promise.resolve({ interaction: { _id: 'n2' } })
        : Promise.resolve({ items: [] }),
    )
    const props = setup()
    const input = screen.getByRole('textbox', { name: /École Horizon/ })
    fireEvent.click(input)
    fireEvent.change(input, { target: { value: 'Devis envoyé' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith(
        '/api/admin/interactions/LEAD/s1',
        expect.objectContaining({ method: 'POST', body: JSON.stringify({ kind: 'NOTE', body: 'Devis envoyé' }) }),
      ),
    )
    await waitFor(() => expect(input).toHaveValue(''))
    expect(screen.getByText(/Devis envoyé/)).toBeInTheDocument()
    expect(props.onOpenLead).not.toHaveBeenCalled()
    // Le champ notes n'est jamais réécrit.
    expect(apiFetch.mock.calls.some(([, init]) => String(init?.body ?? '').includes('notes'))).toBe(false)
  })

  it('affiche l’erreur et garde la saisie si l’enregistrement échoue', async () => {
    apiFetch.mockImplementation((url: string) =>
      url.startsWith('/api/admin/interactions/')
        ? Promise.reject(new Error('Accès refusé'))
        : Promise.resolve({ items: [] }),
    )
    setup()
    const input = screen.getByRole('textbox', { name: /École Horizon/ })
    fireEvent.change(input, { target: { value: 'Relancer' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(await screen.findByRole('alert')).toHaveTextContent('Accès refusé')
    expect(input).toHaveValue('Relancer')
  })

  it('reste en lecture seule sans droit, ou sur une fiche anonymisée', () => {
    setup({ canManageCrm: false })
    expect(screen.queryByRole('textbox', { name: /École Horizon/ })).toBeNull()
  })

  it('reste en lecture seule sur une fiche anonymisée', () => {
    setup({ leads: [{ ...school, anonymizedAt: '2026-11-01T00:00:00.000Z' }] })
    expect(screen.queryByRole('textbox', { name: /École Horizon/ })).toBeNull()
  })
})

describe('fiche : champs écoles', () => {
  it('coche les logiciels de la liste réglée et garde un logiciel retiré', async () => {
    apiFetch.mockImplementation((url: string) =>
      url === '/api/admin/crm/lead-options'
        ? Promise.resolve({ softwareOptions: ['Moodle', 'Pronote'] })
        : Promise.resolve({ items: [] }),
    )
    const onUpdateLead = vi.fn().mockResolvedValue(undefined)
    render(
      <LeadEnrichedPanel
        lead={{ ...school, currentSoftware: ['Ancien'] }}
        canManageCrm
        onUpdateLead={onUpdateLead}
        onLocalChange={vi.fn()}
      />,
    )
    const moodle = await screen.findByRole('checkbox', { name: 'Moodle' })
    expect(screen.getByRole('checkbox', { name: 'Ancien' })).toBeChecked()
    fireEvent.click(moodle)
    await waitFor(() => expect(onUpdateLead).toHaveBeenCalledWith('s1', { currentSoftware: ['Ancien', 'Moodle'] }))
  })
})
