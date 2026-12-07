import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import LoadError from './LoadError'

describe('LoadError', () => {
  it('annonce l’erreur et propose de réessayer, avec un contact côté client (UX-20)', async () => {
    let release: () => void = () => undefined
    const onRetry = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          release = resolve
        }),
    )
    render(<LoadError message="Vos documents n’ont pas pu être chargés." onRetry={onRetry} showContact />)

    expect(screen.getByRole('alert')).toHaveTextContent('Vos documents n’ont pas pu être chargés.')
    expect(screen.getByText(/contact@venio\.fr/)).toBeInTheDocument()
    const retry = screen.getByRole('button', { name: 'Réessayer' })
    fireEvent.click(retry)
    expect(onRetry).toHaveBeenCalledTimes(1)
    expect(retry).toBeDisabled()
    release()
    await waitFor(() => expect(retry).toBeEnabled())
  })
})
