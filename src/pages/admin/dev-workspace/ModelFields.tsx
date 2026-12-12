import { useI18n } from '../../../context/I18nContext'
import {
  DEV_AI_MODEL_LABEL,
  DEV_REASONING_EFFORT_LABEL,
  effortsFor,
  type DevAiModel,
  type DevReasoningEffort,
} from '../../../services/dev'

export type Recommendation = { recommendedModel: DevAiModel | null; reasoningEffort: DevReasoningEffort | null }

export default function ModelFields({
  value,
  onChange,
  disabled = false,
  detail = false,
  compact = false,
  onBlur,
}: {
  value: Recommendation
  onChange: (next: Recommendation) => void
  disabled?: boolean
  detail?: boolean
  compact?: boolean
  onBlur?: () => void
}) {
  const { t } = useI18n()
  const { recommendedModel, reasoningEffort } = value
  function field(label: string, selected: string | null, entries: string[][], change: (v: string) => void) {
    const select = (
      <select
        aria-label={label}
        disabled={disabled}
        value={selected ?? ''}
        onBlur={onBlur}
        onChange={(e) => change(e.target.value)}
      >
        <option value="">{compact ? label : t('devA.detail.autoUnset')}</option>
        {entries.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    )
    if (compact) return select
    return detail ? (
      <>
        <span className="dev-detail-meta-label">{label}</span>
        <span className="dev-detail-meta-value">{select}</span>
      </>
    ) : (
      <label className="ideas-fld">
        <span>{label}</span>
        {select}
      </label>
    )
  }
  return (
    <>
      {field(t('devA.detail.recommendedModel'), recommendedModel, Object.entries(DEV_AI_MODEL_LABEL), (v) => {
        const model = (v || null) as DevAiModel | null
        onChange({
          recommendedModel: model,
          reasoningEffort: reasoningEffort && effortsFor(model).includes(reasoningEffort) ? reasoningEffort : null,
        })
      })}
      {field(
        t(detail ? 'devA.detail.reasoning' : 'devA.plan.effort'),
        reasoningEffort,
        effortsFor(recommendedModel).map((key) => [key, DEV_REASONING_EFFORT_LABEL[key]]),
        (v) => onChange({ recommendedModel, reasoningEffort: (v || null) as DevReasoningEffort | null }),
      )}
    </>
  )
}
