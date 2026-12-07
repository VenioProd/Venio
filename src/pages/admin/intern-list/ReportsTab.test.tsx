import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import ReportsTab from './ReportsTab'
import type { ActivityReport } from './types'

const report: ActivityReport = {
  _id: 'r1',
  internId: 'i1',
  userId: { _id: 'u1', name: 'Bob Martin', email: 'b@m.fr' },
  date: '2026-12-01T00:00:00.000Z',
  contenu: 'Travail du jour',
  taches: [],
  attachments: [],
  status: 'SOUMIS',
  commentaireAdmin: '',
  validePar: null,
  valideAt: null,
  createdAt: '',
  updatedAt: '',
}

const props = (over: Partial<Parameters<typeof ReportsTab>[0]> = {}) => ({
  reports: [report],
  reportView: 'kanban' as const,
  setReportView: vi.fn(),
  expandedReport: null,
  setExpandedReport: vi.fn(),
  draggedReportId: null,
  setDraggedReportId: vi.fn(),
  dragOverCol: null,
  setDragOverCol: vi.fn(),
  expandedIntern: null,
  setExpandedIntern: vi.fn(),
  isAdmin: true,
  handleValidateReport: vi.fn(),
  handleDeleteReport: vi.fn(),
  setCommentText: vi.fn(),
  setCommentModal: vi.fn(),
  ...over,
})

describe('ReportsTab — alternatives clavier (A11Y-02, A11Y-04)', () => {
  it('change le statut d’un rapport du kanban depuis le menu « Déplacer vers… »', () => {
    const p = props()
    render(<ReportsTab {...p} />)
    const trigger = screen.getByRole('button', { name: /^Déplacer « Bob Martin/ })
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.click(screen.getByRole('menuitem', { name: /Déplacer vers « Validé/ }))
    expect(p.handleValidateReport).toHaveBeenCalledWith('r1', 'VALIDE')
  })

  it('déplie une carte du kanban par un bouton natif, sans double bascule', () => {
    const p = props()
    render(<ReportsTab {...p} />)
    const toggle = screen.getByRole('button', { name: /^Bob Martin/, expanded: false })
    fireEvent.click(toggle)
    expect(p.setExpandedReport).toHaveBeenCalledTimes(1)
    expect(p.setExpandedReport).toHaveBeenCalledWith('r1')
  })

  it('vue liste : l’accordéon par personne est un bouton aria-expanded', () => {
    const p = props({ reportView: 'liste' })
    render(<ReportsTab {...p} />)
    const toggle = screen.getByRole('button', { name: /^Bob Martin/, expanded: false })
    fireEvent.click(toggle)
    expect(p.setExpandedIntern).toHaveBeenCalledWith('reports-u1')
  })
})
