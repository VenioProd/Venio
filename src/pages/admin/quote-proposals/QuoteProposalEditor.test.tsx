import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import QuoteProposalEditor from './QuoteProposalEditor'
import {
  cancelAdminProposal,
  createAdminProposal,
  getAdminProposal,
  listActiveQuoteTemplates,
  listQuotableProjects,
  sendAdminProposal,
  updateAdminProposal,
} from '../../../services/adminQuoteProposals'
import type { AdminQuoteProposal } from '../../../types/adminQuoteProposal.types'

vi.mock('../../../services/adminQuoteProposals', () => ({
  listQuotableProjects: vi.fn(),
  listActiveQuoteTemplates: vi.fn(),
  getAdminProposal: vi.fn(),
  createAdminProposal: vi.fn(),
  createAdminProposalFromTemplate: vi.fn(),
  updateAdminProposal: vi.fn(),
  sendAdminProposal: vi.fn(),
  cancelAdminProposal: vi.fn(),
}))
vi.mock('../../../context/ToastContext', () => ({ useToast: () => ({ showToast: vi.fn() }) }))

const draft = (overrides: Partial<AdminQuoteProposal> = {}): AdminQuoteProposal => ({
  _id: 'qp1',
  reference: 'DV-2026-001',
  project: 'p1',
  leadId: null,
  client: 'c1',
  createdBy: 'u1',
  title: 'Refonte du site',
  intro: '',
  status: 'DRAFT',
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
  ],
  selectedOptionalLineIds: [],
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
  ...overrides,
})

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/admin/propositions-devis/nouvelle" element={<QuoteProposalEditor />} />
        <Route path="/admin/propositions-devis/:proposalId" element={<QuoteProposalEditor />} />
      </Routes>
    </MemoryRouter>,
  )

const change = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })

