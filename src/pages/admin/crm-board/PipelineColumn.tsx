import React, { useState } from 'react'
import LeadCard from './LeadCard'
import { useI18n } from '../../../context/I18nContext'
import { formatMoney } from '../../../i18n/format'
import { STATUS_MAP } from './constants'
import { STATUS_PROBABILITY, weightedOf } from './rich/columns'
import { KANBAN_PREVIEW, type LeadPageSummary } from './leadPages'

export { KANBAN_PREVIEW } from './leadPages'
import type { Lead, PipelineColumn as PipelineColumnType, AdminUser } from '../../../types/crm.types'

interface PipelineColumnProps {
  column: PipelineColumnType
  totals?: LeadPageSummary
  loading?: boolean
  error?: boolean
  hasMore?: boolean
  onLoadMore?: () => void
  admins: AdminUser[]
  adminsById: Record<string, AdminUser>
  canManageCrm: boolean
  callColors?: boolean
  converting: string | null
  onUpdateLead: (leadId: string, patch: Record<string, unknown>) => Promise<void>
  onConvertToClient: (lead: Lead) => void
  onDrop: (event: React.DragEvent<HTMLDivElement>, status: string) => void
  onOpenDetail: (lead: Lead) => void
  onDragStart: (event: React.DragEvent<HTMLDivElement>, leadId: string) => void
  /** Colonne dépliée au-delà de ses premières cartes (tenu par l'adresse, pour le retour depuis une fiche). */
  expanded?: boolean
  onToggleExpanded?: () => void
}

const PipelineColumn: React.FC<PipelineColumnProps> = ({
  column,
  totals,
  loading,
  error,
  hasMore,
  onLoadMore,
  admins,
  adminsById,
  canManageCrm,
  callColors = false,
  converting,
  onUpdateLead,
  onConvertToClient,
  onDrop,
  onDragStart,
  onOpenDetail,
  expanded = false,
  onToggleExpanded,
}) => {
  const { t } = useI18n()
  const [over, setOver] = useState(false)
  const [dropIndex, setDropIndex] = useState(0)
  const [collapsed, setCollapsed] = useState(false)
  const collapsible = ['WON', 'LOST'].includes(column.status)
  const status = STATUS_MAP[column.status]
  const total = totals?.budget ?? column.leads.reduce((sum, lead) => sum + (lead.budget ?? 0), 0)
  const amount = formatMoney(total, 'EUR', { maximumFractionDigits: 0 })
  const open = !collapsible
  const leads = column.leads || []
  const hidden = expanded || !onToggleExpanded ? [] : leads.slice(KANBAN_PREVIEW)
  const shown = expanded || !onToggleExpanded ? leads : leads.slice(0, KANBAN_PREVIEW)
  const count = totals?.count ?? leads.length
  const remaining = Math.max(0, count - shown.length)
  const weighted = formatMoney(totals?.weighted ?? leads.reduce((sum, lead) => sum + weightedOf(lead), 0), 'EUR', {
    maximumFractionDigits: 0,
  })

  return (
    <div
      className={`crm-column ${over ? 'crm-column-over' : ''} ${collapsed ? 'crm-column-collapsed' : ''}`}
      data-status={column.status}
      role="group"
      aria-label={t('crmSuivre.kanban.columnAria', {
        status: status ? t(status.labelKey) : column.status,
        count,
      })}
      onDragOver={(event) => {
        if (!canManageCrm) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
        const card = (event.target as HTMLElement).closest<HTMLElement>('[data-lead-id]')
        const index = column.leads.findIndex((lead) => lead._id === card?.dataset.leadId)
        setDropIndex(
          index < 0
            ? column.leads.length
            : index +
                (event.clientY > card!.getBoundingClientRect().top + card!.getBoundingClientRect().height / 2 ? 1 : 0),
        )
        setOver(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOver(false)
      }}
      onDragEnd={() => setOver(false)}
      onDrop={(event) => {
        setOver(false)
        onDrop(event, column.status)
      }}
      style={{ '--column-color': status?.color || 'var(--primary)' } as React.CSSProperties}
    >
      <div className="crm-column-header">
        <span className="crm-column-dot" aria-hidden="true" />
        {collapsible ? (
          <button
            type="button"
            className="crm-column-title crm-column-toggle"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
          >
            {status ? t(status.labelKey) : column.status} {collapsed ? '+' : '−'}
          </button>
        ) : (
          <span className="crm-column-title">{status ? t(status.labelKey) : column.status}</span>
        )}
        <span className="crm-column-count">{count}</span>
        <span className="crm-column-total" title={t('adminOps.pilotage.pipeline.total', { amount })}>
          {amount}
        </span>
      </div>
      {open && (
        <p className="crm-column-sub">
          <span>{t('crmSuivre.kanban.weighting', { percent: STATUS_PROBABILITY[column.status] ?? 0 })}</span>
          <span>{t('crmSuivre.kanban.weighted', { amount: weighted })}</span>
        </p>
      )}
      {!collapsed && loading && (
        <p className="crm-column-empty" role="status">
          {t('common.loading')}
        </p>
      )}
      {!collapsed && !loading && !error && !leads.length && (
        <p className="crm-column-empty">{t('adminOps.pilotage.pipeline.empty')}</p>
      )}
      {!collapsed &&
        shown.map((lead, index) => (
          <React.Fragment key={lead._id}>
            {over && dropIndex === index && <div className="crm-drop-marker" aria-hidden="true" />}
            <LeadCard
              lead={lead}
              admins={admins}
              adminsById={adminsById}
              canManageCrm={canManageCrm}
              callColors={callColors}
              converting={converting}
              onUpdateLead={onUpdateLead}
              onConvertToClient={onConvertToClient}
              onDragStart={onDragStart}
              onOpenDetail={onOpenDetail}
            />
          </React.Fragment>
        ))}
      {over && (collapsed || dropIndex >= shown.length) && <div className="crm-drop-marker" aria-hidden="true" />}
      {!collapsed &&
        onToggleExpanded &&
        (expanded ? leads.length > KANBAN_PREVIEW || hasMore : remaining > 0 || hasMore) && (
          <button type="button" className="crm-column-more" aria-expanded={expanded} onClick={onToggleExpanded}>
            {expanded
              ? t('crmSuivre.kanban.less')
              : remaining === 0 && hasMore
                ? t('crmRich.table.showMore')
                : t('crmSuivre.kanban.more', {
                    count: remaining || hidden.length,
                    amount: formatMoney(total - shown.reduce((sum, lead) => sum + (lead.budget ?? 0), 0), 'EUR', {
                      maximumFractionDigits: 0,
                    }),
                  })}
          </button>
        )}
      {!collapsed && !loading && (error || (expanded && hasMore)) && (
        <button type="button" className="crm-column-more" onClick={onLoadMore}>
          {t(error ? 'crmRich.panel.retry' : 'crmRich.table.showMore')}
        </button>
      )}
    </div>
  )
}

export default PipelineColumn
