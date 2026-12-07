import PageHeader from '../../../components/admin/ui/PageHeader'
/**
 * Composants internes extraits de `education/index.tsx` pour passer sous 800 lignes.
 *
 * NOTE : ce fichier dépasse lui-même 800 lignes (issue de découpage à faire dans
 * un follow-up — voir issue #87). Un découpage par domaine (classes/students/
 * sessions/assignments/notes) est suggéré pour atteindre le DOD strict.
 */
import { useCallback, useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import {
  listNotes,
  createNote,
  deleteNote,
  getNote,
  type EducationClass,
  type EducationNote,
  type NoteBlock,
  type EducationTemplate,
} from '../../../services/education'
import { useI18n } from '../../../context/I18nContext'
import { translate } from '../../../i18n'
import { SessionDetailDrawer } from './SessionDetailDrawer'
import { useEducationAutosave } from './useEducationAutosave'
import { AutosaveStatus } from './AutosaveStatus'
import { NoteEditor, type BacklinkEntry } from './NoteEditor'
import { CorrectionMode } from './CorrectionMode'
import { confirmDialog } from '../../../components/ui/dialogs'

export type NoteSaveState = 'idle' | 'saving' | 'saved' | 'error'
export type ClassTab = 'overview' | 'students' | 'sessions' | 'assignments' | 'notes'

export function NotesTab({
  classId,
  templates,
  onTemplatesChanged,
}: {
  classId: string
  templates?: EducationTemplate[]
  onTemplatesChanged?: () => void
}) {
  return (
    <NotesView
      classes={[]}
      fixedLink={{ type: 'class', refId: classId }}
      templates={templates}
      onTemplatesChanged={onTemplatesChanged}
    />
  )
}

/* ─── Notes view ───────────────────────────────────────────────────────── */

export function NotesView({
  classes,
  fixedLink,
  templates,
  onTemplatesChanged: _onTemplatesChanged,
  incomingOpenId,
  onCloseIncomingOpen,
}: {
  classes: EducationClass[]
  fixedLink?: { type: 'class' | 'session' | 'assignment' | 'student'; refId: string }
  templates?: EducationTemplate[]
  onTemplatesChanged?: () => void
  incomingOpenId?: string | null
  onCloseIncomingOpen?: () => void
}) {
  const { t } = useI18n()
  const [notes, setNotes] = useState<EducationNote[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [activeNote, setActiveNote] = useState<EducationNote | null>(null)
  const { stage, restore, flush, discard, status: saveState, error: saveError } = useEducationAutosave()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const r = await listNotes(fixedLink ? { linkType: fixedLink.type, linkId: fixedLink.refId } : {})
      setNotes(r.notes.map((note) => restore('note', note._id, note)))
      setLoadError(null)
      if (!activeId && r.notes.length > 0) {
        setActiveId(r.notes[0]._id)
        setActiveNote(restore('note', r.notes[0]._id, r.notes[0]))
      }
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : translate('eduA.notes.loadError'))
    }
  }, [fixedLink, activeId, restore])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    if (!activeId) {
      setActiveNote(null)
      return
    }
    const found = notes.find((n) => n._id === activeId)
    if (found) setActiveNote((current) => (current?._id === activeId ? current : restore('note', found._id, found)))
  }, [activeId, notes, restore])

  useEffect(() => {
    if (!incomingOpenId) return
    let cancelled = false
    void (async () => {
      try {
        if (!(await flush()) || cancelled) return
        const { note } = await getNote(incomingOpenId)
        if (cancelled) return
        setNotes((current) => (current.some((item) => item._id === note._id) ? current : [note, ...current]))
        setActiveId(note._id)
        setActiveNote(restore('note', note._id, note))
        setLoadError(null)
      } catch {
        if (!cancelled) setLoadError(translate('eduA.notes.unavailable'))
      } finally {
        if (!cancelled) onCloseIncomingOpen?.()
      }
    })()
    return () => {
      cancelled = true
    }
  }, [incomingOpenId, onCloseIncomingOpen, flush, restore])

  const persist = useCallback(
    (next: EducationNote) => {
      setActiveNote(next)
      setNotes((current) => current.map((note) => (note._id === next._id ? next : note)))
      stage('note', next._id, { title: next.title, blocks: next.blocks, pinned: next.pinned, archived: next.archived })
    },
    [stage],
  )

  async function newNote() {
    if (!(await flush())) return
    try {
      const r = await createNote({
        title: translate('eduA.notes.new'),
        blocks: [{ id: makeBlockId(), type: 'paragraph', text: '', checked: false, level: 1, meta: {} }],
        links: fixedLink ? [fixedLink] : [],
      })
      await refresh()
      setActiveId(r.note._id)
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : translate('eduA.notes.createError'))
    }
  }

  return (
    <div>
      {!fixedLink && (
        <div className="edu-row between" style={{ marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <PageHeader
            eyebrow={t('adminOps.zone.education')}
            title={t('eduA.notes.title')}
            actions={
              <>
                <div className="edu-row" style={{ gap: 8 }}>
                  <AutosaveStatus status={saveState} error={saveError} onRetry={flush} />
                  <button className="edu-btn" onClick={newNote}>
                    <Plus size={14} /> {t('eduA.notes.new')}
                  </button>
                </div>
              </>
            }
          />
        </div>
      )}
      {fixedLink && (
        <div className="edu-row between" style={{ marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <strong>{t('eduA.notes.count', { count: notes.length })}</strong>
          <div className="edu-row" style={{ gap: 8 }}>
            <AutosaveStatus status={saveState} error={saveError} onRetry={flush} />
            <button className="edu-btn" onClick={newNote}>
              <Plus size={14} /> {t('eduA.notes.new')}
            </button>
          </div>
        </div>
      )}
      {(errorMessage || loadError) && (
        <div className="edu-banner-error" role="alert" style={{ marginBottom: 12 }}>
          {errorMessage || loadError}
          <button
            className="edu-btn ghost"
            style={{ marginLeft: 12 }}
            onClick={() => {
              setErrorMessage(null)
              setLoadError(null)
              refresh()
            }}
          >
            {t('eduA.common.retry')}
          </button>
        </div>
      )}
      <div className="edu-notes-layout">
        <div className="edu-notes-list">
          {notes.length === 0 ? (
            <div className="edu-empty edu-empty-compact">
              <div className="edu-empty-icon">📝</div>
              <div>{t('eduA.notes.emptyTitle')}</div>
              <div className="edu-empty-sub">{t('eduA.notes.emptyText')}</div>
              <button className="edu-btn" style={{ marginTop: 10 }} onClick={newNote}>
                <Plus size={13} /> {t('eduA.notes.first')}
              </button>
            </div>
          ) : (
            notes.map((n) => (
              // Note cliquable : le bouton du titre s'étend à tout l'élément (.edu-row-clickable).
              <div key={n._id} className={`edu-note-list-item edu-row-clickable ${activeId === n._id ? 'active' : ''}`}>
                <div className="edu-note-list-title">
                  <button
                    type="button"
                    className="edu-row-link"
                    aria-current={activeId === n._id ? 'true' : undefined}
                    onClick={async () => {
                      if (await flush()) setActiveId(n._id)
                    }}
                  >
                    {n.pinned && (
                      <span className="edu-note-list-pin" aria-hidden="true">
                        📌
                      </span>
                    )}
                    {n.title || t('eduA.note.untitled')}
                  </button>
                </div>
                <div className="edu-note-list-preview">{n.markdown.replace(/[#>*`\-]/g, '').slice(0, 80) || '—'}</div>
                {n.links.length > 0 && (
                  <div className="edu-note-list-links">{t('eduA.notes.linkCount', { count: n.links.length })}</div>
                )}
              </div>
            ))
          )}
        </div>
        <div className="edu-note-editor">
          {!activeNote ? (
            <div className="edu-empty">
              <div className="edu-empty-icon">✍️</div>
              <div>{t('eduA.notes.selectOrCreate')}</div>
              <div className="edu-empty-sub">{t('eduA.notes.slashHint')}</div>
            </div>
          ) : (
            <NoteEditor
              note={activeNote}
              onChange={persist}
              templates={templates}
              backlinks={buildBacklinks(activeNote, classes)}
              onApplyTemplate={(t) => {
                const tplBlocks = Array.isArray((t.body as { blocks?: NoteBlock[] }).blocks)
                  ? (t.body as { blocks: NoteBlock[] }).blocks.map((b) => ({ ...b, id: makeBlockId() }))
                  : []
                if (tplBlocks.length === 0) return
                persist({ ...activeNote, blocks: [...activeNote.blocks, ...tplBlocks] })
              }}
              onDelete={async () => {
                const confirmed = await confirmDialog({
                  title: t('eduA.confirm.deleteNote'),
                  message: t('eduA.notes.deleteConfirm'),
                  confirmLabel: t('eduA.confirm.deleteNote'),
                  variant: 'danger',
                })
                if (!confirmed) return
                try {
                  if (!(await flush())) return
                  await deleteNote(activeNote._id)
                  discard('note', activeNote._id)
                  setActiveId(null)
                  refresh()
                } catch (err) {
                  setErrorMessage(err instanceof Error ? err.message : t('eduA.notes.deleteError'))
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function NoteSaveIndicator({ state }: { state: NoteSaveState }) {
  const { t } = useI18n()
  if (state === 'idle') return null
  const label =
    state === 'saving' ? t('eduA.notes.saving') : state === 'saved' ? t('eduA.notes.saved') : t('common.error')
  const color = state === 'error' ? 'var(--critical)' : state === 'saved' ? 'var(--good)' : 'var(--text-secondary)'
  return (
    <span
      className="edu-pill"
      style={{ background: 'color-mix(in srgb, var(--text-primary) 6%, transparent)', color, fontSize: 11.5 }}
      aria-live="polite"
    >
      {label}
    </span>
  )
}

export function makeBlockId() {
  return Math.random().toString(36).slice(2, 10)
}

/** Compose un tableau de backlinks à partir des links de la note + contexte. */

export function buildBacklinks(
  note: EducationNote,
  classes: EducationClass[],
  onOpenClass?: (id: string) => void,
): BacklinkEntry[] {
  const map = new Map<string, EducationClass>()
  classes.forEach((c) => map.set(c._id, c))
  return note.links.map((l) => {
    if (l.type === 'class') {
      const c = map.get(l.refId)
      return {
        type: l.type,
        refId: l.refId,
        label: c?.name ?? translate('eduA.notes.backlinkClass', { id: l.refId.slice(-6) }),
        meta: c ? [c.school, c.level].filter(Boolean).join(' · ') : undefined,
        onOpen: onOpenClass ? () => onOpenClass(l.refId) : undefined,
      }
    }
    return {
      type: l.type,
      refId: l.refId,
      label: translate(
        l.type === 'session'
          ? 'eduA.notes.backlinkSession'
          : l.type === 'assignment'
            ? 'eduA.notes.backlinkAssignment'
            : 'eduA.notes.backlinkStudent',
        { id: l.refId.slice(-6) },
      ),
    }
  })
}

/* ─── Sessions standalone view ─────────────────────────────────────────── */