describe('éditeur de proposition de devis', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(listQuotableProjects).mockResolvedValue({ projects: [{ _id: 'p1', name: 'Site vitrine' }] })
    vi.mocked(listActiveQuoteTemplates).mockResolvedValue({ templates: [] })
  })

  it('affiche le formulaire de création, projet présélectionné depuis la fiche projet', async () => {
    renderAt('/admin/propositions-devis/nouvelle?projet=p1')

    expect(screen.getByRole('heading', { name: 'Nouvelle proposition de devis' })).toBeInTheDocument()
    await waitFor(() => expect(screen.getByLabelText('Projet')).toHaveValue('p1'))
    expect(screen.getByLabelText('Titre de la proposition')).toBeInTheDocument()
    expect(screen.getByLabelText('Désignation (ligne 1)')).toBeInTheDocument()
    // Sans modèle actif, le départ depuis un modèle n'est pas proposé.
    expect(screen.getByLabelText('Un modèle de devis')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Ajouter une question' })).toBeInTheDocument()
  })

  it('calcule le total HT / TTC en direct, options facultatives comprises si cochées par défaut', async () => {
    renderAt('/admin/propositions-devis/nouvelle?projet=p1')

    change('Quantité (ligne 1)', '2')
    change('Prix unitaire HT (ligne 1)', '100')
    expect(screen.getByTestId('quote-subtotal')).toHaveTextContent(/200,00/)
    expect(screen.getByTestId('quote-total')).toHaveTextContent(/240,00/)

    fireEvent.click(screen.getByRole('button', { name: 'Ajouter une ligne' }))
    change('Désignation (ligne 2)', 'Maintenance')
    change('Prix unitaire HT (ligne 2)', '50,5')
    fireEvent.click(screen.getByLabelText('Option facultative (ligne 2)'))
    // Option non cochée par défaut : hors total.
    expect(screen.getByTestId('quote-total')).toHaveTextContent(/240,00/)
    expect(screen.getByText(/Options non cochées par défaut/)).toHaveTextContent(/50,50/)

    fireEvent.click(screen.getByLabelText('Cochée par défaut (ligne 2)'))
    expect(screen.getByTestId('quote-subtotal')).toHaveTextContent(/250,50/)
    expect(screen.getByTestId('quote-total')).toHaveTextContent(/300,60/)
  })

  it('crée le brouillon avec le bon corps', async () => {
    vi.mocked(createAdminProposal).mockResolvedValue({ proposal: draft({ _id: 'qp-new' }) })
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft({ _id: 'qp-new' }) })
    renderAt('/admin/propositions-devis/nouvelle?projet=p1')

    change('Titre de la proposition', '  Refonte du site ')
    change('Date d’expiration', '2027-01-31')
    change('Désignation (ligne 1)', 'Conception')
    change('Prix unitaire HT (ligne 1)', '1000')
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter une question' }))
    change('Intitulé (question 1)', 'Quelle est votre échéance ?')
    fireEvent.click(screen.getByLabelText('Réponse obligatoire (question 1)'))
    fireEvent.click(screen.getByRole('button', { name: 'Créer le brouillon' }))

    await waitFor(() => expect(createAdminProposal).toHaveBeenCalledTimes(1))
    expect(createAdminProposal).toHaveBeenCalledWith({
      project: 'p1',
      title: 'Refonte du site',
      intro: '',
      expiresAt: new Date('2027-01-31T23:59:59').toISOString(),
      lines: [
        {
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
      ],
      questions: [
        { type: 'text', label: 'Quelle est votre échéance ?', help: '', options: [], required: true, order: 0 },
      ],
    })
    // Après création, on bascule sur l'édition du brouillon.
    await waitFor(() => expect(getAdminProposal).toHaveBeenCalledWith('qp-new'))
  })

  it('bloque une saisie incomplète sans appeler le serveur', async () => {
    renderAt('/admin/propositions-devis/nouvelle?projet=p1')
    change('Désignation (ligne 1)', 'Conception')
    change('Prix unitaire HT (ligne 1)', '100')
    fireEvent.click(screen.getByRole('button', { name: 'Créer le brouillon' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Le titre de la proposition est obligatoire.')
    expect(createAdminProposal).not.toHaveBeenCalled()
  })

  it('n’envoie qu’après confirmation', async () => {
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft() })
    vi.mocked(sendAdminProposal).mockResolvedValue({ proposal: draft({ status: 'SENT' }) })
    renderAt('/admin/propositions-devis/qp1')

    fireEvent.click(await screen.findByRole('button', { name: 'Envoyer au client' }))
    expect(await screen.findByText('Envoyer la proposition au client ?')).toBeInTheDocument()
    expect(sendAdminProposal).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Envoyer la proposition' }))
    await waitFor(() => expect(sendAdminProposal).toHaveBeenCalledWith('qp1'))
    // Rien à enregistrer : pas de PATCH superflu avant l'envoi.
    expect(updateAdminProposal).not.toHaveBeenCalled()
    expect(await screen.findByText(/Cette proposition n’est plus modifiable/)).toBeInTheDocument()
  })

  it('n’envoie rien si l’on renonce', async () => {
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft() })
    renderAt('/admin/propositions-devis/qp1')

    fireEvent.click(await screen.findByRole('button', { name: 'Envoyer au client' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Pas maintenant' }))
    await waitFor(() => expect(screen.queryByText('Envoyer la proposition au client ?')).not.toBeInTheDocument())
    expect(sendAdminProposal).not.toHaveBeenCalled()
  })

  it('enregistre les modifications d’un brouillon par PATCH', async () => {
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft() })
    vi.mocked(updateAdminProposal).mockResolvedValue({ proposal: draft({ title: 'Refonte v2' }) })
    renderAt('/admin/propositions-devis/qp1')

    const save = await screen.findByRole('button', { name: 'Enregistrer le brouillon' })
    expect(save).toBeDisabled()
    change('Titre de la proposition', 'Refonte v2')
    fireEvent.click(save)

    await waitFor(() => expect(updateAdminProposal).toHaveBeenCalledTimes(1))
    const [id, body] = vi.mocked(updateAdminProposal).mock.calls[0]!
    expect(id).toBe('qp1')
    expect(body).toMatchObject({ title: 'Refonte v2', lines: [{ _id: 'l1', description: 'Conception', order: 0 }] })
  })

  it('présente une proposition envoyée en lecture seule, annulable après confirmation', async () => {
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft({ status: 'SENT' }) })
    vi.mocked(cancelAdminProposal).mockResolvedValue({ proposal: draft({ status: 'CANCELLED' }) })
    renderAt('/admin/propositions-devis/qp1')

    expect(await screen.findByLabelText('Titre de la proposition')).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Enregistrer le brouillon' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Envoyer au client' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Ajouter une ligne' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Annuler la proposition' }))
    const dialogTitle = await screen.findByText('Annuler la proposition ?')
    expect(dialogTitle).toBeInTheDocument()
    expect(cancelAdminProposal).not.toHaveBeenCalled()
    const confirmButtons = screen.getAllByRole('button', { name: 'Annuler la proposition' })
    fireEvent.click(confirmButtons[confirmButtons.length - 1]!)
    await waitFor(() => expect(cancelAdminProposal).toHaveBeenCalledWith('qp1'))
  })

  it('ne propose pas d’éditer une proposition signée', async () => {
    vi.mocked(getAdminProposal).mockResolvedValue({ proposal: draft({ status: 'SIGNED' }) })
    renderAt('/admin/propositions-devis/qp1')

    expect(await screen.findByLabelText('Titre de la proposition')).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Annuler la proposition' })).not.toBeInTheDocument()
    expect(screen.getByText(/Statut : Signée/)).toBeInTheDocument()
  })
})
