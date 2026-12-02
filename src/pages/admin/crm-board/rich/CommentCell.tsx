import { useState, type KeyboardEvent, type SyntheticEvent } from 'react'
import { useI18n } from '../../../../context/I18nContext'
import type { Lead } from '../../../../types/crm.types'
import { formatDate } from '../../../../i18n/format'

interface Props {
  lead: Lead
  /** Enregistre le commentaire (échange NOTE du lead) ; absent = lecture seule. */
  onAdd?: (lead: Lead, body: string) => Promise<void>
}

/** Longueur affichée dans la cellule ; le texte complet (aperçu serveur) est dans l'infobulle. */
const PREVIEW = 60
const stop = (event: SyntheticEvent) => event.stopPropagation()

/**
 * Cellule « Commentaire » : dernier commentaire tronqué (date courte, texte en infobulle) et saisie en ligne.
 * Entrée enregistre dans l'historique des échanges, sans ouvrir la fiche ; le champ `notes` n'est jamais touché.
 */
export default function CommentCell({ lead, onAdd }: Props) {
  const { t } = useI18n()
  // Commentaire ajouté depuis la cellule, affiché jusqu'à ce que la liste rechargée en porte un aussi récent.
  const [added, setAdded] = useState<{ _id: string; body: string; at: string } | null>(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const server = lead.lastComment ?? null
  const last = added && (!server || new Date(added.at) > new Date(server.at)) ? added : server

  const submit = async () => {
    const body = draft.trim()
    if (!body || busy || !onAdd) return
    setBusy(true)
    setError('')
    try {
      await onAdd(lead, body)
      setAdded({ _id: 'local', body, at: new Date().toISOString() })
      setDraft('')
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : t('crmRich.comment.failed'))
    } finally {
      setBusy(false)
    }
  }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation()
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      void submit()
    } else if (event.key === 'Escape') {
      setDraft('')
      setError('')
    }
  }
  const preview = last ? (last.body.length > PREVIEW ? `${last.body.slice(0, PREVIEW).trimEnd()}…` : last.body) : ''
  const when = last ? formatDate(last.at, { day: 'numeric', month: 'short' }) : ''

  return (
    <div className="rich-comment" onClick={stop} onDoubleClick={stop}>
      {last ? (
        <span className="rich-comment__last" title={`${when} — ${last.body}`}>
          <span className="rich-dim">{when}</span> {preview}
        </span>
      ) : (
        !onAdd && <span className="rich-dim">—</span>
      )}
      {onAdd && (
        <input
          className="rich-comment__input"
          value={draft}
          maxLength={20000}
          disabled={busy}
          placeholder={t('crmRich.comment.placeholder')}
          aria-label={t('crmRich.comment.aria', { name: lead.company })}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onClick={stop}
          onFocus={stop}
        />
      )}
      {error && (
        <span className="rich-comment__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
