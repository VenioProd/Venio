import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { loadSession, submitVerdict, uploadScreenshot } from '../../services/betaTester'
import { ApiError } from '../../lib/api'
import BetaTesterSpace from './index'
import { writeDraft } from './progress'

vi.mock('../../components/SEO', () => ({ default: () => null }))
vi.mock('../../services/betaTester', () => ({
  loadSession: vi.fn(),
  submitVerdict: vi.fn(),
  uploadScreenshot: vi.fn(),
  screenshotUrl: () => '/demo.png',
}))
const session = {
  tester: { name: 'Démo' },
  campaign: { name: 'Recette', description: '', endsAt: null, targetUrl: null },
  scenarios: ['Vérifier', 'Corriger'].map((_id) => ({
    _id,
    identifier: _id,
    title: _id,
    steps: [],
    description: '',
    summaryStatus: 'NOT_TESTED',
  })),
  runs: [],
}
const run = {
  _id: 'a',
  scenario: 'Vérifier',
  mine: true,
  verdict: 'BROKEN',
  status: 'OPEN',
  title: 'Problème',
  createdAt: '',
  confirmationCount: 0,
  confirmedByMe: false,
  failedStep: null,
  severity: null,
} as const
const file = new File(['sample'], 'exemple.png', { type: 'image/png' })
function show() {
  render(
    <MemoryRouter initialEntries={['/demo']}>
      <Routes>
        <Route path="/:token" element={<BetaTesterSpace />} />
      </Routes>
    </MemoryRouter>,
  )
}
beforeEach(() => {
  localStorage.clear()
  vi.resetAllMocks()
  vi.mocked(loadSession).mockResolvedValue(session)
  vi.mocked(submitVerdict).mockResolvedValue({ run })
})
it('ne renvoie ni le verdict ni la première capture si la seconde échoue', async () => {
  show()
  fireEvent.click(await screen.findByText('Ça ne fonctionne pas'))
  const other = new File(['sample'], 'autre.jpg', { type: 'image/jpeg' })
  const saved = { _id: 'img', originalName: file.name, mimeType: file.type, size: file.size }
  vi.mocked(uploadScreenshot)
    .mockResolvedValueOnce([saved])
    .mockRejectedValueOnce(new Error())
    .mockResolvedValue([saved])
  fireEvent.paste(screen.getByLabelText('Détails (facultatif)'), { clipboardData: { files: [file, other] } })
  expect(screen.getByText('exemple.png')).toBeVisible()
  expect(uploadScreenshot).not.toHaveBeenCalled()
  fireEvent.click(screen.getByText('Envoyer et continuer'))
  fireEvent.click(await screen.findByText('Réessayer les captures'))
  await screen.findByRole('heading', { name: 'Corriger' })
  expect(submitVerdict).toHaveBeenCalledTimes(1)
  expect(vi.mocked(uploadScreenshot).mock.calls.map((call) => call[2].name)).toEqual([
    'exemple.png',
    'autre.jpg',
    'autre.jpg',
  ])
})
it('conserve la saisie lors d’une erreur et distingue un blocage d’un test exécuté', async () => {
  vi.mocked(loadSession).mockResolvedValue({ ...session, scenarios: session.scenarios.slice(0, 1) })
  vi.mocked(submitVerdict)
    .mockRejectedValueOnce(new Error('Hors ligne'))
    .mockResolvedValue({ run: { ...run, verdict: 'BLOCKED' } })
  show()
  fireEvent.click(await screen.findByText('Je n’ai pas pu tester'))
  fireEvent.change(screen.getByRole('textbox', { name: /empêché/ }), { target: { value: 'Accès manquant' } })
  fireEvent.click(screen.getByText('Envoyer mon retour'))
  await screen.findByText('Hors ligne')
  expect(screen.getByDisplayValue('Accès manquant')).toBeVisible()
  fireEvent.click(screen.getByText('Envoyer mon retour'))
  await screen.findByText('1 bloquée')
  expect(screen.getByText('0 / 1')).toBeInTheDocument()
  expect(screen.getByText(/Certaines restent bloquées/)).toBeInTheDocument()
})
it('propose de réessayer après une panne et distingue un lien expiré', async () => {
  vi.mocked(loadSession).mockRejectedValueOnce(new Error('Réseau')).mockRejectedValueOnce(new ApiError(404, 'Absent'))
  show()
  fireEvent.click(await screen.findByText('Réessayer'))
  await screen.findByText('Lien indisponible')
  expect(screen.queryByText('Réessayer')).toBeNull()
})

it('reprend un signalement commencé sans aucune étape cochée', async () => {
  writeDraft('Démo', 'Corriger', { verdict: 'TO_OPTIMIZE', title: 'Un conseil', body: '' })
  show()
  await screen.findByRole('heading', { name: 'Corriger' })
  expect(screen.getByDisplayValue('Un conseil')).toBeVisible()
  fireEvent.click(screen.getByText('Passer pour l’instant'))
  expect(screen.getByRole('heading', { name: 'Vérifier' })).toBeVisible()
  expect(submitVerdict).not.toHaveBeenCalled()
})
