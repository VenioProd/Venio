import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import MessageComposer from './MessageComposer'
import { resetDrafts } from './messageDrafts'
import { ToastProvider } from '../../../context/ToastContext'

vi.mock('../../../services/messaging', () => ({ uploadMessageAttachments: vi.fn() }))

function Composer({
  conversationId,
  onSend = vi.fn(async () => undefined),
}: {
  conversationId: string
  onSend?: (content: string) => Promise<void>
}) {
  return (
    <ToastProvider>
      <MessageComposer
        key={conversationId}
        conversationId={conversationId}
        users={[]}
        onSend={onSend}
        onUploaded={async () => undefined}
        onTyping={() => undefined}
      />
    </ToastProvider>
  )
}

function field() {
  return screen.getByRole('textbox') as HTMLTextAreaElement
}

describe('MessageComposer — brouillon par conversation (UX-09)', () => {
  beforeEach(() => {
    resetDrafts()
  })

  it('ne transporte pas le texte vers une autre conversation et le retrouve au retour', () => {
    const { rerender } = render(<Composer conversationId="alice" />)
    fireEvent.change(field(), { target: { value: 'Bonjour Alice' } })

    rerender(<Composer conversationId="bob" />)
    expect(field()).toHaveValue('')

    rerender(<Composer conversationId="alice" />)
    expect(field()).toHaveValue('Bonjour Alice')
  })

  it('efface le brouillon de la conversation une fois le message envoyé', async () => {
    const onSend = vi.fn(async () => undefined)
    const { rerender } = render(<Composer conversationId="alice" onSend={onSend} />)
    fireEvent.change(field(), { target: { value: 'À envoyer' } })
    fireEvent.keyDown(field(), { key: 'Enter' })
    await vi.waitFor(() => expect(onSend).toHaveBeenCalledWith('À envoyer'))
    // Changement de conversation pendant l'envoi : le brouillon envoyé ne revient pas.
    rerender(<Composer conversationId="bob" onSend={onSend} />)
    rerender(<Composer conversationId="alice" onSend={onSend} />)
    expect(field()).toHaveValue('')
  })
})
