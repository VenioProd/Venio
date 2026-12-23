import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiFetch } from '../../../lib/api'
import { PROSPECT_STAGES, type MessageItem, type Prospect } from '../../../services/prospecting'
import MessagesView from './MessagesView'
import NichesView from './NichesView'
import ProspectsView from './ProspectsView'

vi.mock('../../../lib/api', () => ({ apiFetch: vi.fn(), apiDownload: vi.fn() }))

const prospect = (id: string, extra: Partial<Prospect> = {}): Prospect => ({
  _id: id,
  niche: { _id: 'n1', name: 'Fleuristes' },
  company: `Boutique ${id}`,
  stage: 'ENRICHED',
  discardReason: '',
  activity: 'Fleuriste',
  address: '',
  postalCode: '',
  city: 'Nantes',
  googleRating: null,
  googleReviewCount: null,
  website: '',
  siteVerdict: 'NONE',
  siteScore: null,
  siteSummary: '',
  siteIssues: [],
  contactName: '',
  contactRole: '',
  email: '',
  phone: '',
  whatsapp: '',
  instagram: '',
  facebook: '',
  linkedin: '',
  contactFormUrl: '',
  preferredChannel: null,
  channelReason: '',
  hook: '',
  services: [],
  sources: [],
  notes: '',
  mockupUrl: null,
  mockupViews: 0,
  messages: [],
  contactCount: 0,
  lastContactAt: null,
  nextFollowUpAt: null,
  doNotContact: false,
  lead: null,
  ...extra,
})
const message = (id: string, channel: 'EMAIL' | 'WHATSAPP', company: string): MessageItem => ({
  prospect: `p-${id}`,
  company,
  city: 'Nantes',
  email: '',
  contactName: '',
  preferredChannel: channel,
  hasMockup: false,
  automated: channel === 'EMAIL',
  message: {
    _id: id,
    channel,
    kind: 'FIRST',
    subject: channel === 'EMAIL' ? 'Votre site' : '',
    body: `Texte ${id}`,
    status: 'DRAFT',
    error: '',
    sentAt: null,
    createdAt: '2026-12-23T09:00:00Z',
  },
})

let canSend: boolean
let messages: MessageItem[]
const calls = (method: string) =>
  vi
    .mocked(apiFetch)
    .mock.calls.filter(([, options]) => options?.method === method)
    .map(([path, options]) => [path, options?.body ? JSON.parse(String(options.body)) : undefined])

beforeEach(() => {
  canSend = true
  messages = [message('m1', 'EMAIL', 'Lavande'), message('m2', 'EMAIL', 'Pivoine'), message('m3', 'WHATSAPP', 'Tiges')]
  vi.mocked(apiFetch)
    .mockReset()
    .mockImplementation(async (path: string, options) => {
      const route = path.replace('/api/admin/prospecting', '')
      if (route === '/overview')
        return {
          stages: Object.fromEntries(PROSPECT_STAGES.map((stage) => [stage, 1])),
          niches: [
            {
              _id: 'n1',
              name: 'Fleuristes',
              area: 'Nantes',
              criteria: '',
              offer: '',
              targetCount: 25,
              total: 9,
              kept: 4,
            },
          ],
          settings: {
            senderName: 'Venio',
            signature: '',
            pitch: '',
            dailyEmailLimit: 30,
            followUpDays: 5,
            sendingPaused: false,
            workerName: '',
            workerSeenAt: null,
          },
          sentToday: 3,
          queued: 2,
          activeJobs: 0,
          followUpsDue: 1,
          canSend,
        }
      if (route.startsWith('/prospects?'))
        return { items: [prospect('A'), prospect('B')], total: 2, page: 1, pageSize: 50 }
      if (route === '/jobs' && options?.method === 'POST') return { id: 'j1', total: 1, skipped: 1 }
      if (route === '/jobs') return { items: [] }
      if (route.startsWith('/messages?')) return { items: messages }
      if (route === '/messages/approve')
        return { approved: 1, refused: [{ prospect: 'p-m2', message: 'm2', reason: 'NO_SOURCE' }] }
      if (route.endsWith('/manual')) return { text: 'Texte m3', link: 'https://wa.me/33612345678', channel: 'WHATSAPP' }
      return { ok: true, updated: 1 }
    })
})
const mount = (view: React.ReactNode, path = '/admin/crm/prospection') =>
  render(<MemoryRouter initialEntries={[path]}>{view}</MemoryRouter>)

