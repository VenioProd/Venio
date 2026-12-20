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

export const MODEL_PROVIDERS = ['claude', 'chatgpt'] as const
export type ModelProvider = (typeof MODEL_PROVIDERS)[number]
export type ModelChoice = { recommendedModel: DevAiModel; reasoningEffort: DevReasoningEffort }
export type ModelRecommendations = Record<ModelProvider, ModelChoice>
export function providerOf(model: DevAiModel): ModelProvider {
  return model.startsWith('CLAUDE_') ? 'claude' : 'chatgpt'
}

export function validModelRecommendations(value: unknown): value is ModelRecommendations {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 2) return false
  return MODEL_PROVIDERS.every((provider) => {
    const choice = (value as Partial<ModelRecommendations>)[provider]
    return (
      !!choice &&
      typeof choice === 'object' &&
      Object.keys(choice).length === 2 &&
      DEV_AI_MODELS.includes(choice.recommendedModel) &&
      providerOf(choice.recommendedModel) === provider &&
      effortsFor(choice.recommendedModel).includes(choice.reasoningEffort)
    )
  })
}

export type ModelInput = {
  status: string
  type: string
  priority: string
  title?: string
  labels?: string[]
  description?: string
  modelRecommendations?: ModelRecommendations | null
  executionProfile?: Partial<{ recommendedModel: DevAiModel | null; reasoningEffort: DevReasoningEffort | null }> | null
}

export function recommendationCategory(issue: ModelInput) {
  const norm = (value: string) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/_/g, ' ')
  const main = norm([issue.title, ...(issue.labels ?? [])].join(' '))
  const text = main + ' ' + norm(issue.description ?? '').slice(0, 2000)
  const risk =
    /\b(securite|security|authentification|authentication|rbac|permissions?|multi-tenant|migration[s]?|corruption|perte de donnees|integrite|concurrence|idempotence|paiements?|payments?|facturation|comptabilite|rgpd|sso)\b/
  if (
    ['SECURITY', 'DEPLOY'].includes(issue.type) ||
    issue.priority === 'URGENT' ||
    issue.status === 'BLOCKED' ||
    risk.test(main) ||
    /\b(fuite de donnees|perte de donnees|elevation de privilege|race condition|double facturation|isolation des tenants)\b/.test(
      text,
    )
  )
    return 'complex'
  if (
    /\b(architecture|refonte|refactorisation|synchronisation|synchronization|transactions?|sous-systeme)\b/.test(
      main,
    ) ||
    issue.type === 'REFACTOR'
  )
    return 'architecture'
  if (
    /\b(ui|ux|responsive|mobile|maquette[s]?|css|interface|agencement|alignement|affichage|lisibilite|typographie|contraste|layout|visuel[ls]?|design|ecran[s]?|accessibilite|a11y|debordement)\b/.test(
      main,
    ) ||
    /\b(pixels?|breakpoints?|debordement horizontal|rendu visuel|capture d.ecran|vue mobile)\b/.test(text)
  )
    return 'visual'
  if (
    issue.priority !== 'HIGH' &&
    (['DOC', 'CHORE'].includes(issue.type) ||
      /\b(typo|orthographe|libelles?|traductions?|renommer|documentation|readme|coquille)\b/.test(main))
  )
    return 'routine'
  return 'standard'
}

/** Une recommandation par fournisseur. Aucune exécution ni communication avec les fournisseurs. */
export function suggestModelPair(issue: ModelInput): ModelRecommendations {
  const category = recommendationCategory(issue)
  const high = issue.priority === 'HIGH' || issue.priority === 'URGENT'
  const choice = (recommendedModel: DevAiModel, reasoningEffort: DevReasoningEffort) => ({
    recommendedModel,
    reasoningEffort,
  })
  switch (category) {
    case 'complex':
      return {
        claude: choice('CLAUDE_OPUS_5_5', high ? 'XHIGH' : 'HIGH'),
        chatgpt: choice('GPT_6_3_ASTRA', issue.priority === 'URGENT' ? 'XHIGH' : 'HIGH'),
      }
    case 'architecture':
      return { claude: choice('CLAUDE_OPUS_5_5', 'HIGH'), chatgpt: choice('GPT_6_3_ASTRA', 'HIGH') }
    case 'visual':
      return {
        claude: choice('CLAUDE_SONNET_5_5', high ? 'HIGH' : 'MEDIUM'),
        chatgpt: choice('GPT_6_1_TERRA', high ? 'HIGH' : 'MEDIUM'),
      }
    case 'routine':
      return {
        claude: choice('CLAUDE_HAIKU_5_5', issue.priority === 'LOW' ? 'LOW' : 'MEDIUM'),
        chatgpt: choice('GPT_6_LUNA', 'MEDIUM'),
      }
    default:
      return {
        claude: choice('CLAUDE_SONNET_5_5', high ? 'HIGH' : 'MEDIUM'),
        chatgpt: choice('GPT_6_2_SOL', high ? 'HIGH' : 'MEDIUM'),
      }
  }
}

/** Les anciens clients éditent seulement le fournisseur désigné par executionProfile. */
export function withLegacyChoice(
  pair: ModelRecommendations,
  profile: ModelInput['executionProfile'],
): ModelRecommendations {
  const model = profile?.recommendedModel
  if (!model) return pair
  const provider = providerOf(model)
  const effort = profile?.reasoningEffort
  return {
    ...pair,
    [provider]: {
      recommendedModel: model,
      reasoningEffort: effort && effortsFor(model).includes(effort) ? effort : pair[provider].reasoningEffort,
    },
  }
}
export function issueModelPair(issue: ModelInput): ModelRecommendations {
  return issue.modelRecommendations ?? withLegacyChoice(suggestModelPair(issue), issue.executionProfile)
}

/** Réponse historique des clients qui n'affichent qu'un seul modèle. */
export function issueRecommendation(issue: ModelInput) {
  const saved = issue.executionProfile?.recommendedModel
  if (saved) return { ...issueModelPair(issue)[providerOf(saved)], reason: 'saved' as const }
  if (['DONE', 'CANCELLED', 'DUPLICATE'].includes(issue.status)) return null
  return { ...issueModelPair(issue).chatgpt, reason: recommendationCategory(issue) }
}
