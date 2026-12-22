import { createHash } from 'node:crypto'
import mongoose, { type ClientSession } from 'mongoose'
import { runInTransaction } from '../transaction.js'
import { applyStatusTimestamps } from '../dev/issueMutations.js'
import DevProject from '../../models/DevProject.js'
import DevIssue, { type DevIssuePriority, type IDevIssue } from '../../models/DevIssue.js'
import BetaCampaign from '../../models/BetaCampaign.js'
import BetaScenario, { type IBetaScenario } from '../../models/BetaScenario.js'
import BetaTester from '../../models/BetaTester.js'
import BetaRun, { type BetaSeverity, type IBetaRun } from '../../models/BetaRun.js'
import { createIssueWithRetry } from '../dev/createIssue.js'
import { computeScenarioSummary } from './summary.js'

const PRIORITY_BY_SEVERITY: Record<BetaSeverity, DevIssuePriority> = {
  BLOCKER: 'URGENT',
  MAJOR: 'HIGH',
  MINOR: 'MEDIUM',
  COSMETIC: 'LOW',
}

const REPRODUCIBILITY_LABELS = {
  ALWAYS: 'systématique',
  SOMETIMES: 'aléatoire',
  ONCE: 'vu une fois',
} as const

/**
 * Recalcule et persiste le statut affiché d'une démarche à partir de ses
 * verdicts. Appelé après toute écriture qui peut le changer.
 */
export async function refreshScenarioSummary(
  scenarioId: mongoose.Types.ObjectId | string,
  session?: ClientSession,
): Promise<void> {
  const runs = await BetaRun.find({ scenario: scenarioId })
    .select('verdict status')
    .session(session ?? null)
    .lean()
  await BetaScenario.updateOne(
    { _id: scenarioId },
    { $set: { summaryStatus: computeScenarioSummary(runs) } },
    { session },
  )
}

/**
 * Rédige le corps de l'issue. Le tracker est interne, donc le nom du testeur y
 * a sa place — il permet de revenir vers lui. Son adresse, non : elle n'ajoute
 * rien au diagnostic et n'a pas à se propager hors de l'espace beta.
 */
function buildIssueDescription(run: IBetaRun, scenario: { title: string; identifier: string }, testerName: string) {
  const lines: string[] = [
    `Signalé pendant une campagne de beta test par **${testerName}**.`,
    '',
    `**Démarche** — ${scenario.identifier} · ${scenario.title}`,
  ]

  if (run.failedStep) lines.push(`**Étape en échec** — n° ${run.failedStep}`)
  if (run.severity) lines.push(`**Gravité** — ${run.severity}`)
  if (run.reproducibility) lines.push(`**Reproductibilité** — ${REPRODUCIBILITY_LABELS[run.reproducibility]}`)

  if (run.body) lines.push('', '**Ce que le testeur décrit**', run.body)

  const context = run.context
  if (context) {
    lines.push('', '**Contexte technique**')
    if (context.url) lines.push(`- URL : ${context.url}`)
    if (context.userAgent) lines.push(`- Navigateur : ${context.userAgent}`)
    if (context.viewportWidth && context.viewportHeight) {
      lines.push(`- Écran : ${context.viewportWidth}×${context.viewportHeight}`)
    }
    if (context.isMobile != null) lines.push(`- Appareil : ${context.isMobile ? 'mobile' : 'ordinateur'}`)
  }

  if (run.attachments.length > 0) {
    lines.push('', `**Captures** — ${run.attachments.length} jointe(s) au retour dans l'espace beta.`)
  }

  lines.push('', `[Consulter la recette et les captures](/admin/beta/campaigns/${run.campaign})`)
  return lines.join('\n')
}

export interface PromoteInput {
  createdByModel?: string | null
  runId: string
  actorId: string
}

type VerdictFields = Pick<
  IBetaRun,
  'verdict' | 'severity' | 'reproducibility' | 'failedStep' | 'title' | 'body' | 'context'
>
type ObjectId = mongoose.Types.ObjectId
type Author = { tester: ObjectId } | { user: ObjectId }

const reports = {
  BROKEN: { type: 'BUG', label: 'Anomalie' },
  TO_OPTIMIZE: { type: 'FEATURE', label: 'Amélioration' },
  BLOCKED: { type: 'TASK', label: 'Test à débloquer' },
} as const

