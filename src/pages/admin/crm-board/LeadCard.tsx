import { createPortal } from 'react-dom'
import React, { useEffect, useId, useRef, useState } from 'react'
import { CRM_STATUSES } from './constants'
import CustomSelect from '../../../components/admin/CustomSelect'
import { useI18n } from '../../../context/I18nContext'
import { formatDate, formatMoney } from '../../../i18n/format'
import type { Lead, AdminUser } from '../../../types/crm.types'
import {
  ENTITY_MAP,
  PRIORITY_MAP,
  PROJECT_MAP,
  SOURCE_LABEL_KEYS,
  getLeadAlerts,
  labelOfValue,
  leadEntity,
} from './constants'
import { useCrmThresholds } from './thresholdsContext'
import { CrmChip, type CrmTone } from '../../../components/admin/crm-ui'
import { Avatar, HandoffChip, HeatChip, HoldChip } from './rich/chips'
import { callColorOf } from './callColor'
import { useCallOutcomes } from './useCallOutcomes'
import { OUTCOME_TONE } from './rich/columns'
import { formatDateTime } from '../../../i18n/format'
import { announce } from '../../../lib/announce'

const ALERT_TONE: Record<string, CrmTone> = { cold: 'blue', overdue: 'red', stale: 'amber' }

interface LeadCardProps {
  lead: Lead
  admins: AdminUser[]
  adminsById: Record<string, AdminUser>
  canManageCrm: boolean
  callColors?: boolean
  converting: string | null
  onUpdateLead: (leadId: string, patch: Record<string, unknown>) => Promise<void>
  onConvertToClient: (lead: Lead) => void
  onOpenDetail: (lead: Lead) => void
  onDragStart: (event: React.DragEvent<HTMLDivElement>, leadId: string) => void
}

