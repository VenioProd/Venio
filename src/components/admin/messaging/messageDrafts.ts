/**
 * Brouillons de la messagerie interne, un par conversation (audit UX-09).
 * Gardés en mémoire et dans le sessionStorage de l'onglet : changer de
 * conversation, puis revenir, retrouve le texte commencé ; il ne suit plus
 * l'utilisateur d'une conversation à l'autre.
 */
const STORAGE_KEY = 'venio.messaging.drafts'
const drafts = new Map<string, string>()
let hydrated = false

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null
  } catch {
    return null
  }
}

function hydrate() {
  if (hydrated) return
  hydrated = true
  try {
    const raw = storage()?.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as Record<string, unknown>
    for (const [id, value] of Object.entries(parsed)) {
      if (typeof value === 'string' && value) drafts.set(id, value)
    }
  } catch {
    // Brouillons illisibles : on repart de zéro.
  }
}

function persist() {
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(drafts)))
  } catch {
    // Quota ou mode privé : le brouillon reste en mémoire.
  }
}

export function readDraft(conversationId: string | null): string {
  if (!conversationId) return ''
  hydrate()
  return drafts.get(conversationId) ?? ''
}

export function writeDraft(conversationId: string | null, content: string) {
  if (!conversationId) return
  hydrate()
  if (content) drafts.set(conversationId, content)
  else drafts.delete(conversationId)
  persist()
}

/** Tests. */
export function resetDrafts() {
  drafts.clear()
  hydrated = false
  try {
    storage()?.removeItem(STORAGE_KEY)
  } catch {
    // ignoré
  }
}
