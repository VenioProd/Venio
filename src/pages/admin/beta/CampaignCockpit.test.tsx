import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

const auth = vi.hoisted(() => ({ user: { role: 'SUPER_ADMIN' } }))
vi.mock('../../../context/AuthContext', () => ({ useAuth: () => auth }))

const campaign = {
  _id: 'c1',
  devProject: { _id: 'p1', key: 'ARR', name: 'Arrow' },
  name: 'Passe de contrôle',
  description: '',
  targetUrl: null,
  status: 'RUNNING' as const,
  startsAt: null,
  endsAt: null,
  createdAt: '2026-09-04T10:00:00Z',
  updatedAt: '2026-09-04T10:00:00Z',
}

const emptyCoverage = {
  cells: {},
  testedCount: 0,
  expectedCount: 0,
  disputedScenarioIds: [],
  silentTesterIds: [],
}

const tester = {
  _id: 't1',
  campaign: 'c1',
  name: 'Raphael',
  email: 'raphael@venio.test',
  invitedAt: '2026-09-04T10:00:00Z',
  lastSeenAt: null,
  revokedAt: null,
  expiresAt: null,
  isTeamMember: true,
}

vi.mock('../../../services/beta', () => ({
  getCampaign: vi.fn(),
  listRuns: vi.fn().mockResolvedValue({ runs: [] }),
  updateCampaign: vi.fn(),
  campaignReportUrl: () => '/report',
  joinCampaignAsTester: vi.fn(),
  inviteTester: vi.fn(),
  revokeTester: vi.fn(),
  rotateTesterLink: vi.fn(),
  testerLinkUrl: (token: string) => `https://venio.paris/beta/${token}`,
  listTemplates: vi.fn().mockResolvedValue({ templates: [] }),
  createTemplate: vi.fn(),
  applyTemplate: vi.fn(),
  createScenario: vi.fn(),
  updateScenario: vi.fn(),
  archiveScenario: vi.fn(),
  listRunComments: vi.fn().mockResolvedValue({ comments: [] }),
  addRunComment: vi.fn(),
  promoteRun: vi.fn(),
  updateRunStatus: vi.fn(),
  runAttachmentUrl: () => '/shot',
}))

import { getCampaign, joinCampaignAsTester } from '../../../services/beta'
import CampaignCockpit from './CampaignCockpit'

beforeEach(() => {
  auth.user.role = 'SUPER_ADMIN'
  vi.clearAllMocks()
  vi.mocked(getCampaign).mockResolvedValue({
    campaign,
    scenarios: [],
    testers: [],
    coverage: emptyCoverage,
  })
  vi.mocked(joinCampaignAsTester).mockResolvedValue({ tester, token: 'a'.repeat(43) })
})

function renderCockpit() {
  return render(
    <MemoryRouter initialEntries={['/admin/beta/campaigns/c1']}>
      <Routes>
        <Route path="/admin/beta/campaigns/:campaignId" element={<CampaignCockpit />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('CampaignCockpit', () => {
  it('garde le lien affiche apres l inscription, alors que la campagne se recharge', async () => {
    renderCockpit()
    await waitFor(() => expect(screen.getByRole('button', { name: /Testeurs/ })).toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: /Testeurs/ }))

    // Au rechargement, la campagne renvoie le testeur fraîchement inscrit.
    vi.mocked(getCampaign).mockResolvedValue({
      campaign,
      scenarios: [],
      testers: [tester],
      coverage: emptyCoverage,
    })
    fireEvent.click(screen.getByRole('button', { name: /Je participe/ }))

    // Le secret n'est lisible qu'une fois : le perdre au rechargement obligerait
    // à en générer un autre sans que personne comprenne pourquoi.
    await waitFor(() => expect(screen.getByText(`https://venio.paris/beta/${'a'.repeat(43)}`)).toBeInTheDocument())
  })

  it('n affiche « Chargement » qu au premier affichage', async () => {
    renderCockpit()
    await waitFor(() => expect(screen.getByRole('button', { name: /Testeurs/ })).toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: /Testeurs/ }))
    fireEvent.click(screen.getByRole('button', { name: /Je participe/ }))
    // Pendant le rechargement, l'écran ne doit pas disparaître.
    expect(screen.queryByText(/Chargement/)).not.toBeInTheDocument()
  })
})

it('autorise un deuxième membre à participer', async () => {
  vi.mocked(getCampaign).mockResolvedValue({
    campaign,
    scenarios: [],
    testers: [{ ...tester, isCurrentUser: false }],
    coverage: emptyCoverage,
  })
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: /Testeurs/ }))
  expect(screen.getByRole('button', { name: /Je participe/ })).toBeEnabled()
})

