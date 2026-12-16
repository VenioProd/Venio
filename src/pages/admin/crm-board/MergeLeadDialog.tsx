import React, { useEffect, useState } from 'react'
import { useI18n } from '../../../context/I18nContext'
import Modal from '../../../components/ui/Modal'
import { apiFetch } from '../../../lib/api'
import type { Lead } from '../../../types/crm.types'
import { STATUS_MAP } from './constants'
import { fetchDuplicates, type DuplicateCandidate } from './duplicates'

interface MergeLeadDialogProps {
  /** Lead de la fiche : il est absorbé puis supprimé. */
  lead: Lead
  onCancel: () => void
  /** Appelé une fois la fusion faite (le lead de la fiche n'existe plus). */
  onMerged: (target: { _id: string; company: string }) => void
}

type Target = Pick<Lead, '_id' | 'company' | 'contactEmail' | 'contactPhone' | 'status'>

const MAX_RESULTS = 8

/**
 * « Fusionner dans… » : choisir le lead à conserver, confirmer, puis
 * POST /api/admin/crm/leads/:cible/merge. Les doublons probables du lead
 * sont proposés en tête ; une recherche libre couvre le reste.
 */
const MergeLeadDialog: React.FC<MergeLeadDialogProps> = ({ lead, onCancel, onMerged }) => {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<DuplicateCandidate[]>([])
  const [target, setTarget] = useState<Target | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    void fetchDuplicates({
      company: lead.company,
      contactEmail: lead.contactEmail,
      contactPhone: lead.contactPhone,
      excludeId: lead._id,
    }).then((found) => {
      if (!cancelled) setSuggestions(found)
    })
    return () => {
      cancelled = true
    }
  }, [lead._id, lead.company, lead.contactEmail, lead.contactPhone])

  const [matches, setMatches] = useState<{ query: string; leads: Target[] } | null>(null)
  const needle = query.trim()
  useEffect(() => {
    if (!needle) return
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const { leads } = await apiFetch<{ leads: Target[] }>(
          `/api/admin/crm/leads?search=${encodeURIComponent(needle)}&limit=${MAX_RESULTS + 1}`,
          { signal: controller.signal },
        )
        if (controller.signal.aborted) return
        setMatches({ query: needle, leads: leads.filter((item) => item._id !== lead._id).slice(0, MAX_RESULTS) })
      } catch (err) {
        if (!controller.signal.aborted) setError((err as Error).message || t('crm.error.load'))
      }
    }, 300)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [needle, lead._id, t])

  const results = needle ? (matches?.query === needle ? matches.leads : []) : suggestions

  const statusLabel = (status: string) => (STATUS_MAP[status] ? t(STATUS_MAP[status].labelKey) : status)

  const confirm = async () => {
    if (!target) return
    setSaving(true)
    setError('')
    try {
      await apiFetch(`/api/admin/crm/leads/${target._id}/merge`, {
        method: 'POST',
        body: JSON.stringify({ sourceId: lead._id }),
      })
      onMerged({ _id: target._id, company: target.company })
    } catch (err: unknown) {
      setError((err as Error).message || t('crm.merge.error'))
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onCancel()
      }}
      title={t('crm.merge.title', { company: lead.company })}
    >
      <div>
        {target ? (
          <>
            <p>{t('crm.merge.confirm', { source: lead.company, target: target.company })}</p>
            <p style={{ fontSize: 13, opacity: 0.8 }}>{t('crm.merge.consequences', { target: target.company })}</p>
            {error && (
              <p role="alert" style={{ color: 'var(--critical)' }}>
                {error}
              </p>
            )}
            <div className="crm-modal-actions">
              <button
                type="button"
                className="portal-button secondary"
                onClick={() => setTarget(null)}
                disabled={saving}
              >
                {t('crm.merge.back')}
              </button>
              <button type="button" className="portal-button" onClick={confirm} disabled={saving}>
                {saving ? t('crm.merge.merging') : t('crm.merge.submit')}
              </button>
            </div>
          </>
        ) : (
          <>
            <input
              className="portal-input"
              placeholder={t('crm.merge.search')}
              aria-label={t('crm.merge.search')}
              value={query}
              onChange={(event) => {
                setError('')
                setQuery(event.target.value)
              }}
              autoFocus
            />
            <p style={{ fontSize: 13, opacity: 0.8 }}>
              {query.trim() ? t('crm.merge.results') : t('crm.merge.suggestions')}
            </p>
            {error && <p role="alert">{error}</p>}
            {results.length === 0 ? (
              <p>{t('crm.merge.none')}</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {results.map((r) => (
                  <li key={r._id}>
                    <button
                      type="button"
                      className="portal-button secondary"
                      style={{ width: '100%', textAlign: 'left', marginBottom: 6 }}
                      onClick={() => setTarget(r)}
                    >
                      {r.company}
                      {r.contactEmail ? ` · ${r.contactEmail}` : ''}
                      {r.contactPhone ? ` · ${r.contactPhone}` : ''}
                      {` (${statusLabel(r.status)})`}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="crm-modal-actions">
              <button type="button" className="portal-button secondary" onClick={onCancel}>
                {t('common.cancel')}
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}

export default MergeLeadDialog
