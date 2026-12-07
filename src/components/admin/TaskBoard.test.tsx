import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from '../../types/task.types'

const moveTask = vi.fn()
const fetchTasks = vi.fn()

vi.mock('../../services/adminTasks', () => ({
  fetchTasks: (...args: unknown[]) => fetchTasks(...args),
  moveTask: (...args: unknown[]) => moveTask(...args),
  createTask: vi.fn(),
  updateTask: vi.fn(),
  deleteTask: vi.fn(),
  fetchComments: vi.fn().mockResolvedValue([]),
  addComment: vi.fn(),
  deleteComment: vi.fn(),
  uploadAttachment: vi.fn(),
  downloadAttachment: vi.fn(),
  deleteAttachment: vi.fn(),
}))
vi.mock('../../lib/api', () => ({ apiFetch: vi.fn().mockResolvedValue({ users: [] }) }))
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ user: { _id: 'u1', role: 'SUPER_ADMIN' } }) }))
vi.mock('./TaskBulkBar', () => ({ default: () => null }))
vi.mock('../../lib/permissions', () => ({ hasPermission: () => true, PERMISSIONS: { MANAGE_TASKS: 'manage_tasks' } }))

import TaskBoard from './TaskBoard'

const task = {
  _id: 't1',
  title: 'Rédiger le cahier des charges',
  description: '',
  status: 'A_FAIRE',
  priority: 'NORMALE',
  order: 0,
  assignee: null,
  dueDate: null,
  attachments: [],
} as unknown as Task

describe('TaskBoard (accessibilité)', () => {
  beforeEach(() => {
    moveTask.mockReset().mockResolvedValue(task)
    fetchTasks.mockReset().mockResolvedValue([task])
  })

  it('déplace une carte vers une autre colonne au clavier, sans glisser-déposer', async () => {
    render(<TaskBoard projectId="p1" />)
    const trigger = await screen.findByRole('button', { name: 'Déplacer « Rédiger le cahier des charges »' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const menu = screen.getByRole('menu')
    // Le premier élément reçoit le focus, la colonne courante n'est pas proposée.
    expect(within(menu).getAllByRole('menuitem')[0]).toHaveFocus()
    expect(within(menu).queryByRole('menuitem', { name: 'Déplacer vers « A faire »' })).not.toBeInTheDocument()
    fireEvent.click(within(menu).getByRole('menuitem', { name: 'Déplacer vers « En cours »' }))
    await waitFor(() => expect(moveTask).toHaveBeenCalledWith('p1', 't1', 'EN_COURS', 0))
    // Le focus revient sur le bouton « Déplacer » de la carte, même re-rendue.
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Déplacer « Rédiger le cahier des charges »' })).toHaveFocus(),
    )
  })

  it('ouvre la tâche dans un dialogue nommé depuis un bouton, Échap rend le focus', async () => {
    render(<TaskBoard projectId="p1" />)
    const open = await screen.findByRole('button', { name: 'Rédiger le cahier des charges' })
    open.focus()
    fireEvent.click(open)
    const dialog = await screen.findByRole('dialog', { name: 'Modifier la tache' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getByLabelText('Titre *')).toHaveFocus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(open).toHaveFocus()
  })

  it('nomme le bouton de suppression de la carte', async () => {
    render(<TaskBoard projectId="p1" />)
    expect(
      await screen.findByRole('button', { name: 'Supprimer « Rédiger le cahier des charges »' }),
    ).toBeInTheDocument()
  })
})
