import React, { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Download, Plus, Search, Users } from 'lucide-react'
import { listAdminClients } from '../../services/adminClients'
import { apiDownload } from '../../lib/api'
import { exportToCsv } from '../../lib/exportCsv'
import { SkeletonRow } from '../../components/Skeleton'
import type { Client } from '../../types/client.types'
import CustomSelect from '../../components/admin/CustomSelect'
import { CrmChip, CrmEmpty, CrmPageHead, type CrmTone } from '../../components/admin/crm-ui'
import { OwnerCell } from './crm-board/rich/chips'
import { useI18n } from '../../context/I18nContext'
import type { MessageKey } from '../../i18n'
import '../espace-client/ClientPortal.css'
import './AdminPortal.css'
import './crm-board/suivre.css'

const STATUS_OPTIONS: { value: string; labelKey: MessageKey }[] = [
  { value: '', labelKey: 'adminAccess.clients.allStatuses' },
  { value: 'PROSPECT', labelKey: 'adminAccess.clients.statusProspect' },
  { value: 'ACTIF', labelKey: 'adminAccess.clients.statusActive' },
  { value: 'EN_PAUSE', labelKey: 'adminAccess.clients.statusPaused' },
  { value: 'CLOS', labelKey: 'adminAccess.clients.statusClosed' },
  { value: 'ARCHIVE', labelKey: 'adminAccess.clients.statusArchived' },
]

const HEALTH_OPTIONS: { value: string; labelKey: MessageKey }[] = [
  { value: '', labelKey: 'adminAccess.clients.allHealth' },
  { value: 'BON', labelKey: 'adminAccess.clients.healthGood' },
  { value: 'ATTENTION', labelKey: 'adminAccess.clients.healthWarning' },
  { value: 'CRITIQUE', labelKey: 'adminAccess.clients.healthCritical' },
]

const SORT_OPTIONS: { value: string; labelKey: MessageKey }[] = [
  { value: 'updatedAt_desc', labelKey: 'adminAccess.clients.sortActivity' },
  { value: 'name_asc', labelKey: 'adminAccess.clients.sortName' },
  { value: 'status_asc', labelKey: 'adminAccess.clients.sortStatus' },
  { value: 'health_asc', labelKey: 'adminAccess.clients.sortHealth' },
]

const TABLE_COLUMN_KEYS: MessageKey[] = [
  'adminAccess.clients.colClient',
  'adminAccess.clients.colEmail',
  'adminAccess.clients.colStatus',
  'adminAccess.clients.colHealth',
  'adminAccess.clients.colService',
  'adminAccess.clients.colOwner',
]

const STATUS_TONES: Record<string, CrmTone> = {
  ACTIF: 'green',
  PROSPECT: 'blue',
  EN_PAUSE: 'amber',
  CLOS: 'grey',
  ARCHIVE: 'grey',
}

const HEALTH_TONES: Record<string, CrmTone> = {
  BON: 'green',
  ATTENTION: 'amber',
  CRITIQUE: 'red',
}

const TONE_COLORS: Record<CrmTone, string> = {
  green: 'var(--good)',
  blue: 'var(--primary-light)',
  amber: 'var(--warning)',
  orange: 'var(--serious)',
  red: 'var(--critical)',
  grey: 'var(--text-muted)',
}

const STATUS_LABEL_KEYS: Record<string, MessageKey> = {
  PROSPECT: 'adminAccess.clients.statusProspect',
  ACTIF: 'adminAccess.clients.statusActive',
  EN_PAUSE: 'adminAccess.clients.statusPaused',
  CLOS: 'adminAccess.clients.statusClosed',
  ARCHIVE: 'adminAccess.clients.statusArchived',
}

const HEALTH_LABEL_KEYS: Record<string, MessageKey> = {
  BON: 'adminAccess.clients.healthGoodCaps',
  ATTENTION: 'adminAccess.clients.healthWarningCaps',
  CRITIQUE: 'adminAccess.clients.healthCriticalCaps',
}

const HEALTH_DISPLAY_KEYS: Record<string, MessageKey> = {
  BON: 'adminAccess.clients.healthGood',
  ATTENTION: 'adminAccess.clients.healthWarning',
  CRITIQUE: 'adminAccess.clients.healthCritical',
}

