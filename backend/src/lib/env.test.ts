import { describe, expect, it, vi } from 'vitest'
import { checkEnv, EnvValidationError, validateEnv } from './env.js'

const KEY = 'a'.repeat(64)
const production = {
  NODE_ENV: 'production',
  MONGODB_URI: 'mongodb://db/venio',
  CREDENTIALS_KEY: 'un-secret-aleatoire-suffisamment-long',
  ENCRYPTION_KEY: KEY,
  PUBLIC_APP_URL: 'https://venio.paris',
  SENTRY_DSN: 'https://key@o1.ingest.sentry.io/1',
}
const silent = { warn: vi.fn(), info: vi.fn() }

describe('validation de l’environnement au démarrage', () => {
  it('accepte une configuration de production complète', () => {
    expect(checkEnv(production)).toMatchObject({ errors: [], warnings: [] })
    expect(() => validateEnv(production, silent)).not.toThrow()
  })

  it('refuse de démarrer en production sans les variables obligatoires, en les listant toutes', () => {
    let error: unknown
    try {
      validateEnv({ NODE_ENV: 'production' }, silent)
    } catch (err) {
      error = err
    }
    expect(error).toBeInstanceOf(EnvValidationError)
    const message = (error as Error).message
    for (const name of ['MONGODB_URI', 'CREDENTIALS_KEY', 'ENCRYPTION_KEY', 'PUBLIC_APP_URL']) {
      expect(message).toContain(name)
    }
    expect((error as EnvValidationError).problems).toHaveLength(4)
  })

  it('reprend les variables de repli : JWT_SECRET pour le secret, anciennes URL pour PUBLIC_APP_URL', () => {
    const legacy = { ...production, CREDENTIALS_KEY: '', JWT_SECRET: 'ancien-secret', PUBLIC_APP_URL: '' }
    expect(checkEnv({ ...legacy, CLIENT_URL: 'https://venio.paris/espace-client' }).errors).toEqual([])
    expect(checkEnv({ ...legacy, CORS_ORIGIN: 'https://venio.paris,https://www.venio.paris' }).errors).toEqual([])
    expect(checkEnv(legacy).errors).toEqual([expect.stringContaining('PUBLIC_APP_URL')])
  })

  it('refuse la valeur d’exemple et une clé de chiffrement mal formée', () => {
    const errors = checkEnv({ ...production, CREDENTIALS_KEY: 'change_me', ENCRYPTION_KEY: 'trop-courte' }).errors
    expect(errors).toHaveLength(2)
    expect(errors.join(' ')).toMatch(/valeur d’exemple/)
    expect(errors.join(' ')).toMatch(/ENCRYPTION_KEY : 64 caractères/)
  })

  it('bloque un DSN Sentry ou un port invalides, avertit seulement pour les réglages facultatifs', () => {
    const result = checkEnv({ ...production, SENTRY_DSN: 'pas-une-url', PORT: 'http', MAX_BACKUPS: 'beaucoup' })
    expect(result.errors.map((e) => e.split(' ')[0])).toEqual(['PORT', 'SENTRY_DSN'])
    expect(result.warnings).toEqual([expect.stringContaining('MAX_BACKUPS ignorée')])
  })

  it('reste permissive hors production, et avertit si Sentry manque en production', () => {
    expect(checkEnv({ MONGODB_URI: 'mongodb://localhost/venio' }).errors).toEqual([])
    expect(checkEnv({}).errors).toEqual([expect.stringContaining('MONGODB_URI')])
    const { SENTRY_DSN: _omit, ...withoutSentry } = production
    expect(checkEnv(withoutSentry).warnings).toEqual([expect.stringContaining('SENTRY_DSN absent')])
  })

  it('traite une variable vide (`SENTRY_DSN=`) comme absente, sans bloquer le démarrage', () => {
    expect(checkEnv({ MONGODB_URI: 'mongodb://localhost/venio', SENTRY_DSN: '', PORT: ' ' }).errors).toEqual([])
    const result = checkEnv({ ...production, SENTRY_DSN: '' })
    expect(result.errors).toEqual([])
    expect(result.warnings).toEqual([expect.stringContaining('SENTRY_DSN absent')])
  })

  it('résume les fonctionnalités actives sans afficher de secret', () => {
    const info = vi.fn()
    validateEnv({ ...production, SMTP_HOST: 'smtp.example.test', MFA_ENABLED: 'TRUE' }, { warn: vi.fn(), info })
    const line = String(info.mock.calls[0]![0])
    expect(line).toContain('sentry=oui')
    expect(line).toContain('email=oui')
    expect(line).toContain('stripe=non')
    expect(line).toContain('mfaEnforced=oui')
    expect(line).not.toContain(KEY)
  })
})
