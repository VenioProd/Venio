import { useI18n } from '../../../context/I18nContext'
import type { QuoteQuestionType } from '../../../types/quote.types'
import { type DraftQuestion, emptyQuestion, hasOptions, moveItem, QUESTION_TYPES } from './types'

interface QuestionsEditorProps {
  questions: DraftQuestion[]
  readOnly: boolean
  onChange: (questions: DraftQuestion[]) => void
}

const smallButton = { padding: '6px 10px', fontSize: 13 }

const QuestionsEditor = ({ questions, readOnly, onChange }: QuestionsEditorProps) => {
  const { t } = useI18n()

  const update = (index: number, patch: Partial<DraftQuestion>) =>
    onChange(questions.map((question, i) => (i === index ? { ...question, ...patch } : question)))

  return (
    <section className="portal-card" style={{ marginTop: 24 }} aria-labelledby="quote-questions-heading">
      <h2 id="quote-questions-heading" style={{ marginTop: 0 }}>
        {t('quoteAdmin.questions.heading')}
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 0 }}>{t('quoteAdmin.questions.hint')}</p>

      {questions.length === 0 && <p style={{ color: 'var(--text-muted)' }}>{t('quoteAdmin.questions.empty')}</p>}

      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 16 }}>
        {questions.map((question, index) => {
          const number = index + 1
          return (
            <li
              key={question.key}
              aria-label={t('quoteAdmin.questions.itemLabel', { number })}
              style={{ border: '1px solid var(--border-color)', borderRadius: 12, padding: 16 }}
            >
              <div className="portal-grid">
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.questions.label', { number })}</span>
                  <input
                    className="portal-input"
                    value={question.label}
                    required
                    onChange={(event) => update(index, { label: event.target.value })}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.questions.type', { number })}</span>
                  <select
                    className="portal-input"
                    value={question.type}
                    onChange={(event) => update(index, { type: event.target.value as QuoteQuestionType })}
                  >
                    {QUESTION_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {t(type.labelKey)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label style={{ display: 'grid', gap: 6, marginTop: 12 }}>
                <span>{t('quoteAdmin.questions.help', { number })}</span>
                <input
                  className="portal-input"
                  value={question.help}
                  onChange={(event) => update(index, { help: event.target.value })}
                />
              </label>
              {hasOptions(question.type) && (
                <label style={{ display: 'grid', gap: 6, marginTop: 12 }}>
                  <span>{t('quoteAdmin.questions.options', { number })}</span>
                  <textarea
                    className="portal-input"
                    rows={3}
                    value={question.options}
                    placeholder={t('quoteAdmin.questions.optionsPlaceholder')}
                    onChange={(event) => update(index, { options: event.target.value })}
                  />
                </label>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 12, alignItems: 'center' }}>
                <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    checked={question.required}
                    onChange={(event) => update(index, { required: event.target.checked })}
                  />
                  {t('quoteAdmin.questions.required', { number })}
                </label>
                {!readOnly && (
                  <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      disabled={index === 0}
                      aria-label={t('quoteAdmin.questions.moveUp', { number })}
                      onClick={() => onChange(moveItem(questions, index, -1))}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      disabled={index === questions.length - 1}
                      aria-label={t('quoteAdmin.questions.moveDown', { number })}
                      onClick={() => onChange(moveItem(questions, index, 1))}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      onClick={() => onChange(questions.filter((_, i) => i !== index))}
                    >
                      {t('quoteAdmin.questions.remove', { number })}
                    </button>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {!readOnly && (
        <button
          type="button"
          className="portal-button secondary"
          style={{ marginTop: 16 }}
          onClick={() => onChange([...questions, emptyQuestion()])}
        >
          {t('quoteAdmin.questions.add')}
        </button>
      )}
    </section>
  )
}

export default QuestionsEditor
