import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'
import AdminProjectDetail from './index'
import { apiFetch, apiUpload } from '../../../lib/api'
import { confirmDiscardChanges } from '../../../hooks/useUnsavedChanges'

const showToast = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/api', () => ({ apiFetch: vi.fn(), apiUpload: vi.fn() }))
vi.mock('../../../context/AuthContext', () => ({ useAuth: () => ({ user: { role: 'SUPER_ADMIN' } }) }))
vi.mock('../../../context/ToastContext', () => ({ useToast: () => ({ showToast }) }))
vi.mock('../../../hooks/useUnsavedChanges', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../hooks/useUnsavedChanges')>()),
  confirmDiscardChanges: vi.fn(),
}))

const path = '/api/admin/projects/p1'
const initial = { _id: 'p1', name: 'Projet initial', status: 'EN_COURS', updatedAt: '2026-12-01T10:00:00.000Z' }

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((done) => {
    resolve = done
  })
  return { promise, resolve }
}

function mount(tab: string) {
  render(
    <MemoryRouter initialEntries={['/admin/projets/p1?tab=' + tab]}>
      <Routes>
        <Route path="/admin/projets/:id" element={<AdminProjectDetail />} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(apiFetch).mockImplementation(async (url, options) => {
    if (url !== path) return {}
    if (options?.method === 'PATCH') {
      return { project: { ...initial, name: 'Nom enregistré', updatedAt: '2026-12-01T10:01:00.000Z' } }
    }
    return { project: initial }
  })
})

async function editName() {
  fireEvent.click(screen.getByRole('button', { name: 'Détails' }))
  const name = await screen.findByDisplayValue(initial.name)
  fireEvent.change(name, { target: { value: 'Nom saisi' } })
  return name
}

it('actualise le fil sans recharger un formulaire projet modifié pendant la publication', async () => {
  const originalFetch = vi.mocked(apiFetch).getMockImplementation()!
  const publication = deferred<{ update: { _id: string; title: string; createdAt: string } }>()
  vi.mocked(apiFetch).mockImplementation((url, options) =>
    url === path + '/updates' && options?.method === 'POST'
      ? (publication.promise as Promise<never>)
      : originalFetch(url, options),
  )
  mount('updates')
  const title = await screen.findByRole('textbox', { name: 'Titre de la mise à jour' })
  fireEvent.change(title, { target: { value: 'Actualité publiée' } })
  fireEvent.submit(title.closest('form')!)
  const name = await editName()
  await act(async () => {
    publication.resolve({ update: { _id: 'u1', title: 'Actualité publiée', createdAt: initial.updatedAt } })
  })
  expect(name).toHaveValue('Nom saisi')
  expect(vi.mocked(apiFetch).mock.calls.filter(([url]) => url === path)).toHaveLength(1)

  vi.mocked(confirmDiscardChanges).mockResolvedValueOnce(true)
  fireEvent.click(screen.getByRole('button', { name: 'Mises à jour' }))
  expect(await screen.findByText('Actualité publiée')).toBeInTheDocument()
})

it('actualise les documents sans recharger un formulaire projet modifié pendant le dépôt', async () => {
  const upload = deferred<{ document: { _id: string; originalName: string; type: string } }>()
  vi.mocked(apiUpload).mockReturnValue(upload.promise)
  mount('documents')
  const submit = await screen.findByRole('button', { name: /Téléverser/ })
  fireEvent.submit(submit.closest('form')!)
  const name = await editName()
  await act(async () => {
    upload.resolve({ document: { _id: 'd1', originalName: 'brief.pdf', type: 'FICHIER_PROJET' } })
  })
  expect(name).toHaveValue('Nom saisi')
  expect(vi.mocked(apiFetch).mock.calls.filter(([url]) => url === path)).toHaveLength(1)

  vi.mocked(confirmDiscardChanges).mockResolvedValueOnce(true)
  fireEvent.click(screen.getByRole('button', { name: /Documents/ }))
  expect(await screen.findByText('brief.pdf')).toBeInTheDocument()
})

it('protège la saisie tant que la version courante est modifiée et confirme l’enregistrement', async () => {
  mount('details')
  const name = await editName()
  const unload = new Event('beforeunload', { cancelable: true })
  window.dispatchEvent(unload)
  expect(unload.defaultPrevented).toBe(true)

  vi.mocked(confirmDiscardChanges).mockResolvedValueOnce(false)
  fireEvent.click(screen.getByRole('button', { name: 'Mises à jour' }))
  await waitFor(() => expect(confirmDiscardChanges).toHaveBeenCalledOnce())
  expect(name).toHaveValue('Nom saisi')

  fireEvent.click(screen.getByRole('button', { name: 'Enregistrer les modifications' }))
  await screen.findByDisplayValue('Nom enregistré')
  const save = vi.mocked(apiFetch).mock.calls.find(([url, opts]) => url === path && opts?.method === 'PATCH')
  expect(JSON.parse(String(save?.[1]?.body))).toMatchObject({ name: 'Nom saisi', updatedAt: initial.updatedAt })
  expect(showToast).toHaveBeenCalledWith(expect.any(String), 'success')
  const afterSave = new Event('beforeunload', { cancelable: true })
  window.dispatchEvent(afterSave)
  expect(afterSave.defaultPrevented).toBe(false)
})
