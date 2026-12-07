import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Modal from './Modal'
import ConfirmDialog from './ConfirmDialog'
import { alertDialog, confirmDialog, promptDialog, resetDialogs, DialogHost } from './dialogs'
import { useSecretCloseGuard } from './useSecretCloseGuard'

afterEach(() => {
  act(() => resetDialogs())
})

function Harness({ closeOnBackdrop = true }: { closeOnBackdrop?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Ouvrir
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Nouvelle mission"
        description="Décrivez la mission."
        closeOnBackdrop={closeOnBackdrop}
        footer={<button type="button">Créer</button>}
      >
        <label htmlFor="mission-name">Nom</label>
        <input id="mission-name" />
      </Modal>
    </>
  )
}

describe('Modal', () => {
  it('expose un dialogue modal nommé par son titre et décrit par son introduction', () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir' }))
    const dialog = screen.getByRole('dialog', { name: 'Nouvelle mission' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleDescription('Décrivez la mission.')
  })

  it('place le focus sur le premier champ, le piège, puis le rend au déclencheur', () => {
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Ouvrir' })
    trigger.focus()
    fireEvent.click(trigger)
    const input = screen.getByLabelText('Nom')
    expect(input).toHaveFocus()

    // Tab depuis le dernier élément revient au premier (bouton Fermer).
    const create = screen.getByRole('button', { name: 'Créer' })
    create.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('ne ferme au clic sur le fond que si le geste commence sur le fond', () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir' }))
    const dialog = screen.getByRole('dialog')
    const backdrop = dialog.parentElement as HTMLElement

    // Sélection commencée dans le champ, relâchée sur le fond : la modale reste.
    fireEvent.mouseDown(screen.getByLabelText('Nom'))
    fireEvent.click(backdrop)
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('peut interdire la fermeture au clic extérieur', () => {
    render(<Harness closeOnBackdrop={false} />)
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir' }))
    const backdrop = screen.getByRole('dialog').parentElement as HTMLElement
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('Échap ne ferme que la modale du dessus', async () => {
    const onOuterClose = vi.fn()
    render(
      <Modal open onClose={onOuterClose} title="Fiche">
        <p>Contenu</p>
      </Modal>,
    )
    render(<DialogHost />)
    let answer: Promise<boolean> | undefined
    act(() => {
      answer = confirmDialog({ title: 'Supprimer la fiche ?', confirmLabel: 'Supprimer la fiche', variant: 'danger' })
    })
    expect(await screen.findByRole('alertdialog', { name: 'Supprimer la fiche ?' })).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    await expect(answer).resolves.toBe(false)
    expect(onOuterClose).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog', { name: 'Fiche' })).toBeInTheDocument()
  })
})

describe('ConfirmDialog', () => {
  it('focalise Annuler et porte un libellé explicite pour une action destructive', () => {
    const onConfirm = vi.fn()
    render(
      <ConfirmDialog
        open
        title="Supprimer la mission ?"
        message="Les étapes et fichiers seront supprimés."
        confirmLabel="Supprimer la mission"
        variant="danger"
        onConfirm={onConfirm}
        onCancel={vi.fn()}
      />,
    )
    const dialog = screen.getByRole('alertdialog', { name: 'Supprimer la mission ?' })
    expect(dialog).toHaveAccessibleDescription('Les étapes et fichiers seront supprimés.')
    expect(screen.getByRole('button', { name: 'Annuler' })).toHaveFocus()
    const confirm = screen.getByRole('button', { name: 'Supprimer la mission' })
    expect(confirm).toHaveClass('confirm-modal__btn--danger')
    fireEvent.click(confirm)
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('bloque les boutons pendant l’envoi', () => {
    const onCancel = vi.fn()
    render(<ConfirmDialog open busy title="Envoyer" confirmLabel="Envoyer" onConfirm={vi.fn()} onCancel={onCancel} />)
    expect(screen.getByRole('button', { name: 'Envoyer' })).toBeDisabled()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onCancel).not.toHaveBeenCalled()
  })
})

describe('dialog service', () => {
  it('confirmDialog résout vrai à la confirmation', async () => {
    render(<DialogHost />)
    let answer: Promise<boolean> | undefined
    act(() => {
      answer = confirmDialog({ title: 'Archiver ?', confirmLabel: 'Archiver le scénario' })
    })
    fireEvent.click(await screen.findByRole('button', { name: 'Archiver le scénario' }))
    await expect(answer).resolves.toBe(true)
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  })

  it('alertDialog se ferme par OK', async () => {
    render(<DialogHost />)
    let done: Promise<void> | undefined
    act(() => {
      done = alertDialog('Envoi impossible.')
    })
    expect(await screen.findByRole('alertdialog')).toHaveAccessibleDescription('Envoi impossible.')
    fireEvent.click(screen.getByRole('button', { name: 'OK' }))
    await expect(done).resolves.toBeUndefined()
  })

  it('promptDialog valide la saisie et renvoie null à l’annulation', async () => {
    render(<DialogHost />)
    let value: Promise<string | null> | undefined
    act(() => {
      value = promptDialog({ title: 'Nom du modèle', label: 'Nom' })
    })
    const input = await screen.findByLabelText('Nom')
    expect(input).toHaveFocus()
    fireEvent.click(screen.getByRole('button', { name: 'Valider' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Champ requis')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    fireEvent.change(input, { target: { value: '  Recette  ' } })
    fireEvent.submit(input.closest('form')!)
    await expect(value).resolves.toBe('Recette')

    act(() => {
      value = promptDialog({ title: 'Code' })
    })
    await screen.findByRole('dialog', { name: 'Code' })
    fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))
    await expect(value).resolves.toBeNull()
  })
})

function SecretHarness({ onClose }: { onClose: () => void }) {
  const guard = useSecretCloseGuard(onClose)
  return (
    <Modal open onClose={() => void guard.requestClose()} title="Token créé" closeOnBackdrop={false}>
      <code>vno_pat_secret</code>
      <button type="button" onClick={guard.markSecured}>
        Copier
      </button>
    </Modal>
  )
}

describe('useSecretCloseGuard', () => {
  it('demande confirmation tant que le secret n’a pas été copié', async () => {
    const onClose = vi.fn()
    render(<DialogHost />)
    render(<SecretHarness onClose={onClose} />)

    fireEvent.keyDown(document, { key: 'Escape' })
    const warning = await screen.findByRole('alertdialog', { name: 'Secret non copié' })
    expect(warning).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Revenir au secret' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    expect(onClose).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Copier' }))
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
