import type { Request } from 'express'
import type { AuditAction } from '../../types/enums.js'
import { buildActorFromReq, recordAudit } from './auditHelpers.js'

/**
 * Journal des modifications de réglages : une entrée par écriture, avec la
 * liste des champs modifiés et leurs valeurs avant/après.
 *
 * Aucun secret n'entre dans le journal : un champ dont le nom évoque un secret
 * (mot de passe, jeton, clé, secret) est remplacé par « [masqué] », et un IBAN
 * n'en garde que les quatre derniers caractères.
 */

export interface SettingsChange {
  field: string
  before: unknown
  after: unknown
}

const IGNORED = new Set(['_id', '__v', 'id', 'createdAt', 'updatedAt', 'singletonKey'])
const SECRET_FIELD = /(password|passwd|secret|token|apikey|api_key|privatekey|credential)/i
const IBAN_FIELD = /(^|\.)iban$/i
const MAX_DEPTH = 4

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

/** Valeur JSON comparable : ObjectId, Date et sous-documents ramenés à leur forme sérialisée. */
function normalize(value: unknown): unknown {
  if (value === undefined) return null
  return JSON.parse(JSON.stringify(value ?? null))
}

function flatten(value: unknown, prefix: string, depth: number, out: Map<string, unknown>): void {
  if (isPlainObject(value) && depth < MAX_DEPTH) {
    for (const [key, child] of Object.entries(value)) {
      if (IGNORED.has(key)) continue
      flatten(child, prefix ? `${prefix}.${key}` : key, depth + 1, out)
    }
    return
  }
  if (!prefix) return
  // Les sous-documents d'une liste changent d'_id à chaque réécriture : seul le contenu compte.
  out.set(
    prefix,
    Array.isArray(value)
      ? value.map((item) =>
          isPlainObject(item) ? Object.fromEntries(Object.entries(item).filter(([k]) => !IGNORED.has(k))) : item,
        )
      : value,
  )
}

export function maskIban(value: unknown): unknown {
  if (typeof value !== 'string' || !value.trim()) return value
  const compact = value.replace(/\s+/g, '')
  return `${compact.slice(0, 4)}…${compact.slice(-4)}`
}

function redactValue(field: string, value: unknown): unknown {
  if (value === null || value === undefined || value === '') return value
  const leaf = field.split('.').pop() || field
  if (SECRET_FIELD.test(leaf)) return '[masqué]'
  if (IBAN_FIELD.test(field)) return maskIban(value)
  if (Array.isArray(value)) {
    return value.map((item) =>
      isPlainObject(item)
        ? Object.fromEntries(Object.entries(item).map(([k, v]) => [k, redactValue(`${field}.${k}`, v)]))
        : item,
    )
  }
  return value
}

/** Champs modifiés entre deux états de réglages, valeurs sensibles masquées. */
export function settingsDiff(before: unknown, after: unknown): SettingsChange[] {
  const left = new Map<string, unknown>()
  const right = new Map<string, unknown>()
  flatten(normalize(before), '', 0, left)
  flatten(normalize(after), '', 0, right)
  const fields = [...new Set([...left.keys(), ...right.keys()])].sort()
  const changes: SettingsChange[] = []
  for (const field of fields) {
    const a = left.has(field) ? left.get(field) : null
    const b = right.has(field) ? right.get(field) : null
    if (JSON.stringify(a) === JSON.stringify(b)) continue
    changes.push({ field, before: redactValue(field, a), after: redactValue(field, b) })
  }
  return changes
}

/**
 * Enregistre la modification d'un bloc de réglages s'il y a au moins un champ
 * modifié. N'échoue jamais : le journal ne bloque pas la sauvegarde.
 */
export async function auditSettingsChange(
  req: Request,
  params: {
    action: AuditAction
    entityType: string
    entityId?: string
    before: unknown
    after: unknown
  },
): Promise<SettingsChange[]> {
  const diff = settingsDiff(params.before, params.after)
  if (!diff.length) return diff
  const fields = diff.map((change) => change.field)
  await recordAudit({
    action: params.action,
    actor: buildActorFromReq(req),
    entityType: params.entityType,
    entityId: params.entityId,
    summary: `${fields.length} réglage${fields.length > 1 ? 's' : ''} modifié${fields.length > 1 ? 's' : ''} : ${fields.slice(0, 12).join(', ')}${fields.length > 12 ? '…' : ''}`,
    diff,
  })
  return diff
}
