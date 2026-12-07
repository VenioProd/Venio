import { describe, expect, it, vi } from 'vitest'
import { appUrl, APP_PATHS, checkAppUrlConfig, getPublicAppUrl, resolveAppUrl } from './appUrls.js'

const env = (values: Record<string, string>): NodeJS.ProcessEnv => ({ NODE_ENV: 'test', ...values })

describe('URL publique (audit options C-13)', () => {
  it('PUBLIC_APP_URL fait foi, sans barre finale', () => {
    const e = env({ PUBLIC_APP_URL: 'https://venio.paris/', CORS_ORIGIN: 'https://autre.example' })
    expect(resolveAppUrl(e)).toEqual({ value: 'https://venio.paris', variable: 'PUBLIC_APP_URL', legacy: false })
    expect(appUrl(APP_PATHS.clientLogin(), e)).toBe('https://venio.paris/espace-client/login')
  })

  it.each([
    ['APP_URL', 'https://venio.paris'],
    ['FRONTEND_URL', 'https://venio.paris/'],
    ['CLIENT_URL', 'https://venio.paris/espace-client'],
    ['ADMIN_LOGIN_URL', 'https://venio.paris/admin/login'],
    ['CRM_URL', 'https://venio.paris/admin/crm'],
    ['CORS_ORIGIN', 'https://venio.paris,https://www.venio.paris'],
  ])('relit encore l’ancienne variable %s', (name, value) => {
    const resolved = resolveAppUrl(env({ [name]: value }))
    expect(resolved).toEqual({ value: 'https://venio.paris', variable: name, legacy: true })
  })

  it('aucun repli localhost en production : erreur explicite', () => {
    const prod = { NODE_ENV: 'production' } as NodeJS.ProcessEnv
    expect(() => getPublicAppUrl(prod)).toThrow(/PUBLIC_APP_URL/)
    expect(() => checkAppUrlConfig(prod)).toThrow(/obligatoire en production/)
  })

  it('repli local hors production seulement', () => {
    expect(getPublicAppUrl(env({}))).toBe('http://localhost:5501')
  })

  it('avertit au démarrage quand une ancienne variable sert encore', () => {
    const warn = vi.fn()
    checkAppUrlConfig({ NODE_ENV: 'production', CORS_ORIGIN: 'https://venio.paris' } as NodeJS.ProcessEnv, warn)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('CORS_ORIGIN'))
    warn.mockClear()
    checkAppUrlConfig({ NODE_ENV: 'production', PUBLIC_APP_URL: 'https://venio.paris' } as NodeJS.ProcessEnv, warn)
    expect(warn).not.toHaveBeenCalled()
  })

  it('encode les segments dynamiques', () => {
    expect(APP_PATHS.clientProject('a/b')).toBe('/espace-client/projets/a%2Fb')
    expect(APP_PATHS.adminProjectTab('p1', 'billing')).toBe('/admin/projets/p1?tab=billing')
  })
})
