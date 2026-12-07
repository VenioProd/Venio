import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import PostponeMenu from './PostponeMenu'

describe('PostponeMenu (bouton de menu accessible)', () => {
  it('ouvre au clavier, navigue aux flèches, Tab mène au champ date, Échap rend le focus', () => {
    const onPostpone = vi.fn()
    render(<PostponeMenu ariaLabel="Reporter la relance de Acme" onPostpone={onPostpone} />)
    const trigger = screen.getByRole('button', { name: 'Reporter la relance de Acme' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const menu = screen.getByRole('menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger).toHaveAttribute('aria-controls', menu.id)
    const items = screen.getAllByRole('menuitem')
    expect(items[0]).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(items[1]).toHaveFocus()
    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    expect(items[items.length - 1]).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'Tab' })
    const date = screen.getByLabelText('Date précise')
    expect(date).toHaveFocus()

    fireEvent.keyDown(date, { key: 'Escape' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(onPostpone).not.toHaveBeenCalled()
  })

  it('reporte à la date choisie et rend le focus au bouton', () => {
    const onPostpone = vi.fn()
    render(<PostponeMenu ariaLabel="Reporter" onPostpone={onPostpone} />)
    const trigger = screen.getByRole('button', { name: 'Reporter' })
    fireEvent.click(trigger)
    fireEvent.click(screen.getAllByRole('menuitem')[0])
    expect(onPostpone).toHaveBeenCalledTimes(1)
    expect(trigger).toHaveFocus()
  })
})