interface ClientListResult {
  clients: Client[]
  meta: { page: number; totalPages: number; total: number }
}

const EMPTY_RESULT: ClientListResult = { clients: [], meta: { page: 1, totalPages: 1, total: 0 } }

const ClientAccountList = () => {
  const { t } = useI18n()
  const navigate = useNavigate()
  const statusLabel = (status: string | undefined) =>
    status && STATUS_LABEL_KEYS[status] ? t(STATUS_LABEL_KEYS[status]) : undefined
  const healthLabel = (health: string | undefined) =>
    health && HEALTH_LABEL_KEYS[health] ? t(HEALTH_LABEL_KEYS[health]) : health
  const healthDisplay = (health: string | undefined) =>
    health && HEALTH_DISPLAY_KEYS[health] ? t(HEALTH_DISPLAY_KEYS[health]) : undefined
  const statusOptions = useMemo(() => STATUS_OPTIONS.map((o) => ({ value: o.value, label: t(o.labelKey) })), [t])
  const healthOptions = useMemo(() => HEALTH_OPTIONS.map((o) => ({ value: o.value, label: t(o.labelKey) })), [t])
  const sortOptions = useMemo(() => SORT_OPTIONS.map((o) => ({ value: o.value, label: t(o.labelKey) })), [t])
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const status = searchParams.get('status') ?? ''
  const health = searchParams.get('health') ?? ''
  const sort = searchParams.get('sort') || 'updatedAt_desc'
  const requestedPage = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1
  const filterKey = JSON.stringify([q, status, health, sort])
  const requestKey = JSON.stringify([filterKey, page])
  const lastRequestedQuery = useRef(q)
  const [result, setResult] = useState<{ key: string; data?: ClientListResult; error?: string }>()
  const [selection, setSelection] = useState({ key: filterKey, clients: new Map<string, Client>() })
  if (selection.key !== filterKey) setSelection({ key: filterKey, clients: new Map() })
  const selected = selection.clients
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState('')
  const [viewMode, setViewMode] = useState<'cards' | 'liste'>('liste')
  const current = result?.key === requestKey ? result : undefined
  const { clients, meta } = current?.data ?? EMPTY_RESULT

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const load = async () => {
      lastRequestedQuery.current = q
      try {
        const data = await listAdminClients({ q, status, health, sort, page, limit: 12 }, signal)
        if (!signal.aborted) {
          const loaded = data as Partial<ClientListResult>
          setResult({
            key: requestKey,
            data: { clients: loaded.clients ?? [], meta: loaded.meta ?? EMPTY_RESULT.meta },
          })
        }
      } catch (err) {
        if (!signal.aborted)
          setResult({ key: requestKey, error: (err as Error).message || t('adminAccess.clients.loadFailed') })
      }
    }
    const timer = q === lastRequestedQuery.current ? undefined : window.setTimeout(load, 300)
    if (timer === undefined) void load()
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [q, status, health, sort, page, requestKey, t])

  const updateFilter = (key: 'q' | 'status' | 'health' | 'sort' | 'page', value: string | number) => {
    const next = new URLSearchParams(searchParams)
    if (key !== 'page') next.delete('page')
    if (!value || (key === 'page' && value === 1)) next.delete(key)
    else next.set(key, String(value))
    setSearchParams(next, { replace: key === 'q' })
  }

  const toggleSelected = (client: Client) => {
    const next = new Map(selected)
    if (next.has(client._id)) next.delete(client._id)
    else next.set(client._id, client)
    setSelection({ key: filterKey, clients: next })
  }

  const selectionBox = (client: Client) => (
    <input
      type="checkbox"
      aria-label={t('adminAccess.clients.selectAccount', { name: client.companyName || client.name })}
      checked={selected.has(client._id)}
      onChange={() => toggleSelected(client)}
      onClick={(event) => event.stopPropagation()}
    />
  )

  const exportFilteredClients = async () => {
    setExporting(true)
    setExportError('')
    try {
      const query = new URLSearchParams({ q, status, health, sort })
      const { blob, filename } = await apiDownload('/api/admin/clients/export.csv?' + query)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename ?? 'clients.csv'
      link.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setExportError((err as Error).message || t('adminAccess.clients.exportFailed'))
    } finally {
      setExporting(false)
    }
  }

  const exportClients = (accounts: Client[]) => {
    const headers = [
      t('adminAccess.clients.csvName'),
      t('adminAccess.clients.csvCompany'),
      t('adminAccess.clients.csvEmail'),
      t('adminAccess.clients.csvService'),
      t('adminAccess.clients.csvStatus'),
      t('adminAccess.clients.csvHealth'),
      t('adminAccess.clients.csvOwner'),
    ]
    const rows = accounts.map((c) => [
      c.name || '',
      c.companyName || '',
      c.email || '',
      c.serviceType || '',
      statusLabel(c.status) || c.status || '',
      healthLabel(c.healthStatus) || '',
      c.ownerAdminId?.name || t('adminAccess.clients.unassignedCsv'),
    ])
    exportToCsv('clients.csv', headers, rows)
  }

  const ownerCell = (client: Client) =>
    client.ownerAdminId?.name ? (
      <OwnerCell name={client.ownerAdminId.name} />
    ) : (
      <span className="crm-suivre-dim">{t('adminAccess.clients.unassigned')}</span>
    )

  const statusChip = (client: Client) => (
    <CrmChip tone={STATUS_TONES[client.status] ?? 'grey'}>
      {statusLabel(client.status) || client.status || t('adminAccess.clients.statusActive')}
    </CrmChip>
  )

  return (
    <div className="crm-suivre-stack client-accounts-page">
      <CrmPageHead
        title={t('adminAccess.clients.breadcrumb')}
        lede={t('crmSuivre.accounts.lede')}
        actions={
          <>
            <button
              className="crm-ui-btn"
              type="button"
              disabled={!selected.size}
              onClick={() => exportClients([...selected.values()])}
            >
              <Download aria-hidden="true" />
              {t('adminAccess.clients.exportSelection', { count: selected.size })}
            </button>
            <button
              className="crm-ui-btn"
              type="button"
              disabled={!clients.length}
              onClick={() => exportClients(clients)}
            >
              {t('adminAccess.clients.exportPage')}
            </button>
            <button
              className="crm-ui-btn"
              type="button"
              disabled={exporting || !meta.total}
              onClick={exportFilteredClients}
            >
              {t('adminAccess.clients.exportFiltered', { count: meta.total })}
            </button>
            <Link
              className="crm-ui-btn crm-ui-btn--primary crm-ui-btn--big"
              to="/admin/comptes-clients/nouveau"
              title={t('adminAccess.clients.newAccount')}
            >
              <Plus aria-hidden="true" />
              {t('adminAccess.clients.newAccount')}
            </Link>
          </>
        }
      />

      <div className="crm-suivre-toolbar" role="group" aria-label={t('crmSuivre.accounts.filtersAria')}>
        <label className="crm-suivre-search">
          <Search aria-hidden="true" />
          <span className="crm-ui-sr-only">{t('adminAccess.clients.searchPlaceholder')}</span>
          <input
            type="search"
            placeholder={t('adminAccess.clients.searchPlaceholder')}
            value={q}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateFilter('q', e.target.value)}
          />
        </label>
        <CustomSelect
          aria-label={t('adminAccess.clients.colStatus')}
          value={status}
          onChange={(v) => updateFilter('status', v)}
          options={statusOptions}
        />
        <CustomSelect
          aria-label={t('adminAccess.clients.colHealth')}
          value={health}
          onChange={(v) => updateFilter('health', v)}
          options={healthOptions}
        />
        <CustomSelect
          aria-label={t('adminAccess.clients.sortAria')}
          value={sort}
          onChange={(v) => updateFilter('sort', v)}
          options={sortOptions}
        />
        <span className="rich-grow" />
        <div className="crm-suivre-seg" role="group" aria-label={t('crmSuivre.accounts.viewAria')}>
          {(['liste', 'cards'] as const).map((v) => (
            <button key={v} type="button" onClick={() => setViewMode(v)} aria-pressed={viewMode === v}>
              {v === 'cards' ? t('adminAccess.clients.viewCards') : t('adminAccess.clients.viewList')}
            </button>
          ))}
        </div>
      </div>

      {(current?.error || exportError) && (
        <div className="admin-error" role="alert">
          {current?.error || exportError}
        </div>
      )}

      <section className="crm-ui-card crm-ui-card--flush">
        {!current ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 16 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        ) : clients.length === 0 ? (
          <CrmEmpty icon={<Users size={28} />} title={t('adminAccess.clients.empty')} />
        ) : (
          <>
            {viewMode === 'cards' ? (
              <div className="crm-suivre-accounts">
                {clients.map((client) => (
                  <div key={client._id}>
                    {selectionBox(client)}
                    <Link
                      to={`/admin/comptes-clients/${client._id}`}
                      className="crm-suivre-account"
                      style={{ '--crm-ui-tone': TONE_COLORS[STATUS_TONES[client.status] ?? 'grey'] } as CSSProperties}
                    >
                      <h3>{client.companyName || client.name}</h3>
                      {client.companyName && client.companyName !== client.name && <p>{client.name}</p>}
                      <p>{client.email}</p>
                      <div className="crm-suivre-account__tags">
                        {statusChip(client)}
                        {client.healthStatus && (
                          <CrmChip tone={HEALTH_TONES[client.healthStatus] ?? 'grey'} dot>
                            {healthDisplay(client.healthStatus) || client.healthStatus}
                          </CrmChip>
                        )}
                        {client.serviceType && <CrmChip>{client.serviceType}</CrmChip>}
                      </div>
                      <p>{ownerCell(client)}</p>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="crm-suivre-tablewrap client-accounts-table">
                <table className="crm-suivre-table">
                  <caption className="sr-only">{t('adminAccess.clients.tableCaption')}</caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="sr-only">{t('adminAccess.clients.selection')}</span>
                      </th>
                      {TABLE_COLUMN_KEYS.map((h) => (
                        <th scope="col" key={h}>
                          {t(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => (
                      <tr
                        key={client._id}
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/admin/comptes-clients/${client._id}`)}
                      >
                        <td>{selectionBox(client)}</td>
                        <td>
                          <Link
                            className="crm-suivre-name"
                            to={`/admin/comptes-clients/${client._id}`}
                            onClick={(event) => event.stopPropagation()}
                          >
                            {client.companyName || client.name}
                          </Link>
                          {client.companyName && client.companyName !== client.name && (
                            <div className="crm-suivre-sub">{client.name}</div>
                          )}
                        </td>
                        <td className="crm-suivre-dim">{client.email}</td>
                        <td>{statusChip(client)}</td>
                        <td>
                          {client.healthStatus ? (
                            <CrmChip tone={HEALTH_TONES[client.healthStatus] ?? 'grey'} dot>
                              {healthDisplay(client.healthStatus) || client.healthStatus}
                            </CrmChip>
                          ) : (
                            <span className="crm-suivre-dim">—</span>
                          )}
                        </td>
                        <td>{client.serviceType || <span className="crm-suivre-dim">—</span>}</td>
                        <td>{ownerCell(client)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="crm-suivre-pager">
              <p>{t('adminAccess.clients.accountCount', { count: meta.total || 0 })}</p>
              <div>
                <button
                  type="button"
                  className="crm-ui-btn"
                  disabled={(meta.page || 1) <= 1}
                  onClick={() => updateFilter('page', (meta.page || 1) - 1)}
                >
                  {t('adminAccess.clients.previous')}
                </button>
                <button
                  type="button"
                  className="crm-ui-btn"
                  disabled={(meta.page || 1) >= (meta.totalPages || 1)}
                  onClick={() => updateFilter('page', (meta.page || 1) + 1)}
                >
                  {t('adminAccess.clients.next')}
                </button>
              </div>
            </div>
          </>
        )}
      </section>
      <p className="crm-suivre-note">{t('crmSuivre.accounts.note')}</p>
    </div>
  )
}

export default ClientAccountList
