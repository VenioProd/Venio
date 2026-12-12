import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { it, expect, vi } from 'vitest'
import AccountCard from './AccountCard'

it('affiche les deux valeurs et copie chacune sans modifier les espaces', async () => {
  const account = {
    profile: 'Médecin',
    login: 'demo',
    password: ' exemple fictif ',
    url: 'https://demo.example.org/login',
  }
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', Object.create(navigator, { clipboard: { value: { writeText } } }))
  try {
    render(<AccountCard account={account} />)
    expect(screen.getByText('Médecin')).toBeVisible()
    expect(screen.getByRole('link')).toHaveAttribute('href', account.url)
    expect(screen.getByText('exemple fictif')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: /Copier .*Identifiant/ }))
    fireEvent.click(screen.getByRole('button', { name: /Copier .*Mot de passe/ }))
    await waitFor(() => expect(writeText.mock.calls).toEqual([[account.login], [account.password]]))
  } finally {
    vi.unstubAllGlobals()
  }
})