describe('Prospects', () => {
  it('envoie la tranche cochée au Mac mini, en Haiku à effort élevé par défaut', async () => {
    mount(<ProspectsView />)
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Sélectionner Boutique A' }))
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer au Mac mini' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Mac mini jamais connecté')).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Lancer' }))
    await screen.findByText('Lot de 1 prospect envoyé au Mac mini.')
    expect(screen.getByText(/1 fiche laissée de côté/)).toBeInTheDocument()
    expect(calls('POST')).toEqual([
      [
        '/api/admin/prospecting/jobs',
        { type: 'SITE', engine: 'CLAUDE', model: 'haiku', effort: 'high', concurrency: 4, prospects: ['A'] },
      ],
    ])
    expect(screen.queryByRole('region')).toBeNull()
  })

  it('passe à ChatGPT avec son modèle, et ouvre la rédaction en un clic', async () => {
    mount(<ProspectsView />)
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Sélectionner les prospects de la page' }))
    fireEvent.click(screen.getByRole('button', { name: 'Rédiger les messages' }))
    fireEvent.change(screen.getByLabelText('Moteur'), { target: { value: 'CODEX' } })
    fireEvent.click(screen.getByRole('button', { name: 'Lancer' }))
    await waitFor(() => expect(calls('POST')).toHaveLength(1))
    expect(calls('POST')[0]![1]).toMatchObject({
      type: 'DRAFT',
      engine: 'CODEX',
      model: 'gpt-6.2-sol',
      prospects: ['A', 'B'],
    })
  })

  it('filtre par étape et par avis côté serveur', async () => {
    mount(<ProspectsView />, '/admin/crm/prospection?niche=n1')
    fireEvent.click(await screen.findByRole('button', { name: /^Contacté/ }))
    fireEvent.change(screen.getByLabelText('Avis sur le site'), { target: { value: 'POOR' } })
    await waitFor(() =>
      expect(apiFetch).toHaveBeenCalledWith(
        '/api/admin/prospecting/prospects?niche=n1&stage=CONTACTED&verdict=POOR&page=1&pageSize=50',
      ),
    )
  })
})

describe('Messages', () => {
  it('demande confirmation avant l’envoi en nombre, ne propose que les e-mails et explique les refus', async () => {
    mount(<MessagesView />)
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Sélectionner tous les e-mails' }))
    expect(screen.queryByRole('checkbox', { name: /Tiges/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Approuver et envoyer' }))
    expect(calls('POST')).toEqual([])
    const dialog = screen.getByRole('alertdialog', { name: 'Envoyer 2 e-mails de prospection ?' })
    fireEvent.click(within(dialog).getByRole('button', { name: 'Approuver et envoyer' }))
    expect(await screen.findByText('1 e-mail en file d’envoi.')).toBeInTheDocument()
    expect(screen.getByText('Pivoine : origine des données inconnue.')).toBeInTheDocument()
    expect(calls('POST')[0]![1]).toEqual({
      messages: [
        { prospect: 'p-m1', message: 'm1' },
        { prospect: 'p-m2', message: 'm2' },
      ],
    })
  })

  it('prépare un WhatsApp puis le note comme envoyé, sans l’envoyer', async () => {
    messages = [message('m3', 'WHATSAPP', 'Tiges')]
    mount(<MessagesView />)
    fireEvent.click(await screen.findByRole('button', { name: 'Préparer l’envoi' }))
    expect(await screen.findByRole('link', { name: 'Ouvrir WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/33612345678',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Marquer comme envoyé' }))
    await waitFor(() =>
      expect(calls('POST')).toEqual([['/api/admin/prospecting/prospects/p-m3/messages/m3/sent', undefined]]),
    )
  })

  it('ne propose aucune approbation à qui n’administre pas le CRM', async () => {
    canSend = false
    mount(<MessagesView />)
    await screen.findByText('Seul un administrateur du CRM peut approuver les envois.')
    expect(screen.queryByRole('checkbox')).toBeNull()
  })
})

describe('Niches', () => {
  it('lance une recherche enchaînée avec le nombre prévu pour la niche', async () => {
    mount(<NichesView />)
    fireEvent.click(await screen.findByRole('button', { name: 'Rechercher' }))
    fireEvent.click(screen.getByRole('button', { name: 'Lancer' }))
    await waitFor(() => expect(calls('POST')).toHaveLength(1))
    expect(calls('POST')[0]![1]).toMatchObject({ type: 'FIND', niche: 'n1', limit: 25, chain: true })
  })
})
