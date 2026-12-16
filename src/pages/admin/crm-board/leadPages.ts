import { useCallback, useEffect, useRef, useState } from 'react'
import { translate } from '../../../i18n'
import { apiFetch } from '../../../lib/api'
import type { Lead } from '../../../types/crm.types'
import { CRM_STATUSES } from './constants'

export interface LeadPageSummary {
  _id: string
  count: number
  budget: number
  weighted: number
  idle: number
  late: number
  closedThisMonth: number
  closedBudget: number
}

interface LeadPage {
  leads: Lead[]
  nextCursor: string | null
  summary?: LeadPageSummary[]
  sources?: string[]
  tags?: string[]
}

export interface LeadPageState extends LeadPage {
  loading: boolean
  error: boolean
}

export const KANBAN_PREVIEW = 8
const TABLE_PAGE_SIZE = 100
const KANBAN_PAGE_SIZE = 40
const EMPTY_PAGE: LeadPageState = { leads: [], nextCursor: null, loading: false, error: false }

export function clearLeadPageSizes(params: URLSearchParams) {
  params.delete('rows')
  for (const { key } of CRM_STATUSES) params.delete(`columnRows_${key}`)
}

export function leadPageQuery(params: URLSearchParams, project: string, entity: string, signed: boolean) {
  const query = new URLSearchParams({ paged: 'true', bucket: signed ? 'signed' : 'pipeline' })
  for (const key of ['status', 'sort', 'dir', 'priority', 'source', 'temperature', 'tag', 'late', 'big']) {
    const value = params.get(key)
    if (value && (key !== 'status' || CRM_STATUSES.some((status) => status.key === value))) query.set(key, value)
  }
  const owner = params.get('owner')
  const search = params.get('q')?.trim()
  if (owner) query.set('assignedTo', owner)
  if (search) query.set('search', search)
  if (params.get('archived') === '1') query.set('archived', 'true')
  if (project) query.set('project', project)
  if (entity) query.set('entity', entity)
  return query.toString()
}

type Pages = Record<string, LeadPageState>
type PageTargets = Record<string, number>

function fetchPage(query: string, key: string, limit: number, cursor: string | null, signal?: AbortSignal) {
  const params = new URLSearchParams(query)
  params.set('limit', String(limit))
  if (key !== 'table' && key !== 'summary') params.set('status', key)
  if (cursor) params.set('cursor', cursor)
  else if (key === 'table' || key === 'summary') {
    params.set('summary', 'true')
    params.set('options', 'true')
  }
  return apiFetch<LeadPage>(`/api/admin/crm/leads?${params}`, { signal })
}

