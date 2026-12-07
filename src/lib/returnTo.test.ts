import { describe, expect, it } from 'vitest'
import { loginPathFor, loginUrlWithReturnTo, safeReturnTo } from './returnTo'

// Audit parcours P5 : retour après connexion, sans redirection ouverte.
describe('safeReturnTo', () => {
  it.each([
    ['/admin/crm', '/admin/crm'],
    ['/admin/crm?vue=pipeline', '/admin/crm?vue=pipeline'],
    ['/commercial/leads', '/commercial/leads'],
    ['/espace-client/invitation', '/espace-client/invitation'],
    ['/espace-client', '/espace-client'],
    ['/admin/crm#fragment', '/admin/crm'],
  ])('accepte le chemin interne %s', (raw, expected) => {
    expect(safeReturnTo(raw)).toBe(expected)
  })

  it.each([
    null,
    '',
    'admin/crm',
    '//evil.test/admin',
    '/\\evil.test/admin',
    '/admin\\..\\evil',
    'https://evil.test/admin',
    'javascript:alert(1)',
    '/admin/crm\nSet-Cookie: x',
    '/administrateur',
    '/',
    '/devis',
    '/admin/login',
    '/espace-client/login',
    '/admin/mfa-setup',
    '/admin/../devis',
  ])('refuse %s', (raw) => {
    expect(safeReturnTo(raw)).toBeNull()
  })

  it('restreint aux espaces demandés', () => {
    expect(safeReturnTo('/admin/crm', ['/espace-client'])).toBeNull()
    expect(safeReturnTo('/espace-client/projets/1', ['/espace-client'])).toBe('/espace-client/projets/1')
  })
})

describe('loginPathFor / loginUrlWithReturnTo', () => {
  it('associe chaque espace à sa page de connexion', () => {
    expect(loginPathFor('/admin/crm')).toBe('/admin/login')
    expect(loginPathFor('/commercial')).toBe('/admin/login')
    expect(loginPathFor('/espace-client/projets/1')).toBe('/espace-client/login')
    expect(loginPathFor('/devis')).toBeNull()
  })

  it('ajoute le retour encodé', () => {
    expect(loginUrlWithReturnTo('/admin/crm', '?a=1')).toBe('/admin/login?returnTo=%2Fadmin%2Fcrm%3Fa%3D1')
    expect(loginUrlWithReturnTo('/admin/login')).toBe('/admin/login')
  })
})
