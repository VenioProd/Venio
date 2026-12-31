import type { ReactNode } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import AdminShell from './AdminShell'

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: { _id: 'admin', name: 'Admin', email: 'admin@example.test', role: 'SUPER_ADMIN', permissions: [] },
    logout: vi.fn(),
  }),
}))
vi.mock('../context/MessagingContext', () => ({
  useMessaging: () => ({ conversations: [] }),
  MessagingProvider: ({ children }: { children: ReactNode }) => children,
}))
vi.mock('../context/NotificationContext', () => ({
  useNotifications: () => ({ unreadCount: 0, notifications: [], markAsRead: vi.fn(), markAllAsRead: vi.fn() }),
  NotificationProvider: ({ children }: { children: ReactNode }) => children,
}))
vi.mock('../context/ThemeContext', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../context/ThemeContext')>()),
  useTheme: () => ({ theme: 'dark', look: 'bento-dark', setLook: vi.fn() }),
}))
vi.mock('../lib/api', () => ({ apiFetch: vi.fn().mockResolvedValue({ decisions: [], aTraiter: 0 }) }))
vi.mock('./PushPermissionPrompt', () => ({ default: () => null }))
const renderShell = () =>
  render(
    <MemoryRouter initialEntries={['/admin/mon-espace']}>
      <AdminShell />
    </MemoryRouter>,
  )

describe('AdminShell Système', () => {
  it('provides existing quick actions, notifications, guide and theme control in the topbar', () => {
    const { container } = renderShell()
    const header = screen.getByRole('banner')
    const details = container.querySelector('details')!
    fireEvent.click(within(header).getByText('Créer'))
    details.open = true
    const actions = within(header).getByRole('navigation', { name: 'Créer' })
    expect(within(actions).getAllByRole('link')).toHaveLength(4)
    expect(within(actions).getByRole('link', { name: 'Créer un projet' })).toHaveAttribute(
      'href',
      '/admin/projets/nouveau',
    )
    expect(within(header).getByRole('link', { name: 'Guide' })).toHaveAttribute('href', '/admin/guide')
    expect(within(header).getByRole('button', { name: 'Notifications' })).toBeInTheDocument()
    const looks = within(header).getByRole('group', { name: 'Thème' })
    expect(within(looks).getAllByRole('button')).toHaveLength(4)
    expect(within(looks).getByRole('button', { pressed: true })).toHaveTextContent('Bento sombre')
    fireEvent.keyDown(details, { key: 'Escape' })
    expect(details.open).toBe(false)
  })

  it('opens a complete mobile sheet, then opens search from it', () => {
    renderShell()
    const tabs = screen.getByRole('navigation', { name: 'Navigation mobile' })
    expect(
      within(tabs)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual(['Accueil', 'Messages', 'Projets', 'CRM'])
    fireEvent.click(within(tabs).getByRole('button', { name: 'Ouvrir la navigation complète' }))
    const sheet = screen.getByRole('dialog', { name: 'Navigation mobile' })
    expect(within(sheet).getByRole('link', { name: 'Système' })).toBeInTheDocument()
    expect(within(sheet).getByRole('link', { name: 'Formation' })).toBeInTheDocument()
    fireEvent.click(within(sheet).getByRole('button', { name: 'Recherche rapide' }))
    expect(screen.queryByRole('dialog', { name: 'Navigation mobile' })).not.toBeInTheDocument()
    expect(screen.getByRole('dialog', { name: 'Recherche rapide' })).toBeInTheDocument()
  })

  it('opens search with Cmd/Ctrl K and removes the admin theme scope on unmount', () => {
    const { unmount } = renderShell()
    expect(document.body).toHaveClass('admin-system-theme')
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: 'Recherche rapide' })).toBeInTheDocument()
    unmount()
    expect(document.body).not.toHaveClass('admin-system-theme')
  })
})
