import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Bot, Download, Mail, SearchX } from 'lucide-react'
import { CrmEmpty, CrmPageHead, CrmStickyBar } from '../../../components/admin/crm-ui'
import { useI18n } from '../../../context/I18nContext'
import {
  PROSPECT_CHANNELS,
  PROSPECT_STAGES,
  prospecting,
  SELECTION_MAX,
  SITE_VERDICTS,
  type BulkAction,
  type JobType,
  type Prospect,
} from '../../../services/prospecting'
import LaunchJobDialog from './LaunchJobDialog'
import NoticeBanner from './NoticeBanner'
import ProspectDrawer from './ProspectDrawer'
import { ChannelChip, errorText, formatDate, StageChip, useOverview, VerdictChip, type Notice } from './shared'

const FILTERS = ['niche', 'stage', 'verdict', 'channel', 'due', 'q'] as const
const PAGE_SIZE = 50

/** Les adresses viennent du web : seul un lien http(s) devient cliquable. */
function siteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** Liste des prospects : filtres, tranche à envoyer au Mac mini, rédaction et tri manuel. */
export default function ProspectsView() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const { overview, reload: reloadOverview } = useOverview()
  const [data, setData] = useState<{ items: Prospect[]; total: number }>()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState<Notice | null>(null)
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set())
  const [jobType, setJobType] = useState<JobType | null>(null)
  const [opened, setOpened] = useState<string | null>(null)
  const [search, setSearch] = useState(params.get('q') ?? '')

  const page = Math.max(1, Number(params.get('page')) || 1)
  const query = new URLSearchParams()
  for (const key of FILTERS) {
    const value = params.get(key)
    if (value) query.set(key, value)
  }
  const filtered = query.size > 0
  const filterKey = query.toString()
  const listKey = `${filterKey}&page=${page}&pageSize=${PAGE_SIZE}`

  const load = useCallback(
    () =>
      prospecting.list(new URLSearchParams(listKey)).then(
        (result) => {
          setData(result)
          setError('')
        },
        (err) => setError(errorText(err)),
      ),
    [listKey],
  )
  useEffect(() => {
    void load()
  }, [load])

  const setFilter = useCallback(
    (changes: Record<string, string>) =>
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete('page')
          for (const [key, value] of Object.entries(changes)) {
            if (value) next.set(key, value)
            else next.delete(key)
          }
          return next
        },
        { replace: true },
      ),
    [setParams],
  )
  useEffect(() => {
    if (search.trim() === (params.get('q') ?? '')) return
    const timer = setTimeout(() => setFilter({ q: search.trim() }), 300)
    return () => clearTimeout(timer)
  }, [search, params, setFilter])

  const items = data?.items ?? []
  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE))
  const stage = params.get('stage') ?? ''
  const due = params.get('due') === '1'
  const allChecked = items.length > 0 && items.every((item) => selected.has(item._id))

  const refresh = () => {
    void load()
    void reloadOverview()
  }
  const toggle = (ids: string[], on: boolean) => {
    const next = new Set(selected)
    for (const id of ids) {
      if (on) next.add(id)
      else next.delete(id)
    }
    if (next.size > SELECTION_MAX) {
      setNotice({ tone: 'amber', title: t('prospecting.selectionMax', { max: SELECTION_MAX }) })
      return
    }
    setSelected(next)
  }
  const bulk = async (action: BulkAction) => {
    try {
      const { updated } = await prospecting.bulk([...selected], action)
      setNotice({ tone: 'green', title: t('prospecting.bulk.done', { count: updated }) })
      setSelected(new Set())
      refresh()
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
    }
  }
  const exportCsv = async () => {
    try {
      const { blob, filename } = await prospecting.exportCsv(new URLSearchParams(filterKey))
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename ?? 'prospects.csv'
      link.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setNotice({ tone: 'red', title: errorText(err) })
    }
  }

  const activeTotal = overview
    ? PROSPECT_STAGES.reduce((sum, key) => sum + (key === 'DISCARDED' ? 0 : overview.stages[key]), 0)
    : undefined

  return (
    <div className="prospecting-stack">
      <CrmPageHead
        title={t('prospecting.prospects.title')}
        lede={t('prospecting.prospects.lede')}
        actions={
          <button type="button" className="crm-ui-btn" onClick={() => void exportCsv()} disabled={!data?.total}>
            <Download aria-hidden="true" />
            {t('prospecting.export')}
          </button>
        }
      />
      <div className="prospecting-stages" role="group" aria-label={t('prospecting.stagesAria')}>
        <button type="button" aria-pressed={!stage && !due} onClick={() => setFilter({ stage: '', due: '' })}>
          {t('prospecting.stage.ALL')} <span>{activeTotal}</span>
        </button>
        {PROSPECT_STAGES.map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={stage === key && !due}
            onClick={() => setFilter({ stage: key, due: '' })}
          >
            {t(`prospecting.stage.${key}`)} <span>{overview?.stages[key]}</span>
          </button>
        ))}
      </div>
      <div className="prospecting-filters">
        <input
          type="search"
          aria-label={t('prospecting.filter.search')}
          placeholder={t('prospecting.filter.search')}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label={t('prospecting.filter.niche')}
          value={params.get('niche') ?? ''}
          onChange={(event) => setFilter({ niche: event.target.value })}
        >
          <option value="">{t('prospecting.filter.allNiches')}</option>
          {overview?.niches.map((niche) => (
            <option key={niche._id} value={niche._id}>
              {[niche.name, niche.area].filter(Boolean).join(', ')}
            </option>
          ))}
        </select>
        <select
          aria-label={t('prospecting.filter.verdict')}
          value={params.get('verdict') ?? ''}
          onChange={(event) => setFilter({ verdict: event.target.value })}
        >
          <option value="">{t('prospecting.filter.allVerdicts')}</option>
          {SITE_VERDICTS.map((key) => (
            <option key={key} value={key}>
              {t(`prospecting.verdict.${key}`)}
            </option>
          ))}
        </select>
        <select
          aria-label={t('prospecting.filter.channel')}
          value={params.get('channel') ?? ''}
          onChange={(event) => setFilter({ channel: event.target.value })}
        >
          <option value="">{t('prospecting.filter.allChannels')}</option>
          {PROSPECT_CHANNELS.map((key) => (
            <option key={key} value={key}>
              {t(`prospecting.channel.${key}`)}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={`crm-ui-btn${due ? ' crm-ui-btn--soft' : ''}`}
          aria-pressed={due}
          onClick={() => setFilter({ due: due ? '' : '1', stage: '' })}
        >
          {t('prospecting.filter.due', { count: overview?.followUpsDue ?? 0 })}
        </button>
      </div>
      <NoticeBanner notice={error ? { tone: 'red', title: error } : notice} />

      {!data && !error && <p role="status">{t('prospecting.loading')}</p>}
      {data && items.length === 0 && (
        <div className="crm-ui-card">
          <CrmEmpty
            icon={<SearchX size={22} />}
            title={t('prospecting.empty.title')}
            action={
              !filtered && (
                <Link className="crm-ui-btn crm-ui-btn--primary" to="/admin/crm/prospection/niches">
                  {t('prospecting.empty.action')}
                </Link>
              )
            }
          >
            {t(filtered ? 'prospecting.empty.filtered' : 'prospecting.empty.first')}
          </CrmEmpty>
        </div>
      )}
      {items.length > 0 && (
        <>
          <div className="crm-ui-card crm-ui-card--flush prospecting-table-wrap">
            <table className="prospecting-table">
              <thead>
                <tr>
                  <th scope="col">
                    <input
                      type="checkbox"
                      aria-label={t('prospecting.selectPage')}
                      checked={allChecked}
                      onChange={(event) =>
                        toggle(
                          items.map((item) => item._id),
                          event.target.checked,
                        )
                      }
                    />
                  </th>
                  <th scope="col">{t('prospecting.col.company')}</th>
                  <th scope="col">{t('prospecting.col.site')}</th>
                  <th scope="col">{t('prospecting.col.contact')}</th>
                  <th scope="col">{t('prospecting.col.channel')}</th>
                  <th scope="col">{t('prospecting.col.stage')}</th>
                  <th scope="col">{t('prospecting.col.mockup')}</th>
                  <th scope="col">{t('prospecting.col.followUp')}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id} data-selected={selected.has(item._id)}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={t('prospecting.selectOne', { company: item.company })}
                        checked={selected.has(item._id)}
                        onChange={(event) => toggle([item._id], event.target.checked)}
                      />
                    </td>
                    <td>
                      <button type="button" className="prospecting-name" onClick={() => setOpened(item._id)}>
                        {item.company}
                      </button>
                      <small>{[item.activity, item.city].filter(Boolean).join(' · ')}</small>
                    </td>
                    <td data-label={t('prospecting.col.site')}>
                      <VerdictChip verdict={item.siteVerdict} />
                      <small>
                        {item.website && (
                          <a href={item.website} target="_blank" rel="noopener noreferrer">
                            {siteLabel(item.website)}
                          </a>
                        )}
                        {item.siteScore !== null && ` ${t('prospecting.scoreOutOf', { score: item.siteScore })}`}
                      </small>
                    </td>
                    <td data-label={t('prospecting.col.contact')}>
                      {item.contactName || t('prospecting.none')}
                      <small>{item.contactRole || item.email || item.phone}</small>
                    </td>
                    <td data-label={t('prospecting.col.channel')} title={item.channelReason || undefined}>
                      {item.preferredChannel ? <ChannelChip channel={item.preferredChannel} /> : t('prospecting.none')}
                    </td>
                    <td data-label={t('prospecting.col.stage')}>
                      <StageChip stage={item.stage} />
                    </td>
                    <td data-label={t('prospecting.col.mockup')}>
                      {item.mockupUrl ? (
                        <>
                          <a href={`${item.mockupUrl}?apercu=1`} target="_blank" rel="noopener noreferrer">
                            {t('prospecting.mockup.open')}
                          </a>
                          {item.mockupViews > 0 && (
                            <small>{t('prospecting.mockup.views', { count: item.mockupViews })}</small>
                          )}
                        </>
                      ) : (
                        t('prospecting.none')
                      )}
                    </td>
                    <td data-label={t('prospecting.col.followUp')}>
                      {formatDate(item.nextFollowUpAt) || t('prospecting.none')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="prospecting-pager">
            <span>{t('prospecting.count', { count: data!.total })}</span>
            {pages > 1 && (
              <div>
                <button
                  type="button"
                  className="crm-ui-btn"
                  disabled={page <= 1}
                  onClick={() => setFilter({ page: String(page - 1) })}
                >
                  {t('prospecting.prev')}
                </button>
                {t('prospecting.page', { page, pages })}
                <button
                  type="button"
                  className="crm-ui-btn"
                  disabled={page >= pages}
                  onClick={() => setFilter({ page: String(page + 1) })}
                >
                  {t('prospecting.next')}
                </button>
              </div>
            )}
          </div>
        </>
      )}
      {selected.size > 0 && (
        <CrmStickyBar
          actions={
            <>
              <button
                type="button"
                className="crm-ui-btn crm-ui-btn--primary"
                onClick={() => setJobType(stage === 'FOUND' ? 'QUALIFY' : stage === 'QUALIFIED' ? 'ENRICH' : 'SITE')}
              >
                <Bot aria-hidden="true" />
                {t('prospecting.bulk.agents')}
              </button>
              <button type="button" className="crm-ui-btn crm-ui-btn--soft" onClick={() => setJobType('DRAFT')}>
                <Mail aria-hidden="true" />
                {t('prospecting.bulk.draft')}
              </button>
              <button type="button" className="crm-ui-btn" onClick={() => void bulk('replied')}>
                {t('prospecting.bulk.replied')}
              </button>
              <button
                type="button"
                className="crm-ui-btn"
                onClick={() => void bulk(stage === 'DISCARDED' ? 'restore' : 'discard')}
              >
                {t(stage === 'DISCARDED' ? 'prospecting.bulk.restore' : 'prospecting.bulk.discard')}
              </button>
              <button type="button" className="crm-ui-btn crm-ui-btn--ghost" onClick={() => setSelected(new Set())}>
                {t('prospecting.clear')}
              </button>
            </>
          }
        >
          {t('prospecting.selected', { count: selected.size })}
        </CrmStickyBar>
      )}
      {jobType && (
        <LaunchJobDialog
          target={{ prospects: [...selected] }}
          initialType={jobType}
          settings={overview?.settings}
          onClose={() => setJobType(null)}
          onLaunched={(result) => {
            setJobType(null)
            setSelected(new Set())
            setNotice(result)
            void reloadOverview()
          }}
        />
      )}
      {opened && (
        <ProspectDrawer
          id={opened}
          canDelete={overview?.canSend ?? false}
          onClose={() => setOpened(null)}
          onChanged={refresh}
        />
      )}
    </div>
  )
}
