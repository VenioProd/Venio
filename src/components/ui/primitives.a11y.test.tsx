import { act, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe } from '../../test/axe'
import FormField from '../FormField'
import CardMoveMenu from './CardMoveMenu'
import Drawer from './Drawer'
import MenuButton from './MenuButton'
import Modal from './Modal'

afterEach(() => {
  vi.useRealTimers()
})

function DrawerHarness() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Ouvrir la fiche
      </button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Fiche mission"
        footer={<button type="button">Enregistrer</button>}
      >
        <label htmlFor="drawer-name">Nom</label>
        <input id="drawer-name" />
      </Drawer>
    </>
  )
}

describe('Drawer', () => {
  it('a le même contrat que Modal : dialogue nommé, focus initial, Échap, focus rendu', async () => {
    render(<DrawerHarness />)
    const trigger = screen.getByRole('button', { name: 'Ouvrir la fiche' })
    trigger.focus()
    fireEvent.click(trigger)
    const dialog = screen.getByRole('dialog', { name: 'Fiche mission' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveClass('ui-drawer')
    expect(screen.getByLabelText('Nom')).toHaveFocus()
    expect(await axe(document.body)).toHaveNoViolations()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})

describe('Modal', () => {
  it('ne présente aucune violation axe une fois ouverte', async () => {
    render(
      <Modal open onClose={() => {}} title="Supprimer le lead" description="Cette action est définitive.">
        <FormField label="Motif" required>
          <input />
        </FormField>
      </Modal>,
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })
})

describe('MenuButton', () => {
  function renderMenu(onArchive = vi.fn(), onDelete = vi.fn()) {
    render(
      <MenuButton
        label="Actions du lead Acme"
        items={[
          { id: 'archive', label: 'Archiver', onSelect: onArchive },
          { id: 'delete', label: 'Supprimer', onSelect: onDelete, danger: true },
        ]}
      />,
    )
    return screen.getByRole('button', { name: 'Actions du lead Acme' })
  }

  it('s’ouvre à la flèche bas, se parcourt aux flèches et rend le focus à Échap', async () => {
    const trigger = renderMenu()
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const menu = screen.getByRole('menu', { name: 'Actions du lead Acme' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger).toHaveAttribute('aria-controls', menu.id)
    const [archive, remove] = screen.getAllByRole('menuitem')
    expect(archive).toHaveFocus()
    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(remove).toHaveFocus()
    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(archive).toHaveFocus()
    fireEvent.keyDown(menu, { key: 'End' })
    expect(remove).toHaveFocus()
    expect(await axe(document.body)).toHaveNoViolations()

    fireEvent.keyDown(menu, { key: 'Escape' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('flèche haut ouvre sur le dernier élément ; choisir ferme, agit et rend le focus', () => {
    const onDelete = vi.fn()
    const trigger = renderMenu(vi.fn(), onDelete)
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowUp' })
    const remove = screen.getByRole('menuitem', { name: 'Supprimer' })
    expect(remove).toHaveFocus()
    fireEvent.click(remove)
    expect(onDelete).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('Tab referme le menu', () => {
    const trigger = renderMenu()
    fireEvent.click(trigger)
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Tab' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})

describe('CardMoveMenu', () => {
  it('propose les autres colonnes, monter/descendre, et annonce le déplacement', async () => {
    vi.useFakeTimers()
    const onMove = vi.fn()
    const onMoveUp = vi.fn()
    render(
      <CardMoveMenu
        name="Refonte site"
        columns={[
          { id: 'todo', label: 'À faire' },
          { id: 'doing', label: 'En cours' },
          { id: 'done', label: 'Terminé' },
        ]}
        currentColumn="todo"
        onMove={onMove}
        onMoveUp={onMoveUp}
        index={2}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Déplacer « Refonte site »' }))
    const items = screen.getAllByRole('menuitem').map((item) => item.textContent)
    expect(items).toEqual(['Monter', 'Déplacer vers « En cours »', 'Déplacer vers « Terminé »'])

    fireEvent.click(screen.getByRole('menuitem', { name: 'Déplacer vers « Terminé »' }))
    expect(onMove).toHaveBeenCalledWith('done')
    act(() => {
      vi.advanceTimersByTime(50)
    })
    expect(document.querySelector('[data-announcer="polite"]')).toHaveTextContent(
      '« Refonte site » déplacé vers « Terminé ».',
    )
  })
})

describe('FormField', () => {
  it('relie libellé, aide et erreur au champ, sans id fourni', async () => {
    render(
      <FormField label="E-mail" hint="Adresse professionnelle" error="Adresse invalide" required autoComplete="email">
        <input type="email" />
      </FormField>,
    )
    const input = screen.getByLabelText(/^E-mail/)
    expect(input.id).not.toBe('')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-required', 'true')
    expect(input).toHaveAttribute('autocomplete', 'email')
    expect(input).toHaveAccessibleDescription('Adresse professionnelle Adresse invalide')
    expect(screen.getByRole('alert')).toHaveTextContent('Adresse invalide')
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('garde l’id et la description déjà portés par l’enfant', () => {
    render(
      <>
        <p id="pwd-rules">12 caractères minimum</p>
        <FormField label="Mot de passe">
          <input id="pwd" type="password" aria-describedby="pwd-rules" autoComplete="new-password" />
        </FormField>
      </>,
    )
    const input = screen.getByLabelText('Mot de passe')
    expect(input.id).toBe('pwd')
    expect(input).toHaveAccessibleDescription('12 caractères minimum')
    expect(input).toHaveAttribute('autocomplete', 'new-password')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('accepte une fonction qui reçoit les attributs à poser', () => {
    render(
      <FormField label="Société" error="Obligatoire">
        {(field) => (
          <div>
            <input {...field} />
          </div>
        )}
      </FormField>,
    )
    expect(screen.getByLabelText('Société')).toHaveAttribute('aria-invalid', 'true')
  })
})
