import { ArrowRight, CircleCheck, ListChecks } from 'lucide-react'
import { formatNumber, formatPercent } from '../../../i18n/format'
import { featureOf } from '../../beta/recipe'
import { SCENARIO_STATUS_LABEL_KEY } from './helpers'
import type { BetaRun, BetaScenario } from '../../../services/beta'
import { useI18n } from '../../../context/I18nContext'
import { readinessModel } from './readinessModel'
import './Readiness.css'

type Inspect = (label: string, ids: string[]) => void
function References({ label, ids, onInspect }: { onInspect?: Inspect; label: string; ids: Iterable<string> }) {
  const { t } = useI18n()
  const values = Array.from(ids)

  if (!values.length) return null
  return (
    <div className="beta-reference">
      <details>
        <summary>
          {label} · {formatNumber(values.length)}
        </summary>
        <p>{values.join(', ')}</p>
      </details>
      {onInspect && (
        <button
          type="button"
          aria-label={t('beta.recipe.view') + ' · ' + label}
          onClick={() => onInspect(label, values)}
        >
          {t('beta.recipe.view')} <ArrowRight size={15} aria-hidden />
        </button>
      )}
    </div>
  )
}

export default function Readiness({
  scenarios,
  runs,
  onInspect,
  openFindings = 0,
  onFindings,
  onScenarios,
}: {
  onInspect?: Inspect
  openFindings?: number
  onFindings?: () => void
  onScenarios?: () => void
  scenarios: BetaScenario[]
  runs: BetaRun[]
}) {
  const { t } = useI18n()
  if (!scenarios.length)
    return (
      <div className="beta-empty">
        <p>{t('beta.ready.empty')}</p>
        {onScenarios && (
          <button className="beta-btn beta-btn-primary" type="button" onClick={onScenarios}>
            {t('beta.next.scenarios')}
          </button>
        )}
      </div>
    )
  const model = readinessModel(scenarios, runs)
  const remaining = model.remaining.length
  const metrics = {
    executed: model.executed,
    blocked: model.blockedOnly,
  }
  const priorities = [
    { label: t('beta.ready.critical'), ids: [...model.critical] },
    { label: t('beta.ready.major'), ids: [...model.major] },
  ].filter((group) => group.ids.length)
  const pending = new Set(model.remaining)
  const groups = (['BLOCKED', 'KO', 'TO_RETEST', 'TO_OPTIMIZE', 'NOT_TESTED', 'OK'] as const)
    .map((status) => ({
      label: status === 'OK' ? t('beta.ready.unconfirmed') : t(SCENARIO_STATUS_LABEL_KEY[status]),
      ids: scenarios.filter((s) => pending.has(s.identifier) && s.summaryStatus === status).map((s) => s.identifier),
    }))
    .filter((group) => group.ids.length)
  return (
    <section className="beta-ready">
      <div className="beta-progress">
        <div className="beta-progress-main">
          <h2>
            {remaining || openFindings ? <ListChecks size={20} aria-hidden /> : <CircleCheck size={20} aria-hidden />}
            {t('beta.ready.progress', {
              validated: formatNumber(model.validated),
              total: scenarios.length,
            })}
          </h2>
          <div className="beta-meter">
            <progress value={model.validated} max={scenarios.length} aria-label={t('beta.ready.validated')} />
            {formatPercent(Math.floor((1000 * model.validated) / scenarios.length) / 1000, {
              maximumFractionDigits: 1,
            })}
          </div>
        </div>
        <dl>
          {(Object.keys(metrics) as Array<keyof typeof metrics>).map((key) => (
            <div key={key}>
              <dt>{t(`beta.ready.${key}`)}</dt>
              <dd>{formatNumber(metrics[key])}</dd>
            </div>
          ))}
        </dl>
        <div className="beta-ready-actions">
          {openFindings > 0 && onFindings && (
            <button type="button" className="beta-btn beta-btn-primary" onClick={onFindings}>
              {t('beta.ready.triage', { count: openFindings })}
              <ArrowRight size={16} aria-hidden />
            </button>
          )}
          {remaining > 0 && onInspect ? (
            <button
              type="button"
              className={openFindings ? 'beta-btn' : 'beta-btn beta-btn-primary'}
              onClick={() => onInspect(t('beta.ready.remaining'), model.remaining)}
            >
              {t('beta.ready.viewRemaining', { count: remaining })} <ArrowRight size={16} aria-hidden />
            </button>
          ) : (
            onScenarios && (
              <button type="button" className="beta-btn" onClick={onScenarios}>
                {t('beta.recipe.view')} <ArrowRight size={16} aria-hidden />
              </button>
            )
          )}
        </div>
      </div>
      <details className="beta-instructions">
        <summary>{t('beta.ready.help')}</summary>
        <p className="beta-muted">{t('beta.ready.definition')}</p>
      </details>
      {(groups.length > 0 || priorities.length > 0 || model.causes.length > 0) && (
        <div className="beta-ready-columns">
          {groups.length > 0 && (
            <section>
              <h3>{t('beta.ready.risks')}</h3>
              {groups.map((group) => (
                <References key={group.label} onInspect={onInspect} {...group} />
              ))}
            </section>
          )}
          {priorities.length > 0 && (
            <section>
              <h3>{t('beta.ready.priorities')}</h3>
              <p className="beta-muted">{t('beta.ready.open')}</p>
              {priorities.map((group) => (
                <References key={group.label} onInspect={onInspect} {...group} />
              ))}
            </section>
          )}
          {model.causes.length > 0 && (
            <section>
              <h3>{t('beta.ready.causes')}</h3>
              <p className="beta-muted">{t('beta.ready.hint')}</p>
              {model.causes.map(([key, ids]) => (
                <References onInspect={onInspect} key={key} label={t(`beta.ready.${key}`)} ids={ids} />
              ))}
            </section>
          )}
        </div>
      )}
      <div className="beta-coverage-scroll">
        <table className="beta-coverage-table">
          <caption>{t('beta.ready.coverage')}</caption>
          <thead>
            <tr>
              {(['feature', 'total', 'executed', 'validated', 'blocked', 'remaining'] as const).map((key) => (
                <th key={key} scope="col">
                  {t(`beta.ready.${key}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {model.features.map(([name, counts]) => (
              <tr key={name}>
                <th scope="row">
                  {onInspect ? (
                    <button
                      type="button"
                      className="beta-feature-link"
                      onClick={() =>
                        onInspect(
                          name || t('beta.ready.unknown'),
                          scenarios.filter((s) => featureOf(s) === name).map((s) => s.identifier),
                        )
                      }
                    >
                      {name || t('beta.ready.unknown')}
                    </button>
                  ) : (
                    name || t('beta.ready.unknown')
                  )}
                </th>
                <td>{counts.total}</td>
                <td>{counts.executed}</td>
                <td>{counts.validated}</td>
                <td>{counts.blocked}</td>
                <td>
                  <strong>{counts.total - counts.validated}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
