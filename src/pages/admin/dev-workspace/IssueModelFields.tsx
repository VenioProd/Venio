import { Fragment } from 'react'
import { useI18n } from '../../../context/I18nContext'
import {
  MODEL_PROVIDERS,
  providerOf,
  DEV_AI_MODEL_LABEL,
  DEV_REASONING_EFFORT_LABEL,
  effortsFor,
  type DevAiModel,
  type DevReasoningEffort,
  type ModelRecommendations,
} from '../../../services/dev'

export default function IssueModelFields({
  value,
  onChange,
  disabled = false,
  compact = false,
}: {
  value: ModelRecommendations
  onChange: (next: ModelRecommendations) => void
  disabled?: boolean
  compact?: boolean
}) {
  const { t } = useI18n()
  return (
    <>
      {MODEL_PROVIDERS.map((provider) => {
        const label = provider === 'claude' ? 'Claude' : 'ChatGPT'
        const { recommendedModel, reasoningEffort } = value[provider]
        const modelLabel = t('devA.model.select', { provider: label })
        const effortLabel = t('devA.model.effort', { provider: label })
        const controls = (
          <span className="dev-provider-fields">
            <select
              aria-label={modelLabel}
              disabled={disabled}
              value={recommendedModel}
              onChange={(event) => {
                const model = event.target.value as DevAiModel
                onChange({
                  ...value,
                  [provider]: {
                    recommendedModel: model,
                    reasoningEffort: effortsFor(model).includes(reasoningEffort) ? reasoningEffort : 'MEDIUM',
                  },
                })
              }}
            >
              {(Object.keys(DEV_AI_MODEL_LABEL) as DevAiModel[])
                .filter((model) => providerOf(model) === provider)
                .map((model) => (
                  <option key={model} value={model}>
                    {DEV_AI_MODEL_LABEL[model]}
                  </option>
                ))}
            </select>
            <select
              aria-label={effortLabel}
              disabled={disabled}
              value={reasoningEffort}
              onChange={(event) =>
                onChange({
                  ...value,
                  [provider]: { recommendedModel, reasoningEffort: event.target.value as DevReasoningEffort },
                })
              }
            >
              {effortsFor(recommendedModel).map((e) => (
                <option key={e} value={e}>
                  {DEV_REASONING_EFFORT_LABEL[e]}
                </option>
              ))}
            </select>
          </span>
        )
        return compact ? (
          <span key={provider} className="dev-quick-provider">
            {label}
            {controls}
          </span>
        ) : (
          <Fragment key={provider}>
            <span className="dev-detail-meta-label">{label}</span>
            <span className="dev-detail-meta-value">{controls}</span>
          </Fragment>
        )
      })}
    </>
  )
}
