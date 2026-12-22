import RecipePager from './RecipePager'
import { useMemo, useState, useRef } from 'react'
import { useI18n } from '../../context/I18nContext'
import type { TesterRun } from '../../services/betaTester'
import { SCENARIO_STATUS_LABEL_KEY } from '../admin/beta/helpers'
import { featureOf, normalizeSearch, personalStatus, type RecipeItem } from './recipe'
import './Recipe.css'

const PAGE_SIZE = 25
export type RecipeSelection = { label: string; ids: Set<string> }
interface Options<T> {
  personal?: (scenario: T) => TesterRun | undefined
  initialSelection?: RecipeSelection
  focusId?: string | null
}

export function useRecipe<T extends RecipeItem>(items: T[], { personal, focusId, initialSelection }: Options<T> = {}) {
  const { t } = useI18n()
  const [selection, setSelection] = useState(initialSelection)
  const [query, setQuery] = useState('')
  const [feature, setFeature] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(0)
  const index = useMemo(
    () =>
      items.map((item) => ({
        item,
        group: featureOf(item),
        text: normalizeSearch([item.identifier, item.title, item.description].join(' ')),
      })),
    [items],
  )
  const terms = normalizeSearch(query).split(/\s+/)
  const counts = new Map<string, number>()
  let selectedCount = 0
  let pending = 0
  const filtered: T[] = []
  for (const { item, group, text } of index) {
    if (selection && !selection.ids.has(item.identifier)) continue
    selectedCount++
    const state = personal ? personalStatus(personal(item)) : item.summaryStatus
    counts.set(group, (counts.get(group) ?? 0) + 1)
    const needsTest = personal ? state === 'NOT_TESTED' || state === 'TO_RETEST' : state !== 'OK'
    if (needsTest) pending++
    if (feature !== null && group !== feature) continue
    if (status === 'pending' ? !needsTest : status && state !== status) continue
    if (terms.every((term) => text.includes(term))) filtered.push(item)
  }
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages - 1)
  const focusIndex = focusId ? filtered.findIndex((s) => s._id === focusId) : -1
  // A new suggestion owns the page only once. Subsequent manual paging stays free.
  const [previousFocus, setPreviousFocus] = useState<string | null>()
  if (focusId !== previousFocus) {
    setPreviousFocus(focusId)
    if (focusIndex >= 0) setPage(Math.floor(focusIndex / PAGE_SIZE))
  }
  function reset() {
    setSelection(undefined)
    setQuery('')
    setFeature(null)
    setStatus('')
    setPage(0)
  }
  if (feature !== null && !counts.has(feature)) counts.set(feature, 0)
  const groups = [...counts.keys()].sort((a, b) => a.localeCompare(b))
  const top = useRef<HTMLDivElement>(null)
  const footer = pages > 1 && (
    <div className="recipe-tools recipe-footer">
      <RecipePager
        footer
        current={current}
        pages={pages}
        onChange={(next) => {
          setPage(next)
          top.current?.querySelector<HTMLSelectElement>('.recipe-pager select')?.focus({ preventScroll: true })
          top.current?.scrollIntoView?.({ block: 'start' })
        }}
      />
    </div>
  )
  const controls = (
    <div ref={top} className="recipe-tools">
      {selection && (
        <p>
          <strong>{selection.label}</strong> · {selectedCount}
        </p>
      )}
      <div className="recipe-fields">
        <button
          type="button"
          aria-pressed={status === 'pending'}
          onClick={() => {
            setStatus(status === 'pending' ? '' : 'pending')
            setPage(0)
          }}
        >
          {t(personal ? 'beta.tester.pending' : 'beta.recipe.pending')} · {pending}
        </button>
        <input
          type="search"
          value={query}
          aria-label={t('beta.recipe.search')}
          placeholder={t('beta.recipe.search')}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(0)
          }}
        />
        <select
          aria-label={t('beta.recipe.verdict')}
          value={status}
          onChange={(e) => {
            setStatus(e.target.value)
            setPage(0)
          }}
        >
          <option value="">{t('beta.recipe.verdict')}</option>
          <option value="pending">{t(personal ? 'beta.tester.pending' : 'beta.recipe.pending')}</option>
          {Object.entries(SCENARIO_STATUS_LABEL_KEY).map(([id, key]) => (
            <option key={id} value={id}>
              {t(personal && id === 'BLOCKED' ? 'beta.verdict.blocked' : key)}
            </option>
          ))}
        </select>
        <select
          aria-label={t('beta.recipe.feature')}
          value={feature === null ? '' : ':' + feature}
          onChange={(e) => {
            setFeature(e.target.value ? e.target.value.slice(1) : null)
            setPage(0)
          }}
        >
          <option value="">{t('beta.recipe.feature')}</option>
          {groups.map((key) => (
            <option key={key} value={':' + key}>
              {key || t('beta.recipe.other')} ({counts.get(key)})
            </option>
          ))}
        </select>
      </div>
      <div className="recipe-pages">
        <span role="status">{t('beta.recipe.results', { count: filtered.length, total: selectedCount })}</span>
        {(selection || query || status || feature !== null) && (
          <button type="button" onClick={reset}>
            {t('beta.recipe.clear')}
          </button>
        )}
        <RecipePager current={current} pages={pages} onChange={setPage} />
      </div>
    </div>
  )
  return {
    reset,
    isFiltered: !!(query.trim() || status || feature !== null || selection),
    controls,
    footer,
    rows: filtered.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE),
    filtered,
  }
}
