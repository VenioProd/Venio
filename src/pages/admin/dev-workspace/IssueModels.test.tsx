import IssueModelFields from './IssueModelFields'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { it, expect, vi } from 'vitest'
import { creatorLabel, issueRecommendation, issueModelPair } from '../../../services/dev'
import IssueModels from './IssueModels'

const issue = { status: 'TODO', priority: 'MEDIUM', type: 'FEATURE' } as const
it('distingue le créateur déclaré du modèle conseillé et de son effort', () => {
  render(
    <IssueModels
      issue={{
        ...issue,
        createdByModel: 'openai/gpt-6.3-astra',
        executionProfile: { recommendedModel: 'CLAUDE_OPUS_5_5', reasoningEffort: 'HIGH' },
      }}
    />,
  )
  expect(screen.getByText(/Création · GPT-6.3 Astra/)).toBeInTheDocument()
  expect(screen.getByText(/Conseillé · Claude Opus 5.5 ·/)).toBeInTheDocument()
  expect(creatorLabel('CLAUDE_OPUS')).toBe('Claude Opus')
  expect(creatorLabel('claude-opus-5-5')).toBe('Claude Opus 5.5')
  expect(creatorLabel('custom')).toBe('custom')
})
it('suggère un modèle sur les tickets en attente sans attribuer leur création', () => {
  render(<IssueModels issue={issue} />)
  expect(screen.getByText(/Création · Non renseigné/)).toBeInTheDocument()
  expect(screen.getByText(/Suggestion · GPT-6.2 Sol/)).toBeInTheDocument()
  expect(issueRecommendation({ ...issue, type: 'SECURITY' })).toMatchObject({
    recommendedModel: 'GPT_6_3_ASTRA',
    reasoningEffort: 'HIGH',
  })
  expect(issueRecommendation({ ...issue, type: 'DOC' })?.recommendedModel).toBe('GPT_6_LUNA')
  expect(issueRecommendation({ ...issue, status: 'DONE' })).toBeNull()
})

it('recommande deux modèles à partir du sujet et des risques', () => {
  const mobile = issueModelPair({ ...issue, title: 'Écran mobile' })
  expect(mobile.chatgpt.recommendedModel).toBe('GPT_6_1_TERRA')
  expect(mobile.claude.recommendedModel).toBe('CLAUDE_SONNET_5_5')
  const risk = issueModelPair({ ...issue, labels: ['migration'], priority: 'HIGH' })
  expect(risk.claude).toEqual({ recommendedModel: 'CLAUDE_OPUS_5_5', reasoningEffort: 'XHIGH' })
  expect(risk.chatgpt).toEqual({ recommendedModel: 'GPT_6_3_ASTRA', reasoningEffort: 'HIGH' })
  render(<IssueModels issue={{ ...issue, modelRecommendations: risk }} />)
  expect(screen.getByText(/Conseillé · Claude Opus 5.5/)).toBeInTheDocument()
  expect(screen.getByText(/Conseillé · GPT-6.3 Astra/)).toBeInTheDocument()
})
it('isole les deux choix et leurs efforts, même en création rapide', () => {
  const change = vi.fn()
  const pair = issueModelPair({ ...issue, type: 'SECURITY' })
  pair.chatgpt.reasoningEffort = 'PERSISTENT'
  render(<IssueModelFields compact value={pair} onChange={change} />)
  const claude = screen.getByLabelText('Modèle conseillé · Claude')
  const gpt = screen.getByLabelText('Modèle conseillé · ChatGPT')
  expect(within(claude).queryByRole('option', { name: /GPT/ })).toBeNull()
  expect(within(gpt).queryByRole('option', { name: /Claude/ })).toBeNull()
  fireEvent.change(screen.getByLabelText('Raisonnement · Claude'), { target: { value: 'MEDIUM' } })
  expect(change).toHaveBeenLastCalledWith({ ...pair, claude: { ...pair.claude, reasoningEffort: 'MEDIUM' } })
  fireEvent.change(gpt, { target: { value: 'GPT_6_2_SOL' } })
  expect(change).toHaveBeenLastCalledWith({
    ...pair,
    chatgpt: { recommendedModel: 'GPT_6_2_SOL', reasoningEffort: 'MEDIUM' },
  })
})
