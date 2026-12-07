import { useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react'
import { Check, LayoutGrid, Plus, Search, Sun, Target } from 'lucide-react'
import type { DevIssue, DevProject } from '../../../services/dev'
import { useI18n } from '../../../context/I18nContext'
import { useModalA11y } from '../../../hooks/useModalA11y'
import './CommandPalette.css'

// Normalisation insensible à la casse et aux accents pour le filtrage client.
const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

type PaletteAction = {
  id: string
  label: string
  icon: React.ReactNode
  run: () => void
}

type PaletteItem = { kind: 'action'; action: PaletteAction } | { kind: 'issue'; issue: DevIssue }

interface CommandPaletteProps {
  issues: DevIssue[]
  projects: DevProject[]
  canCreate: boolean
  onClose: () => void
  onSelectIssue: (issue: DevIssue) => void
  onNewIssue: () => void
  onOpenReviewQueue: () => void
  onToggleViewMode: () => void
  onShowToday: () => void
  onOpenCockpit: (projectId: string) => void
}

/**
 * Palette de commandes ⌘K (A6) : actions rapides + recherche dans les issues
 * déjà chargées. Pattern inspiré du SearchModal éducation (overlay + autofocus
 * + navigation clavier ↑↓/Enter/Escape).
 */
const CommandPalette = ({
  issues,
  projects,
  canCreate,
  onClose,
  onSelectIssue,
  onNewIssue,
  onOpenReviewQueue,
  onToggleViewMode,
  onShowToday,
  onOpenCockpit,
}: CommandPaletteProps) => {
  const { t } = useI18n()
  const [q, setQ] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef<HTMLDivElement | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const optionId = (idx: number) => `${listId}-opt-${idx}`

  // Dialogue modal (A11Y-11) : focus sur la recherche, piégé, arrière-plan inerte, focus rendu à la fermeture.
  useModalA11y(true, dialogRef, inputRef as RefObject<HTMLElement>)

  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const actions = useMemo<PaletteAction[]>(() => {
    const base: PaletteAction[] = []
    if (canCreate) {
      base.push({ id: 'new-issue', label: t('devA.workspace.newIssue'), icon: <Plus size={13} />, run: onNewIssue })
    }
    base.push(
      { id: 'review-queue', label: t('devA.palette.reviewQueue'), icon: <Check size={13} />, run: onOpenReviewQueue },
      { id: 'toggle-view', label: t('devA.palette.toggleView'), icon: <LayoutGrid size={13} />, run: onToggleViewMode },
      { id: 'today', label: t('devA.quickView.today'), icon: <Sun size={13} />, run: onShowToday },
      ...projects.map((p) => ({
        id: `cockpit-${p._id}`,
        label: t('devA.palette.cockpit', { key: p.key }),
        icon: <Target size={13} />,
        run: () => onOpenCockpit(p._id),
      })),
    )
    return base
  }, [t, canCreate, projects, onNewIssue, onOpenReviewQueue, onToggleViewMode, onShowToday, onOpenCockpit])

  // Liste plate des items affichés : actions matchantes puis issues (max 8).
  const items = useMemo<PaletteItem[]>(() => {
    const nq = norm(q.trim())
    const matchedActions = nq ? actions.filter((a) => norm(a.label).includes(nq)) : actions
    const matchedIssues = nq
      ? issues.filter((i) => norm(i.title).includes(nq) || norm(i.identifier).includes(nq)).slice(0, 8)
      : []
    return [
      ...matchedActions.map((action): PaletteItem => ({ kind: 'action', action })),
      ...matchedIssues.map((issue): PaletteItem => ({ kind: 'issue', issue })),
    ]
  }, [q, actions, issues])

  const execute = (item: PaletteItem) => {
    onClose()
    if (item.kind === 'action') item.action.run()
    else onSelectIssue(item.issue)
  }

  // Motif combobox : le focus reste dans le champ, les flèches déplacent l'option active.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const item = items[activeIndex]
      if (item) execute(item)
    }
  }

  // Garde l'item actif visible lors de la navigation clavier.
  useEffect(() => {
    const el = listRef.current?.querySelector('[data-active="true"]')
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const firstIssueIndex = items.findIndex((it) => it.kind === 'issue')

  return (
    <>
      <div className="dev-cmdk-backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={dialogRef} className="dev-cmdk" role="dialog" aria-modal="true" aria-label={t('devA.palette.aria')}>
        <div className="dev-cmdk-input-row">
          <Search size={14} aria-hidden="true" />
          <input
            ref={inputRef}
            role="combobox"
            aria-label={t('devA.palette.placeholder')}
            aria-expanded={items.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={items[activeIndex] ? optionId(activeIndex) : undefined}
            onKeyDown={handleKeyDown}
            className="dev-cmdk-input"
            placeholder={t('devA.palette.placeholder')}
            value={q}
            onChange={(e) => {
              // Reset de la sélection quand la requête change.
              setQ(e.target.value)
              setActiveIndex(0)
            }}
          />
          <kbd className="dev-cmdk-kbd" aria-hidden="true">
            Esc
          </kbd>
        </div>
        {items.length === 0 && (
          <div className="dev-cmdk-empty" role="status">
            {t('devA.palette.noResult', { query: q })}
          </div>
        )}
        <div className="dev-cmdk-list" ref={listRef} id={listId} role="listbox" aria-label={t('devA.palette.aria')}>
          {items.map((item, idx) => (
            <div key={item.kind === 'action' ? item.action.id : item.issue._id} role="presentation">
              {idx === 0 && item.kind === 'action' && (
                <div className="dev-cmdk-section" role="presentation">
                  {t('devA.palette.actions')}
                </div>
              )}
              {idx === firstIssueIndex && item.kind === 'issue' && (
                <div className="dev-cmdk-section" role="presentation">
                  {t('devA.palette.issues')}
                </div>
              )}
              <button
                type="button"
                id={optionId(idx)}
                role="option"
                aria-selected={idx === activeIndex}
                tabIndex={-1}
                className={'dev-cmdk-item' + (idx === activeIndex ? ' active' : '')}
                data-active={idx === activeIndex}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(item)}
              >
                {item.kind === 'action' ? (
                  <>
                    <span className="dev-cmdk-item-icon" aria-hidden="true">
                      {item.action.icon}
                    </span>
                    <span className="dev-cmdk-item-label">{item.action.label}</span>
                  </>
                ) : (
                  <>
                    <span className="dev-cmdk-item-id">{item.issue.identifier}</span>
                    <span className="dev-cmdk-item-label">{item.issue.title}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default CommandPalette
