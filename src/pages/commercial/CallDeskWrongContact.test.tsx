import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { apiFetch } from '../../lib/api'
import { CallDesk } from './CommercialCalls'
import { teamDesk } from '../admin/crm-board/teamDeskApi'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ user: { _id: 'u1', name: 'Alex' } }) }))
vi.mock('@twilio/voice-sdk', () => ({ Device: class {} }))

const PREFIX = '/api/admin/call-desk'
const outcome = (value: string, fr: string, effect: string) => ({
  value,
  fr,
  en: fr,
  effect,
  reached: true,
  retryAfterMinutes: null,
})
const settings = {
  projects: ['ARTOSERA'],
  scriptTags: [],
  defaultRegion: 'FR',
  outcomes: [
    outcome('NO_ANSWER', 'Sans réponse', 'NONE'),
    outcome('WRONG_CONTACT', 'Mauvais interlocuteur', 'WRONG_CONTACT'),
  ],
}
const posted: { path: string; body: Record<string, unknown> }[] = []
const queued: string[] = []

beforeEach(() => {
  posted.length = 0
  queued.length = 0
  localStorage.clear()
  vi.mocked(apiFetch).mockImplementation((async (path: string, init?: { method?: string; body?: string }) => {
    if (init?.method === 'POST') {
      posted.push({ path, body: JSON.parse(init.body ?? '{}') })
      return { interactionId: 'i1' }
    }
    if (path === `${PREFIX}/calls/settings`) return settings
    if (path === `${PREFIX}/calls/filters`) return { lists: [], projects: ['ARTOSERA'] }
    if (path === `${PREFIX}/calls/config`) return { enabled: false }
    if (path.startsWith(`${PREFIX}/calls/queue`)) {
      queued.push(path)
      return {
        leads: [
          {
            _id: 'l1',
            company: 'Galerie Nord',
            contactName: 'Accueil',
            contactRole: 'Standard',
            contactEmail: '',
            contactPhone: '+33612345678',
            contacts: [{ _id: 'c1', name: 'Paul', role: 'Assistant', email: 'paul@nord.test', phone: '' }],
            source: '',
            project: 'ARTOSERA',
            extraInfo: {},
            lastCallOutcome: null,
            nextActionAt: null,
          },
        ],
        nextCursor: null,
        counts: { all: 1, callback: 0, never: 1, other: 0 },
      }
    }
    return {}
  }) as typeof apiFetch)
})
afterEach(cleanup)

it('« Mauvais interlocuteur » demande la bonne personne et l’envoie avec le résultat', async () => {
  render(
    <MemoryRouter initialEntries={['/admin/crm/prospecter/poste?project=ARTOSERA']}>
      <CallDesk desk={teamDesk} />
    </MemoryRouter>,
  )
  fireEvent.click(await screen.findByRole('button', { name: /Galerie Nord/ }))
  // La file de l'équipe suit le projet actif du CRM.
  await waitFor(() => expect(queued.some((path) => path.includes('project=ARTOSERA'))).toBe(true))
  expect(screen.getByRole('region', { name: 'Autres interlocuteurs' })).toHaveTextContent('Paul · Assistant')

  const outcomes = screen.getByRole('group', { name: 'Résultat d’appel' })
  fireEvent.click(within(outcomes).getByRole('button', { name: /Mauvais interlocuteur/ }))
  const form = screen.getByRole('group', { name: 'Bonne personne à joindre' })
  const submit = screen.getByRole('button', { name: 'Enregistrer et suivant' })
  expect(submit).toBeDisabled()
  fireEvent.change(within(form).getByLabelText(/Nom/), { target: { value: 'Claire Martin' } })
  fireEvent.change(within(form).getByLabelText('Fonction'), { target: { value: 'Directrice' } })
  expect(submit).toBeEnabled()
  fireEvent.click(submit)
  await waitFor(() => expect(posted).toHaveLength(1))
  expect(posted[0]!.path).toBe(`${PREFIX}/leads/l1/quick-call`)
  expect(posted[0]!.body).toMatchObject({
    outcome: 'WRONG_CONTACT',
    redirectContact: { name: 'Claire Martin', role: 'Directrice', phone: '', email: '' },
  })
  expect(posted[0]!.body).not.toHaveProperty('redirect')
})
