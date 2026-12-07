import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import GestionGantt from './GestionGantt'
import type { Task } from '../../types/task.types'

const day = (offset: number) => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + offset)
  return d
}

const task: Task = {
  _id: 't1',
  project: { _id: 'p1', name: 'Projet A' },
  title: 'Rédiger le brief',
  description: '',
  status: 'A_FAIRE',
  priority: 'HAUTE',
  assignee: null,
  startDate: day(0).toISOString(),
  dueDate: day(2).toISOString(),
  estimatedDuration: null,
  progress: 0,
  tags: [],
  order: 0,
  createdBy: { _id: 'u1', name: 'Admin', email: 'a@b.c' },
  createdAt: '',
  updatedAt: '',
}

function openMenu() {
  const trigger = screen.getByRole('button', { name: 'Ajuster les dates de « Rédiger le brief »' })
  fireEvent.keyDown(trigger, { key: 'ArrowDown' })
}

describe('GestionGantt — alternative clavier au glisser des barres (A11Y-04)', () => {
  it('décale la tâche d’un jour plus tard et annonce les nouvelles dates', async () => {
    const onUpdate = vi.fn().mockResolvedValue(undefined)
    render(<GestionGantt tasks={[task]} loading={false} onUpdate={onUpdate} getProjectId={() => 'p1'} />)
    openMenu()
    fireEvent.click(screen.getByRole('menuitem', { name: 'Décaler d’un jour plus tard' }))
    await waitFor(() =>
      expect(onUpdate).toHaveBeenCalledWith('p1', 't1', {
        startDate: day(1).toISOString(),
        dueDate: day(3).toISOString(),
      }),
    )
    await waitFor(() =>
      expect(document.querySelector('[data-announcer="polite"]')?.textContent).toMatch(/^« Rédiger le brief » : du /),
    )
  })

  it('allonge l’échéance sans toucher au début', async () => {
    const onUpdate = vi.fn().mockResolvedValue(undefined)
    render(<GestionGantt tasks={[task]} loading={false} onUpdate={onUpdate} getProjectId={() => 'p1'} />)
    openMenu()
    fireEvent.click(screen.getByRole('menuitem', { name: 'Allonger d’un jour' }))
    await waitFor(() => expect(onUpdate).toHaveBeenCalledWith('p1', 't1', { dueDate: day(3).toISOString() }))
  })

  it('n’affiche pas le menu en lecture seule et donne la priorité en texte', () => {
    render(<GestionGantt tasks={[task]} loading={false} onUpdate={vi.fn()} getProjectId={() => 'p1'} readOnly />)
    expect(screen.queryByRole('button', { name: /Ajuster les dates/ })).not.toBeInTheDocument()
    expect(screen.getByText('Priorité : Haute')).toBeInTheDocument()
  })
})
