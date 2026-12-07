import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import CommandPalette from './CommandPalette'

function Harness({ onToggleViewMode }: { onToggleViewMode: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Palette
      </button>
      {open && (
        <CommandPalette
          issues={[]}
          projects={[]}
          canCreate={false}
          onClose={() => setOpen(false)}
          onSelectIssue={vi.fn()}
          onNewIssue={vi.fn()}
          onOpenReviewQueue={vi.fn()}
          onToggleViewMode={onToggleViewMode}
          onShowToday={vi.fn()}
          onOpenCockpit={vi.fn()}
        />
      )}
    </>
  )
}

// jsdom n'implémente pas scrollIntoView.
Element.prototype.scrollIntoView = vi.fn()

describe('CommandPalette (accessibilité)', () => {
  it('dialogue modal avec recherche en combobox, flèches, Échap rend le focus', () => {
    const onToggleViewMode = vi.fn()
    render(<Harness onToggleViewMode={onToggleViewMode} />)
    const trigger = screen.getByRole('button', { name: 'Palette' })
    trigger.focus()
    fireEvent.click(trigger)

    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true')
    const combo = screen.getByRole('combobox')
    expect(combo).toHaveFocus()
    const options = screen.getAllByRole('option')
    expect(combo).toHaveAttribute('aria-activedescendant', options[0].id)
    expect(options[0]).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(combo, { key: 'ArrowDown' })
    expect(combo).toHaveAttribute('aria-activedescendant', options[1].id)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