it('demande une nouvelle échéance ou son retrait avant la réouverture', async () => {
  const { updateCampaign } = await import('../../../services/beta')
  vi.mocked(getCampaign).mockResolvedValue({
    campaign: { ...campaign, status: 'CLOSED', endsAt: '2020-01-01' },
    scenarios: [],
    testers: [],
    coverage: emptyCoverage,
  })
  vi.mocked(updateCampaign).mockResolvedValue({ campaign })
  renderCockpit()
  fireEvent.click(await screen.findByText('Prolonger et ouvrir'))
  expect(updateCampaign).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('Fin de campagne'), { target: { value: '2020-01-01T10:00' } })
  fireEvent.click(screen.getByText('Ouvrir aux testeurs'))
  expect(updateCampaign).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('Fin de campagne'), { target: { value: '' } })
  fireEvent.click(screen.getByText('Ouvrir aux testeurs'))
  await screen.findByText('Clore la campagne')
  expect(updateCampaign).toHaveBeenCalledWith('c1', { status: 'RUNNING', endsAt: null })
})

it('ouvre uniquement les démarches du groupe choisi puis permet de réinitialiser', async () => {
  const scenarios = ['CRM', 'RH'].map((feature, i) => ({
    _id: String(i),
    campaign: 'c1',
    identifier: 'D-' + i,
    title: '[' + feature + '] Essai',
    rank: i,
    number: i,
    steps: [],
    description: '',
    summaryStatus: 'NOT_TESTED' as const,
  }))
  vi.mocked(getCampaign).mockResolvedValue({ campaign, scenarios, testers: [], coverage: emptyCoverage })
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: 'RH' }))
  expect(await screen.findByText('[RH] Essai')).toBeInTheDocument()
  expect(screen.queryByText('[CRM] Essai')).toBeNull()
  fireEvent.click(screen.getByText('Réinitialiser'))
  expect(screen.getByText('[CRM] Essai')).toBeInTheDocument()
})

