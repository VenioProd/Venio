import React, { useMemo, useState } from 'react'
import { useClientResource } from './useClientResource'
import LoadError from '../../components/ui/LoadError'
import { Link, useSearchParams } from 'react-router-dom'
import { useI18n } from '../../context/I18nContext'
import { translate, type MessageKey } from '../../i18n'
import { formatDate } from '../../i18n/format'
import { apiFetch } from '../../lib/api'
import { listClientDocuments } from '../../services/clientVault'
import { SkeletonGrid } from '../../components/Skeleton'
import type { Project } from '../../types/project.types'
import './ClientPortal.css'

const TYPE_LABEL_KEYS: Record<string, MessageKey> = {
  DEVIS: 'client.documents.typeQuote',
  FACTURE: 'client.documents.typeInvoice',
  CONTRAT: 'client.documents.typeContract',
  LIVRABLE: 'client.documents.typeDeliverable',
  FICHIER_PROJET: 'client.documents.typeProjectFile',
}

function formatSize(size: number | null): string {
  if (size === null) return '—'
  if (size < 1024) return translate('client.documents.sizeBytes', { value: size })
  if (size < 1024 * 1024) return translate('client.documents.sizeKb', { value: (size / 1024).toFixed(1) })
  return translate('client.documents.sizeMb', { value: (size / (1024 * 1024)).toFixed(1) })
}

async function loadData() {
  const [data, { projects }] = await Promise.all([
    listClientDocuments(),
    apiFetch<{ projects: Project[] }>('/api/projects'),
  ])
  return { ...data, projects }
}
const ClientDocuments = () => {
  const { t } = useI18n()
  const resource = useClientResource(loadData)
  const loading = resource.status === 'loading'
  const error = resource.status === 'error'
  const projects = resource.data?.projects ?? []
  const documents = resource.data?.documents
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [params, setParams] = useSearchParams()
  const projectFilter = params.get('projectId') || 'ALL'
  const setProjectFilter = (value: string) => {
    const next = new URLSearchParams(params)
    if (value === 'ALL') next.delete('projectId')
    else next.set('projectId', value)
    setParams(next, { replace: true })
  }
  const filtersActive = Boolean(search.trim() || typeFilter !== 'ALL' || projectFilter !== 'ALL')
  const reset = () => {
    setSearch('')
    setTypeFilter('ALL')
    setProjectFilter('ALL')
  }

  const filtered = useMemo(() => {
    let result = documents ?? []
    if (typeFilter !== 'ALL') result = result.filter((d) => d.type === typeFilter)
    if (projectFilter !== 'ALL') result = result.filter((d) => d.project.id === projectFilter)
    if (search.trim()) {
      const needle = search.trim().toLowerCase()
      result = result.filter((d) => [d.title, d.project.name].some((value) => value.toLowerCase().includes(needle)))
    }
    return result
  }, [documents, typeFilter, projectFilter, search])

  return (
    <div className="portal-container">
      <header className="client-page-heading">
        <div>
          <h1>{t('client.documents.title')}</h1>
          <p>{t('client.documents.description')}</p>
        </div>
        <Link
          to={
            projectFilter !== 'ALL'
              ? '/espace-client/fichiers?projectId=' + encodeURIComponent(projectFilter)
              : '/espace-client/fichiers'
          }
          className="portal-button secondary"
        >
          {t('client.nav.sendFiles')}
        </Link>
      </header>

      {loading && <SkeletonGrid count={4} className="client-dashboard-grid" />}

      {error && <LoadError message={t('client.documents.loadError')} onRetry={resource.reload} showContact />}

      {!loading && !error && (
        <>
          <div className="client-filters">
            <input
              className="portal-input"
              type="text"
              placeholder={t('client.documents.searchPlaceholder')}
              aria-label={t('client.filters.documentSearch')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="portal-input"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label={t('client.filters.type')}
            >
              <option value="ALL">{t('client.documents.allTypes')}</option>
              {Object.entries(TYPE_LABEL_KEYS).map(([value, labelKey]) => (
                <option key={value} value={value}>
                  {t(labelKey)}
                </option>
              ))}
            </select>
            <select
              className="portal-input"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              aria-label={t('client.filters.project')}
            >
              <option value="ALL">{t('client.documents.allProjects')}</option>
              {projects.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {filtersActive && (
            <button className="client-inline-link" type="button" onClick={reset}>
              {t('client.dashboard.reset')}
            </button>
          )}
          {filtered.length === 0 && filtersActive ? (
            <p role="status">{t('client.documents.noMatch')}</p>
          ) : filtered.length === 0 ? (
            <div className="client-dashboard-empty">
              <h3>{t('client.documents.emptyTitle')}</h3>
              <p>{t('client.documents.emptyBody')}</p>
            </div>
          ) : (
            <div className="portal-list">
              {filtered.map((doc) => (
                <div key={`${doc.source}-${doc.id}`} className="portal-card client-file-row">
                  <div>
                    <span className="portal-badge">
                      {TYPE_LABEL_KEYS[doc.type] ? t(TYPE_LABEL_KEYS[doc.type]) : doc.type}
                    </span>
                    <h3 style={{ margin: '8px 0 4px' }}>{doc.title}</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 13 }}>
                      <Link to={`/espace-client/projets/${doc.project.id}`} className="portal-link">
                        {doc.project.name}
                      </Link>
                      {' · '}
                      {formatDate(doc.date)}
                      {doc.size !== null && ' · ' + formatSize(doc.size)}
                    </p>
                  </div>
                  <a
                    className="portal-button secondary"
                    aria-label={t('client.billing.download') + ' · ' + doc.title}
                    href={doc.downloadUrl}
                  >
                    {t('client.billing.download')}
                  </a>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ClientDocuments
