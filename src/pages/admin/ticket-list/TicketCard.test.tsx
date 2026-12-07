import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import TicketCard from './TicketCard'
import type { Ticket } from './types'

vi.mock('../../../lib/api', () => ({ apiFetch: vi.fn().mockResolvedValue({}) }))

const ticket: Ticket = {
  _id: 't1',
  title: 'Impossible d’exporter',
  message: 'Le bouton ne répond pas',
  category: 'PROBLEME',
  priority: 'HAUTE',
  status: 'OUVERT',
  authorName: 'Alice',
  attachments: [{ filename: 'a.png', originalName: 'capture.png', mimetype: 'image/png', size: 10 }],
  replies: [],
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
}

describe('TicketCard — accordéon accessible au clavier (A11Y-02)', () => {
  it('expose un bouton natif aria-expanded dans un titre', () => {
    const onToggleExpand = vi.fn()
    render(
      <TicketCard
        ticket={ticket}
        isExpanded={false}
        onToggleExpand={onToggleExpand}
        onPreview={vi.fn()}
        onReload={vi.fn()}
      />,
    )
    const heading = screen.getByRole('heading', { level: 3 })
    const toggle = screen.getByRole('button', { expanded: false })
    expect(heading).toContainElement(toggle)
    expect(toggle.tagName).toBe('BUTTON') // Entrée et Espace : comportement natif
    expect(toggle).toHaveAccessibleName(/Impossible d’exporter/)
    fireEvent.click(toggle)
    expect(onToggleExpand).toHaveBeenCalledTimes(1)
  })

  it('ouvre l’aperçu d’une image jointe depuis un bouton nommé', () => {
    const onPreview = vi.fn()
    render(<TicketCard ticket={ticket} isExpanded onToggleExpand={vi.fn()} onPreview={onPreview} onReload={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir « capture.png »' }))
    expect(onPreview).toHaveBeenCalledWith({ url: '/api/admin/tickets/files/a.png', name: 'capture.png' })
  })
})