const LeadCard: React.FC<LeadCardProps> = ({
  lead,
  admins,
  adminsById,
  canManageCrm,
  callColors = false,
  converting,
  onUpdateLead,
  onConvertToClient,
  onDragStart,
  onOpenDetail,
}) => {
  const { t, locale } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [menuPos, setMenuPos] = useState<React.CSSProperties>({})
  useEffect(() => {
    if (!menuOpen) return
    const position = () => {
      const rect = triggerRef.current?.getBoundingClientRect()
      if (rect)
        setMenuPos({
          position: 'fixed',
          top: Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 130)),
          left: Math.max(8, Math.min(rect.left, window.innerWidth - 250)),
        })
    }
    const close = (event: MouseEvent) => {
      if (
        !menuRef.current?.contains(event.target as Node) &&
        !triggerRef.current?.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest('.custom-select-menu')
      )
        setMenuOpen(false)
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        triggerRef.current?.focus()
      }
    }
    position()
    menuRef.current?.querySelector<HTMLElement>('[role="combobox"]')?.focus()
    window.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', key)
    }
  }, [menuOpen])
  const isOverdue = lead.nextActionAt && new Date(lead.nextActionAt) < new Date()
  const assigned = adminsById[lead.assignedTo || '']
  const projectInfo = PROJECT_MAP[lead.project || '']
  const entityInfo = ENTITY_MAP[leadEntity(lead)]!
  const alerts = getLeadAlerts(lead, useCrmThresholds())
  const isCold = alerts.some((a) => a.type === 'cold')
  const isStale = alerts.some((a) => a.type === 'stale')
  const outcomes = useCallOutcomes(canManageCrm)
  const lastOutcome = outcomes.find((item) => item.value === lead.lastCallOutcome)
  // Résultat retiré des réglages depuis : son code reste affiché plutôt que rien.
  const lastOutcomeLabel = lastOutcome ? lastOutcome[locale === 'en' ? 'en' : 'fr'] : (lead.lastCallOutcome ?? '')

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- clic de conteneur = confort souris, un bouton natif interne porte l’action au clavier (A11Y-02)
    <div
      className={`crm-card ${isOverdue ? 'crm-overdue' : ''} ${isCold ? 'crm-card-cold' : ''} ${isStale ? 'crm-card-stale' : ''}`}
      data-lead-id={lead._id}
      data-call={(callColors && callColorOf(lead, outcomes)) || undefined}
      onClick={(event) => {
        if (
          !(event.target as HTMLElement).closest(
            'button, a, input, select, [role="combobox"], .crm-card-menu, .custom-select-menu',
          )
        )
          onOpenDetail(lead)
      }}
      draggable={canManageCrm}
      onDragStart={canManageCrm ? (e) => onDragStart(e, lead._id) : undefined}
    >
      <button type="button" className="crm-card-title" onClick={() => onOpenDetail(lead)}>
        {lead.company}
      </button>
      {canManageCrm && (
        <button
          type="button"
          ref={triggerRef}
          className="crm-card-menu-trigger"
          aria-label={t('crm.card.actions', { company: lead.company })}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? menuId : undefined}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          …
        </button>
      )}
      {menuOpen &&
        createPortal(
          // Petit dialogue non modal (A11Y-10) : nommé, fermé par Échap, focus rendu au déclencheur.
          <div
            ref={menuRef}
            id={menuId}
            role="dialog"
            aria-label={t('crm.card.actions', { company: lead.company })}
            className="crm-card-menu"
            style={menuPos}
          >
            <span className="crm-card-menu-label" aria-hidden="true">
              {t('crm.detail.status')}
            </span>
            <CustomSelect
              label={t('crm.detail.status')}
              value={lead.status}
              options={CRM_STATUSES.map((status) => ({ value: status.key, label: t(status.labelKey) }))}
              onChange={(status) => {
                void onUpdateLead(lead._id, { status })
                const target = CRM_STATUSES.find((item) => item.key === status)
                if (status !== lead.status)
                  announce(t('a11y.move.done', { name: lead.company, column: target ? t(target.labelKey) : status }))
                setMenuOpen(false)
                // CustomSelect rend le focus à son propre déclencheur après onChange : on passe après lui.
                window.setTimeout(() => triggerRef.current?.focus(), 0)
              }}
            />
          </div>,
          document.body,
        )}
      <p className="crm-card-meta">
        {lead.contactName || t('crm.card.contactMissing')}
        {lead.contactRole && <span className="crm-card-role"> · {lead.contactRole}</span>}
      </p>
      {outcomes.length > 0 && lastOutcomeLabel && lead.lastCallAt && (
        <p
          className="crm-card-last-call"
          title={t('crmContacts.lastCall', {
            outcome: lastOutcomeLabel,
            when: formatDateTime(lead.lastCallAt),
          })}
        >
          <CrmChip tone={OUTCOME_TONE[lastOutcome?.effect ?? ''] ?? 'grey'}>
            {lastOutcomeLabel} ·{' '}
            {formatDateTime(lead.lastCallAt, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
          </CrmChip>
        </p>
      )}
      <div className="crm-card-row crm-card-figures">
        {lead.budget != null ? (
          <span className="crm-card-amount">{formatMoney(lead.budget, 'EUR', { maximumFractionDigits: 0 })}</span>
        ) : (
          <span />
        )}
        <HeatChip lead={lead} />
      </div>
      {(alerts.length > 0 || lead.callHold || lead.closingHandoff) && (
        <div className="crm-card-alerts">
          {lead.callHold && <HoldChip short />}
          {alerts.map((alert) => (
            <CrmChip key={alert.type} tone={ALERT_TONE[alert.type] ?? 'grey'}>
              {alert.label}
            </CrmChip>
          ))}
          {lead.closingHandoff && <HandoffChip />}
        </div>
      )}
      <div className="crm-card-row">
        <span
          className="crm-project-pill crm-entity-pill"
          data-entity={entityInfo.key}
          title={t('crm.col.entity')}
          style={{ '--project-color': entityInfo.color } as React.CSSProperties}
        >
          {t(entityInfo.labelKey)}
        </span>
        {projectInfo && lead.project !== entityInfo.key && (
          <span className="crm-project-pill" style={{ '--project-color': projectInfo.color } as React.CSSProperties}>
            {t(projectInfo.labelKey)}
          </span>
        )}
        {lead.priority && (
          <span
            className="crm-badge crm-card-priority"
            style={{ '--priority-color': PRIORITY_MAP[lead.priority]?.color } as React.CSSProperties}
          >
            {PRIORITY_MAP[lead.priority] ? t(PRIORITY_MAP[lead.priority].labelKey) : lead.priority}
          </span>
        )}
        {lead.source && <span className="crm-badge">{labelOfValue(t, SOURCE_LABEL_KEYS, lead.source)}</span>}
      </div>
      <div className="crm-card-row crm-card-assignee">
        {canManageCrm && assigned && <Avatar name={assigned.name} />}
        {canManageCrm && (
          <CustomSelect
            label={t('crm.detail.assignedTo')}
            value={lead.assignedTo || ''}
            onChange={(v) => onUpdateLead(lead._id, { assignedTo: v || null })}
            options={[
              { value: '', label: t('crm.common.unassigned') },
              ...admins.map((a) => ({ value: a._id, label: a.name })),
            ]}
          />
        )}
        {!canManageCrm && (
          <span className="crm-card-owner">
            {assigned && <Avatar name={assigned.name} />}
            {assigned ? assigned.name : t('crm.common.unassigned')}
          </span>
        )}
      </div>
      {(lead.nextActionAt || lead.nextActionLabel) && (
        <p className="crm-card-meta crm-card-next">
          {lead.nextActionLabel && <strong>{lead.nextActionLabel}</strong>}
          {lead.nextActionAt &&
            (lead.nextActionLabel
              ? formatDate(lead.nextActionAt)
              : t('crm.card.nextAction', { date: formatDate(lead.nextActionAt) }))}
        </p>
      )}
      {lead.status === 'WON' && !lead.clientAccountId && canManageCrm && (
        <button
          className="crm-btn-convert crm-btn-convert-card"
          onClick={() => onConvertToClient(lead)}
          disabled={converting === lead._id}
        >
          {converting === lead._id ? t('crm.common.converting') : t('crm.card.createClient')}
        </button>
      )}
    </div>
  )
}

export default LeadCard
