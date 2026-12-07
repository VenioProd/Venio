import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiDownload, apiFetch, apiUpload, filenameFromContentDisposition, isNetworkError } from '../api'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('api client', () => {
  it('sends JSON requests with same-origin credentials and returns the parsed payload', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } }),
      )
    vi.stubGlobal('fetch', fetchMock)

    await expect(
      apiFetch<{ ok: boolean }>('/api/example', { method: 'POST', body: JSON.stringify({ name: 'Venio' }) }),
    ).resolves.toEqual({
      ok: true,
    })

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/example',
      expect.objectContaining({ credentials: 'same-origin', method: 'POST', body: JSON.stringify({ name: 'Venio' }) }),
    )
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(new Headers(init.headers).get('content-type')).toBe('application/json')
  })

  it('honors explicit credential options for cookie-free public endpoints', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    vi.stubGlobal('fetch', fetchMock)

    await apiFetch('/api/public/analytics/event', {
      method: 'POST',
      body: JSON.stringify({ event: 'page_view' }),
      credentials: 'omit',
      keepalive: true,
    })

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(init.credentials).toBe('omit')
    expect(init.keepalive).toBe(true)
  })

  it('retains the status, message and JSON payload in ApiError', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: 'Accès refusé', reason: 'missing-role' }), {
          status: 403,
          headers: { 'content-type': 'application/json' },
        }),
      ),
    )

    await expect(apiFetch('/api/protected')).rejects.toMatchObject({
      name: 'ApiError',
      status: 403,
      message: 'Accès refusé',
      payload: { error: 'Accès refusé', reason: 'missing-role' },
    })
  })

  it('does not force a JSON content type for multipart uploads', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ uploaded: true }), { headers: { 'content-type': 'application/json' } }),
      )
    vi.stubGlobal('fetch', fetchMock)
    const formData = new FormData()
    formData.append('file', new Blob(['content'], { type: 'text/plain' }), 'note.txt')

    await expect(apiUpload('/api/upload', formData)).resolves.toEqual({ uploaded: true })

    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(new Headers(init.headers).has('content-type')).toBe(false)
    expect(init.body).toBe(formData)
    expect(init.credentials).toBe('same-origin')
  })

  it('uses the RFC 5987 filename and sanitizes unsafe path characters', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response('content', {
          headers: {
            'content-type': 'text/plain',
            'content-disposition':
              "attachment; filename=ignored.txt; filename*=UTF-8''..%2Ffacture%20%C3%A9t%C3%A9.txt",
          },
        }),
      ),
    )

    const result = await apiDownload('/api/file')

    expect(result.filename).toBe('facture été.txt')
    expect(result.contentType).toBe('text/plain')
    await expect(result.blob.text()).resolves.toBe('content')
  })

  it('handles quoted filenames containing semicolons and rejects unsafe empty names', () => {
    expect(filenameFromContentDisposition('attachment; filename="budget; final.pdf"')).toBe('budget; final.pdf')
    expect(filenameFromContentDisposition('attachment; filename="../.."')).toBeNull()
  })

  it('turns a raw network failure into an understandable French message (audit UX-17)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const error = await apiFetch('/api/example').catch((caught: unknown) => caught)
    expect(isNetworkError(error)).toBe(true)
    expect(error).toMatchObject({ status: 0, message: expect.stringContaining('Connexion impossible') })
    expect((error as Error).message).not.toContain('Failed to fetch')
  })

  it('lets a deliberate abort through untouched', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError')))
    await expect(apiFetch('/api/example')).rejects.toMatchObject({ name: 'AbortError' })
  })

  it('never surfaces a gateway HTML page as an error message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('<html><body>502 Bad Gateway</body></html>', { status: 502 })),
    )
    await expect(apiFetch('/api/example')).rejects.toMatchObject({
      status: 502,
      message: expect.stringContaining('momentanément indisponible'),
    })
  })

  it('retains non-JSON download errors as their payload', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('Service indisponible', { status: 503 })))

    await expect(apiDownload('/api/file')).rejects.toMatchObject({
      status: 503,
      message: 'Service indisponible',
      payload: 'Service indisponible',
    })
  })

  it('redirects an expired admin session to the MFA enrollment flow once', async () => {
    const replace = vi.fn()
    vi.stubGlobal('window', {
      location: {
        pathname: '/admin/comptabilite',
        search: '?periode=2026',
        replace,
      },
    })
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ error: 'MFA_SETUP_REQUIRED', message: 'Configurez la MFA avant de continuer.' }),
            { status: 403, headers: { 'content-type': 'application/json' } },
          ),
        ),
    )

    await expect(apiFetch('/api/admin/accounting/entries')).rejects.toMatchObject({
      status: 403,
      message: 'Configurez la MFA avant de continuer.',
    })
    expect(replace).toHaveBeenCalledWith('/admin/mfa-setup?returnTo=%2Fadmin%2Fcomptabilite%3Fperiode%3D2026')
  })
  it.each([
    ['/admin/login', null],
    ['/espace-client/login', null],
    ['/admin/crm', '/admin/login?returnTo=%2Fadmin%2Fcrm'],
    ['/commercial/leads', '/admin/login?returnTo=%2Fcommercial%2Fleads'],
    ['/espace-client/projets/p1', '/espace-client/login?returnTo=%2Fespace-client%2Fprojets%2Fp1'],
    ['/espace-client/invitation', '/espace-client/login?returnTo=%2Fespace-client%2Finvitation'],
    ['/', null],
  ])('on 401 from %s, redirects to %s', async (pathname, expected) => {
    const location = { pathname, search: '', hash: '#secret', href: 'unchanged' }
    vi.stubGlobal('window', { location })
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: 'Non authentifié' }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        }),
      ),
    )

    await expect(apiFetch('/api/auth/me')).rejects.toMatchObject({ status: 401 })
    expect(location.href).toBe(expected ?? 'unchanged')
  })

  it('keeps the query string but never the fragment in returnTo', async () => {
    const location = { pathname: '/admin/crm', search: '?vue=pipeline', hash: '#jeton', href: 'unchanged' }
    vi.stubGlobal('window', { location })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 401 })))
    await expect(apiFetch('/api/admin/crm')).rejects.toMatchObject({ status: 401 })
    expect(location.href).toBe('/admin/login?returnTo=%2Fadmin%2Fcrm%3Fvue%3Dpipeline')
  })
})
