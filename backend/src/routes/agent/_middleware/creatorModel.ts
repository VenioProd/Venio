import type { Request } from 'express'
export function parseCreatorModel(req: Request): string | null {
  const header = req.headers['x-agent-model']
  const raw = typeof header === 'string' ? header : req.body?.createdByModel
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim()
  return trimmed ? trimmed.slice(0, 160) : null
}
