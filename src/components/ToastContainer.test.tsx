import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ToastContainer from './ToastContainer'
import { ToastProvider, useToast } from '../context/ToastContext'

function Trigger({ run }: { run: (api: ReturnType<typeof useToast>) => void }) {
  const api = useToast()
  return (
    <button type="button" onClick={() => run(api)}>
      Déclencher
    </button>
  )
}

function setup(run: (api: ReturnType<typeof useToast>) => void) {
  render(
    <ToastProvider>
      <Trigger run={run} />
      <ToastContainer />
    </ToastProvider>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Déclencher' }))
}

describe('ToastContainer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('annonce succès et erreurs dans des régions live distinctes et permanentes', () => {
    setup((api) => {
      api.showToast('Projet créé', 'success')
      api.showToast('Envoi impossible', 'error')
    })
    expect(screen.getByRole('status')).toHaveTextContent('Projet créé')
    expect(screen.getByRole('alert')).toHaveTextContent('Envoi impossible')
    expect(screen.getByRole('region', { name: 'Notifications' })).toBeInTheDocument()
  })

  it('toast « Annuler » : annule sans exécuter l’action différée', () => {
    const onUndo = vi.fn()
    const onExpire = vi.fn()
    setup((api) => api.showUndoToast('Message supprimé', onUndo, { onExpire }))
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(onUndo).toHaveBeenCalledTimes(1)
    expect(onExpire).not.toHaveBeenCalled()
    expect(screen.queryByText('Message supprimé')).not.toBeInTheDocument()
  })

  it('toast « Annuler » : exécute l’action à l’expiration, minuterie en pause au survol', () => {
    const onUndo = vi.fn()
    const onExpire = vi.fn()
    setup((api) => api.showUndoToast('Vue supprimée', onUndo, { onExpire, duration: 1000 }))
    const toast = screen.getByTestId('toast')
    fireEvent.mouseEnter(toast)
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onExpire).not.toHaveBeenCalled()
    fireEvent.mouseLeave(toast)
    act(() => {
      vi.advanceTimersByTime(1400)
    })
    expect(onExpire).toHaveBeenCalledTimes(1)
    expect(onUndo).not.toHaveBeenCalled()
  })
})
