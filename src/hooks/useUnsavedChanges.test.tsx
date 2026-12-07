import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { Link, MemoryRouter, Route, RouterProvider, Routes, createMemoryRouter } from 'react-router-dom'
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

describe('useUnsavedChanges : bouton Retour du navigateur', () => {
  function setupDataRouter() {
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <>
              <Routes>
                <Route path="/liste" element={<h1>Liste</h1>} />
                <Route path="/formulaire" element={<Form />} />
                <Route path="/ailleurs" element={<h1>Autre page</h1>} />
              </Routes>
              <DialogHost />
            </>
          ),
        },
      ],
      { initialEntries: ['/liste', '/formulaire'], initialIndex: 1 },
    )
    render(<RouterProvider router={router} />)
    return router
  }

  it('laisse revenir en arrière quand rien n’est modifié', async () => {
    const router = setupDataRouter()
    await act(() => router.navigate(-1))
    expect(await screen.findByRole('heading', { name: 'Liste' })).toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('retient le retour arrière d’un formulaire modifié, puis le laisse partir après confirmation', async () => {
    const router = setupDataRouter()
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Projet' } })

    await act(() => router.navigate(-1))
    expect(await screen.findByRole('alertdialog', { name: 'Modifications non enregistrées' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Rester sur la page' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    expect(screen.getByLabelText('Nom')).toHaveValue('Projet')
    expect(router.state.location.pathname).toBe('/formulaire')

    await act(() => router.navigate(-1))
    fireEvent.click(await screen.findByRole('button', { name: 'Quitter sans enregistrer' }))
    expect(await screen.findByRole('heading', { name: 'Liste' })).toBeInTheDocument()
  })

  it('ne pose pas deux questions pour un lien interne déjà confirmé', async () => {
    setupDataRouter()
    fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Projet' } })
    fireEvent.click(screen.getByRole('link', { name: 'Ailleurs' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Quitter sans enregistrer' }))
    expect(await screen.findByRole('heading', { name: 'Autre page' })).toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })
})
