import { useI18n } from '../../../context/I18nContext'
import { formatMoney } from '../../../i18n/format'
import { type DraftLine, emptyLine, moveItem, parseNumber } from './types'

interface LinesEditorProps {
  lines: DraftLine[]
  readOnly: boolean
  onChange: (lines: DraftLine[]) => void
}

const smallButton = { padding: '6px 10px', fontSize: 13 }

const LinesEditor = ({ lines, readOnly, onChange }: LinesEditorProps) => {
  const { t } = useI18n()

  const update = (index: number, patch: Partial<DraftLine>) =>
    onChange(lines.map((line, i) => (i === index ? { ...line, ...patch } : line)))

  return (
    <section className="portal-card" style={{ marginTop: 24 }} aria-labelledby="quote-lines-heading">
      <h2 id="quote-lines-heading" style={{ marginTop: 0 }}>
        {t('quoteAdmin.lines.heading')}
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 0 }}>{t('quoteAdmin.lines.hint')}</p>

      {lines.length === 0 && <p style={{ color: 'var(--text-muted)' }}>{t('quoteAdmin.lines.empty')}</p>}

      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 16 }}>
        {lines.map((line, index) => {
          const number = index + 1
          const quantity = parseNumber(line.quantity)
          const unitPrice = parseNumber(line.unitPrice)
          const lineTotal =
            Number.isFinite(quantity) && Number.isFinite(unitPrice) ? Math.round(quantity * unitPrice * 100) / 100 : 0
          return (
            <li
              key={line.key}
              aria-label={t('quoteAdmin.lines.itemLabel', { number })}
              style={{ border: '1px solid var(--border-color)', borderRadius: 12, padding: 16 }}
            >
              <div className="portal-grid">
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.description', { number })}</span>
                  <input
                    className="portal-input"
                    value={line.description}
                    required
                    onChange={(event) => update(index, { description: event.target.value })}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.group', { number })}</span>
                  <input
                    className="portal-input"
                    value={line.group}
                    placeholder={t('quoteAdmin.lines.groupPlaceholder')}
                    onChange={(event) => update(index, { group: event.target.value })}
                  />
                </label>
              </div>
              <label style={{ display: 'grid', gap: 6, marginTop: 12 }}>
                <span>{t('quoteAdmin.lines.detail', { number })}</span>
                <textarea
                  className="portal-input"
                  rows={2}
                  value={line.detail}
                  onChange={(event) => update(index, { detail: event.target.value })}
                />
              </label>
              <div
                style={{
                  display: 'grid',
                  gap: 12,
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  marginTop: 12,
                }}
              >
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.quantity', { number })}</span>
                  <input
                    className="portal-input"
                    inputMode="decimal"
                    value={line.quantity}
                    onChange={(event) => update(index, { quantity: event.target.value })}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.unitPrice', { number })}</span>
                  <input
                    className="portal-input"
                    inputMode="decimal"
                    value={line.unitPrice}
                    onChange={(event) => update(index, { unitPrice: event.target.value })}
                  />
                </label>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.taxRate', { number })}</span>
                  <input
                    className="portal-input"
                    inputMode="decimal"
                    value={line.taxRate}
                    onChange={(event) => update(index, { taxRate: event.target.value })}
                  />
                </label>
                <div style={{ display: 'grid', gap: 6 }}>
                  <span>{t('quoteAdmin.lines.lineTotal')}</span>
                  <strong>{formatMoney(lineTotal)}</strong>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 12, alignItems: 'center' }}>
                <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <input
                    type="checkbox"
                    checked={line.isOptional}
                    onChange={(event) =>
                      update(index, {
                        isOptional: event.target.checked,
                        isSelectedByDefault: event.target.checked ? line.isSelectedByDefault : false,
                      })
                    }
                  />
                  {t('quoteAdmin.lines.optional', { number })}
                </label>
                {line.isOptional && (
                  <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                    <input
                      type="checkbox"
                      checked={line.isSelectedByDefault}
                      onChange={(event) => update(index, { isSelectedByDefault: event.target.checked })}
                    />
                    {t('quoteAdmin.lines.selectedByDefault', { number })}
                  </label>
                )}
                {!readOnly && (
                  <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      disabled={index === 0}
                      aria-label={t('quoteAdmin.lines.moveUp', { number })}
                      onClick={() => onChange(moveItem(lines, index, -1))}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      disabled={index === lines.length - 1}
                      aria-label={t('quoteAdmin.lines.moveDown', { number })}
                      onClick={() => onChange(moveItem(lines, index, 1))}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={smallButton}
                      onClick={() => onChange(lines.filter((_, i) => i !== index))}
                    >
                      {t('quoteAdmin.lines.remove', { number })}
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
          onClick={() => onChange([...lines, emptyLine()])}
        >
          {t('quoteAdmin.lines.add')}
        </button>
      )}
    </section>
  )
}

export default LinesEditor
