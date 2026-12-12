import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import Roadmap from './Roadmap'
import ModelFields from './ModelFields'
import {
  createInitiative,
  patchInitiative,
  listDevProjects,
  listInitiatives,
  type DevProject,
  type Initiative,
} from '../../../services/dev'

vi.mock('../../../context/AuthContext', () => ({ useAuth: () => ({ user: { role: 'SUPER_ADMIN', permissions: [] } }) }))
vi.mock('../../../services/dev', async (original) => ({
  ...(await original<typeof import('../../../services/dev')>()),
  listDevProjects: vi.fn(),
  listInitiatives: vi.fn(),
  createInitiative: vi.fn(),
  patchInitiative: vi.fn(),
}))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

it('offers current models in issue details and clears incompatible effort', () => {
  const change = vi.fn()
  render(
    <ModelFields
      detail
      value={{ recommendedModel: 'GPT_6_3_ASTRA', reasoningEffort: 'PERSISTENT' }}
      onChange={change}
    />,
  )
  for (const name of [
    'Claude Fable 5.2',
    'Claude Opus 5.5',
    'Claude Sonnet 5.5',
    'Claude Haiku 5.5',
    'GPT-6.3 Astra',
    'GPT-6.2 Sol',
  ])
    expect(screen.getByRole('option', { name })).toBeTruthy()
  fireEvent.change(screen.getByLabelText('Modèle conseillé'), { target: { value: 'CLAUDE_OPUS_5_5' } })
  expect(change).toHaveBeenCalledWith({ recommendedModel: 'CLAUDE_OPUS_5_5', reasoningEffort: null })
})
it('creates and archives an initiative', async () => {
  const item: Initiative = {
    _id: 'i',
    title: 'Import CSV',
    description: '',
    project: 'p',
    horizon: 'NEXT',
    recommendedModel: 'GPT_6_2_SOL',
    reasoningEffort: 'ULTRA',
    archived: false,
  }
  vi.mocked(listDevProjects).mockResolvedValue({ projects: [{ _id: 'p', name: 'Arrow' } as DevProject] })
  vi.mocked(listInitiatives).mockResolvedValue({ items: [] })
  vi.mocked(createInitiative).mockResolvedValue(item)
  vi.mocked(patchInitiative).mockResolvedValue({ ...item, archived: true })
  render(<Roadmap />)
  fireEvent.click(await screen.findByText('Nouveau chantier'))
  for (const [name, value] of [
    ['Titre du chantier', item.title],
    ['Projet', 'p'],
    ['Horizon', 'NEXT'],
    ['Modèle conseillé', 'GPT_6_2_SOL'],
    ['Niveau de raisonnement', 'ULTRA'],
  ]) {
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  }
  expect(screen.queryByText('Persistant')).toBeNull()
  fireEvent.click(screen.getByText('Enregistrer'))
  await screen.findByText(item.title)
  expect(createInitiative).toHaveBeenCalledWith({
    title: item.title,
    description: '',
    project: 'p',
    horizon: 'NEXT',
    recommendedModel: 'GPT_6_2_SOL',
    reasoningEffort: 'ULTRA',
  })
  fireEvent.click(screen.getByText('Archiver'))
  await waitFor(() => expect(screen.queryByText(item.title)).toBeNull())
  fireEvent.click(screen.getByText('Archives'))
  expect(screen.getByText(item.title)).toBeTruthy()
})
