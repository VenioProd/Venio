import React, { useState } from 'react'
import { useI18n } from '../../context/I18nContext'
import { formatDate } from '../../i18n/format'
import type { MessageKey } from '../../i18n'
import ItemCard from '../../components/ItemCard'
import { useConfirm } from '../../hooks/useConfirm'
import type { ClientProjectCapabilities, PhaseStatus, ProjectItem, ProjectPhase } from '../../types/project.types'

const PHASE_STATUS_LABEL_KEYS: Record<PhaseStatus, MessageKey> = {
  A_VENIR: 'client.phases.statusUpcoming',
  EN_COURS: 'client.phases.statusInProgress',
  EN_ATTENTE_VALIDATION: 'client.phases.statusAwaiting',
  TERMINEE: 'client.phases.statusDone',
}

const PHASE_STATUS_MODIFIERS: Record<PhaseStatus, string> = {
  A_VENIR: 'is-todo',
  EN_COURS: 'is-current',
  EN_ATTENTE_VALIDATION: 'is-waiting',
  TERMINEE: 'is-done',
}

const formatPhaseDate = (value: string): string => formatDate(value, { day: 'numeric', month: 'long', year: 'numeric' })

interface ClientProjectPhasesProps {
  phases: ProjectPhase[]
  capabilities: Pick<ClientProjectCapabilities, 'canApprovePhase' | 'canRequestRevision'>
  onDownloadItem: (itemId: string, fileName: string) => void
  onValidate: (phaseId: string, comment: string) => Promise<void>
  onRequestRevision: (phaseId: string, comment: string) => Promise<void>
}

