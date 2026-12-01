import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import ReservedLeadView from './ReservedLeadView'
import type { Lead } from '../../../types/crm.types'

vi.mock('../../../lib/api', () => ({
  apiDownload: vi.fn(),
  apiFetch: vi.fn().mockResolvedValue({
    consent: { status: 'UNKNOWN', basis: 'LEGITIMATE_INTEREST' },
    doNotContact: false,
    doNotContactAt: null,
    doNotContactReason: '',
    anonymizedAt: null,
    suppressed: false,
    canAdminister: true,
  }),
}))

it('fiche réservée : interlocuteurs et droits RGPD, sans aucun champ modifiable', async () => {
  const lead = {
    _id: 'l1',
    company: 'Galerie',
    status: 'CONTACTED',
    contactName: 'Paul',
    contactEmail: 'paul@x.test',
    contacts: [{ _id: 'c1', name: 'Claire', role: '', email: 'claire@x.test', phone: '' }],
  } as Lead
  render(<ReservedLeadView lead={lead} onClose={() => undefined} onLeadChange={() => undefined} />)
  expect(screen.getByRole('status')).toHaveTextContent('lecture seule')
  expect(screen.getByText('Paul · paul@x.test')).toBeInTheDocument()
  expect(await screen.findByRole('button', { name: /Claire/ })).toBeInTheDocument()
  expect(screen.getByRole('checkbox')).toBeDisabled()
  expect(screen.queryByRole('combobox')).toBeNull()
})
