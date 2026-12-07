import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { usePendingSubmit } from './usePendingSubmit'

function Form({ handler }: { handler: (event: React.FormEvent<HTMLFormElement>) => Promise<void> }) {
  const { onSubmit, pending } = usePendingSubmit(handler)
  return (
    <form onSubmit={onSubmit}>
      <button type="submit" disabled={pending}>
        {pending ? 'Création…' : 'Créer'}
      </button>
    </form>
  )
}

describe('usePendingSubmit', () => {
  it('ignore un second envoi tant que le premier est en cours (UX-15)', async () => {
    let release: () => void = () => undefined
    const handler = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      return new Promise<void>((resolve) => {
        release = resolve
      })
    })
    render(<Form handler={handler} />)
    const form = screen.getByRole('button').closest('form')!
    fireEvent.submit(form)
    fireEvent.submit(form)
    expect(handler).toHaveBeenCalledTimes(1)
    expect(await screen.findByRole('button', { name: 'Création…' })).toBeDisabled()

    release()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Créer' })).toBeEnabled())
    fireEvent.submit(form)
    expect(handler).toHaveBeenCalledTimes(2)
  })
})
