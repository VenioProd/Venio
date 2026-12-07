import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const apiFetch = vi.hoisted(() => vi.fn())
vi.mock('../../../lib/api', () => ({ apiFetch, apiDownload: vi.fn(), apiUpload: vi.fn() }))

import { useMissions } from './useMissions'
import { errorMessage } from '../../../lib/errorMessage'
import type { Mission } from './types'

const mission = { _id: 'm1', title: 'Mission', steps: [], deliverables: [] } as unknown as Mission

describe('useMissions — échecs visibles (audit ROB-09)', () => {
  beforeEach(() => apiFetch.mockReset())

  it('signale un enregistrement refusé au lieu de l’avaler', async () => {
    apiFetch.mockResolvedValueOnce({ missions: [mission] })
    const showToast = vi.fn()
    const { result } = renderHook(() => useMissions({ viewTab: 'missions', showToast }))
    await waitFor(() => expect(result.current.missions).toHaveLength(1))

    apiFetch.mockRejectedValueOnce(new Error('Mission verrouillée'))
    await act(() => result.current.handleMissionStatusUpdate('m1', 'p1', 'DONE'))

    expect(showToast).toHaveBeenCalledWith('Mission verrouillée', 'error')
    expect(result.current.missions[0]).toBe(mission)
  })

  it('signale aussi l’échec du chargement', async () => {
    apiFetch.mockRejectedValueOnce(new TypeError(''))
    const showToast = vi.fn()
    renderHook(() => useMissions({ viewTab: 'missions', showToast }))
    await waitFor(() => expect(showToast).toHaveBeenCalledWith(errorMessage(null), 'error'))
  })
})

describe('errorMessage', () => {
  it('reprend le message de l’API, sinon un libellé générique', () => {
    expect(errorMessage(new Error('Refusé'))).toBe('Refusé')
    expect(errorMessage('Hors ligne')).toBe('Hors ligne')
    expect(errorMessage(new Error('  '))).toBe(errorMessage(undefined))
    expect(errorMessage(undefined)).not.toBe('')
  })
})
