import type { DevAiModel, DevReasoningEffort, ModelRecommendations } from '../../backend/src/lib/dev/aiCatalog'
import { apiFetch } from '../lib/api'
import { localizedLabels } from '../lib/localizedLabels'
import { translate } from '../i18n'

export type DevProjectStatus = 'ACTIVE' | 'PAUSED' | 'ARCHIVED'
export type DevIssueStatus =
  'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'BLOCKED' | 'DONE' | 'DUPLICATE' | 'CANCELLED'
export type DevIssuePriority = 'NO_PRIORITY' | 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export type DevIssueType = 'FEATURE' | 'BUG' | 'CHORE' | 'TASK' | 'REFACTOR' | 'SECURITY' | 'CI' | 'DEPLOY' | 'DOC'

export interface UserRef {
  _id: string
  name?: string
  email?: string
  avatarUrl?: string
}

export interface DevProjectGithubConfig {
  owner: string | null
  repo: string | null
  defaultBranch: string | null
  htmlUrl: string | null
  repoPath: string | null
}

export interface DevProject {
  _id: string
  key: string
  name: string
  description: string
  color: string
  status: DevProjectStatus
  archivedAt?: string | null
  lead: UserRef | null
  members: UserRef[]
  createdBy: UserRef | null
  github: DevProjectGithubConfig | null
  openIssues?: number
  createdAt: string
  updatedAt: string
}

export type DevCiStatus = 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILURE' | 'UNKNOWN'
export {
  creatorLabel,
  issueRecommendation,
  issueModelPair,
  providerOf,
  MODEL_PROVIDERS,
  type ModelRecommendations,
  type ModelProvider,
  type ModelChoice,
  DEV_AI_MODEL_LABEL,
  effortsFor,
  type DevAiModel,
  type DevReasoningEffort,
} from '../../backend/src/lib/dev/aiCatalog'
export type DevIssueCommentKind = 'NOTE' | 'CONTEXT' | 'PROGRESS' | 'DECISION' | 'EVIDENCE' | 'BLOCKER' | 'HANDOFF'

export const DEV_REASONING_EFFORT_LABEL: Record<DevReasoningEffort, string> = localizedLabels({
  LOW: 'shared.dev.effortLow',
  MEDIUM: 'shared.dev.effortMedium',
  HIGH: 'shared.dev.effortHigh',
  XHIGH: 'devA.plan.xhigh',
  MAX: 'shared.dev.effortMax',
  ULTRA: 'devA.plan.ultra',
  PERSISTENT: 'devA.plan.persistent',
})

export const DEV_ISSUE_COMMENT_KIND_LABEL: Record<DevIssueCommentKind, string> = localizedLabels({
  NOTE: 'shared.dev.commentNote',
  CONTEXT: 'shared.dev.commentContext',
  PROGRESS: 'shared.dev.commentProgress',
  DECISION: 'shared.dev.commentDecision',
  EVIDENCE: 'shared.dev.commentEvidence',
  BLOCKER: 'shared.dev.commentBlocker',
  HANDOFF: 'shared.dev.commentHandoff',
})

export interface DevIssueGithubLink {
  repo: string | null
  prNumber: number | null
  prUrl: string | null
  branch: string | null
  commitSha: string | null
  ciStatus: DevCiStatus | null
  mergedAt: string | null
}

export interface DevIssueExternalRef {
  linearId: string | null
  linearUrl: string | null
  linearIdentifier: string | null
}

export interface DevIssueExecutionProfile {
  recommendedModel: DevAiModel | null
  reasoningEffort: DevReasoningEffort | null
  context: string
  executionPlan: string
  verificationPlan: string
  handoff: string
}

export interface DevIssueRelation {
  type: 'blocks' | 'blocked_by' | 'relates_to' | 'duplicates'
  issue: string
}

export interface DevIssue {
  _id: string
  project: { _id: string; key: string; name: string; color?: string } | string
  number: number
  identifier: string
  title: string
  description: string
  type: DevIssueType
  status: DevIssueStatus
  priority: DevIssuePriority
  assignee: UserRef | null
  reporter: UserRef | null
  labels: string[]
  estimate: number | null
  rank: string | null
  cycle: string | null
  parent: string | null
  relations: DevIssueRelation[]
  source: { kind: 'manual' | 'agent' | 'linear' | 'github' | 'import'; name: string | null } | null
  external: DevIssueExternalRef | null
  agentAssignee: string | null
  modelRecommendations?: ModelRecommendations | null
  createdByModel: string | null
  executionProfile: DevIssueExecutionProfile | null
  acceptanceCriteria: string[]
  subtasks: string[]
  blockedReason: string | null
  blockedBy: string[]
  duplicateOf: string | null
  dueDate: string | null
  startedAt: string | null
  completedAt: string | null
  archivedAt: string | null
  github: DevIssueGithubLink | null
  createdAt: string
  updatedAt: string
}

