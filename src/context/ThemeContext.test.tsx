import { afterEach, beforeEach, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Link, MemoryRouter } from 'react-router-dom'
import LookPicker from '../components/LookPicker'
import { ThemeProvider } from './ThemeContext'

const html = document.documentElement
const mount = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <LookPicker />
        <Link to="/">Site public</Link>
        <Link to="/espace-client">Espace client</Link>
      </ThemeProvider>
    </MemoryRouter>,
  )

beforeEach(() => localStorage.clear())
afterEach(() => {
  html.removeAttribute('data-style')
  html.removeAttribute('data-theme')
})

it('applique un habillage aux seuls espaces privés, avec sa luminosité propre', () => {
  mount('/admin')
  expect(html).toHaveAttribute('data-theme', 'dark')
  expect(html).not.toHaveAttribute('data-style')

  fireEvent.click(screen.getByRole('button', { name: 'Platine' }))
  expect(html).toHaveAttribute('data-style', 'platine')
  expect(html).toHaveAttribute('data-theme', 'light')

  fireEvent.click(screen.getByRole('link', { name: 'Site public' }))
  expect(html).not.toHaveAttribute('data-style')
  expect(html).toHaveAttribute('data-theme', 'dark')

  fireEvent.click(screen.getByRole('link', { name: 'Espace client' }))
  expect(html).toHaveAttribute('data-style', 'platine')
})

it('garde le choix au rechargement et revient à Bento clair', () => {
  const first = mount('/admin')
  fireEvent.click(screen.getByRole('button', { name: 'Aurore' }))
  first.unmount()

  mount('/admin')
  expect(html).toHaveAttribute('data-style', 'aurore')
  expect(screen.getByRole('button', { name: 'Aurore' })).toHaveAttribute('aria-pressed', 'true')

  fireEvent.click(screen.getByRole('button', { name: 'Bento clair' }))
  expect(html).not.toHaveAttribute('data-style')
  expect(html).toHaveAttribute('data-theme', 'light')
})
