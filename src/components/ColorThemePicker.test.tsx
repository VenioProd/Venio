import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from '../context/ThemeContext'
import { apiFetch } from '../lib/api'
import { ColorThemePicker } from './ColorThemePicker'

vi.mock('../lib/api', () => ({ apiFetch: vi.fn() }))

function renderPicker() {
  return render(
    <MemoryRouter initialEntries={['/espace-client/profil']}>
      <ThemeProvider>
        <ColorThemePicker />
      </ThemeProvider>
    </MemoryRouter>,
  )
}

describe('ColorThemePicker', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-accent')
    vi.mocked(apiFetch).mockReset()
  })

  it('applique la couleur dans le portail et l’enregistre sur le compte', async () => {
    vi.mocked(apiFetch).mockResolvedValue({})
    renderPicker()
    fireEvent.click(screen.getByRole('button', { name: 'Émeraude' }))
    await waitFor(() => expect(document.documentElement.getAttribute('data-accent')).toBe('emerald'))
    expect(screen.getByRole('button', { name: 'Émeraude' })).toHaveAttribute('aria-pressed', 'true')
    expect(apiFetch).toHaveBeenCalledWith('/api/auth/profile', {
      method: 'PATCH',
      body: JSON.stringify({ colorTheme: 'emerald' }),
    })
  })

  it('revient à la couleur précédente et le signale si l’enregistrement échoue', async () => {
    vi.mocked(apiFetch).mockRejectedValue(new Error('offline'))
    renderPicker()
    fireEvent.click(screen.getByRole('button', { name: 'Émeraude' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('La couleur n’a pas pu être enregistrée')
    expect(document.documentElement.getAttribute('data-accent')).toBeNull()
  })
})
