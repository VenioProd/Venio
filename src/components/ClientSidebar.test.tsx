import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { name: 'Camille', email: 'camille@example.test' }, logout: vi.fn() }),
}))

import ClientSidebar from './ClientSidebar'

function Harness() {
  const [open, setOpen] = useState(false)
  return (
    <MemoryRouter initialEntries={['/espace-client']}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)}>
        Menu
      </button>
      <ClientSidebar drawerOpen={open} onDrawerClose={() => setOpen(false)} />
    </MemoryRouter>
  )
}

describe('ClientSidebar — tiroir mobile (A11Y-12)', () => {
  it('est un dialogue modal nommé, reçoit le focus et le rend au bouton à la fermeture', () => {
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Menu' })
    trigger.focus()
    fireEvent.click(trigger)

    const drawer = screen.getByRole('dialog', { name: 'Navigation mobile espace client' })
    expect(drawer).toHaveAttribute('aria-modal', 'true')
    const close = screen.getByRole('button', { name: 'Fermer' })
    expect(close).toHaveFocus()

    // Tab depuis le dernier élément revient au premier : le focus reste dans le tiroir.
    const focusables = drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    focusables[focusables.length - 1].focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(focusables[0]).toHaveFocus()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