export function useLeadPages(
  query: string,
  mode: 'liste' | 'kanban' | 'file' | 'detail',
  params: URLSearchParams,
  revision: number,
) {
  const search = new URLSearchParams(query).get('search')
  const [debouncedSearch, setDebouncedSearch] = useState(search)
  const searchReady = search === debouncedSearch
  useEffect(() => {
    if (searchReady) return
    const timer = window.setTimeout(() => setDebouncedSearch(search), 300)
    return () => window.clearTimeout(timer)
  }, [search, searchReady])

  const requestKey = `${mode}:${revision}:${query}`
  const [result, setResult] = useState<{ key: string; pages: Pages }>({ key: '', pages: {} })
  const targets = useRef<PageTargets>({})
  useEffect(() => {
    targets.current = { table: Number(params.get('rows')) || TABLE_PAGE_SIZE }
    for (const { key } of CRM_STATUSES) targets.current[key] = Number(params.get(`columnRows_${key}`)) || KANBAN_PREVIEW
  }, [params])
  const active = useRef<{
    key: string
    controller: AbortController
    pages: Pages
  } | null>(null)

  const load = useCallback(
    async (key: string, minimum: number, initialLimit: number) => {
      const batch = active.current
      if (!batch || batch.key !== requestKey) return
      const previous = batch.pages[key] ?? EMPTY_PAGE
      if (previous.loading) return

      const put = (page: LeadPageState) => {
        if (batch.controller.signal.aborted) return
        batch.pages = { ...batch.pages, [key]: page }
        setResult({ key: batch.key, pages: batch.pages })
      }
      put({ ...previous, loading: true, error: false })
      const pageSize = key === 'table' ? TABLE_PAGE_SIZE : KANBAN_PAGE_SIZE
      let current = previous
      try {
        do {
          const response = await fetchPage(
            query,
            key,
            current.leads.length ? pageSize : initialLimit,
            current.nextCursor,
            batch.controller.signal,
          )
          const leads = new Map(current.leads.map((lead) => [lead._id, lead]))
          for (const lead of response.leads) {
            if (!leads.has(lead._id)) leads.set(lead._id, lead)
          }
          const stalled = response.nextCursor === current.nextCursor
          current = {
            ...current,
            ...response,
            leads: [...leads.values()],
            nextCursor: stalled ? null : response.nextCursor,
            loading: true,
            error: false,
          }
          put(current)
        } while (!batch.controller.signal.aborted && current.nextCursor && current.leads.length < minimum)
        put({ ...current, loading: false })
      } catch {
        put({ ...current, loading: false, error: true })
      }
    },
    [query, requestKey],
  )

  useEffect(() => {
    if (!searchReady || mode === 'file' || mode === 'detail') return
    const controller = new AbortController()
    active.current = { key: requestKey, controller, pages: {} }
    void Promise.resolve().then(() => {
      if (controller.signal.aborted) return
      if (mode === 'liste') void load('table', targets.current.table, TABLE_PAGE_SIZE)
      else {
        void load('summary', 1, 1)
        const status = new URLSearchParams(query).get('status')
        for (const { key } of CRM_STATUSES) {
          if (key !== 'WON' && (!status || key === status)) void load(key, targets.current[key], KANBAN_PREVIEW)
        }
      }
    })
    return () => {
      controller.abort()
      active.current = null
    }
  }, [requestKey, searchReady, mode, query, load])

  const pages = result.key === requestKey ? result.pages : {}
  const table = pages.table ?? { ...EMPTY_PAGE, loading: mode === 'liste' }
  const summary = mode === 'kanban' ? pages.summary : pages.table
  const loadMore = (key = 'table') => {
    const page = pages[key]
    if (page?.nextCursor || page?.error)
      void load(key, page.leads.length + 1, key === 'table' ? TABLE_PAGE_SIZE : key === 'summary' ? 1 : KANBAN_PREVIEW)
  }
  const updateLead = (id: string, lead: Lead | null) => {
    const batch = active.current
    if (!batch || batch.key !== requestKey) return
    const entries = Object.entries(batch.pages)
    const previous = entries.flatMap(([, page]) => page.leads).find((row) => row._id === id)
    batch.pages = Object.fromEntries(
      entries.map(([key, page]) => {
        if (key === 'summary') return [key, page]
        const index = page.leads.findIndex((row) => row._id === id)
        const leads = page.leads.filter((row) => row._id !== id)
        if (
          lead &&
          Boolean(lead.archivedAt) === (params.get('archived') === '1') &&
          (key === lead.status ||
            (key === 'table' && (lead.status === 'WON') === (new URLSearchParams(query).get('bucket') === 'signed')))
        ) {
          if (index >= 0) leads.splice(index, 0, lead)
          else if (previous || key !== 'table') leads.unshift(lead)
        }
        return [key, { ...page, leads }]
      }),
    )
    setResult({ key: batch.key, pages: batch.pages })
  }

  const exportRows = async function* (): AsyncGenerator<Lead[]> {
    const response = await fetch(`/api/admin/crm/leads/export-rows?${query}`)
    if (!response.ok || !response.body) throw new Error(translate('shared.api.serverError'))

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let pending = ''
    try {
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        const lines = (pending + decoder.decode(value, { stream: true })).split('\n')
        pending = lines.pop() ?? ''
        for (const line of lines) yield JSON.parse(line) as Lead[]
      }
      if (pending) throw new Error(translate('shared.api.serverError'))
    } finally {
      await reader.cancel()
    }
  }

  return { pages, table, summary, loadMore, exportRows, updateLead }
}
