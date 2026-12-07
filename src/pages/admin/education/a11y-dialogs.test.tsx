import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createStudent, listAssignments, searchEducation, updateAssignment } from '../../../services/education'
import { QuickAddStudent } from './student-parts'
import { AssignmentsTab } from './assignment-parts'
import { SearchModal } from './search-parts'

vi.mock('../../../services/education', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../services/education')>()),
  createStudent: vi.fn(),
  listAssignments: vi.fn(),
  updateAssignment: vi.fn(),
  searchEducation: vi.fn(),
}))

const mockedCreateStudent = vi.mocked(createStudent)
const mockedListAssignments = vi.mocked(listAssignments)
const mockedUpdateAssignment = vi.mocked(updateAssignment)
const mockedSearchEducation = vi.mocked(searchEducation)

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

function QuickAddHarness({ onSaved = () => {} }: { onSaved?: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Ajouter
      </button>
      {open && <QuickAddStudent classId="c1" onClose={() => setOpen(false)} onSaved={onSaved} />}
    </>
  )
}

describe('Formation — tiroirs migrés vers Drawer', () => {
  it('expose un dialogue nommé, aux champs étiquetés, fermé par Échap avec retour du focus', () => {
    render(<QuickAddHarness />)
    const trigger = screen.getByRole('button', { name: 'Ajouter' })
    trigger.focus()
    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog', { name: 'Nouvel étudiant' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByLabelText('Prénom')).toHaveFocus()
    expect(screen.getByLabelText('Nom')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fermer le formulaire étudiant' })).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('soumet le formulaire avec Entrée depuis un champ', async () => {
    mockedCreateStudent.mockResolvedValue({} as never)
    const onSaved = vi.fn()
    render(<QuickAddHarness onSaved={onSaved} />)
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))

    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Durand' } })
    fireEvent.submit(screen.getByLabelText('Nom').closest('form')!)

    await waitFor(() => expect(onSaved).toHaveBeenCalled())
    expect(mockedCreateStudent).toHaveBeenCalledWith({ classId: 'c1', firstName: '', lastName: 'Durand', email: '' })
  })
})

describe('Formation — kanban devoirs', () => {
  beforeEach(() => {
    mockedListAssignments.mockResolvedValue({
      assignments: [{ _id: 'a1', title: 'Dissertation', classId: 'c1', kind: 'DEVOIR', status: 'DRAFT' }],
    } as never)
    mockedUpdateAssignment.mockResolvedValue({} as never)
  })

  it('déplace une carte vers une autre colonne au clavier via le menu « Déplacer »', async () => {
    const onChanged = vi.fn()
    render(<AssignmentsTab classId="c1" onChanged={onChanged} />)

    const trigger = await screen.findByRole('button', { name: 'Déplacer « Dissertation »' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })

    const item = await screen.findByRole('menuitem', { name: 'Déplacer vers « Ouvert »' })
    await waitFor(() => expect(item).toHaveFocus())
    await act(async () => {
      fireEvent.click(item)
    })

    expect(mockedUpdateAssignment).toHaveBeenCalledWith('a1', { status: 'OUVERT' })
    await waitFor(() => expect(onChanged).toHaveBeenCalled())
  })
})

describe('Formation — recherche', () => {
  it('rend la recherche dans un dialogue nommé, fermé par Échap', async () => {
    mockedSearchEducation.mockResolvedValue({
      results: { classes: [], students: [], sessions: [], assignments: [], notes: [], documents: [] },
    } as never)
    const onClose = vi.fn()
    render(
      <SearchModal
        onClose={onClose}
        onPickClass={vi.fn()}
        onPickSession={vi.fn()}
        onPickAssignment={vi.fn()}
        onPickStudent={vi.fn()}
        onPickNote={vi.fn()}
      />,
    )
    const dialog = screen.getByRole('dialog', { name: 'Recherche dans la formation' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('searchbox')).toHaveFocus()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })
})
