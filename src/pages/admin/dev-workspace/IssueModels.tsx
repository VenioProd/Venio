import './IssueModels.css'
import { useI18n } from '../../../context/I18nContext'
import {
  creatorLabel,
  issueRecommendation,
  DEV_AI_MODEL_LABEL,
  DEV_REASONING_EFFORT_LABEL,
  type DevCockpitIssueRef,
} from '../../../services/dev'

export default function IssueModels({
  issue,
  detail = false,
}: {
  issue: Pick<DevCockpitIssueRef, 'type' | 'priority' | 'status' | 'createdByModel' | 'executionProfile'>
  detail?: boolean
}) {
  const { t } = useI18n()
  const rec = issueRecommendation(issue)
  const creator = creatorLabel(issue.createdByModel) ?? t('devA.workspace.creatorModelUnset')
  const label =
    rec &&
    [DEV_AI_MODEL_LABEL[rec.recommendedModel], rec.reasoningEffort && DEV_REASONING_EFFORT_LABEL[rec.reasoningEffort]]
      .filter(Boolean)
      .join(' · ')
  const reason = rec?.reason === 'saved' ? null : rec ? t(`devA.model.${rec.reason}`) : null
  if (detail)
    return reason ? (
      <>
        <span className="dev-detail-meta-label">{t('devA.model.suggestion')}</span>
        <span className="dev-detail-meta-value">
          {label} · {reason}
        </span>
      </>
    ) : null
  return (
    <span className="dev-models">
      <span title={t('devA.workspace.creatorModelTitle', { model: creator })}>
        {t('devA.model.creator')} · {creator}
      </span>
      {rec && (
        <span title={reason ?? t('devA.detail.recommendedModel')}>
          {t(rec.reason === 'saved' ? 'devA.model.saved' : 'devA.model.suggestion')} · {label}
        </span>
      )}
    </span>
  )
}
