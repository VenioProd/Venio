import express from 'express'
import mongoose from 'mongoose'
import { requirePermission } from '../../../middleware/role.js'
import { PERMISSIONS } from '../../../lib/permissions.js'
import { deploymentStatus } from '../../../lib/dev/deploymentSummary.js'
import DevIssueEvent from '../../../models/DevIssueEvent.js'
import DevIssue from '../../../models/DevIssue.js'

const router = express.Router()

// Only expose the fields used for regression selection. Never forward raw
// event metadata, comments, logs, links or author details.
router.get('/projects/:id/releases', requirePermission(PERMISSIONS.VIEW_DEV), async (req, res, next) => {
  try {
    const project = req.params.id
    if (typeof project !== 'string' || !mongoose.isValidObjectId(project)) {
      return res.status(400).json({ error: 'ID invalide' })
    }
    const [events, recentIssues] = await Promise.all([
      DevIssueEvent.find({ project, type: 'deployed' })
        .select(
          'issue createdAt metadata.environment metadata.commitSha metadata.github.commitSha metadata.runId metadata.github.runId metadata.status metadata.features metadata.changedFeatures',
        )
        .sort({ createdAt: -1, _id: -1 })
        .limit(201)
        .lean(),
      // A completed ticket is a manual source, never evidence of a release.
      DevIssue.find({ project, archivedAt: null, status: 'DONE' })
        .select('identifier title labels -_id')
        .sort({ updatedAt: -1, _id: -1 })
        .limit(50)
        .lean(),
    ])
    const issues = await DevIssue.find({ project, _id: { $in: events.map((e) => e.issue) } })
      .select('identifier title labels')
      .lean()
    const byId = new Map(issues.map((issue) => [String(issue._id), issue]))
    const deployments = events.slice(0, 200).flatMap((event) => {
      const issue = byId.get(String(event.issue))
      if (!issue) return []
      const meta = event.metadata ?? {}
      const github = meta.github as Record<string, unknown> | undefined
      const sha = meta.commitSha ?? github?.commitSha
      const run = meta.runId ?? github?.runId
      if (deploymentStatus(meta) !== 'success') return []
      const features = [meta.features, meta.changedFeatures]
        .flatMap((value) => (Array.isArray(value) ? value : []))
        .filter((name): name is string => typeof name === 'string' && name.length <= 100)
        .slice(0, 50)
      return [
        {
          id: String(event._id),
          createdAt: event.createdAt,
          environment:
            typeof meta.environment === 'string' && /^[a-z0-9._-]{1,40}$/i.test(meta.environment)
              ? meta.environment.toLowerCase()
              : '',
          commit: typeof sha === 'string' && /^[a-f0-9]{7,40}$/i.test(sha) ? sha.toLowerCase() : '',
          run: typeof run === 'number' && Number.isSafeInteger(run) && run > 0 ? String(run) : '',
          features,
          identifier: issue.identifier,
          title: issue.title,
          labels: issue.labels,
        },
      ]
    })
    res.json({ deployments, recentIssues, truncated: events.length > 200 })
  } catch (error) {
    next(error)
  }
})
export default router
