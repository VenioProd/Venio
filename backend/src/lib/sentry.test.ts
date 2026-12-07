import { afterEach, describe, expect, it, vi } from 'vitest'
import { initSentry, scrubPersonalData, sentryConfigurationWarning } from './sentry.js'

describe('Sentry en production', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('signale explicitement un DSN absent en production, sans bloquer le démarrage', () => {
    expect(sentryConfigurationWarning({ NODE_ENV: 'production' })).toMatch(/SENTRY_DSN absent en production/)
    expect(
      sentryConfigurationWarning({ NODE_ENV: 'production', SENTRY_DSN: 'https://k@o1.ingest.sentry.io/1' }),
    ).toBeNull()
    expect(sentryConfigurationWarning({ NODE_ENV: 'development' })).toBeNull()

    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('SENTRY_DSN', '')
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => initSentry()).not.toThrow()
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('SENTRY_DSN absent en production'))
    warn.mockRestore()
  })

  it('retire e-mails et numéros des messages d’erreur envoyés', () => {
    expect(scrubPersonalData('Relance échouée pour alice.martin+crm@example.fr (+33 6 12 34 56 78)')).toBe(
      'Relance échouée pour [email] ([téléphone])',
    )
    expect(scrubPersonalData('Appel au 06 12 34 56 78')).toBe('Appel au [téléphone]')
    expect(scrubPersonalData('Timeout après 30000 ms le 2026-12-07')).toBe('Timeout après 30000 ms le 2026-12-07')
  })
})
