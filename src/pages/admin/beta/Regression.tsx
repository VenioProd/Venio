import { useState, useEffect, useMemo } from 'react'
import { apiFetch } from '../../../lib/api'
import { useI18n } from '../../../context/I18nContext'
import { formatDateTime } from '../../../i18n/format'
import type { BetaCampaign, BetaScenario } from '../../../services/beta'
import { SCENARIO_STATUS_LABEL_KEY } from './helpers'
import { type ChangeSource, type Deployment, groupReleases, suggest } from './releaseSuggestions'
import './Regression.css'

type Props = { campaign: BetaCampaign; scenarios: BetaScenario[] }

export default function Regression({ campaign, scenarios }: Props) {
  const project = typeof campaign.devProject === 'string' ? campaign.devProject : campaign.devProject._id
  return (
    <ReleasePicker
      key={campaign._id + ':' + project}
      project={project}
      scenarios={scenarios.filter((s) => s.campaign === campaign._id)}
    />
  )
}

function ReleasePicker({ project, scenarios }: { project: string; scenarios: BetaScenario[] }) {
  const { t } = useI18n()
  const [history, setHistory] = useState<{
    groups: Deployment[][]
    recentIssues: ChangeSource[]
    truncated: boolean
  } | null>()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [manual, setManual] = useState('')
  const [limit, setLimit] = useState(10)
  useEffect(() => {
    let active = true
    apiFetch<{ deployments: Deployment[]; recentIssues?: ChangeSource[]; truncated: boolean }>(
      `/api/admin/dev/projects/${encodeURIComponent(project)}/releases`,
    )
      .then(({ deployments, recentIssues = [], truncated }) => {
        if (active) setHistory({ groups: groupReleases(deployments), recentIssues, truncated })
      })
      .catch(() => {
        if (active) setHistory(null)
      })
    return () => {
      active = false
    }
  }, [project])
  const release = history?.groups[index]
  const matches = useMemo(() => {
    const sources = release ?? history?.recentIssues.filter((issue) => selected.includes(issue.identifier)) ?? []
    return suggest(scenarios, sources, manual)
  }, [scenarios, release, history, selected, manual])
  return (
    <section className="beta-regression">
      <h3>{t('beta.regression.title')}</h3>
      <p className="beta-muted">{t('beta.regression.hint')}</p>
      {history?.groups.length ? (
        <label>
          {t('beta.regression.release')}
          <select
            value={index}
            onChange={(event) => {
              setIndex(Number(event.target.value))
              setSelected([])
              setManual('')
              setLimit(10)
            }}
          >
            {history.groups.map(([event], i) => (
              <option key={event.id} value={i}>
                {[
                  formatDateTime(event.createdAt),
                  event.environment,
                  event.commit.slice(0, 8),
                  event.run && '#' + event.run,
                  event.identifier,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </option>
            ))}
            <option value={-1}>{t('beta.regression.manual')}</option>
          </select>
        </label>
      ) : (
        <p>
          {t(
            history === undefined
              ? 'beta.shared.loading'
              : history === null
                ? 'beta.regression.error'
                : 'beta.regression.none',
          )}
        </p>
      )}
      {!release && history?.recentIssues.length ? (
        <details>
          <summary>{t('beta.regression.tickets', { count: selected.length })}</summary>
          <p className="beta-muted">{t('beta.regression.ticketsHint')}</p>
          <div className="beta-regression-issues">
            {history.recentIssues.map((issue) => (
              <label key={issue.identifier}>
                <input
                  type="checkbox"
                  checked={selected.includes(issue.identifier)}
                  onChange={(e) => {
                    setSelected(
                      e.target.checked
                        ? [...selected, issue.identifier]
                        : selected.filter((id) => id !== issue.identifier),
                    )
                    setLimit(10)
                  }}
                />
                <span>
                  {issue.identifier} · {issue.title}
                </span>
              </label>
            ))}
          </div>
        </details>
      ) : null}
      {history?.truncated && <small>{t('beta.regression.truncated')}</small>}
      {release && (
        <details>
          <summary>{t('beta.regression.sources', { count: release.length })}</summary>
          <ul>
            {release.map((event) => (
              <li key={event.id}>{[event.identifier, event.title, ...event.features, ...event.labels].join(' · ')}</li>
            ))}
          </ul>
        </details>
      )}
      <label>
        {t('beta.regression.input')}
        <input
          type="text"
          maxLength={500}
          value={manual}
          onChange={(event) => {
            setManual(event.target.value)
            setLimit(10)
          }}
        />
      </label>
      <strong aria-live="polite">{t('beta.regression.count', { count: matches.length })}</strong>
      {!matches.length && (release || selected.length > 0 || manual.trim()) && <p>{t('beta.regression.empty')}</p>}
      <ol>
        {matches.slice(0, limit).map(({ scenario, reasons, strength }) => (
          <li key={scenario._id}>
            <strong>{scenario.identifier}</strong> {scenario.title}{' '}
            <span className="beta-chip">{t(SCENARIO_STATUS_LABEL_KEY[scenario.summaryStatus])}</span>
            <div className="beta-muted">
              {t(
                strength === 3
                  ? 'beta.regression.exact'
                  : strength === 2
                    ? 'beta.regression.issue'
                    : 'beta.regression.keyword',
              )}{' '}
              · {reasons.join(', ')}
            </div>
          </li>
        ))}
      </ol>
      {limit < matches.length && (
        <button className="beta-btn" type="button" onClick={() => setLimit(limit + 20)}>
          {t('beta.regression.more')}
        </button>
      )}
    </section>
  )
}
