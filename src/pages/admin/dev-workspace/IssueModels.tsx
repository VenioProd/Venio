import './IssueModels.css'
import { useI18n } from '../../../context/I18nContext'
import {
  creatorLabel,
  issueModelPair,
  MODEL_PROVIDERS,
  DEV_AI_MODEL_LABEL,
  DEV_REASONING_EFFORT_LABEL,
  type DevCockpitIssueRef,
} from '../../../services/dev'

export default function IssueModels({
  issue,
}: {
  issue: Pick<
    DevCockpitIssueRef,
    'type' | 'priority' | 'status' | 'createdByModel' | 'executionProfile' | 'modelRecommendations'
  > & { title?: string; labels?: string[]; description?: string }
}) {
  const { t } = useI18n()
  const creator = creatorLabel(issue.createdByModel) ?? t('devA.workspace.creatorModelUnset')
  const closed = ['DONE', 'CANCELLED', 'DUPLICATE'].includes(issue.status)
  const pair = issueModelPair(issue)
  return (
    <span className="dev-models">
      <span title={t('devA.workspace.creatorModelTitle', { model: creator })}>
        {t('devA.model.creator')} · {creator}
      </span>
      {MODEL_PROVIDERS.map((provider) => {
        const { recommendedModel, reasoningEffort } = pair[provider]
        const saved = !!issue.modelRecommendations || issue.executionProfile?.recommendedModel === recommendedModel
        if (closed && !saved) return null
        return (
          <span key={provider} title={provider === 'claude' ? 'Claude' : 'ChatGPT'}>
            {t(saved ? 'devA.model.saved' : 'devA.model.suggestion')} · {DEV_AI_MODEL_LABEL[recommendedModel]} ·{' '}
            {DEV_REASONING_EFFORT_LABEL[reasoningEffort]}
          </span>
        )
      })}
    </span>
  )
}
