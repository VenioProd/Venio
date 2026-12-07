import { describe, expect, it } from 'vitest'
import { redactUrl } from './redactUrl.js'

describe('redactUrl (audit S-10)', () => {
  it.each([
    ['/payer/abc123', '/payer/[REDACTED]'],
    ['/api/public/pay/abc123/intent', '/api/public/pay/[REDACTED]/intent'],
    ['/beta/tok_123', '/beta/[REDACTED]'],
    ['/api/beta/tok_123/runs/42/comments', '/api/beta/[REDACTED]/runs/42/comments'],
    ['/questionnaire/creer/tok', '/questionnaire/creer/[REDACTED]'],
    ['/questionnaire/tok?lang=fr', '/questionnaire/[REDACTED]?lang=fr'],
    ['/api/questionnaire/create/tok', '/api/questionnaire/create/[REDACTED]'],
    ['/api/questionnaire/tok/submit', '/api/questionnaire/[REDACTED]/submit'],
    ['/admin/login?reset=deadbeef', '/admin/login?reset=[REDACTED]'],
    ['/espace-client/login?foo=1&reset=deadbeef#x', '/espace-client/login?foo=1&reset=[REDACTED]#x'],
    ['/api/public/unsubscribe?token=abc&l=fr', '/api/public/unsubscribe?token=[REDACTED]&l=fr'],
  ])('masque %s', (input, expected) => {
    expect(redactUrl(input)).toBe(expected)
  })

  it.each(['/api/admin/beta/campaigns/123', '/api/admin/qualiopi-questionnaires/1', '/api/health', '/admin/login'])(
    'laisse %s intact',
    (url) => {
      expect(redactUrl(url)).toBe(url)
    },
  )

  it('tolère une URL absente', () => {
    expect(redactUrl(undefined)).toBeUndefined()
  })
})
