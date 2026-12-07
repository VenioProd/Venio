import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import QuoteProposalList from '.'
import { listAdminProposals, listQuotableProjects } from '../../../services/adminQuoteProposals'

vi.mock('../../../services/adminQuoteProposals', () => ({
  listAdminProposals: vi.fn(),
  listQuotableProjects: vi.fn(),
}))

describe('liste des propositions de devis', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(listQuotableProjects).mockResolvedValue({ projects: [{ _id: 'p1', name: 'Site vitrine' }] })
  })

  it('filtre par projet et affiche le total de la sélection du client', async () => {
    vi.mocked(listAdminProposals).mockResolvedValue({
      proposals: [
        {
          _id: 'qp1',
          reference: 'DV-2026-004',
          project: 'p1',
          leadId: null,
          client: 'c1',
          createdBy: 'u1',
          title: 'Refonte',
          intro: '',
          status: 'SENT',
          expiresAt: null,
          questions: [],
          lines: [
            {
              _id: 'l1',
              description: 'Conception',
              detail: '',
              quantity: 1,
              unitPrice: 1000,
              taxRate: 20,
              isOptional: false,
              isSelectedByDefault: false,
              group: '',
              order: 0,
            },
            {
              _id: 'l2',
              description: 'Maintenance',
              detail: '',
              quantity: 1,
              unitPrice: 100,
              taxRate: 20,
              isOptional: true,
              isSelectedByDefault: false,
              group: '',
              order: 1,
            },
          ],
          selectedOptionalLineIds: ['l2'],
          createdAt: '2026-12-01T10:00:00.000Z',
          updatedAt: '2026-12-01T10:00:00.000Z',
        },
      ],
    })
    render(
      <MemoryRouter initialEntries={['/admin/propositions-devis?projet=p1']}>
        <QuoteProposalList />
      </MemoryRouter>,
    )

    expect(await screen.findByRole('link', { name: 'Refonte' })).toHaveAttribute(
      'href',
      '/admin/propositions-devis/qp1',
    )
    expect(listAdminProposals).toHaveBeenCalledWith({ project: 'p1' })
    expect(screen.getByText('Envoyée')).toBeInTheDocument()
    expect(screen.getByText(/1\s?320,00/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Nouvelle proposition de devis' })).toHaveAttribute(
      'href',
      '/admin/propositions-devis/nouvelle?projet=p1',
    )
    await waitFor(() => expect(screen.getAllByText('Site vitrine').length).toBeGreaterThan(0))
  })
})
