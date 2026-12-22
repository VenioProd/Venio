import { expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createCampaign, type BetaCampaign } from '../../../services/beta'
import CampaignCreateModal from './CampaignCreateModal'

vi.mock('../../../services/dev', () => ({
  listDevProjects: async () => ({
    projects: [
      { _id: 'a', key: 'ARR', name: 'Arrow' },
      { _id: 'v', key: 'VNO', name: 'Venio' },
    ],
  }),
}))
vi.mock('../../../services/beta', () => ({ createCampaign: vi.fn() }))

it('reprend le projet filtré et convertit une échéance locale valide avant la création', async () => {
  const onCreated = vi.fn()
  vi.mocked(createCampaign).mockResolvedValueOnce({ campaign: { _id: 'c' } as BetaCampaign })
  render(<CampaignCreateModal initialProject="v" onClose={vi.fn()} onCreated={onCreated} />)
  await screen.findByText('VNO — Venio')
  expect(screen.getByRole('combobox')).toHaveValue('v')
  const submit = screen.getByRole('button', { name: 'Créer' })
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value: '  ' } })
  expect(submit).toBeDisabled()
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value: ' Parcours ' } })
  const end = screen.getByLabelText('Fin de campagne')
  fireEvent.change(end, { target: { value: '2020-01-01T10:00' } })
  fireEvent.click(submit)
  expect(screen.getByRole('alert')).toHaveTextContent('Choisissez une date future.')
  expect(createCampaign).not.toHaveBeenCalled()
  const date = '2099-12-01T13:30'
  fireEvent.change(end, { target: { value: date } })
  fireEvent.click(submit)
  await waitFor(() => expect(onCreated).toHaveBeenCalledWith({ _id: 'c' }))
  expect(createCampaign).toHaveBeenCalledWith(
    expect.objectContaining({ devProject: 'v', name: 'Parcours', endsAt: new Date(date).toISOString() }),
  )
})
