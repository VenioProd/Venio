import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import GestionKanban from './GestionKanban'
import type { Task } from '../../types/task.types'

const task = (over: Partial<Task>): Task => ({
  _id: 't1',
  project: { _id: 'p1', name: 'Projet A' },
  title: 'Rédiger le brief',
  description: '',
  status: 'A_FAIRE',
  priority: 'URGENTE',
  assignee: null,
  dueDate: null,
  startDate: null,
  estimatedDuration: null,
  progress: 0,
  tags: [],
  order: 0,
  createdBy: { _id: 'u1', name: 'Admin', email: 'a@b.c' },
  createdAt: '',
  updatedAt: '',
  ...over,
})

describe('GestionKanban — alternative clavier au glisser-déposer (A11Y-04)', () => {
  const tasks = [task({}), task({ _id: 't2', title: 'Autre', status: 'EN_COURS' })]

  it('déplace une carte vers un autre statut depuis le menu, au clavier', () => {
    const onMove = vi.fn().mockResolvedValue(undefined)
    render(<GestionKanban tasks={tasks} loading={false} onMove={onMove} onUpdate={vi.fn()} getProjectId={() => 'p1'} />)
    const trigger = screen.getByRole('button', { name: 'Déplacer « Rédiger le brief »' })
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const menu = screen.getByRole('menu')
    expect(menu).toBeInTheDocument()
    fireEvent.click(screen.getByRole('menuitem', { name: 'Déplacer vers « En cours »' }))
    // ordre = nombre de cartes déjà présentes dans la colonne cible
    expect(onMove).toHaveBeenCalledWith('p1', 't1', 'EN_COURS', 1)
  })

  it('n’affiche pas le menu en lecture seule', () => {
    render(
      <GestionKanban
        tasks={tasks}
        loading={false}
        onMove={vi.fn()}
        onUpdate={vi.fn()}
        getProjectId={() => 'p1'}
        readOnly
      />,
    )
    expect(screen.queryByRole('button', { name: /Déplacer/ })).not.toBeInTheDocument()
  })

  it('donne la priorité en texte, pas seulement en couleur (A11Y-26)', () => {
    render(
      <GestionKanban tasks={tasks} loading={false} onMove={vi.fn()} onUpdate={vi.fn()} getProjectId={() => 'p1'} />,
    )
    expect(screen.getAllByText('Priorité : Urgente')).toHaveLength(2)
  })
})