// Une démarche appartient à une seule campagne. Le texte du ticket peut ensuite
// être modifié dans le tracker sans casser le rapprochement avec le signalement.
function feedbackKey(run: Pick<IBetaRun, 'scenario' | 'verdict' | 'failedStep' | 'title' | 'body'>) {
  const subject = (run.title.trim() || run.body)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/gu, ' ')
    .replace(/[.!?]+$/u, '')
    .trim()
  return createHash('sha256')
    .update(JSON.stringify([run.scenario, run.verdict, run.failedStep, subject]))
    .digest('hex')
}

// La première écriture sérialise les dépôts et les promotions concurrentes sur
// cette démarche. En cas de conflit Mongo rejoue toute la transaction.
function lockScenario(scenario: ObjectId, campaign: ObjectId, session: ClientSession) {
  return BetaScenario.findOneAndUpdate(
    { _id: scenario, campaign, archivedAt: null },
    { $inc: { __v: 1 } },
    { session, returnDocument: 'after', timestamps: false },
  ).select('title identifier')
}

async function findMatchingIssue(run: IBetaRun, project: ObjectId, key: string, session: ClientSession) {
  const scope = { project, archivedAt: null, status: { $ne: 'CANCELLED' } } as const
  let issue = await DevIssue.findOne({ ...scope, $or: [{ betaFeedbackKey: key }, { betaFeedbackAliases: key }] })
    .sort({ number: -1 })
    .session(session)
  if (!issue) {
    // Les promotions manuelles antérieures au déploiement n'ont pas de clé.
    const linked = await BetaRun.find({ scenario: run.scenario, verdict: run.verdict, devIssue: { $ne: null } })
      .select('scenario verdict failedStep title body devIssue')
      .session(session)
      .lean()
    const ids = linked.filter((other) => feedbackKey(other) === key).flatMap((other) => other.devIssue ?? [])
    if (ids.length) {
      issue = await DevIssue.findOne({ ...scope, _id: { $in: ids }, betaFeedbackKey: { $exists: false } }).session(
        session,
      )
      if (issue) issue.betaFeedbackKey = key
    }
  }
  if (issue?.status === 'DUPLICATE') {
    return DevIssue.findOne({ ...scope, _id: issue.duplicateOf, status: { $nin: ['DUPLICATE', 'CANCELLED'] } }).session(
      session,
    )
  }
  return issue
}

async function linkFeedback(
  run: IBetaRun,
  scenario: IBetaScenario,
  session: ClientSession,
  actor?: ObjectId,
  createdByModel?: string | null,
) {
  if (run.verdict === 'WORKS') throw new Error('Un retour favorable n’a pas à ouvrir une issue')
  const campaign = await BetaCampaign.findById(run.campaign).select('devProject name createdBy').session(session)
  if (!campaign) throw new Error('Campagne introuvable')
  const key = feedbackKey(run)
  let issue: IDevIssue | null = await findMatchingIssue(run, campaign.devProject, key, session)
  const created = !issue
  if (issue) {
    if (issue.status === 'DONE') applyStatusTimestamps(issue, 'TODO')
    if (issue.isModified()) await issue.save({ session })
  } else {
    const project = await DevProject.findById(campaign.devProject).select('key').session(session)
    if (!project) throw new Error('Projet dev introuvable')
    const tester = run.tester ? await BetaTester.findById(run.tester).select('name').session(session) : null
    const report = reports[run.verdict]
    issue = await createIssueWithRetry(
      {
        createdByModel,
        betaFeedbackKey: key,
        project: campaign.devProject,
        projectKey: project.key,
        title: (run.title || `${report.label} — ${scenario.title}`).slice(0, 200),
        description: buildIssueDescription(run, scenario, tester?.name ?? 'un membre de l’équipe'),
        type: report.type,
        status: 'TODO',
        priority: run.severity ? PRIORITY_BY_SEVERITY[run.severity] : 'MEDIUM',
        reporter: actor ?? run.user ?? campaign.createdBy,
        labels: ['beta-test'],
        source: { kind: 'manual', name: `Beta test — ${campaign.name}`.slice(0, 120) },
      },
      session,
    )
  }
  run.devIssue = issue._id
  run.status = 'ACKNOWLEDGED'
  return { issue, created }
}

