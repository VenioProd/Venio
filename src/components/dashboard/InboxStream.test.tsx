import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import InboxStream from './InboxStream'
import { apiFetch } from '../../lib/api'
import { resetDialogs } from '../ui/dialogs'

vi.mock('../../lib/api')

const mockedFetch = vi.mocked(apiFetch)

beforeEach(() => {
  mockedFetch.mockReset()
  resetDialogs()
})

describe('InboxStream', () => {
  it('fetch /api/admin/inbox au montage', async () => {
    mockedFetch.mockResolvedValueOnce({ items: [], counts: { all: 0 }, snoozedCount: 0 })
    render(
      <MemoryRouter>
        <InboxStream />
      </MemoryRouter>,
    )
    await waitFor(() => expect(mockedFetch).toHaveBeenCalledWith('/api/admin/inbox?includeSnoozed=false'))
  })

  it('rend les cartes des items reçus', async () => {
    mockedFetch.mockResolvedValueOnce({
      items: [
        {
          id: 'decision:1',
          type: 'decision',
          sourceId: '1',
          title: 'Hello',
          meta: ['m'],
          urgency: 50,
          tag: { label: 'URG', color: '#ff0080' },
          actions: [],
        },
      ],
      counts: { all: 1, decision: 1 },
      snoozedCount: 0,
    })
    render(
      <MemoryRouter>
        <InboxStream />
      </MemoryRouter>,
    )
    await waitFor(() => expect(screen.getByText('Hello')).toBeTruthy())
  })

  it('change le focus avec ↓ et ↑', async () => {
    mockedFetch.mockResolvedValueOnce({
      items: [
        {
          id: 'a',
          type: 'decision',
          sourceId: '1',
          title: 'A',
          meta: [],
          urgency: 50,
          tag: { label: 'X', color: '#000' },
          actions: [],
        },
        {
          id: 'b',
          type: 'decision',
          sourceId: '2',
          title: 'B',
          meta: [],
          urgency: 40,
          tag: { label: 'X', color: '#000' },
          actions: [],
        },
      ],
      counts: { all: 2 },
      snoozedCount: 0,
    })
    const { container } = render(
      <MemoryRouter>
        <InboxStream />
      </MemoryRouter>,
    )
    await waitFor(() => expect(screen.getByText('A')).toBeTruthy())
    fireEvent.keyDown(window, { key: 'ArrowDown' })
    expect(container.querySelector('.ix-card--focused')?.getAttribute('data-id')).toBe('b')
    fireEvent.keyDown(window, { key: 'ArrowUp' })
    expect(container.querySelector('.ix-card--focused')?.getAttribute('data-id')).toBe('a')
  })

  // Audit UX-01 et parcours A3.
  describe('actions et raccourcis', () => {
    const decision = {
      id: 'decision:d1',
      type: 'decision',
      sourceId: 'd1',
      title: 'Décision',
      meta: [],
      urgency: 50,
      tag: { label: 'URG', color: '#000' },
      actions: [
        { kind: 'approve', label: 'A', shortcut: 'a' },
        { kind: 'reject', label: 'R', shortcut: 'r' },
      ],
    }
    const task = {
      id: 'task:t1',
      type: 'task',
      sourceId: 't1',
      projectId: 'p1',
      title: 'Tâche',
      meta: [],
      urgency: 40,
      tag: { label: 'TSK', color: '#000' },
      actions: [{ kind: 'mark_done', label: 'F', shortcut: 'f' }],
      link: '/admin/projets/p1?tab=tasks',
    }

    const renderWith = async (item: typeof decision | typeof task) => {
      mockedFetch.mockResolvedValue({ items: [item], counts: { all: 1 }, snoozedCount: 0 })
      render(
        <MemoryRouter>
          <InboxStream />
          <input aria-label="recherche" />
        </MemoryRouter>,
      )
      await waitFor(() => expect(screen.getByText(item.title)).toBeTruthy())
      mockedFetch.mockClear()
    }

    it('annuler la saisie du motif n’envoie pas de rejet', async () => {
      await renderWith(decision)
      fireEvent.keyDown(window, { key: 'r' })
      await screen.findByRole('dialog', { name: 'Rejeter la décision' })
      fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
      await new Promise((resolve) => setTimeout(resolve, 0))
      expect(mockedFetch).not.toHaveBeenCalled()
    })

    it('un motif saisi envoie le rejet avec ce motif', async () => {
      await renderWith(decision)
      fireEvent.keyDown(window, { key: 'r' })
      fireEvent.change(await screen.findByLabelText('Motif du rejet (facultatif)'), {
        target: { value: 'Hors budget' },
      })
      fireEvent.click(screen.getByRole('button', { name: 'Rejeter la décision' }))
      await waitFor(() =>
        expect(mockedFetch).toHaveBeenCalledWith('/api/admin/decisions/d1/reject', {
          method: 'POST',
          body: JSON.stringify({ comment: 'Hors budget' }),
        }),
      )
    })

    it('ignore les raccourcis avec Cmd, Ctrl ou Alt', async () => {
      await renderWith(decision)
      fireEvent.keyDown(window, { key: 'a', metaKey: true })
      fireEvent.keyDown(window, { key: 'a', ctrlKey: true })
      fireEvent.keyDown(window, { key: 'r', metaKey: true })
      fireEvent.keyDown(window, { key: 'a', altKey: true })
      await new Promise((resolve) => setTimeout(resolve, 0))
      expect(mockedFetch).not.toHaveBeenCalled()
    })

    it('ignore les raccourcis pendant une saisie', async () => {
      await renderWith(decision)
      fireEvent.keyDown(screen.getByLabelText('recherche'), { key: 'a' })
      await new Promise((resolve) => setTimeout(resolve, 0))
      expect(mockedFetch).not.toHaveBeenCalled()
    })

    it('« Terminer » passe la tâche à TERMINE par la route des tâches du projet', async () => {
      await renderWith(task)
      fireEvent.keyDown(window, { key: 'f' })
      await waitFor(() =>
        expect(mockedFetch).toHaveBeenCalledWith('/api/admin/projects/p1/tasks/t1', {
          method: 'PATCH',
          body: JSON.stringify({ status: 'TERMINE', progress: 100 }),
        }),
      )
    })
  })
})
