import { translate } from '../i18n'

/**
 * Élévation MFA à la demande (audit S-05). Les routes sensibles répondent
 * `403 MFA_STEP_UP_REQUIRED` quand la session n'a pas validé de second facteur
 * depuis 15 minutes, pour tout compte qui a activé sa 2FA. Le client demande
 * alors un code, l'échange contre une session élevée, puis rejoue la requête.
 *
 * Plusieurs requêtes refusées en même temps partagent une seule saisie.
 */

/** Saisie du code ; `retry` vaut vrai après un code refusé. Null = annulé. */
export type StepUpPrompt = (retry: boolean) => Promise<string | null>

const MAX_ATTEMPTS = 3

const defaultPrompt: StepUpPrompt = async (retry) => {
  if (typeof document === 'undefined') return null
  // Import différé : garde ce module (chargé par api.ts) sans dépendance React au démarrage.
  const { promptDialog } = await import('../components/ui/dialogs')
  return promptDialog({
    title: translate('shared.mfa.stepUpTitle'),
    message: retry ? translate('shared.mfa.stepUpRetry') : translate('shared.mfa.stepUpPrompt'),
    label: translate('shared.mfa.stepUpLabel'),
    confirmLabel: translate('shared.mfa.stepUpAction'),
    autoComplete: 'one-time-code',
  })
}

let promptForCode: StepUpPrompt = defaultPrompt
let inflight: Promise<boolean> | null = null

/** Remplace la saisie (tests). Renvoie la fonction de restauration. */
export function setStepUpPrompt(prompt: StepUpPrompt): () => void {
  promptForCode = prompt
  return () => {
    promptForCode = defaultPrompt
  }
}

export function isStepUpRequired(status: number, payload: unknown, path: string): boolean {
  if (status !== 403 || typeof payload !== 'object' || payload === null) return false
  if ((payload as Record<string, unknown>).error !== 'MFA_STEP_UP_REQUIRED') return false
  // Les routes 2FA elles-mêmes ne déclenchent pas de nouvelle élévation (pas de boucle).
  return !path.startsWith('/api/admin/2fa/') && !path.startsWith('/api/auth/')
}

function factorBody(raw: string): { code: string } | { recoveryCode: string } {
  const compact = raw.replace(/\s+/g, '')
  return /^\d{6}$/.test(compact) ? { code: compact } : { recoveryCode: raw.trim() }
}

async function runStepUp(): Promise<boolean> {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const raw = await promptForCode(attempt > 0)
    if (!raw || !raw.trim()) return false
    // fetch direct : passer par apiFetch ferait boucler la détection d'élévation.
    const response = await fetch('/api/admin/2fa/step-up', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(factorBody(raw)),
    })
    if (response.ok) return true
    // Trop d'essais ou session perdue : inutile d'insister.
    if (response.status !== 401) return false
  }
  return false
}

/** Demande un code et élève la session. Vrai si la requête d'origine peut être rejouée. */
export function requestStepUp(): Promise<boolean> {
  if (!inflight) {
    inflight = runStepUp()
      .catch(() => false)
      .finally(() => {
        inflight = null
      })
  }
  return inflight
}
