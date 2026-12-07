import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'

vi.mock('../../context/NotificationContext', () => ({
  useNotifications: () => ({
    unreadCount: 1,
    notifications: [
      { _id: 'n1', title: 'Nouveau ticket', message: '', link: '', isRead: false, createdAt: new Date().toISOString() },
    ],
    markAsRead: vi.fn(),
    markAllAsRead: vi.fn(),
  }),
}))

import NotificationBell from './NotificationBell'

describe('NotificationBell (accessibilité)', () => {
  it('ouvre un dialogue non modal nommé, y place le focus, Échap le ferme et rend le focus', () => {
    render(
      <MemoryRouter>
        <NotificationBell />
      </MemoryRouter>,
    )
    const bell = screen.getByRole('button', { expanded: false })
    expect(bell).toHaveAttribute('aria-haspopup', 'dialog')
    bell.focus()
    fireEvent.click(bell)

    const panel = screen.getByRole('dialog', { name: 'Notifications' })
    expect(bell).toHaveAttribute('aria-expanded', 'true')
    expect(bell).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveFocus()

    fireEvent.keyDown(panel, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(bell).toHaveFocus()
    expect(bell).toHaveAttribute('aria-expanded', 'false')
  })
})
