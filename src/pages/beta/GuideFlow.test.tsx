import { expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BetaTesterSpace from './index'
import { writeChecked } from './progress'
vi.mock('../../components/SEO', () => ({ default: () => null }))
vi.mock('../../services/betaTester', () => {
  const scenarios = Array.from({ length: 27 }, (_, i) => ({
    _id: String(i + 1),
    identifier: 'BETA-' + (i + 1),
    title: 'Cas ' + (i + 1),
    description: '',
    steps: [],
    summaryStatus: 'NOT_TESTED',
  }))
  const run = { _id: 'r', scenario: '25', mine: true, verdict: 'WORKS', status: 'OPEN' }
  let submitted = false
  return {
    loadSession: async () => ({
      campaign: { name: 'Recette' },
      tester: { name: 'Test' },
      scenarios,
      runs: submitted ? [run] : [],
    }),
    submitVerdict: async () => {
      submitted = true
      return { run }
    },
  }
})
it('reprend, change de page et garde le guidage quand le filtre masque le verdict', async () => {
  writeChecked('Test', '25', [1])
  render(
    <MemoryRouter initialEntries={['/demo']}>
      <Routes>
        <Route path="/:token" element={<BetaTesterSpace />} />
      </Routes>
    </MemoryRouter>,
  )
  expect(await screen.findByRole('heading', { name: 'Cas 25' })).toBeInTheDocument()
  fireEvent.click(screen.getByText('Passer pour l’instant'))
  expect(await screen.findByRole('heading', { name: 'Cas 26' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Démarches' }))
  expect(screen.getByRole('button', { name: 'Cas 26' })).toHaveAttribute('aria-current', 'step')
  fireEvent.click(screen.getByRole('button', { name: /À tester ou revérifier/ }))
  fireEvent.click(screen.getByRole('button', { name: 'Cas 25' }))
  fireEvent.click(screen.getByText('Ça fonctionne'))
  fireEvent.click(screen.getByText('Envoyer et continuer'))
  await screen.findByText('Retour envoyé pour « Cas 25 »')
  const active = screen.getByRole('heading', { name: 'Cas 26' })
  expect(document.activeElement).toContainElement(active)
  fireEvent.click(screen.getByRole('button', { name: 'Démarches' }))
  expect(screen.getByText('26 sur 27 démarches')).toBeInTheDocument()
  fireEvent.click(screen.getByLabelText('Page précédente'))
  expect(screen.queryByRole('button', { name: 'Cas 25' })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Cas 1' }))
  expect(await screen.findByRole('heading', { name: 'Cas 1' })).toBeInTheDocument()
})
