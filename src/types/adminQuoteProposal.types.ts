import type { QuoteQuestionType } from './quote.types'

export type AdminQuoteProposalStatus = 'DRAFT' | 'SENT' | 'SIGNED' | 'EXPIRED' | 'CANCELLED'

export interface QuoteQuestionInput {
  _id?: string
  type: QuoteQuestionType
  label: string
  help: string
  options: string[]
  required: boolean
  order: number
}

export interface QuoteLineInput {
  _id?: string
  description: string
  detail: string
  quantity: number
  unitPrice: number
  taxRate: number
  isOptional: boolean
  isSelectedByDefault: boolean
  group: string
  order: number
}

export interface AdminQuoteProposal {
  _id: string
  reference?: string
  project: string | null
  leadId: string | null
  client: string | null
  createdBy: string
  title: string
  intro: string
  status: AdminQuoteProposalStatus
  expiresAt: string | null
  questions: (QuoteQuestionInput & { _id: string })[]
  lines: (QuoteLineInput & { _id: string })[]
  selectedOptionalLineIds: string[]
  createdAt: string
  updatedAt: string
}

/** Corps commun de la création et de la mise à jour d'un brouillon. */
export interface QuoteProposalDraftInput {
  title: string
  intro: string
  expiresAt: string | null
  questions: QuoteQuestionInput[]
  lines: QuoteLineInput[]
}

export interface QuoteTemplateSummary {
  _id: string
  name: string
  title: string
  validityDays: number
}
