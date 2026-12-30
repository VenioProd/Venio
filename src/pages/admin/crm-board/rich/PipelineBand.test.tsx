import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { I18nProvider } from '../../../../context/I18nContext'
import PipelineBand from './PipelineBand'

const props = {
  known: true,
  count: 0,
  open: 0,
  weighted: 0,
  idle: 0,
  late: 0,
  won: { count: 0, amount: 0, lost: 0 },
  stages: [],
  status: '',
  lateOnly: false,
  onStatus: vi.fn(),
  onLate: vi.fn(),
}

describe('PipelineBand', () => {
  it('n’annonce ni zéro ni « tout est à jour » tant que les totaux ne sont pas connus', () => {
    render(
      <I18nProvider>
        <PipelineBand {...props} known={false} />
      </I18nProvider>,
    )
    expect(screen.queryByText(/tout est à jour/)).toBeNull()
    expect(screen.queryAllByRole('button')).toEqual([])
  })

  it('filtre sur l’étape cliquée, puis retire le filtre au second clic', () => {
    const onStatus = vi.fn()
    const stages = [{ status: 'DEMO', count: 2, budget: 900 }]
    const { rerender } = render(
      <I18nProvider>
        <PipelineBand {...props} count={2} open={900} stages={stages} onStatus={onStatus} />
      </I18nProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: /Démo/ }))
    expect(onStatus).toHaveBeenLastCalledWith('DEMO')
    rerender(
      <I18nProvider>
        <PipelineBand {...props} count={2} open={900} stages={stages} onStatus={onStatus} status="DEMO" />
      </I18nProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: /Démo/, pressed: true }))
    expect(onStatus).toHaveBeenLastCalledWith('')
  })
})