const ClientProjectPhases: React.FC<ClientProjectPhasesProps> = ({
  phases,
  capabilities,
  onDownloadItem,
  onValidate,
  onRequestRevision,
}) => {
  const { t } = useI18n()
  const [comments, setComments] = useState<Record<string, string>>({})
  const [pendingPhaseId, setPendingPhaseId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Record<string, { error: boolean; message: string } | undefined>>({})
  const { canApprovePhase, canRequestRevision } = capabilities
  const { confirm, ConfirmDialog } = useConfirm()

  const setComment = (phaseId: string, value: string) => {
    setComments((prev) => ({ ...prev, [phaseId]: value }))
  }

  // Le backend reste seul juge du verrouillage ; cette lecture n'est qu'un
  // repère visuel calculé sur les étapes déjà chargées.
  const blockingPhaseFor = (phase: ProjectPhase): ProjectPhase | undefined =>
    phases.find(
      (candidate) =>
        candidate.order < phase.order && candidate.requiresClientValidation && !candidate.validation.validatedAt,
    )

  const submit = async (phaseId: string, action: 'validate' | 'revise') => {
    const comment = (comments[phaseId] || '').trim()
    if (action === 'revise' && !comment) return

    setPendingPhaseId(phaseId)
    setFeedback((previous) => ({ ...previous, [phaseId]: undefined }))
    try {
      await (action === 'validate' ? onValidate : onRequestRevision)(phaseId, comment)
      setComment(phaseId, '')
      const message = t(
        action === 'validate' ? 'client.project.actionPhaseValidated' : 'client.project.actionRevisionRequested',
      )
      setFeedback((previous) => ({ ...previous, [phaseId]: { error: false, message } }))
    } catch (error) {
      const fallback = t(action === 'validate' ? 'client.project.validateError' : 'client.project.revisionError')
      const message = (error instanceof Error && error.message) || fallback
      setFeedback((previous) => ({ ...previous, [phaseId]: { error: true, message } }))
    } finally {
      setPendingPhaseId(null)
    }
  }

  const handleValidate = async (phase: ProjectPhase) => {
    const confirmed = await confirm({
      title: t('client.phases.confirmTitle'),
      message: t('client.phases.confirmMessage', { title: phase.title }),
      confirmLabel: t('client.phases.confirmLabel'),
      variant: 'info',
    })
    if (confirmed) await submit(phase._id, 'validate')
  }

  if (phases.length === 0) {
    return (
      <div className="client-phases">
        <h2 className="client-progress-section-title">{t('client.phases.title')}</h2>
        <p className="client-phases-empty">{t('client.phases.empty')}</p>
      </div>
    )
  }

  return (
    <div className="client-phases">
      <h2 className="client-progress-section-title">{t('client.phases.title')}</h2>

      {phases.map((phase, index) => {
        const isWaiting = phase.status === 'EN_ATTENTE_VALIDATION'
        const blocking = phase.status === 'A_VENIR' ? blockingPhaseFor(phase) : undefined
        const openRevisions = phase.revisionRequests.filter((revision) => !revision.resolvedAt)
        const busy = pendingPhaseId === phase._id
        const comment = comments[phase._id] || ''
        const result = feedback[phase._id]

        return (
          <div key={phase._id} tabIndex={-1} id={`phase-${phase._id}`} className="client-phase-row">
            <div className="client-phase-marker">
              <span className={`client-phase-dot ${PHASE_STATUS_MODIFIERS[phase.status]}`} />
              {index < phases.length - 1 && <span className="client-phase-line" />}
            </div>

            <div className={`client-phase-body ${isWaiting ? 'client-phase-card' : ''}`}>
              <div className="client-phase-head">
                <span className="client-phase-title">
                  {index + 1} · {phase.title}
                </span>
                <span className={`client-phase-badge ${PHASE_STATUS_MODIFIERS[phase.status]}`}>
                  {t(
                    isWaiting && !canApprovePhase
                      ? 'client.phases.statusWaiting'
                      : PHASE_STATUS_LABEL_KEYS[phase.status],
                  )}
                </span>
                {phase.validation.validatedAt && (
                  <span className="client-phase-meta">
                    {t('client.phases.validatedBy', {
                      name: phase.validation.validatedByName,
                      date: formatPhaseDate(phase.validation.validatedAt),
                    })}
                  </span>
                )}
                {phase.dueAt && !phase.validation.validatedAt && (
                  <span className="client-phase-meta">
                    {t('client.phases.dueOn', { date: formatPhaseDate(phase.dueAt) })}
                  </span>
                )}
              </div>

              {phase.description && <p className="client-phase-description">{phase.description}</p>}

              {phase.validation.validatedAt && phase.validation.comment && (
                <p className="client-phase-description">« {phase.validation.comment} »</p>
              )}

              {blocking && (
                <span className="client-phase-locked">{t('client.phases.locked', { title: blocking.title })}</span>
              )}

              {isWaiting && phase.linkedItems.length > 0 && (
                <div className="client-phase-items">
                  {phase.linkedItems.map((item) => (
                    <ItemCard key={item._id} item={item as ProjectItem} onDownload={onDownloadItem} />
                  ))}
                </div>
              )}

              {isWaiting && (
                <div className="client-phase-actions" aria-busy={busy}>
                  {!canApprovePhase && <span className="client-phase-meta">{t('client.phases.awaitingOwner')}</span>}
                  {(canApprovePhase || canRequestRevision) && (
                    <>
                      <textarea
                        className="client-phase-comment"
                        placeholder={t('client.phases.commentPlaceholder')}
                        aria-label={t('client.phases.commentLabel', { title: phase.title })}
                        value={comment}
                        onChange={(event) => setComment(phase._id, event.target.value)}
                        disabled={busy}
                        rows={3}
                      />
                      <div className="client-phase-buttons">
                        {canApprovePhase && (
                          <button
                            type="button"
                            className="client-phase-button"
                            onClick={() => void handleValidate(phase)}
                            disabled={pendingPhaseId !== null}
                          >
                            {t('client.phases.approve')}
                          </button>
                        )}
                        {canRequestRevision && (
                          <button
                            type="button"
                            className="client-phase-button client-phase-button-ghost"
                            onClick={() => void submit(phase._id, 'revise')}
                            disabled={pendingPhaseId !== null || !comment.trim()}
                          >
                            {t('client.phases.requestChanges')}
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {result && (
                <p
                  role={result.error ? 'alert' : 'status'}
                  className={result.error ? 'client-phase-feedback-error' : 'client-phase-feedback-success'}
                >
                  {result.message}
                </p>
              )}

              {openRevisions.length > 0 && (
                <div className="client-phase-revisions">
                  {openRevisions.map((revision) => (
                    <div key={revision._id} className="client-phase-revision">
                      <span className="client-phase-meta">
                        {t('client.phases.changesRequested', {
                          name: revision.requestedByName,
                          date: formatPhaseDate(revision.createdAt),
                        })}
                      </span>
                      <p className="client-phase-description">{revision.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      })}

      {ConfirmDialog}
    </div>
  )
}

export default ClientProjectPhases
