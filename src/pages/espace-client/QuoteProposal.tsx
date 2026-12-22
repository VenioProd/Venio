import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import { formatDate, formatMoney } from '../../i18n/format'
import { getProposal, saveAnswers, saveSelection, signProposal } from '../../services/quotes'
import type { QuoteProposal, QuoteTotals } from '../../types/quote.types'
import './ClientPortal.css'

type Step = 'cadrage' | 'options' | 'recapitulatif' | 'signature'

const STEPS: { key: Step; labelKey: MessageKey }[] = [
  { key: 'cadrage', labelKey: 'client.quote.stepScoping' },
  { key: 'options', labelKey: 'client.quote.stepOptions' },
  { key: 'recapitulatif', labelKey: 'client.quote.stepSummary' },
  { key: 'signature', labelKey: 'client.quote.stepSignature' },
]

const ClientQuoteProposal = () => {
  const { t } = useI18n()
  const { projectId = '', proposalId = '' } = useParams()
  const [proposal, setProposal] = useState<QuoteProposal | null>(null)
  const [totals, setTotals] = useState<QuoteTotals | null>(null)
  const [step, setStep] = useState<Step>('cadrage')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [signerName, setSignerName] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const pendingSave = useRef(Promise.resolve())
  const savedAnswers = useRef<Record<string, string>>({})
  const [signedNumber, setSignedNumber] = useState('')

  useEffect(() => {
    getProposal(projectId, proposalId)
      .then(({ proposal: loaded, totals: loadedTotals }) => {
        setProposal(loaded)
        setTotals(loadedTotals)
        savedAnswers.current = Object.fromEntries(loaded.answers.map((a) => [a.question, a.value]))
        setAnswers(savedAnswers.current)
      })
      .catch((err: Error) => setError(err.message || t('client.quote.unavailable')))
  }, [projectId, proposalId, t])

  const readOnly = proposal?.status !== 'SENT' || Boolean(signedNumber)
  const steps = readOnly ? STEPS.slice(0, -1) : STEPS
  const index = steps.findIndex((entry) => entry.key === step)

  const missingRequired = useMemo(() => {
    if (!proposal) return []
    return proposal.questions.filter((q) => q.required && !(answers[q._id] ?? '').trim())
  }, [proposal, answers])

  const persistAnswers = useCallback(async () => {
    if (!proposal || readOnly) return
    const payload = proposal.questions.map((q) => ({ question: q._id, value: answers[q._id] ?? '' }))
    // Sérialiser les sauvegardes au changement de champ et à la navigation.
    const save = pendingSave.current.then(async () => {
      if (payload.every((answer) => answer.value === (savedAnswers.current[answer.question] ?? ''))) return
      const result = await saveAnswers(projectId, proposalId, payload)
      savedAnswers.current = answers
      setProposal(result.proposal)
      setTotals(result.totals)
    })
    pendingSave.current = save.catch(() => undefined)
    return save
  }, [proposal, readOnly, answers, projectId, proposalId])

  const toggleOption = async (lineId: string) => {
    if (!proposal || readOnly) return
    const current = new Set(proposal.selectedOptionalLineIds)
    if (current.has(lineId)) current.delete(lineId)
    else current.add(lineId)
    setBusy(true)
    setError('')
    try {
      const result = await saveSelection(projectId, proposalId, [...current])
      setProposal(result.proposal)
      setTotals(result.totals)
      setConsent(false)
    } catch {
      setError(t('client.quote.saveError'))
    } finally {
      setBusy(false)
    }
  }

  const goTo = async (next: Step) => {
    setError('')
    if (next === 'signature' && missingRequired.length > 0) {
      setStep('cadrage')
      setError(t('client.quote.missingAnswers'))
      return
    }
    setBusy(true)
    try {
      if (step === 'cadrage' && !readOnly) await persistAnswers()
      setError('')
      setStep(next)
    } catch {
      setError(t('client.quote.saveError'))
    } finally {
      setBusy(false)
    }
  }

  const handleSign = async () => {
    if (busy || readOnly) return
    setBusy(true)
    setError('')
    try {
      const { billingDocument } = await signProposal(projectId, proposalId, signerName.trim())
      setSignedNumber(billingDocument.number)
      setStep('recapitulatif')
      const refreshed = await getProposal(projectId, proposalId).catch(() => null)
      if (!refreshed) return
      setProposal(refreshed.proposal)
      setTotals(refreshed.totals)
    } catch (err) {
      setError((err as Error).message || t('client.quote.signError'))
    } finally {
      setBusy(false)
    }
  }

  if (error && !proposal)
    return (
      <div className="portal-container">
        <p>{error}</p>
      </div>
    )
  if (!proposal)
    return (
      <div className="portal-container">
        <div className="portal-spinner" />
      </div>
    )

  return (
    <div className="portal-container client-quote">
      <Link to={`/espace-client/projets/${projectId}`} className="client-inline-link">
        ← {t('client.nav.backProject')}
      </Link>
      <header className="client-page-heading">
        <h1>{proposal.title}</h1>
        <strong data-testid="quote-total">
          {t('client.quote.total', { amount: totals ? formatMoney(totals.total) : '—' })}
        </strong>
      </header>
      {signedNumber && proposal.status !== 'SIGNED' && (
        <p role="status">{t('client.quote.quoteNumber', { number: signedNumber })}</p>
      )}

      {proposal.status === 'SIGNED' && (
        <p role="status">
          {t('client.quote.signedBy', {
            name: proposal.signature.signerName,
            date: proposal.signature.signedAt ? formatDate(proposal.signature.signedAt) : '',
          })}
          {signedNumber ? ` — ${t('client.quote.quoteNumber', { number: signedNumber })}` : ''}
        </p>
      )}
      {proposal.status === 'EXPIRED' && <p role="status">{t('client.quote.expired')}</p>}

      <nav className="client-choices">
        {steps.map((entry, i) => (
          <button
            disabled={busy}
            key={entry.key}
            type="button"
            onClick={() => goTo(entry.key)}
            aria-current={step === entry.key}
          >
            {i + 1} · {t(entry.labelKey)}
          </button>
        ))}
      </nav>

      {error && (
        <p role="alert" className="portal-form-error">
          {error}
        </p>
      )}

      {step === 'cadrage' && (
        <section>
          {proposal.intro && <p>{proposal.intro}</p>}
          {!proposal.questions.length && <p>{t('client.quote.noQuestions')}</p>}
          {proposal.questions.map((question) => (
            <label key={question._id} className="portal-list">
              {question.label}
              {question.required && ' *'}
              {question.help && <small>{question.help}</small>}
              <input
                aria-required={question.required}
                className="portal-input"
                value={answers[question._id] ?? ''}
                disabled={readOnly || busy}
                onChange={(e) => {
                  setConsent(false)
                  setAnswers((prev) => ({ ...prev, [question._id]: e.target.value }))
                }}
                onBlur={() => void persistAnswers().catch(() => setError(t('client.quote.saveError')))}
              />
            </label>
          ))}
          {missingRequired.length > 0 && <p>{t('client.quote.remainingAnswers', { count: missingRequired.length })}</p>}
        </section>
      )}

      {step === 'options' && (
        <section>
          {proposal.lines.map((line) => (
            <div key={line._id}>
              {line.isOptional ? (
                <label>
                  <input
                    type="checkbox"
                    disabled={readOnly || busy}
                    checked={proposal.selectedOptionalLineIds.includes(line._id)}
                    onChange={() => toggleOption(line._id)}
                  />
                  {t('client.quote.optionLine', { description: line.description, price: formatMoney(line.unitPrice) })}
                </label>
              ) : (
                <p>
                  {t('client.quote.includedLine', {
                    description: line.description,
                    price: formatMoney(line.unitPrice),
                  })}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {step === 'recapitulatif' && (
        <section>
          <h2>{t('client.quote.summary')}</h2>
          {proposal.lines
            .filter((line) => !line.isOptional || proposal.selectedOptionalLineIds.includes(line._id))
            .map((line) => (
              <p key={line._id}>
                {line.description} · {line.quantity} × {formatMoney(line.unitPrice)}
              </p>
            ))}
          {proposal.specification.content && <pre>{proposal.specification.content}</pre>}
        </section>
      )}

      {step === 'signature' && !readOnly && (
        <section>
          <label>
            {t('client.quote.signerName')}
            <input
              className="portal-input"
              disabled={busy}
              value={signerName}
              onChange={(e) => setSignerName(e.target.value)}
            />
          </label>
          <label>
            <input type="checkbox" disabled={busy} checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            {t('client.quote.consent')}
          </label>
          <button
            className="portal-button"
            type="button"
            disabled={busy || !consent || signerName.trim().length < 2}
            onClick={handleSign}
          >
            {t('client.quote.sign')}
          </button>
        </section>
      )}

      <div className="client-line client-quote-footer">
        {index > 0 && (
          <button
            className="portal-button secondary"
            type="button"
            disabled={busy}
            onClick={() => goTo(steps[index - 1].key)}
          >
            {t('common.previous')}
          </button>
        )}
        {index < steps.length - 1 && (
          <button className="portal-button" type="button" disabled={busy} onClick={() => goTo(steps[index + 1].key)}>
            {t('common.next')} →
          </button>
        )}
      </div>
    </div>
  )
}

export default ClientQuoteProposal
