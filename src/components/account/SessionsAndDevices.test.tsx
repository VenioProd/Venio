import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiFetch } from '../../lib/api'
import SessionsAndDevices, { describeUserAgent } from './SessionsAndDevices'

vi.mock('../../lib/api', () => ({ apiFetch: vi.fn() }))

const CHROME_MAC =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'
const FIREFOX_WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:130.0) Gecko/20100101 Firefox/130.0'

let sessions: Array<Record<string, unknown>>
let devices: Array<Record<string, unknown>>

describe('describeUserAgent', () => {
  it('reconnaît le navigateur et le système', () => {
    expect(describeUserAgent(CHROME_MAC)).toEqual({ browser: 'Chrome', os: 'macOS' })
    expect(describeUserAgent(FIREFOX_WIN)).toEqual({ browser: 'Firefox', os: 'Windows' })
    expect(describeUserAgent('')).toEqual({ browser: null, os: null })
  })
})

describe('SessionsAndDevices', () => {
  beforeEach(() => {
    sessions = [
      {
        id: 's1',
        createdAt: '2026-12-01T10:00:00Z',
        expiresAt: '2026-12-08T10:00:00Z',
        userAgent: CHROME_MAC,
        ip: '203.0.113.7',
        assisted: false,
        current: true,
      },
      {
        id: 's2',
        createdAt: '2026-12-02T10:00:00Z',
        expiresAt: '2026-12-09T10:00:00Z',
        userAgent: FIREFOX_WIN,
        ip: '',
        assisted: false,
        current: false,
      },
    ]
    devices = [
      {
        id: 'd1',
        name: 'iPhone de Camille',
        platform: 'ios',
        model: 'iPhone',
        createdAt: '2026-11-01T10:00:00Z',
        pushEnabled: true,
        current: false,
      },
    ]
    vi.mocked(apiFetch).mockReset()
    vi.mocked(apiFetch).mockImplementation(async (path: string, init?: RequestInit) => {
      if (path === '/api/auth/sessions') return { sessions }
      if (path === '/api/auth/mobile/devices') return { devices }
      if (path === '/api/auth/sessions/s2' && init?.method === 'DELETE') {
        sessions = sessions.filter((s) => s.id !== 's2')
        return undefined
      }
      if (path === '/api/auth/sessions/revoke-others') {
        sessions = sessions.filter((s) => s.current)
        return { revoked: 1 }
      }
      if (path === '/api/auth/mobile/devices/d1' && init?.method === 'DELETE') {
        devices = []
        return undefined
      }
      throw new Error(`Unexpected path: ${path}`)
    })
  })

  it('liste sessions et appareils, sans bouton de fermeture sur la session courante', async () => {
    render(<SessionsAndDevices />)
    const list = await screen.findByTestId('web-sessions')
    expect(within(list).getByText('Chrome sur macOS')).toBeInTheDocument()
    expect(within(list).getByText('Firefox sur Windows')).toBeInTheDocument()
    expect(within(list).getAllByRole('button')).toHaveLength(1)
    expect(screen.getByText('iPhone de Camille')).toBeInTheDocument()
  })

  it('ferme une autre session et affiche la confirmation', async () => {
    render(<SessionsAndDevices />)
    fireEvent.click(await screen.findByRole('button', { name: 'Fermer la session Firefox sur Windows' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Session fermée.')
    await waitFor(() => expect(screen.queryByText('Firefox sur Windows')).not.toBeInTheDocument())
  })

  it('demande confirmation avant de fermer les autres sessions', async () => {
    render(<SessionsAndDevices />)
    fireEvent.click(await screen.findByRole('button', { name: 'Fermer les autres sessions' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Fermer les autres sessions' }))
    expect(await screen.findByRole('status')).toHaveTextContent('1 session(s) fermée(s).')
    expect(apiFetch).toHaveBeenCalledWith('/api/auth/sessions/revoke-others', { method: 'POST' })
  })

  it('déconnecte un appareil de l’app après confirmation', async () => {
    render(<SessionsAndDevices />)
    fireEvent.click(await screen.findByRole('button', { name: 'Fermer la session iPhone de Camille' }))
    const dialog = await screen.findByRole('alertdialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Déconnecter l’appareil' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Appareil déconnecté.')
    expect(await screen.findByText('Aucun appareil connecté à l’application.')).toBeInTheDocument()
  })
})
