// Pure data shared by the admin UI and both APIs. Keep persisted IDs stable.
export const DEV_AI_MODEL_LABEL = {
  GPT_6_3_ASTRA: 'GPT-6.3 Astra',
  GPT_6_2_SOL: 'GPT-6.2 Sol',
  GPT_6_2_ASTRA: 'GPT-6.2 Astra',
  GPT_6_1_TERRA: 'GPT-6.1 Terra',
  GPT_6_1_SOL: 'GPT-6.1 Sol',
  GPT_6_ASTRA: 'GPT-6 Astra',
  GPT_6_SOL: 'GPT-6 Sol',
  GPT_6_LUNA: 'GPT-6 Luna',
  CLAUDE_FABLE_5_2: 'Claude Fable 5.2',
  CLAUDE_OPUS_5_5: 'Claude Opus 5.5',
  CLAUDE_SONNET_5_5: 'Claude Sonnet 5.5',
  CLAUDE_HAIKU_5_5: 'Claude Haiku 5.5',
  CLAUDE_SONNET: 'Claude Sonnet',
  CLAUDE_OPUS: 'Claude Opus',
  CLAUDE_FABLE: 'Claude Fable',
  GPT_5_6_LUNA: 'GPT-5.6 Luna',
  GPT_5_6_TERRA: 'GPT-5.6 Terra',
  GPT_5_6_SOL: 'GPT-5.6 Sol',
}
export type DevAiModel = keyof typeof DEV_AI_MODEL_LABEL
export const DEV_AI_MODELS = Object.keys(DEV_AI_MODEL_LABEL) as DevAiModel[]
export const DEV_REASONING_EFFORTS = ['LOW', 'MEDIUM', 'HIGH', 'XHIGH', 'MAX', 'ULTRA', 'PERSISTENT'] as const
export type DevReasoningEffort = (typeof DEV_REASONING_EFFORTS)[number]

export function effortsFor(model: DevAiModel | null): readonly DevReasoningEffort[] {
  if (!model || model === 'GPT_6_3_ASTRA') return DEV_REASONING_EFFORTS
  const ultra = model.startsWith('GPT_6_') && model !== 'GPT_6_LUNA'
  return DEV_REASONING_EFFORTS.filter((e) => e !== 'PERSISTENT' && (ultra || e !== 'ULTRA'))
}

export const devModelOptions = DEV_AI_MODELS.map((id) => ({
  id,
  label: DEV_AI_MODEL_LABEL[id],
  efforts: effortsFor(id),
}))

/** Accepte le nom affiché, l'identifiant API et la clé stockée, sans inventer de version. */
export function modelId(raw: unknown): DevAiModel | null {
  if (typeof raw !== 'string') return null
  const key = raw
    .trim()
    .replace(/^(openai|anthropic)\//i, '')
    .toUpperCase()
    .replace(/[-. ]+/g, '_')
  return Object.prototype.hasOwnProperty.call(DEV_AI_MODEL_LABEL, key) ? (key as DevAiModel) : null
}
export function creatorLabel(raw?: string | null): string | null {
  const id = modelId(raw)
  return id ? DEV_AI_MODEL_LABEL[id] : raw?.trim() || null
}

type ModelInput = {
  status: string
  type: string
  priority: string
  executionProfile?: { recommendedModel?: DevAiModel | null; reasoningEffort?: DevReasoningEffort | null } | null
}

/** Suggestion de lecture uniquement. Aucun lancement, aucune écriture du profil. */
export function issueRecommendation(issue: ModelInput) {
  const saved = issue.executionProfile?.recommendedModel
  const effort = issue.executionProfile?.reasoningEffort
  if (saved) return { recommendedModel: saved, reasoningEffort: effort ?? null, reason: 'saved' as const }
  if (['DONE', 'CANCELLED', 'DUPLICATE'].includes(issue.status)) return null
  const sensitive =
    ['SECURITY', 'DEPLOY'].includes(issue.type) || issue.priority === 'URGENT' || issue.status === 'BLOCKED'
  const simple = ['DOC', 'CHORE'].includes(issue.type) && issue.priority !== 'HIGH'
  const reason =
    sensitive || effort === 'PERSISTENT' ? 'complex' : simple && effort !== 'ULTRA' ? 'routine' : 'standard'
  const recommendedModel: DevAiModel =
    reason === 'complex' ? 'GPT_6_3_ASTRA' : reason === 'routine' ? 'GPT_6_LUNA' : 'GPT_6_2_SOL'
  const reasoningEffort: DevReasoningEffort = effort ?? (sensitive || issue.priority === 'HIGH' ? 'HIGH' : 'MEDIUM')
  return { recommendedModel, reasoningEffort, reason } as const
}
