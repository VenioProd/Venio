import { describe, expect, it, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { apiFetch } from '../../lib/api'
import { listClientFiles, uploadClientFiles } from '../../services/clientFiles'
import ClientMyFiles from './MyFiles'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn() }))
vi.mock('../../services/clientFiles')
vi.mock('../../context/ToastContext', () => ({ useToast: () => ({ showToast: vi.fn() }) }))

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(apiFetch).mockResolvedValue({ projects: [{ _id: 'p1', name: 'Boutique' }] })
  vi.mocked(listClientFiles).mockResolvedValue({ files: [] })
  vi.mocked(uploadClientFiles).mockResolvedValue({ files: [] })
})

async function renderFiles() {
  render(
    <MemoryRouter initialEntries={['/espace-client/fichiers?projectId=p1']}>
      <ClientMyFiles />
    </MemoryRouter>,
  )
  await screen.findByRole('option', { name: 'Boutique' })
  return screen.getByLabelText('Fichiers à déposer')
}
describe('Dépôt client', () => {
  it('présélectionne le projet puis vide la sélection après envoi', async () => {
    const input = await renderFiles()
    const brief = new File(['brief'], 'brief.txt', { type: 'text/plain' })
    expect(screen.getByLabelText('Projet')).toHaveValue('p1')
    fireEvent.change(input, { target: { files: [brief] } })
    const send = screen.getByRole('button', { name: 'Envoyer à Venio' })
    fireEvent.click(send)
    await waitFor(() => expect(listClientFiles).toHaveBeenCalledTimes(2))
    const form = vi.mocked(uploadClientFiles).mock.calls[0][0]
    expect(form.get('projectId')).toBe('p1')
    expect(form.get('files')).toBe(brief)
    expect(screen.queryByText(/brief.txt/)).toBeNull()
    expect(send).toBeDisabled()
  })
  it('bloque une sélection de plus de dix fichiers avant envoi', async () => {
    const input = await renderFiles()
    fireEvent.change(input, { target: { files: Array.from({ length: 11 }, (_, i) => new File(['test'], i + '.txt')) } })
    expect(screen.getByRole('alert')).toHaveTextContent('10 fichiers')
    expect(screen.getByRole('button', { name: 'Envoyer à Venio' })).toBeDisabled()
    expect(uploadClientFiles).not.toHaveBeenCalled()
  })
})
