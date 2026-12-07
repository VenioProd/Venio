import express from 'express'
import request from 'supertest'
import { afterEach, describe, expect, it, vi } from 'vitest'

const captured = vi.hoisted(() => ({ errors: [] as unknown[], tags: [] as Record<string, string>[] }))
vi.mock('./sentry.js', () => ({
  Sentry: {
    withScope: (fn: (scope: unknown) => void) => {
      const tags: Record<string, string> = {}
      fn({ setTags: (t: Record<string, string>) => Object.assign(tags, t), setFingerprint: () => {} })
      captured.tags.push(tags)
    },
    captureException: (err: unknown) => captured.errors.push(err),
  },
}))
const logged = vi.hoisted(() => [] as unknown[])
vi.mock('./logger.js', () => ({ default: { error: (...args: unknown[]) => logged.push(args) } }))

const { reportJobFailure, sendServerError } = await import('./observability.js')

afterEach(() => {
  captured.errors.length = 0
  captured.tags.length = 0
  logged.length = 0
})

describe('sendServerError', () => {
  it('garde le corps attendu, journalise et envoie à Sentry le motif de route sans l’URL concrète', async () => {
    const app = express()
    const router = express.Router()
    router.get('/tickets/:id', (req, res) => {
      sendServerError(req, res, new Error('panne Mongo'))
    })
    app.use('/api/admin', router)

    const res = await request(app).get('/api/admin/tickets/65a1b2c3d4e5f60718293a4b?token=secret').expect(500)

    expect(res.body).toEqual({ error: 'Erreur serveur' })
    expect(captured.errors).toHaveLength(1)
    expect((captured.errors[0] as Error).message).toBe('panne Mongo')
    expect(captured.tags[0]).toEqual({ route: '/api/admin/tickets/:id', method: 'GET' })
    expect(JSON.stringify(captured.tags)).not.toContain('65a1b2c3')
    expect(logged).toHaveLength(1)
  })

  it('ne réécrit pas une réponse déjà partie', async () => {
    const app = express()
    app.get('/x', (req, res) => {
      res.status(201).json({ ok: true })
      sendServerError(req, res, new Error('après coup'))
    })
    const res = await request(app).get('/x').expect(201)
    expect(res.body).toEqual({ ok: true })
    expect(captured.errors).toHaveLength(1)
  })
})

describe('reportJobFailure', () => {
  it('étiquette l’échec avec le nom de la tâche seulement', () => {
    reportJobFailure('billing.payment_followup', new Error('boom'))
    expect(captured.tags[0]).toEqual({ job: 'billing.payment_followup' })
    expect(captured.errors).toHaveLength(1)
  })
})
