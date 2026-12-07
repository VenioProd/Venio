import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiFetch } from '../api'
import { isStepUpRequired, setStepUpPrompt } from '../mfaStepUp'

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
}

const STEP_UP = { error: 'MFA_STEP_UP_REQUIRED', message: 'Une vérification MFA récente est requise.' }
let restorePrompt: (() => void) | null = null

afterEach(() => {
  vi.unstubAllGlobals()
  restorePrompt?.()
  restorePrompt = null
})

describe('élévation MFA à la demande (S-05)', () => {
  it('ne réagit qu’à un 403 MFA_STEP_UP_REQUIRED hors des routes 2FA', () => {
    expect(isStepUpRequired(403, STEP_UP, '/api/admin/accounting/fec')).toBe(true)
    expect(isStepUpRequired(403, STEP_UP, '/api/admin/2fa/step-up')).toBe(false)
    expect(isStepUpRequired(403, { error: 'Forbidden' }, '/api/admin/accounting')).toBe(false)
    expect(isStepUpRequired(401, STEP_UP, '/api/admin/accounting')).toBe(false)
  })

  it('demande un code, élève la session puis rejoue la requête une fois', async () => {
    const prompt = vi.fn(async () => '123 456')
    restorePrompt = setStepUpPrompt(prompt)
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(json(STEP_UP, 403))
      .mockResolvedValueOnce(json({ mfaVerifiedAt: Date.now() }))
      .mockResolvedValueOnce(json({ ok: true }))
    vi.stubGlobal('fetch', fetchMock)

    await expect(apiFetch('/api/admin/tool-access', { method: 'POST', body: '{"name":"x"}' })).resolves.toEqual({
      ok: true,
    })
    expect(prompt).toHaveBeenCalledOnce()
    const [stepUpPath, stepUpInit] = fetchMock.mock.calls[1] as [string, RequestInit]
    expect(stepUpPath).toBe('/api/admin/2fa/step-up')
    expect(JSON.parse(String(stepUpInit.body))).toEqual({ code: '123456' })
    const [replayPath, replayInit] = fetchMock.mock.calls[2] as [string, RequestInit]
    expect(replayPath).toBe('/api/admin/tool-access')
    expect(replayInit.body).toBe('{"name":"x"}')
  })

  it('envoie un code de secours tel quel et redemande après un code refusé', async () => {
    const prompt = vi.fn().mockResolvedValueOnce('000000').mockResolvedValueOnce('ABCDE-12345')
    restorePrompt = setStepUpPrompt(prompt)
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(json(STEP_UP, 403))
      .mockResolvedValueOnce(json({ error: 'Code MFA invalide' }, 401))
      .mockResolvedValueOnce(json({ mfaVerifiedAt: Date.now() }))
      .mockResolvedValueOnce(json({ ok: true }))
    vi.stubGlobal('fetch', fetchMock)

    await apiFetch('/api/admin/backups')
    expect(prompt).toHaveBeenNthCalledWith(2, true)
    expect(JSON.parse(String((fetchMock.mock.calls[2] as [string, RequestInit])[1].body))).toEqual({
      recoveryCode: 'ABCDE-12345',
    })
  })

  it('rend l’erreur d’origine quand la saisie est annulée', async () => {
    restorePrompt = setStepUpPrompt(async () => null)
    const fetchMock = vi.fn().mockResolvedValueOnce(json(STEP_UP, 403))
    vi.stubGlobal('fetch', fetchMock)

    await expect(apiFetch('/api/admin/backups')).rejects.toMatchObject({ status: 403, payload: STEP_UP })
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  it('ne rejoue qu’une fois, sans boucle si l’élévation ne suffit pas', async () => {
    const prompt = vi.fn(async () => '123456')
    restorePrompt = setStepUpPrompt(prompt)
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(json(STEP_UP, 403))
      .mockResolvedValueOnce(json({ mfaVerifiedAt: Date.now() }))
      .mockResolvedValueOnce(json(STEP_UP, 403))
    vi.stubGlobal('fetch', fetchMock)

    await expect(apiFetch('/api/admin/backups')).rejects.toMatchObject({ status: 403 })
    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(prompt).toHaveBeenCalledOnce()
  })

  it('partage une seule saisie entre des requêtes refusées en même temps', async () => {
    const prompt = vi.fn(async () => '123456')
    restorePrompt = setStepUpPrompt(prompt)
    const fetchMock = vi.fn(async (path: string) => {
      if (path === '/api/admin/2fa/step-up') return json({ mfaVerifiedAt: Date.now() })
      const replayed = fetchMock.mock.calls.filter(([called]) => called === path).length > 1
      return replayed ? json({ path }) : json(STEP_UP, 403)
    })
    vi.stubGlobal('fetch', fetchMock)

    await Promise.all([apiFetch('/api/admin/a'), apiFetch('/api/admin/b')])
    expect(prompt).toHaveBeenCalledOnce()
  })
})
