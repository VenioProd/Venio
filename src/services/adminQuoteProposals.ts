import { apiFetch } from '../lib/api'
import type {
  AdminQuoteProposal,
  QuoteProposalDraftInput,
  QuoteTemplateSummary,
} from '../types/adminQuoteProposal.types'

const BASE = '/api/admin/quote-proposals'

interface ProposalResponse {
  proposal: AdminQuoteProposal
}

export function listAdminProposals(filters: { project?: string; lead?: string } = {}): Promise<{
  proposals: AdminQuoteProposal[]
}> {
  const params = new URLSearchParams()
  if (filters.project) params.set('project', filters.project)
  if (filters.lead) params.set('lead', filters.lead)
  const query = params.toString()
  return apiFetch(`${BASE}${query ? `?${query}` : ''}`)
}

export function getAdminProposal(id: string): Promise<ProposalResponse> {
  return apiFetch(`${BASE}/${id}`)
}

export function createAdminProposal(input: QuoteProposalDraftInput & { project: string }): Promise<ProposalResponse> {
  return apiFetch(BASE, { method: 'POST', body: JSON.stringify(input) })
}

export function createAdminProposalFromTemplate(input: {
  templateId: string
  project: string
  title?: string
}): Promise<ProposalResponse> {
  return apiFetch(`${BASE}/from-template`, { method: 'POST', body: JSON.stringify(input) })
}

export function updateAdminProposal(id: string, input: Partial<QuoteProposalDraftInput>): Promise<ProposalResponse> {
  return apiFetch(`${BASE}/${id}`, { method: 'PATCH', body: JSON.stringify(input) })
}

export function sendAdminProposal(id: string): Promise<ProposalResponse> {
  return apiFetch(`${BASE}/${id}/send`, { method: 'POST' })
}

export function cancelAdminProposal(id: string): Promise<ProposalResponse> {
  return apiFetch(`${BASE}/${id}/cancel`, { method: 'POST' })
}

/** Projets lisibles par l'utilisateur, pour choisir celui du devis. */
export async function listQuotableProjects(): Promise<{ projects: { _id: string; name: string }[] }> {
  const data = await apiFetch<{ projects?: { _id: string; name: string }[] }>('/api/admin/projects')
  return { projects: (data.projects ?? []).map((project) => ({ _id: project._id, name: project.name })) }
}

export function listActiveQuoteTemplates(): Promise<{ templates: QuoteTemplateSummary[] }> {
  return apiFetch('/api/admin/quote-templates')
}
