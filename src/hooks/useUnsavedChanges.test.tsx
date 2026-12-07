import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { useUnsavedChanges } from './useUnsavedChanges'
import { DialogHost, resetDialogs } from '../components/ui/dialogs'

afterEach(() => {
  act(() => resetDialogs())
})

function Form() {
  const [value, setValue] = useState('')
  useUnsavedChanges(value !== '')
  return (
    <>
      <label htmlFor="name">Nom</label>
      <input id="name" value={value} onChange={(event) => setValue(event.target.value)} />
      <Link to="/ailleurs">Ailleurs</Link>
    </>
  )
}

function setup() {
  render(
    <MemoryRouter initialEntries={['/formulaire']}>
      <Routes>
        <Route path="/formulaire" element={<Form />} />
        <Route path="/ailleurs" element={<h1>Autre page</h1>} />
      </Routes>
      <DialogHost />
    </MemoryRouter>,
  )
}

describe('useUnsavedChanges', () => {
  it('laisse passer la navigation quand rien n’est modifié', () => {
    setup()
    fireEvent.click(screen.getByRole('link', { name: 'Ailleurs' }))
    expect(screen.getByRole('heading', { name: 'Autre page' })).toBeInTheDocument()
  })

  it('demande confirmation avant de quitter un formulaire modifié', async () => {
    setup()
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Projet' } })

    fireEvent.click(screen.getByRole('link', { name: 'Ailleurs' }))
    expect(await screen.findByRole('alertdialog', { name: 'Modifications non enregistrées' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Rester sur la page' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    expect(screen.getByLabelText('Nom')).toHaveValue('Projet')

    fireEvent.click(screen.getByRole('link', { name: 'Ailleurs' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Quitter sans enregistrer' }))
    expect(await screen.findByRole('heading', { name: 'Autre page' })).toBeInTheDocument()
  })

  it('protège la fermeture de l’onglet', () => {
    setup()
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Projet' } })
    const event = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
  })
})