it('protège le brouillon en quittant la sélection du tableau de bord', async () => {
  const scenarios = [
    {
      _id: 'a',
      campaign: 'c1',
      identifier: 'D-1',
      title: '[RH] Essai',
      rank: 1,
      number: 1,
      steps: [],
      description: '',
      summaryStatus: 'OK' as const,
    },
  ]
  vi.mocked(getCampaign).mockResolvedValue({ campaign, scenarios, testers: [], coverage: emptyCoverage })
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: 'RH' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Modifier' }))
  fireEvent.change(screen.getByLabelText('Ce que le testeur doit faire'), { target: { value: 'En cours' } })
  fireEvent.click(screen.getByRole('button', { name: 'Testeurs' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Rester sur la page' }))
  expect(screen.getByDisplayValue('En cours')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Testeurs' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Quitter sans enregistrer' }))
  await waitFor(() => expect(screen.queryByDisplayValue('En cours')).toBeNull())
})

it('conserve la participation et le rapport en lecture seule, sans actions de gestion', async () => {
  auth.user.role = 'VIEWER'
  const { listTemplates } = await import('../../../services/beta')
  renderCockpit()
  await screen.findByRole('link', { name: 'Rapport' })
  expect(screen.queryByText('Clore la campagne')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Démarches' }))
  expect(screen.queryByText('Ajouter une démarche')).toBeNull()
  expect(listTemplates).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Testeurs' }))
  expect(screen.getByRole('button', { name: /Je participe/ })).toBeEnabled()
  expect(screen.queryByRole('textbox')).toBeNull()
})

it('annule une clôture sans modifier la campagne', async () => {
  const { updateCampaign } = await import('../../../services/beta')
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: 'Clore la campagne' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Annuler' }))
  expect(updateCampaign).not.toHaveBeenCalled()
})

it('passe du bilan aux retours ouverts et permet de retrouver les retours corrigés', async () => {
  const { listRuns } = await import('../../../services/beta')
  const scenarios = [
    {
      _id: 's',
      identifier: 'D-1',
      title: '[RH] Essai',
      campaign: 'c1',
      rank: 1,
      number: 1,
      description: '',
      steps: [],
      summaryStatus: 'KO' as const,
    },
  ]
  vi.mocked(getCampaign).mockResolvedValue({ campaign, scenarios, testers: [], coverage: emptyCoverage })
  vi.mocked(listRuns).mockResolvedValueOnce({
    runs: Array.from({ length: 27 }, (_, i) => ({
      _id: 'feedback-' + i,
      scenario: 's',
      status: i === 26 ? 'FIXED' : i === 0 ? 'ACKNOWLEDGED' : 'OPEN',
      verdict: 'BROKEN',
      title: 'Anomalie ' + i,
      body: 'Contact privé',
      campaign: campaign._id,
      tester: null,
      user: null,
      severity: 'MAJOR',
      reproducibility: null,
      failedStep: null,
      context: null,
      confirmationCount: 0,
      devIssue: null,
      createdAt: campaign.createdAt,
      updatedAt: campaign.updatedAt,
      attachments: [],
    })),
  })
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: 'Examiner 26 retours' }))
  expect(screen.getAllByRole('listitem')).toHaveLength(25)
  expect(screen.queryByText('Contact privé')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Page suivante' }))
  expect(screen.getByText('Anomalie 25')).toBeInTheDocument()
  expect(screen.queryByText('Anomalie 26')).toBeNull()
  fireEvent.click(screen.getByText('Anomalie 25'))
  fireEvent.click(screen.getByText('Voir le fil'))
  fireEvent.change(await screen.findByRole('textbox'), { target: { value: 'Note en cours' } })
  fireEvent.click(screen.getByRole('button', { name: 'Page précédente' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Rester sur la page' }))
  expect(screen.getByDisplayValue('Note en cours')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /Tous les retours/ }))
  fireEvent.click(await screen.findByRole('button', { name: 'Quitter sans enregistrer' }))
  await waitFor(() => expect(screen.queryByDisplayValue('Note en cours')).toBeNull())
  fireEvent.click(screen.getByRole('button', { name: 'Page suivante' }))
  expect(screen.getByText('Anomalie 26')).toBeInTheDocument()
})

it('recherche un ticket dans les retours, croise verdict et gravité et conserve la réponse après un échec', async () => {
  const { listRuns, addRunComment } = await import('../../../services/beta')
  const base = {
    campaign: campaign._id,
    tester: null,
    user: null,
    body: '',
    status: 'OPEN' as const,
    attachments: [],
    confirmationCount: 0,
    createdAt: campaign.createdAt,
    updatedAt: campaign.updatedAt,
    context: null,
    failedStep: null,
    reproducibility: null,
  }
  vi.mocked(listRuns).mockResolvedValueOnce({
    runs: [
      {
        ...base,
        _id: 'a',
        title: 'Affichage',
        scenario: { _id: 's', identifier: 'BETA-10', title: 'Dépôt' },
        devIssue: { _id: 'i', identifier: 'VNO-99', title: 'Document', status: 'TODO' },
        severity: 'MAJOR',
        verdict: 'BROKEN',
      },
      { ...base, _id: 'b', title: 'Accès', scenario: 's', verdict: 'BLOCKED', severity: null, devIssue: null },
    ],
  })
  vi.mocked(addRunComment).mockRejectedValueOnce(new Error('Hors ligne'))
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: 'Retours 2' }))
  const search = screen.getByRole('searchbox')
  fireEvent.change(search, { target: { value: 'vno-99 depot' } })
  expect(screen.getByText('1 sur 2 retours')).toBeInTheDocument()
  expect(screen.queryByText('Accès')).toBeNull()
  fireEvent.change(screen.getByLabelText('Toutes les gravités'), { target: { value: 'MAJOR' } })
  fireEvent.change(screen.getByLabelText('Tous les verdicts'), { target: { value: 'BLOCKED' } })
  expect(screen.getByText('Aucun retour ne correspond à ces critères.')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Réinitialiser'))
  fireEvent.click(screen.getByText('Affichage'))
  fireEvent.click(screen.getByText('Voir le fil'))
  fireEvent.change(await screen.findByRole('textbox'), { target: { value: 'Réponse en cours' } })
  fireEvent.click(screen.getByText('Envoyer'))
  expect(await screen.findByRole('alert')).toHaveTextContent('Hors ligne')
  fireEvent.change(search, { target: { value: 'autre' } })
  fireEvent.click(await screen.findByRole('button', { name: 'Rester sur la page' }))
  expect(screen.getByDisplayValue('Réponse en cours')).toBeInTheDocument()
  expect(search).toHaveValue('')
})

it('conserve le lien de participation si le rechargement échoue puis réussit', async () => {
  renderCockpit()
  fireEvent.click(await screen.findByRole('button', { name: /Testeurs/ }))
  vi.mocked(getCampaign)
    .mockRejectedValueOnce(new Error('Hors ligne'))
    .mockResolvedValueOnce({
      campaign,
      scenarios: [],
      testers: [{ ...tester, isCurrentUser: true }],
      coverage: emptyCoverage,
    })
  fireEvent.click(screen.getByRole('button', { name: /Je participe/ }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Hors ligne')
  fireEvent.click(screen.getByRole('button', { name: 'Réessayer' }))
  expect(await screen.findByText(`https://venio.paris/beta/${'a'.repeat(43)}`)).toBeInTheDocument()
  expect(joinCampaignAsTester).toHaveBeenCalledOnce()
})
