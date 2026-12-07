import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import PipelineColumn from './PipelineColumn'
import type { Lead } from '../../../types/crm.types'

const lead: Lead = { _id: 'lead-1', company: 'Atelier Lumière', status: 'LEAD', budget: 12500 }

const renderColumn = (onUpdateLead = vi.fn().mockResolvedValue(undefined)) =>
  render(
    <PipelineColumn
      column={{ status: 'LEAD', leads: [lead] }}
      admins={[]}
      adminsById={{}}
      canManageCrm
      converting={null}
      onUpdateLead={onUpdateLead}
      onConvertToClient={vi.fn()}
      onDrop={vi.fn()}
      onDragStart={vi.fn()}
      onOpenDetail={vi.fn()}
    />,
  )

describe('pipeline CRM — alternative clavier au glisser-déposer (A11Y-10)', () => {
  it('ouvre un dialogue nommé, nomme la liste des statuts et annonce le déplacement', async () => {
    const onUpdateLead = vi.fn().mockResolvedValue(undefined)
    renderColumn(onUpdateLead)
    const trigger = screen.getByRole('button', { name: 'Actions pour Atelier Lumière' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog', { name: 'Actions pour Atelier Lumière' })).toBeInTheDocument()
    const combobox = screen.getByRole('combobox', { name: 'Statut' })
    expect(combobox).toHaveFocus()
    fireEvent.keyDown(combobox, { key: 'Enter' })
    expect(screen.getByRole('listbox', { name: 'Statut' })).toBeInTheDocument()
    fireEvent.keyDown(combobox, { key: 'ArrowDown' })
    fireEvent.keyDown(combobox, { key: 'Enter' })
    expect(onUpdateLead).toHaveBeenCalledWith('lead-1', { status: 'QUALIFIED' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await vi.waitFor(() => expect(trigger).toHaveFocus())
    await vi.waitFor(() =>
      expect(document.querySelector('[data-announcer="polite"]')?.textContent).toMatch(/Atelier Lumière.*déplacé vers/),
    )
  })

  it('ferme le dialogue avec Échap et rend le focus au bouton', () => {
    renderColumn()
    const trigger = screen.getByRole('button', { name: 'Actions pour Atelier Lumière' })
    fireEvent.click(trigger)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