export interface DevIssueComment {
  _id: string
  issue: string
  project: string
  author: UserRef
  body: string
  kind: DevIssueCommentKind
  context: string
  createdAt: string
  updatedAt: string
}

export interface DevIssueEvent {
  _id: string
  issue: string
  project: string
  actor: UserRef | null
  type:
    | 'created'
    | 'status_changed'
    | 'priority_changed'
    | 'type_changed'
    | 'assigned'
    | 'metadata_changed'
    | 'commented'
    | 'github_linked'
    | 'ci_changed'
    | 'agent_started'
    | 'agent_blocked'
    | 'agent_done'
    | 'deployed'
    | 'archived'
  summary: string
  metadata: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export interface DevStats {
  total: number
  open: number
  done?: number
  cancelled?: number
  progress?: number
  completedRecent: number
  completed7?: number
  completed14?: number
  created7?: number
  overdue?: number
  totalProjects: number
  urgent?: number
  blocked?: number
  byStatus: Record<DevIssueStatus, number>
  byPriority: Record<DevIssuePriority, number>
  byType?: Record<DevIssueType, number>
}

export interface DevProjectDetail {
  project: DevProject
  stats: {
    total: number
    open: number
    done: number
    cancelled: number
    progress: number
    completed14: number
    completed7: number
    created7: number
    overdue: number
    byStatus: Record<DevIssueStatus, number>
    byPriority: Record<DevIssuePriority, number>
    byType: Record<DevIssueType, number>
  }
  recentIssues: DevIssue[]
}

export type DevActivityKind = 'created' | 'completed' | 'comment'

export interface DevActivityEntry {
  kind: DevActivityKind
  at: string
  user: UserRef | null
  issue: { _id: string; identifier: string; number: number; title: string }
  project: { _id: string; key: string; name: string; color?: string } | null
  body?: string
}

export interface DevRoadmapIssueSummary {
  _id: string
  identifier: string
  number: number
  title: string
  type: DevIssueType
  status: DevIssueStatus
  priority: DevIssuePriority
  assignee: UserRef | null
  dueDate: string | null
  startedAt: string | null
  completedAt: string | null
  updatedAt: string
  github: {
    prNumber: number | null
    prUrl: string | null
    prState: 'open' | 'closed' | null
    ciStatus: 'NEUTRAL' | 'PENDING' | 'SUCCESS' | 'FAILURE'
  } | null
}

export interface DevRoadmapProject {
  project: {
    _id: string
    key: string
    name: string
    color: string
    description: string
    status: DevProjectStatus
    lead: UserRef | null
    updatedAt: string
  }
  summary: {
    total: number
    open: number
    done: number
    cancelled: number
    inProgress: number
    inReview: number
    blocked: number
    todo: number
    backlog: number
    overdue: number
    progress: number
  }
  active: DevRoadmapIssueSummary[]
  upcoming: DevRoadmapIssueSummary[]
  recentlyDone: DevRoadmapIssueSummary[]
}

export interface DevRoadmapResponse {
  projects: DevRoadmapProject[]
  generatedAt: string
}

export interface IssueFilters {
  project?: string
  status?: DevIssueStatus | 'open' | 'all'
  priority?: DevIssuePriority | 'all'
  type?: DevIssueType | 'all'
  assignee?: string | 'me' | 'unassigned' | 'all'
  q?: string
  label?: string
  cycle?: string
  agentAssignee?: string
  includeArchived?: 'true'
  blocked?: 'true'
  sort?: 'oldest'
}

function qs(params: Record<string, string | undefined>): string {
  const search = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== '' && v !== 'all') search.set(k, v)
  }
  const str = search.toString()
  return str ? `?${str}` : ''
}

// Projects
export function listDevProjects(
  status?: DevProjectStatus | 'all',
  opts: { includeArchived?: boolean } = {},
): Promise<{ projects: DevProject[] }> {
  return apiFetch(
    `/api/admin/dev/projects${qs({ status, includeArchived: opts.includeArchived ? 'true' : undefined })}`,
  )
}

