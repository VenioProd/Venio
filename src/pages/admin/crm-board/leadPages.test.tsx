import { act, renderHook, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { apiFetch } from '../../../lib/api'
import { useLeadPages } from './leadPages'

vi.mock('../../../lib/api', () => ({ apiFetch: vi.fn() }))

it('poursuit avec un curseur qui avance malgré une page entièrement en doublon', async () => {
  const first = { _id: 'first' }
  const last = { _id: 'last' }
  const fetchPage = vi.mocked(apiFetch)
  fetchPage.mockResolvedValueOnce({ leads: [first], nextCursor: 'first-page' })
  fetchPage.mockResolvedValueOnce({ leads: [first], nextCursor: 'duplicate-page' })
  fetchPage.mockResolvedValueOnce({ leads: [last], nextCursor: 'duplicate-page' })
  const params = new URLSearchParams({ rows: '1' })
  const { result } = renderHook(() => useLeadPages('paged=true', 'liste', params, 0))

  await waitFor(() => expect(result.current.table.nextCursor).toBe('first-page'))
  act(() => result.current.loadMore())
  await waitFor(() => expect(result.current.table.leads).toEqual([first, last]))
  expect(fetchPage).toHaveBeenCalledTimes(3)
  expect(result.current.table.nextCursor).toBeNull()
})
