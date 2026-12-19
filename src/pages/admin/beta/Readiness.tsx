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
  if (!values.length) return <div>{label} · 0</div>
  return (
    <details>
      <summary>
        {label} · {values.length}
      </summary>
      <p>{values.join(', ')}</p>
      {onInspect && (
        <button type="button" className="beta-btn" onClick={() => onInspect(label, values)}>
          {t('beta.recipe.view')}
        </button>
      )}
    </details>
  )
}

export default function Readiness({
  scenarios,
  runs,
  onInspect,
}: {
  onInspect?: Inspect
  scenarios: BetaScenario[]
  runs: BetaRun[]
}) {
  const { t } = useI18n()
  if (!scenarios.length) return <p className="beta-muted">{t('beta.ready.empty')}</p>
  const model = readinessModel(scenarios, runs)
  const metrics = {
    executed: model.executed,
    validated: model.validated,
    blocked: model.blockedOnly,
    remaining: scenarios.length - model.validated,
  }
  return (
    <section className="beta-ready">
      <h2>{t('beta.ready.title')}</h2>
      <dl>
        {(Object.keys(metrics) as Array<keyof typeof metrics>).map((key) => (
          <div key={key}>
            <dt>{t(`beta.ready.${key}`)}</dt>
            <dd>
              {metrics[key]} <small>/ {scenarios.length}</small>
            </dd>
          </div>
        ))}
      </dl>
      <p className="beta-muted">{t('beta.ready.definition')}</p>
      <div className="beta-ready-columns">
        <section>
          <h3>{t('beta.ready.risks')}</h3>
          <p className="beta-muted">{t('beta.ready.open')}</p>
          <References onInspect={onInspect} label={t('beta.ready.critical')} ids={model.critical} />
          <References onInspect={onInspect} label={t('beta.ready.major')} ids={model.major} />
          {(['KO', 'TO_RETEST', 'TO_OPTIMIZE', 'NOT_TESTED'] as const).map((status) => (
            <References
              onInspect={onInspect}
              key={status}
              label={t(SCENARIO_STATUS_LABEL_KEY[status])}
              ids={scenarios.filter((s) => s.summaryStatus === status).map((s) => s.identifier)}
            />
          ))}
        </section>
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
                      className="beta-btn"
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
                <td>{counts.total - counts.validated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
