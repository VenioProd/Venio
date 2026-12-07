import PageHeader from '../../../components/admin/ui/PageHeader'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useI18n } from '../../../context/I18nContext'
import { formatDate, formatMoney } from '../../../i18n/format'
import { computeQuoteTotals } from '../../../lib/quoteTotals'
import { listAdminProposals, listQuotableProjects } from '../../../services/adminQuoteProposals'
import type { AdminQuoteProposal } from '../../../types/adminQuoteProposal.types'
import { PROPOSALS_PATH, STATUS_CONFIG } from './types'
import '../../espace-client/ClientPortal.css'
import '../AdminPortal.css'
import '../Production.css'

const QuoteProposalList = () => {
  const { t } = useI18n()
  const [searchParams, setSearchParams] = useSearchParams()
  const projectFilter = searchParams.get('projet') ?? ''
  const [result, setResult] = useState<{ filter: string; proposals: AdminQuoteProposal[]; error: string } | null>(null)
  const [projects, setProjects] = useState<{ _id: string; name: string }[]>([])

  useEffect(() => {
    listQuotableProjects()
      .then(({ projects: list }) => setProjects(list))
      .catch(() => setProjects([]))
  }, [])

  useEffect(() => {
    listAdminProposals(projectFilter ? { project: projectFilter } : {})
      .then(({ proposals: list }) => setResult({ filter: projectFilter, proposals: list, error: '' }))
      .catch((err: Error) =>
        setResult({ filter: projectFilter, proposals: [], error: err.message || t('quoteAdmin.error.list') }),
      )
  }, [projectFilter, t])

  // Tant que la réponse du filtre courant n'est pas arrivée, on charge.
  const loading = result?.filter !== projectFilter
  const proposals = result && !loading ? result.proposals : []
  const error = result && !loading ? result.error : ''

  const projectNames = useMemo(() => new Map(projects.map((project) => [project._id, project.name])), [projects])
  const newPath = `${PROPOSALS_PATH}/nouvelle${projectFilter ? `?projet=${projectFilter}` : ''}`

  return (
    <div className="portal-container production-page production-list">
      <div className="production-header">
        <PageHeader
          eyebrow={t('quoteAdmin.eyebrow')}
          title={t('quoteAdmin.list.title')}
          subtitle={t('quoteAdmin.list.subtitle')}
          actions={
            <Link className="portal-button" to={newPath}>
              {t('quoteAdmin.action.new')}
            </Link>
          }
        />
      </div>

      <label style={{ display: 'grid', gap: 6, maxWidth: 360, marginTop: 16 }}>
        <span>{t('quoteAdmin.list.filterProject')}</span>
        <select
          className="portal-input"
          value={projectFilter}
          onChange={(event) => setSearchParams(event.target.value ? { projet: event.target.value } : {})}
        >
          <option value="">{t('quoteAdmin.list.allProjects')}</option>
          {projects.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </label>

      {error && (
        <div className="admin-error" role="alert" style={{ marginTop: 16 }}>
          {error}
        </div>
      )}
      {loading && <div className="portal-spinner" role="status" aria-label={t('quoteAdmin.loading')} />}

      {!loading && !error && proposals.length === 0 && (
        <div className="admin-empty-state" style={{ marginTop: 16 }}>
          <p>{t('quoteAdmin.list.empty')}</p>
        </div>
      )}

      {!loading && proposals.length > 0 && (
        <div className="production-table-scroll" style={{ marginTop: 16 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ padding: '10px 12px' }}>{t('quoteAdmin.list.colProposal')}</th>
                <th style={{ padding: '10px 12px' }}>{t('quoteAdmin.list.colProject')}</th>
                <th style={{ padding: '10px 12px' }}>{t('quoteAdmin.list.colStatus')}</th>
                <th style={{ padding: '10px 12px', textAlign: 'right' }}>{t('quoteAdmin.list.colTotal')}</th>
                <th style={{ padding: '10px 12px' }}>{t('quoteAdmin.list.colExpires')}</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((proposal) => {
                const status = STATUS_CONFIG[proposal.status] ?? STATUS_CONFIG.DRAFT
                // Total de la sélection courante du client (options par défaut tant qu'il n'a rien coché).
                const selected = new Set(proposal.selectedOptionalLineIds ?? [])
                const { total } = computeQuoteTotals(
                  proposal.lines.map((line) => ({ ...line, isSelectedByDefault: selected.has(line._id) })),
                )
                return (
                  <tr key={proposal._id} style={{ borderTop: '1px solid var(--border-color)' }}>
                    <td style={{ padding: 12 }}>
                      <Link to={`${PROPOSALS_PATH}/${proposal._id}`} style={{ fontWeight: 700 }}>
                        {proposal.title}
                      </Link>
                      {proposal.reference && (
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{proposal.reference}</div>
                      )}
                    </td>
                    <td style={{ padding: 12 }}>
                      {proposal.project
                        ? (projectNames.get(proposal.project) ?? t('quoteAdmin.list.unknownProject'))
                        : t('quoteAdmin.list.noProject')}
                    </td>
                    <td style={{ padding: 12 }}>
                      <span className="production-status" style={{ color: status.color }}>
                        {t(status.labelKey)}
                      </span>
                    </td>
                    <td style={{ padding: 12, textAlign: 'right' }}>{formatMoney(total)}</td>
                    <td style={{ padding: 12, color: 'var(--text-muted)' }}>
                      {proposal.expiresAt ? formatDate(proposal.expiresAt) : '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default QuoteProposalList
