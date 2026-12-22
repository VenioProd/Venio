import { beforeEach, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BetaTesterSpace from './index'
import { writeDraft } from './progress'
vi.mock('../../components/SEO', () => ({ default: () => null }))
const runs = Array.from({ length: 25 }, (_, i) => ({
  _id: 'r' + i,
  scenario: String(i + 1),
  mine: true,
  verdict: 'WORKS',
  status: 'OPEN',
}))
const current = {
  _id: 'r26',
  scenario: '26',
  mine: true,
  verdict: 'BROKEN',
  status: 'FIXED',
  title: 'Ancien titre',
  attachments: [{ _id: 'a', originalName: 'capture.png' }],
}
const session = {
  campaign: { name: 'Recette' },
  tester: { name: 'Test' },
  scenarios: Array.from({ length: 26 }, (_, i) => ({
    _id: String(i + 1),
    identifier: 'BETA-' + (i + 1),
    title: 'Cas ' + (i + 1),
    description: '',
    steps: [{ order: 1, instruction: 'Tester', expected: 'OK' }],
    summaryStatus: 'NOT_TESTED',
  })),
  runs,
}
vi.mock('../../services/betaTester', () => ({
  loadSession: async () => ({ ...session }),
  screenshotUrl: () => '/capture.png',
  listComments: async () => ({ comments: [{ _id: 'c', author: 'team', body: 'Réponse visible' }] }),
  submitVerdict: async () => {
    const run = { ...current, status: 'OPEN', verdict: 'WORKS' }
    session.runs = [...runs, run]
    return { run }
  },
}))
beforeEach(() => {
  localStorage.clear()
  session.runs = runs
})
function show() {
  render(
    <MemoryRouter initialEntries={['/demo']}>
      <Routes>
        <Route path="/:token" element={<BetaTesterSpace />} />
      </Routes>
    </MemoryRouter>,
  )
}
function roundTrip() {
  fireEvent.click(screen.getByRole('button', { name: 'Démarches' }))
  expect(screen.getByRole('button', { name: 'Cas 26' })).toHaveAttribute('aria-current', 'step')
  fireEvent.click(screen.getByLabelText('Page précédente'))
  expect(screen.queryByRole('button', { name: 'Cas 26' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Tester' }))
  expect(document.activeElement).toContainElement(screen.getByRole('heading', { name: 'Cas 26' }))
}
it('propose de reprendre la seule démarche ouverte hors page et restaure le brouillon complet', async () => {
  show()
  await screen.findByRole('heading', { name: 'Cas 26' })
  const step = screen.getByRole('checkbox')
  fireEvent.click(step)
  fireEvent.click(step)
  fireEvent.click(step)
  fireEvent.click(screen.getByText('Ça ne fonctionne pas'))
  fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: 'Exemple' } })
  fireEvent.change(screen.getAllByRole('textbox')[1], { target: { value: 'Détails' } })
  fireEvent.change(screen.getByRole('combobox', { name: /étape/i }), { target: { value: '1' } })
  fireEvent.click(screen.getByText('Gênant'))
  fireEvent.click(screen.getByText('À chaque fois'))
  roundTrip()
  expect(screen.getByText('Ça ne fonctionne pas')).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('checkbox')).toBeChecked()
  expect(screen.getByDisplayValue('Exemple')).toBeInTheDocument()
  expect(screen.getByDisplayValue('Détails')).toBeInTheDocument()
  expect(screen.getByRole('combobox', { name: /étape/i })).toHaveValue('1')
  for (const label of [/Gênant/, /À chaque fois/])
    expect(screen.getByRole('button', { name: label })).toHaveAttribute('aria-pressed', 'true')
})
it.each(['FIXED', 'REJECTED'])('reprend %s sans ancien verdict et conserve captures et discussion', async (status) => {
  session.runs = [...runs, { ...current, status }]
  writeDraft('Test', '26', { runContext: 'r26:OPEN:BROKEN', verdict: 'BROKEN', title: 'Périmé', body: '' })
  show()
  await screen.findByRole('heading', { name: 'Cas 26' })
  expect(screen.queryByText('Déjà répondu')).toBeNull()
  expect(screen.getByText('Ça ne fonctionne pas')).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByAltText('capture.png')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Voir la discussion'))
  expect(await screen.findByText('Réponse visible')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Ça fonctionne'))
  roundTrip()
  expect(screen.getByText('Ça fonctionne')).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByText('Envoyer mon retour'))
  await screen.findByText('Merci, vous avez terminé la recette !')
  expect(screen.getByText('26 / 26')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Modifier'))
  fireEvent.click(screen.getByText('Voir la discussion'))
  expect(await screen.findByText('Réponse visible')).toBeInTheDocument()
  expect(screen.getByAltText('capture.png')).toBeInTheDocument()
})