export async function recordBetaVerdict(
  scenarioId: ObjectId,
  campaignId: ObjectId,
  author: Author,
  payload: VerdictFields,
  createdByModel?: string | null,
) {
  return runInTransaction(async (session) => {
    const scenario = await lockScenario(scenarioId, campaignId, session)
    if (!scenario) return null
    const identity = { campaign: campaignId, scenario: scenarioId, ...author }
    const existing = await BetaRun.findOne(identity).session(session)
    const run = existing ?? new BetaRun(identity)
    Object.assign(run, payload)
    if (run.verdict === 'WORKS') {
      // Un succès ne clôt pas le ticket des autres testeurs.
      run.devIssue = null
      run.status = 'OPEN'
    } else {
      await linkFeedback(run, scenario, session, undefined, createdByModel)
    }
    await run.save({ session })
    await refreshScenarioSummary(scenarioId, session)
    return { run, created: !existing }
  })
}

/**
 * Rattachement explicite après rapprochement humain. Un ticket commun peut
 * couvrir plusieurs démarches. Les clés supplémentaires restent utilisables
 * si un testeur valide la correction puis retrouve le problème.
 */
export async function linkRunToExistingIssue(runId: string, issueId: string, expectedUpdatedAt: Date) {
  return runInTransaction(async (session) => {
    const run = await BetaRun.findById(runId).session(session)
    if (!run) return 'NOT_FOUND'
    if (run.devIssue?.equals(issueId)) return 'LINKED'
    if (
      run.devIssue ||
      run.verdict === 'WORKS' ||
      !['OPEN', 'ACKNOWLEDGED'].includes(run.status) ||
      run.updatedAt.getTime() !== expectedUpdatedAt.getTime()
    )
      return 'CONFLICT'

    const campaign = await BetaCampaign.findById(run.campaign).select('devProject').session(session)
    if (!campaign) return 'NOT_FOUND'
    const scenario = await lockScenario(run.scenario, run.campaign, session)
    if (!scenario) return 'NOT_FOUND'

    const key = feedbackKey(run)
    const matching = await findMatchingIssue(run, campaign.devProject, key, session)
    if (matching && !matching._id.equals(issueId)) return 'CONFLICT'

    const issue = await DevIssue.findOneAndUpdate(
      {
        _id: issueId,
        project: campaign.devProject,
        archivedAt: null,
        status: { $nin: ['DONE', 'CANCELLED', 'DUPLICATE'] },
      },
      { $addToSet: { betaFeedbackAliases: key } },
      { session },
    ).select('_id')
    if (!issue) return 'INVALID_REFERENCE'

    run.devIssue = issue._id
    run.status = 'ACKNOWLEDGED'
    await run.save({ session })
    await refreshScenarioSummary(run.scenario, session)
    return 'LINKED'
  })
}

export async function promoteFeedback({ runId, actorId, createdByModel }: PromoteInput) {
  return runInTransaction(async (session) => {
    const run = await BetaRun.findById(runId).session(session)
    if (!run) throw new Error('Retour introuvable')
    if (run.devIssue) {
      const issue = await DevIssue.findById(run.devIssue).session(session)
      if (issue) return { issue, created: false }
    }
    const scenario = await lockScenario(run.scenario, run.campaign, session)
    if (!scenario) throw new Error('Démarche introuvable')
    const result = await linkFeedback(run, scenario, session, new mongoose.Types.ObjectId(actorId), createdByModel)
    await run.save({ session })
    await refreshScenarioSummary(run.scenario, session)
    return result
  })
}

export async function promoteRunToIssue(input: PromoteInput): Promise<IDevIssue> {
  return (await promoteFeedback(input)).issue
}

/**
 * Referme la boucle : quand l'issue liée est résolue, les retours qu'elle
 * couvre passent en « corrigé » et leur démarche redemande une validation. Un
 * retour classé sans suite reste où il est — quelqu'un a déjà tranché.
 */
export async function applyIssueResolutionToBetaRuns(issueId: string): Promise<number> {
  const filter: mongoose.QueryFilter<IBetaRun> = {
    devIssue: issueId,
    verdict: { $ne: 'WORKS' },
    status: { $in: ['OPEN', 'ACKNOWLEDGED'] },
  }
  const runs = await BetaRun.find(filter).select('_id scenario')

  if (runs.length === 0) return 0

  const result = await BetaRun.updateMany(
    { ...filter, _id: { $in: runs.map((run) => run._id) } },
    { $set: { status: 'FIXED' } },
  )

  const scenarioIds = [...new Set(runs.map((run) => String(run.scenario)))]
  await Promise.all(scenarioIds.map((scenarioId) => refreshScenarioSummary(scenarioId)))

  return result.modifiedCount
}
