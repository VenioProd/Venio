import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { creatorLabel, issueRecommendation } from '../../../services/dev'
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
