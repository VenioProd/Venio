import type { MessageKey } from '../../../i18n'
import type { QuoteQuestionType } from '../../../types/quote.types'
import type {
  AdminQuoteProposal,
  AdminQuoteProposalStatus,
  QuoteProposalDraftInput,
} from '../../../types/adminQuoteProposal.types'

export const PROPOSALS_PATH = '/admin/propositions-devis'

export const STATUS_CONFIG: Record<AdminQuoteProposalStatus, { labelKey: MessageKey; color: string }> = {
  DRAFT: { labelKey: 'quoteAdmin.status.draft', color: 'var(--text-secondary)' },
  SENT: { labelKey: 'quoteAdmin.status.sent', color: 'var(--primary)' },
  SIGNED: { labelKey: 'quoteAdmin.status.signed', color: 'var(--good)' },
  EXPIRED: { labelKey: 'quoteAdmin.status.expired', color: 'var(--warning)' },
  CANCELLED: { labelKey: 'quoteAdmin.status.cancelled', color: 'var(--critical)' },
}

export const QUESTION_TYPES: { value: QuoteQuestionType; labelKey: MessageKey }[] = [
  { value: 'text', labelKey: 'quoteAdmin.questionType.text' },
  { value: 'longtext', labelKey: 'quoteAdmin.questionType.longtext' },
  { value: 'choice', labelKey: 'quoteAdmin.questionType.choice' },
  { value: 'multichoice', labelKey: 'quoteAdmin.questionType.multichoice' },
  { value: 'boolean', labelKey: 'quoteAdmin.questionType.boolean' },
  { value: 'number', labelKey: 'quoteAdmin.questionType.number' },
]

export const hasOptions = (type: QuoteQuestionType) => type === 'choice' || type === 'multichoice'

/** Ligne en cours de saisie : les nombres restent du texte tant que l'on tape. */
export interface DraftLine {
  key: string
  _id?: string
  description: string
  detail: string
  quantity: string
  unitPrice: string
  taxRate: string
  isOptional: boolean
  isSelectedByDefault: boolean
  group: string
}

export interface DraftQuestion {
  key: string
  _id?: string
  type: QuoteQuestionType
  label: string
  help: string
  /** Une option par ligne. */
  options: string
  required: boolean
}

export interface DraftForm {
  title: string
  intro: string
  /** AAAA-MM-JJ, ou vide. */
  expiresAt: string
  lines: DraftLine[]
  questions: DraftQuestion[]
}

let sequence = 0
const nextKey = () => `k${++sequence}`

export const DEFAULT_TAX_RATE = '20'

export function emptyLine(): DraftLine {
  return {
    key: nextKey(),
    description: '',
    detail: '',
    quantity: '1',
    unitPrice: '',
    taxRate: DEFAULT_TAX_RATE,
    isOptional: false,
    isSelectedByDefault: false,
    group: '',
  }
}

export function emptyQuestion(): DraftQuestion {
  return { key: nextKey(), type: 'text', label: '', help: '', options: '', required: false }
}

export function emptyDraft(): DraftForm {
  return { title: '', intro: '', expiresAt: '', lines: [emptyLine()], questions: [] }
}

/** Accepte la virgule décimale ; une saisie vide ou invalide vaut NaN. */
export function parseNumber(value: string): number {
  const normalized = value.trim().replace(/\s/g, '').replace(',', '.')
  return normalized === '' ? Number.NaN : Number(normalized)
}

export function toDraft(proposal: AdminQuoteProposal): DraftForm {
  return {
    title: proposal.title,
    intro: proposal.intro || '',
    expiresAt: proposal.expiresAt ? proposal.expiresAt.slice(0, 10) : '',
    lines: [...proposal.lines]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((line) => ({
        key: nextKey(),
        _id: line._id,
        description: line.description,
        detail: line.detail || '',
        quantity: String(line.quantity),
        unitPrice: String(line.unitPrice),
        taxRate: String(line.taxRate ?? 0),
        isOptional: Boolean(line.isOptional),
        isSelectedByDefault: Boolean(line.isSelectedByDefault),
        group: line.group || '',
      })),
    questions: [...proposal.questions]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((question) => ({
        key: nextKey(),
        _id: question._id,
        type: question.type,
        label: question.label,
        help: question.help || '',
        options: (question.options || []).join('\n'),
        required: Boolean(question.required),
      })),
  }
}

/** Fin de journée locale : le devis reste signable toute la journée d'expiration. */
export function expiresAtToIso(value: string): string | null {
  if (!value) return null
  const date = new Date(`${value}T23:59:59`)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function toPayload(form: DraftForm): QuoteProposalDraftInput {
  return {
    title: form.title.trim(),
    intro: form.intro,
    expiresAt: expiresAtToIso(form.expiresAt),
    lines: form.lines.map((line, index) => ({
      ...(line._id ? { _id: line._id } : {}),
      description: line.description.trim(),
      detail: line.detail,
      quantity: parseNumber(line.quantity),
      unitPrice: parseNumber(line.unitPrice),
      taxRate: Number.isNaN(parseNumber(line.taxRate)) ? 0 : parseNumber(line.taxRate),
      isOptional: line.isOptional,
      isSelectedByDefault: line.isOptional && line.isSelectedByDefault,
      group: line.group.trim(),
      order: index,
    })),
    questions: form.questions.map((question, index) => ({
      ...(question._id ? { _id: question._id } : {}),
      type: question.type,
      label: question.label.trim(),
      help: question.help,
      options: hasOptions(question.type)
        ? question.options
            .split('\n')
            .map((option) => option.trim())
            .filter(Boolean)
        : [],
      required: question.required,
      order: index,
    })),
  }
}

/** Première erreur bloquante de la saisie, ou null. */
export function validateDraft(form: DraftForm): MessageKey | null {
  if (!form.title.trim()) return 'quoteAdmin.error.titleRequired'
  for (const line of form.lines) {
    if (!line.description.trim()) return 'quoteAdmin.error.lineDescription'
    const quantity = parseNumber(line.quantity)
    const unitPrice = parseNumber(line.unitPrice)
    if (!Number.isFinite(quantity) || quantity < 0) return 'quoteAdmin.error.lineQuantity'
    if (!Number.isFinite(unitPrice) || unitPrice < 0) return 'quoteAdmin.error.linePrice'
    const taxRate = line.taxRate.trim() === '' ? 0 : parseNumber(line.taxRate)
    if (!Number.isFinite(taxRate) || taxRate < 0) return 'quoteAdmin.error.lineTax'
  }
  for (const question of form.questions) {
    if (!question.label.trim()) return 'quoteAdmin.error.questionLabel'
    if (hasOptions(question.type) && !question.options.split('\n').some((option) => option.trim())) {
      return 'quoteAdmin.error.questionOptions'
    }
  }
  return null
}

export function moveItem<T>(items: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta
  if (target < 0 || target >= items.length) return items
  const next = [...items]
  ;[next[index], next[target]] = [next[target]!, next[index]!]
  return next
}
