/** Champs d'enrichissement du lead, acceptés à l'identique par l'API admin et l'API agent. */
export function normalizeEnrichedLeadFields(body: Record<string, any> = {}): Record<string, any> {
  const out: Record<string, any> = {}
  if (body.probability !== undefined) {
    const value = Number(body.probability)
    out.probability = body.probability === null || Number.isNaN(value) ? null : Math.min(100, Math.max(0, value))
  }
  if (body.expectedCloseAt !== undefined)
    out.expectedCloseAt = body.expectedCloseAt ? new Date(body.expectedCloseAt) : null
  if (Array.isArray(body.tags)) {
    out.tags = [...new Set(body.tags.map((t: unknown) => String(t).trim().slice(0, 40)).filter(Boolean))].slice(0, 20)
  }
  if (body.sourceDetail !== undefined) out.sourceDetail = String(body.sourceDetail || '').slice(0, 300)
  if (body.sector !== undefined) out.sector = String(body.sector || '').slice(0, 80)
  if (body.companySize !== undefined) out.companySize = String(body.companySize || '').slice(0, 40)
  if (body.website !== undefined) out.website = normalizeWebsite(body.website)
  // Prospection des écoles. Les valeurs non conformes passent telles quelles : `assertSchoolFields`
  // (crmLeadService) les refuse en 400 au lieu de les effacer sans le dire.
  if (body.city !== undefined) out.city = trimmedText(body.city, LEAD_TEXT_MAX.city)
  if (body.schoolGroup !== undefined) out.schoolGroup = trimmedText(body.schoolGroup, LEAD_TEXT_MAX.schoolGroup)
  if (body.studentCount !== undefined) out.studentCount = parseStudentCount(body.studentCount)
  if (body.trialEndsAt !== undefined) out.trialEndsAt = parseOptionalDate(body.trialEndsAt)
  if (body.currentSoftware !== undefined) out.currentSoftware = normalizeSoftwareList(body.currentSoftware)
  if (body.nextActionLabel !== undefined) out.nextActionLabel = String(body.nextActionLabel || '').slice(0, 200)
  if (
    body.nextActionType !== undefined &&
    ['', 'CALL', 'EMAIL', 'MEETING', 'TASK', 'OTHER'].includes(body.nextActionType)
  ) {
    out.nextActionType = body.nextActionType
  }
  if (body.utm !== undefined) {
    out.utm =
      body.utm && typeof body.utm === 'object'
        ? Object.fromEntries(
            Object.entries(body.utm)
              .slice(0, 10)
              .map(([k, v]) => [k.slice(0, 40), String(v).slice(0, 200)]),
          )
        : null
  }
  if (body.archived !== undefined) out.archivedAt = body.archived ? new Date() : null
  if (body.automationPaused !== undefined) out.automationPausedAt = body.automationPaused ? new Date() : null
  return out
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Filtres de liste des champs de prospection : `city` et `schoolGroup` (égalité, casse ignorée),
 * `software` (le lead porte ce logiciel parmi les siens, casse ignorée). Ajoutés au filtre Mongo fourni.
 */
export function applySchoolFilters(filter: Record<string, unknown>, query: Record<string, unknown>): void {
  const exact = (raw: unknown) =>
    typeof raw === 'string' && raw.trim() ? new RegExp(`^${escapeRegex(raw.trim().slice(0, 120))}$`, 'i') : null
  const city = exact(query.city)
  if (city) filter.city = city
  const group = exact(query.schoolGroup)
  if (group) filter.schoolGroup = group
  const software = exact(query.software)
  if (software) filter.currentSoftware = software
}

/** Effectif : null pour effacer ; une valeur non numérique devient NaN, refusée ensuite (INVALID_STUDENT_COUNT). */
function parseStudentCount(raw: unknown): number | null {
  if (raw === null) return null
  if (typeof raw === 'number') return raw
  if (typeof raw === 'string') return raw.trim() === '' ? null : Number(raw.trim())
  return Number.NaN
}

export const LEAD_TEXT_MAX = { city: 120, schoolGroup: 120, software: 60 } as const

function trimmedText(raw: unknown, max: number): string {
  return String(raw ?? '')
    .trim()
    .slice(0, max)
}

/** Date facultative : vide ou null → null ; sinon la date lue, invalide comprise (refusée ensuite). */
export function parseOptionalDate(raw: unknown): Date | null {
  if (raw === null || raw === '' || raw === undefined) return null
  if (typeof raw !== 'string' && typeof raw !== 'number' && !(raw instanceof Date)) return new Date(Number.NaN)
  return new Date(raw)
}

/**
 * Logiciels en place : liste dédoublonnée de libellés nettoyés ; `null` vide la liste.
 * Autre chose qu'une liste de textes est renvoyé tel quel pour être refusé par la validation.
 */
export function normalizeSoftwareList(raw: unknown): unknown {
  if (raw === null) return []
  if (!Array.isArray(raw) || !raw.every((value) => typeof value === 'string')) return raw
  return [...new Set(raw.map((value) => value.trim()).filter(Boolean))]
}

/** Site de la société : adresse http(s) seulement, `https://` ajouté s'il manque ; sinon vide (jamais de lien javascript:). */
export function normalizeWebsite(raw: unknown): string {
  const value = String(raw ?? '')
    .trim()
    .slice(0, 300)
  if (!value) return ''
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
}
