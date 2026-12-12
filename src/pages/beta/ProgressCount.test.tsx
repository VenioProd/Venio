import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import BetaTesterSpace from './index'
vi.mock('../../components/SEO', () => ({ default: () => null }))
vi.mock('../../services/betaTester', () => ({
  loadSession: async () => ({
    campaign: { name: 'Recette' },
    tester: { name: 'Test' },
    scenarios: [{ _id: 'active', title: 'Active', steps: [] }],
    runs: ['active', 'archived'].map((scenario) => ({ scenario, mine: true, verdict: 'WORKS' })),
  }),
}))
it('exclut les démarches archivées du compteur', async () => {
  render(
    <MemoryRouter initialEntries={['/demo']}>
      <Routes>
        <Route path="/:token" element={<BetaTesterSpace />} />
      </Routes>
    </MemoryRouter>,
  )
  expect(await screen.findByText('1 / 1')).toBeInTheDocument()
})