/** Archive (ARCHIVED) ou restaure (ACTIVE) un projet ; les tickets ne sont pas modifiés. */
export function setDevProjectArchived(id: string, archived: boolean): Promise<DevProject> {
  return apiFetch(`/api/admin/dev/projects/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status: archived ? 'ARCHIVED' : 'ACTIVE' }),
  })
}

export function createDevProject(data: {
  key: string
  name: string
  description?: string
  color?: string
  lead?: string | null
  members?: string[]
}): Promise<DevProject> {
  return apiFetch('/api/admin/dev/projects', { method: 'POST', body: JSON.stringify(data) })
}

export function updateDevProject(id: string, data: Partial<DevProject>): Promise<DevProject> {
  return apiFetch(`/api/admin/dev/projects/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export function deleteDevProject(id: string): Promise<{ ok: boolean; archived: boolean; archivedIssues: number }> {
  return apiFetch(`/api/admin/dev/projects/${id}`, { method: 'DELETE' })
}

// Issues
export interface DevIssuePage {
  issues: DevIssue[]
  total: number
  page: number
  pageSize: number
  nextPage: number | null
}

export function listDevIssuePage(filters: IssueFilters = {}, page = 1, signal?: AbortSignal): Promise<DevIssuePage> {
  return apiFetch(`/api/admin/dev/issues${qs({ ...filters, page: String(page), pageSize: '500' })}`, { signal })
}

/** Follow every page so boards, keyboard search and review never silently omit issues. */
export async function listDevIssues(
  filters: IssueFilters = {},
  signal?: AbortSignal,
): Promise<{ issues: DevIssue[]; total: number }> {
  const issues = new Map<string, DevIssue>()
  let page = 1
  let total = 0
  for (;;) {
    const data = await listDevIssuePage(filters, page, signal)
    for (const issue of data.issues) issues.set(issue._id, issue)
    total = data.total ?? issues.size
    if (data.nextPage == null) break
    if (data.nextPage <= page) throw new Error(translate('shared.dev.paginationInconsistent'))
    page = data.nextPage
  }
  if (issues.size !== total) throw new Error(translate('shared.dev.listChanged'))
  return { issues: [...issues.values()], total }
}

export interface DevIssueAnalytics {
  total: number
  velocity: Array<{ date: string; label: string; count: number }>
  creatorModels: Array<{ key: string; label: string; value: number }>
}

export function fetchDevIssueAnalytics(project?: string): Promise<DevIssueAnalytics> {
  return apiFetch(
    `/api/admin/dev/issues/analytics${qs({ project, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone })}`,
  )
}

export function getDevIssue(
  id: string,
): Promise<{ issue: DevIssue; comments: DevIssueComment[]; events: DevIssueEvent[] }> {
  return apiFetch(`/api/admin/dev/issues/${id}`)
}

export function createDevIssue(data: {
  project: string
  title: string
  description?: string
  type?: DevIssueType
  status?: DevIssueStatus
  priority?: DevIssuePriority
  assignee?: string | null
  labels?: string[]
  dueDate?: string | null
  executionProfile?: DevIssueExecutionProfile | null
  estimate?: number | null
  rank?: string | null
  cycle?: string | null
  external?: Partial<DevIssueExternalRef> | null
  agentAssignee?: string | null
  modelRecommendations?: ModelRecommendations
  createdByModel?: string | null
  acceptanceCriteria?: string[]
  subtasks?: string[]
  blockedReason?: string | null
  blockedBy?: string[]
  duplicateOf?: string | null
}): Promise<DevIssue> {
  return apiFetch('/api/admin/dev/issues', { method: 'POST', body: JSON.stringify(data) })
}

export function updateDevIssue(
  id: string,
  data: Partial<Omit<DevIssue, 'assignee'>> & { assignee?: string | null; github?: Partial<DevIssueGithubLink> | null },
): Promise<DevIssue> {
  return apiFetch(`/api/admin/dev/issues/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export function deleteDevIssue(id: string): Promise<{ ok: boolean }> {
  return apiFetch(`/api/admin/dev/issues/${id}`, { method: 'DELETE' })
}

export function addDevIssueComment(
  id: string,
  comment: string | { body: string; kind?: DevIssueCommentKind; context?: string },
): Promise<DevIssueComment> {
  const payload = typeof comment === 'string' ? { body: comment } : comment
  return apiFetch(`/api/admin/dev/issues/${id}/comments`, { method: 'POST', body: JSON.stringify(payload) })
}

export function deleteDevIssueComment(issueId: string, commentId: string): Promise<{ ok: boolean }> {
  return apiFetch(`/api/admin/dev/issues/${issueId}/comments/${commentId}`, { method: 'DELETE' })
}

// Stats
export function fetchDevStats(project?: string, opts: { includeArchived?: boolean } = {}): Promise<DevStats> {
  return apiFetch(`/api/admin/dev/stats${qs({ project, includeArchived: opts.includeArchived ? 'true' : undefined })}`)
}

// Overview (KPIs + per-project counts)
export interface DevOverviewProjectCounts {
  total: number
  open: number
  done: number
  cancelled: number
  urgent: number
  blocked: number
  byStatus: Record<DevIssueStatus, number>
}

export interface DevOverviewProject {
  _id: string
  key: string
  name: string
  color: string
  status: DevProjectStatus
  lead: { _id: string; name?: string; email?: string } | null
  counts: DevOverviewProjectCounts
  progress: number
  health: 'on_track' | 'at_risk' | 'blocked'
  lastActivityAt: string
}

export interface DevOverviewKpis {
  totalProjects: number
  activeProjects: number
  totalOpen: number
  urgent: number
  blocked: number
  completed7d: number
  completed14d: number
  velocity14d: number
}

export interface DevOverview {
  kpis: DevOverviewKpis
  projects: DevOverviewProject[]
}

export function fetchDevOverview(opts: { includeArchived?: boolean } = {}): Promise<DevOverview> {
  return apiFetch(`/api/admin/dev/overview${qs({ includeArchived: opts.includeArchived ? 'true' : undefined })}`)
}

// Daily command center — normalized P0 signals across active projects.
export type DevDailyPriorityKind = 'build_failure' | 'blocker' | 'pr_review' | 'overdue' | 'stale' | 'priority'
export type DevDailyPrioritySeverity = 'critical' | 'high' | 'medium'

export interface DevDailyPriorityItem {
  id: string
  kind: DevDailyPriorityKind
  severity: DevDailyPrioritySeverity
  rank: number
  title: string
  description: string
  project: { _id: string; key: string; name: string; color: string }
  issue: {
    _id: string
    identifier: string
    title: string
    status: DevIssueStatus
    priority: DevIssuePriority
    updatedAt: string
  }
  action: { label: string; href: string | null }
  source: { type: 'ci' | 'issue' | 'pull_request' | 'freshness'; observedAt: string }
}

export interface DevDailyProjectState {
  project: { _id: string; key: string; name: string; color: string }
  state: 'attention' | 'healthy'
  nextAction: DevDailyPriorityItem | null
  reason: string
}

export interface DevDailyPriorities {
  generatedAt: string
  staleAfterDays: number
  items: DevDailyPriorityItem[]
  projects: DevDailyProjectState[]
}

export function fetchDevDailyPriorities(): Promise<DevDailyPriorities> {
  return apiFetch('/api/admin/dev/priorities')
}

// Project cockpit (per-project dashboard)
export interface DevCockpitProject {
  _id: string
  key: string
  name: string
  description: string
  color: string
  status: DevProjectStatus
  lead: { _id: string; name: string; email: string; avatarUrl?: string } | null
  members: Array<{ _id: string; name: string; email: string; avatarUrl?: string }>
  createdBy: { _id: string; name: string; email: string } | null
  createdAt: string
  updatedAt: string
}

export interface DevCockpitCounts {
  total: number
  open: number
  done: number
  cancelled: number
  urgent: number
  blocked: number
  overdue: number
}

export interface DevCockpitVelocityPoint {
  date: string
  completed: number
  created: number
}

export interface DevCockpitIssueRef {
  modelRecommendations?: ModelRecommendations | null
  createdByModel?: string | null
  executionProfile?: Pick<DevIssueExecutionProfile, 'recommendedModel' | 'reasoningEffort'> | null
  _id: string
  identifier: string
  title: string
  status: DevIssueStatus
  priority: DevIssuePriority
  type: DevIssueType
  labels: string[]
  dueDate: string | null
  updatedAt: string
  assignee: { _id: string; name: string; email: string; avatarUrl?: string } | null
}

export interface DevCockpitActivityEvent {
  type: 'issue_created' | 'issue_completed' | 'issue_updated' | 'comment'
  at: string
  issue: { _id: string; identifier: string; title: string; status: DevIssueStatus } | null
  actor: { _id: string; name: string; email: string } | null
}

export type DevTimelineCategory = 'change' | 'comment' | 'github' | 'agent' | 'deployment'

export interface DevCockpitTimelineEvent {
  _id: string
  type: DevIssueEvent['type'] | 'comment'
  category: DevTimelineCategory
  at: string
  summary: string
  metadata: Record<string, unknown>
  commentBody: string | null
  issue: { _id: string; identifier: string; title: string; status: DevIssueStatus } | null
  actor: { _id: string; name: string; email: string } | null
}

export interface DevCockpitAssigneeRow {
  user: { _id: string; name: string; email: string; avatarUrl?: string } | null
  open: number
  done: number
  urgent: number
}

export interface DevCockpit {
  project: DevCockpitProject
  counts: DevCockpitCounts
  progress: number
  health: 'on_track' | 'at_risk' | 'blocked'
  lastActivityAt: string
  byStatus: Record<DevIssueStatus, number>
  byPriority: Record<DevIssuePriority, number>
  byType: Record<DevIssueType, number>
  velocity: {
    days: DevCockpitVelocityPoint[]
    completed7d: number
    completed14d: number
    created14d: number
    velocityPerDay14d: number
    avgCompletionDays: number | null
  }
  blockers: DevCockpitIssueRef[]
  urgent: DevCockpitIssueRef[]
  overdue: DevCockpitIssueRef[]
  nextDue: DevCockpitIssueRef[]
  recentlyDone: DevCockpitIssueRef[]
  activity: DevCockpitActivityEvent[]
  timeline: DevCockpitTimelineEvent[]
  assignees: DevCockpitAssigneeRow[]
}

export function fetchDevProjectCockpit(projectId: string): Promise<DevCockpit> {
  return apiFetch(`/api/admin/dev/projects/${projectId}/dashboard`)
}

// ─── Scoped agent launch (VENIO-49) ─────────────────────────────────────────

export interface DevAgentLaunchAvailability {
  available: boolean
  reason: string | null
  target: { agent: string; model: string } | null
  limitations: string[]
  scope: { repository: string; baseBranch: string } | null
}

export interface DevAgentRunResult {
  executionId: string
  status: 'QUEUED' | 'DISPATCHED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'BRIDGE_UNAVAILABLE' | 'DISPATCH_FAILED'
  bridgeExecutionId: string | null
  target: { agent: string; model: string } | null
  replayed: boolean
}

export function fetchDevAgentLaunchAvailability(projectId: string): Promise<DevAgentLaunchAvailability> {
  return apiFetch(`/api/admin/dev/projects/${projectId}/agent-launch/availability`)
}

export function launchDevAgentRun(
  projectId: string,
  input: { issueId: string; recommendationId?: string | null },
  idempotencyKey: string,
): Promise<DevAgentRunResult> {
  return apiFetch(`/api/admin/dev/projects/${projectId}/agent-runs`, {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey },
    body: JSON.stringify(input),
  })
}

// ─── Project intelligence (github, tokens, code metrics) ────────────────────

export interface DevGithubLinks {
  repoUrl: string | null
  prsUrl: string | null
  commitsUrl: string | null
  actionsUrl: string | null
  branchesUrl: string | null
  issuesUrl: string | null
}

export interface DevGithubPullRequestRef {
  issueId: string
  identifier: string
  title: string
  prNumber: number | null
  prUrl: string | null
  branch: string | null
  ciStatus: DevCiStatus | null
  mergedAt: string | null
  repo: string | null
}

export interface DevGithubSummary {
  configured: boolean
  owner: string | null
  repo: string | null
  defaultBranch: string | null
  htmlUrl: string | null
  repoPath: string | null
  links: DevGithubLinks
  pullRequests: {
    open: DevGithubPullRequestRef[]
    merged: DevGithubPullRequestRef[]
    failing: DevGithubPullRequestRef[]
    counts: { open: number; merged: number; failing: number }
  }
  reason?: string
}

export interface DevTokensSnapshot {
  available: boolean
  source: 'none' | 'agents' | 'llm-runs'
  reason: string
  period: { since: string | null; until: string | null }
  totalTokens: number | null
  inputTokens: number | null
  outputTokens: number | null
  estimatedCostUsd: number | null
  missing: string[]
}

export interface DevCodeMetricsExtension {
  ext: string
  language: string
  files: number
  lines: number
  bytes: number
  largestFiles: Array<{ path: string; lines: number; bytes: number }>
}

export interface DevCodeMetricsLargeFile {
  path: string
  ext: string
  language: string
  lines: number
  threshold: number
  score: number
  reason: string
}

export interface DevCodeMetrics {
  available: boolean
  source: 'filesystem' | 'unconfigured' | 'error' | 'pending'
  resolvedPath: string | null
  scannedAt: string | null
  durationMs: number | null
  reason?: string
  totals: { files: number; lines: number; bytes: number }
  byExtension: DevCodeMetricsExtension[]
  largeFiles: DevCodeMetricsLargeFile[]
  topFilesGlobal: Array<{ path: string; ext: string; language: string; lines: number; bytes: number }>
  typescriptDebt: { explicitAny: number; tsIgnore: number; tsNoCheck: number } | null
  quality: DevRepoQuality
}

export type DevRepoQualitySignalStatus = 'ok' | 'warn' | 'critical' | 'unavailable'

export interface DevRepoQualitySignal {
  id: 'large_files' | 'typescript_debt' | 'coverage' | 'vulnerabilities' | 'dormant_branches' | 'commit_frequency'
  label: string
  status: DevRepoQualitySignalStatus
  points: number | null
  maxPoints: number
  value: string
  action: string | null
  source: string
  checkedAt: string | null
  limitation?: string
}

export interface DevRepoQuality {
  score: number | null
  scoredPoints: number
  scoredOutOf: number
  formula: string
  signals: DevRepoQualitySignal[]
}

export type DevDeploymentObservationSource = 'timeline_deployment' | 'timeline_ci' | 'issue_github' | 'unavailable'
export type DevDeploymentRunStatus = 'success' | 'failed' | 'running' | 'unknown'
export type DevDeploymentHealthStatus = 'healthy' | 'degraded' | 'unhealthy' | 'unknown'

export interface DevDeploymentSummary {
  configured: boolean
  reason: string | null
  productionCommit: {
    sha: string | null
    observedAt: string | null
    source: DevDeploymentObservationSource
    url: string | null
  }
  ci: {
    status: DevCiStatus | null
    observedAt: string | null
    source: DevDeploymentObservationSource
    runUrl: string | null
  }
  deployment: {
    status: DevDeploymentRunStatus
    observedAt: string | null
    source: DevDeploymentObservationSource
    logsUrl: string | null
  }
  healthcheck: {
    status: DevDeploymentHealthStatus
    observedAt: string | null
    source: DevDeploymentObservationSource
  }
  observedAt: string | null
  freshness: 'fresh' | 'stale' | 'unknown'
  freshnessThresholdHours: number
}

export interface DevProjectIntelligence {
  projectId: string
  github: DevGithubSummary
  tokens: DevTokensSnapshot
  code: DevCodeMetrics
  deployment: DevDeploymentSummary
  generatedAt: string
}

export interface DevLargeFilesSnapshot {
  projectId: string
  available: boolean
  source: DevCodeMetrics['source']
  scannedAt: string | null
  durationMs: number | null
  reason?: string
  largeFiles: DevCodeMetricsLargeFile[]
  totals: DevCodeMetrics['totals']
}

export function fetchDevProjectIntelligence(
  projectId: string,
  opts: { refresh?: boolean } = {},
): Promise<DevProjectIntelligence> {
  const refresh = opts.refresh ? '?refresh=1' : ''
  return apiFetch(`/api/admin/dev/projects/${projectId}/intelligence${refresh}`)
}

export function fetchDevProjectLargeFiles(
  projectId: string,
  opts: { refresh?: boolean } = {},
): Promise<DevLargeFilesSnapshot> {
  const refresh = opts.refresh ? '?refresh=1' : ''
  return apiFetch(`/api/admin/dev/projects/${projectId}/large-files${refresh}`)
}

// ─── Project recommendations (auto-refresh ~6h, heuristic) ──────────────────

export type DevRecommendationSection = 'improve' | 'add' | 'optimize' | 'large_files'
export type DevRecommendationPriority = 'critical' | 'high' | 'medium' | 'low'
export type DevRecommendationSource =
  'issues' | 'pull_requests' | 'code_metrics' | 'backlog' | 'roadmap' | 'labels' | 'ci'
export type DevRecommendationStatus = 'ok' | 'partial' | 'empty' | 'error'
export type DevRecommendationActionKind = 'open_issue' | 'open_pr' | 'open_file' | 'open_url'

export interface DevRecommendationAction {
  kind: DevRecommendationActionKind
  label: string
  href?: string | null
  issueId?: string | null
}

export interface DevRecommendationItem {
  id: string
  section: DevRecommendationSection
  title: string
  description: string
  priority: DevRecommendationPriority
  source: DevRecommendationSource
  badges: string[]
  metric?: { label: string; value: string | number } | null
  evidence: {
    source: string
    observedAt: string | null
    limitation: string
  }
  actions: DevRecommendationAction[]
}

export interface DevRecommendationsPayload {
  projectId: string
  generatedAt: string
  nextRefreshAt: string
  ttlSeconds: number
  fromCache: boolean
  cacheAgeSeconds: number
  status: DevRecommendationStatus
  source: { issues: boolean; github: boolean; code: boolean }
  reasons: string[]
  counts: {
    total: number
    improve: number
    add: number
    optimize: number
    large_files: number
    bySeverity: Record<DevRecommendationPriority, number>
  }
  sections: {
    improve: DevRecommendationItem[]
    add: DevRecommendationItem[]
    optimize: DevRecommendationItem[]
    large_files: DevRecommendationItem[]
  }
}

export function fetchDevProjectRecommendations(
  projectId: string,
  opts: { refresh?: boolean } = {},
): Promise<DevRecommendationsPayload> {
  const refresh = opts.refresh ? '?refresh=1' : ''
  return apiFetch(`/api/admin/dev/projects/${projectId}/recommendations${refresh}`)
}

export function fetchDevProjectDetail(id: string): Promise<DevProjectDetail> {
  return apiFetch(`/api/admin/dev/projects/${id}/detail`)
}

export function fetchDevActivity(
  opts: { project?: string; limit?: number } = {},
): Promise<{ entries: DevActivityEntry[] }> {
  return apiFetch(
    `/api/admin/dev/activity${qs({ project: opts.project, limit: opts.limit ? String(opts.limit) : undefined })}`,
  )
}

export function fetchDevRoadmap(
  opts: { includeArchived?: boolean; upcomingLimit?: number; recentLimit?: number; activeLimit?: number } = {},
): Promise<DevRoadmapResponse> {
  return apiFetch(
    `/api/admin/dev/roadmap${qs({
      includeArchived: opts.includeArchived ? 'true' : undefined,
      upcomingLimit: opts.upcomingLimit ? String(opts.upcomingLimit) : undefined,
      recentLimit: opts.recentLimit ? String(opts.recentLimit) : undefined,
      activeLimit: opts.activeLimit ? String(opts.activeLimit) : undefined,
    })}`,
  )
}

// UI helpers
export const STATUS_LABEL: Record<DevIssueStatus, string> = localizedLabels({
  BACKLOG: 'shared.dev.statusBacklog',
  TODO: 'shared.dev.statusTodo',
  IN_PROGRESS: 'shared.dev.statusInProgress',
  IN_REVIEW: 'shared.dev.statusInReview',
  BLOCKED: 'shared.dev.statusBlocked',
  DONE: 'shared.dev.statusDone',
  DUPLICATE: 'shared.dev.statusDuplicate',
  CANCELLED: 'shared.dev.statusCancelled',
})

export const STATUS_COLOR: Record<DevIssueStatus, string> = {
  BACKLOG: '#94a3b8',
  TODO: '#cbd5e1',
  IN_PROGRESS: '#facc15',
  IN_REVIEW: '#a78bfa',
  BLOCKED: '#ef4444',
  DONE: '#10b981',
  DUPLICATE: '#64748b',
  CANCELLED: '#475569',
}

export const STATUS_ORDER: DevIssueStatus[] = [
  'BACKLOG',
  'TODO',
  'IN_PROGRESS',
  'IN_REVIEW',
  'BLOCKED',
  'DONE',
  'DUPLICATE',
  'CANCELLED',
]

export const PRIORITY_LABEL: Record<DevIssuePriority, string> = localizedLabels({
  NO_PRIORITY: 'shared.dev.priorityNone',
  LOW: 'shared.dev.priorityLow',
  MEDIUM: 'shared.dev.priorityMedium',
  HIGH: 'shared.dev.priorityHigh',
  URGENT: 'shared.dev.priorityUrgent',
})

export const PRIORITY_COLOR: Record<DevIssuePriority, string> = {
  NO_PRIORITY: '#64748b',
  LOW: '#3b82f6',
  MEDIUM: '#06b6d4',
  HIGH: '#f97316',
  URGENT: '#ef4444',
}

export const PRIORITY_ORDER: DevIssuePriority[] = ['URGENT', 'HIGH', 'MEDIUM', 'LOW', 'NO_PRIORITY']

export const TYPE_LABEL: Record<DevIssueType, string> = localizedLabels({
  FEATURE: 'shared.dev.typeFeature',
  BUG: 'shared.dev.typeBug',
  CHORE: 'shared.dev.typeChore',
  TASK: 'shared.dev.typeTask',
  REFACTOR: 'shared.dev.typeRefactor',
  SECURITY: 'shared.dev.typeSecurity',
  CI: 'shared.dev.typeCi',
  DEPLOY: 'shared.dev.typeDeploy',
  DOC: 'shared.dev.typeDoc',
})

export const TYPE_COLOR: Record<DevIssueType, string> = {
  FEATURE: '#7dd3fc',
  BUG: '#ff8a8a',
  CHORE: '#93a1ab',
  TASK: '#93a1ab',
  REFACTOR: '#93a1ab',
  SECURITY: '#f0a3c8',
  CI: '#93a1ab',
  DEPLOY: '#f7c268',
  DOC: '#c9b8e8',
}

// Weighted progression — must match backend src/lib/dev/stats.ts STATUS_WEIGHT.
// CANCELLED issues are excluded from both numerator and denominator.
export const STATUS_WEIGHT: Record<DevIssueStatus, number> = {
  BACKLOG: 0,
  TODO: 10,
  IN_PROGRESS: 50,
  IN_REVIEW: 80,
  BLOCKED: 20,
  DONE: 100,
  DUPLICATE: 0,
  CANCELLED: 0,
}

export function computeWeightedProgress(byStatus: Record<DevIssueStatus, number>): number {
  let weighted = 0
  let nonCancelled = 0
  for (const status of STATUS_ORDER) {
    if (status === 'CANCELLED' || status === 'DUPLICATE') continue
    const count = byStatus[status] || 0
    weighted += STATUS_WEIGHT[status] * count
    nonCancelled += count
  }
  if (nonCancelled === 0) return 0
  return Math.round(weighted / nonCancelled)
}

// Boîte à idées (suggestions de features)
export type DevSuggestionStatus = 'NEW' | 'STUDIED' | 'ACCEPTED' | 'REJECTED'
export type DevSuggestionImpactLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
export type DevSuggestionSort = 'impact' | 'votes' | 'recent'

export interface DevSuggestion {
  _id: string
  title: string
  problem: string
  project: Pick<DevProject, '_id' | 'key' | 'name' | 'color'> | null
  link: { kind: 'lead' | 'client'; ref: string } | null
  requester: { user: string | null; name: string }
  impact: { amountEur: number | null; level: DevSuggestionImpactLevel }
  status: DevSuggestionStatus
  rejectionReason: string | null
  voteCount: number
  hasVoted: boolean
  issue: { _id: string; identifier: string; status: DevIssueStatus } | null
  source: { kind: 'manual' | 'agent'; name: string | null }
  statusHistory: { status: DevSuggestionStatus; at: string; note: string }[]
  archivedAt: string | null
  createdAt: string
}

export interface DevSuggestionInput {
  title: string
  problem: string
  project?: string | null
  link?: { kind: 'lead' | 'client'; ref: string } | null
  requesterName?: string
  amountEur?: number | null
  level?: DevSuggestionImpactLevel
}

export interface DevBulkReport {
  processed: string[]
  failed: { id: string; error: string }[]
}

export const SUGGESTION_STATUS_ORDER: DevSuggestionStatus[] = ['NEW', 'STUDIED', 'ACCEPTED', 'REJECTED']
export const SUGGESTION_LEVEL_ORDER: DevSuggestionImpactLevel[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']

export function listDevSuggestions(
  filters: { status?: DevSuggestionStatus; project?: string; sort?: DevSuggestionSort; q?: string } = {},
  signal?: AbortSignal,
): Promise<{ items: DevSuggestion[] }> {
  return apiFetch(`/api/admin/dev/suggestions${qs(filters)}`, { signal })
}

export function createDevSuggestion(data: DevSuggestionInput): Promise<DevSuggestion> {
  return apiFetch('/api/admin/dev/suggestions', { method: 'POST', body: JSON.stringify(data) })
}

export function toggleDevSuggestionVote(id: string): Promise<DevSuggestion> {
  return apiFetch(`/api/admin/dev/suggestions/${id}/vote`, { method: 'POST' })
}

export function updateDevSuggestion(
  id: string,
  data: Partial<DevSuggestionInput> & { status?: DevSuggestionStatus; reason?: string; archived?: boolean },
): Promise<DevSuggestion> {
  return apiFetch(`/api/admin/dev/suggestions/${id}`, { method: 'PATCH', body: JSON.stringify(data) })
}

export function convertDevSuggestion(
  id: string,
  data: { project?: string; assignee?: string } = {},
): Promise<{ suggestion: DevSuggestion; issue: DevIssue }> {
  return apiFetch(`/api/admin/dev/suggestions/${id}/convert`, { method: 'POST', body: JSON.stringify(data) })
}

export function bulkDevSuggestions(
  ids: string[],
  action: 'archive' | 'delete' | 'status' | 'convert',
  params: { status?: DevSuggestionStatus; reason?: string; project?: string; assignee?: string } = {},
): Promise<DevBulkReport> {
  return apiFetch('/api/admin/dev/suggestions/bulk', {
    method: 'POST',
    body: JSON.stringify({ ids, action, ...params }),
  })
}

export function bulkDevIssues(
  ids: string[],
  action: 'archive' | 'delete' | 'status' | 'assign',
  params: { status?: DevIssueStatus; assignee?: string | null } = {},
): Promise<DevBulkReport> {
  return apiFetch('/api/admin/dev/issues/bulk', { method: 'POST', body: JSON.stringify({ ids, action, ...params }) })
}

export const horizons = ['NEXT', 'LATER', 'EXPLORE'] as const
export interface InitiativeInput {
  project: string
  title: string
  description: string
  horizon: (typeof horizons)[number]
  recommendedModel: DevAiModel | null
  reasoningEffort: DevReasoningEffort | null
}
export interface Initiative extends InitiativeInput {
  _id: string
  archived: boolean
}
const initiativePath = '/api/admin/dev/initiatives'
export function listInitiatives(): Promise<{ items: Initiative[] }> {
  return apiFetch(initiativePath + '?includeArchived=true')
}
export function createInitiative(data: InitiativeInput): Promise<Initiative> {
  return apiFetch(initiativePath, { method: 'POST', body: JSON.stringify(data) })
}
export function patchInitiative(
  id: string,
  data: Partial<InitiativeInput> & { archived?: boolean },
): Promise<Initiative> {
  return apiFetch(initiativePath + '/' + id, { method: 'PATCH', body: JSON.stringify(data) })
}
