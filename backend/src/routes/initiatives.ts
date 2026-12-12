import type { Request, Response, NextFunction } from 'express'
import mongoose from 'mongoose'
import {
  devModelOptions as initiativeModels,
  DEV_REASONING_EFFORTS as initiativeEfforts,
} from '../lib/dev/aiCatalog.js'
import DevInitiative, { HORIZONS } from '../models/DevInitiative.js'
import DevProject from '../models/DevProject.js'
import { respondError } from './agent/_middleware/errors.js'

const validId = (id: unknown) => typeof id === 'string' && mongoose.isObjectIdOrHexString(id)

export async function listInitiatives(req: Request, res: Response, next: NextFunction) {
  try {
    const { project } = req.query
    if (project !== undefined && !validId(project)) return respondError(res, 400, 'VALIDATION_ERROR', 'Projet invalide')
    const items = await DevInitiative.find({
      ...(project ? { project: String(project) } : {}),
      ...(req.query.includeArchived === 'true' ? {} : { archived: false }),
    })
      .sort({ updatedAt: -1 })
      .lean()
    res.json({ items, models: initiativeModels, efforts: initiativeEfforts })
  } catch (error) {
    next(error)
  }
}

export async function saveInitiative(req: Request, res: Response, next: NextFunction) {
  try {
    const invalid = (message: string) => respondError(res, 400, 'VALIDATION_ERROR', message)
    const { id } = req.params
    if (id && !validId(id)) return invalid('Identifiant invalide')
    const item = id ? await DevInitiative.findById(id) : new DevInitiative()
    if (!item) return respondError(res, 404, 'NOT_FOUND', 'Chantier introuvable')
    const body = req.body ?? {}
    const fields = ['project', 'title', 'description', 'horizon', 'recommendedModel', 'reasoningEffort', 'archived']
    if (!Object.keys(body).length || Object.keys(body).some((k) => !fields.includes(k)))
      return invalid('Champs invalides')
    if (!id || body.project !== undefined) {
      if (!validId(body.project) || !(await DevProject.exists({ _id: body.project })))
        return invalid('Projet introuvable')
      item.project = body.project
    }
    for (const key of ['title', 'description', 'horizon', 'recommendedModel', 'reasoningEffort']) {
      if (body[key] === undefined) continue
      if (
        typeof body[key] !== 'string' &&
        !(body[key] === null && ['recommendedModel', 'reasoningEffort'].includes(key))
      )
        return invalid(key)
      item.set(key, body[key])
    }
    if (body.archived !== undefined) {
      if (typeof body.archived !== 'boolean') return invalid('archived')
      item.archived = body.archived
    }
    if (!item.title || item.title.length > 160 || item.description.length > 4000 || !HORIZONS.includes(item.horizon))
      return invalid('Titre, description ou horizon invalide')
    const model = initiativeModels.find((m) => m.id === item.recommendedModel)
    if (item.recommendedModel != null && !model) return invalid('Modèle inconnu')
    if (item.reasoningEffort != null && !(model?.efforts ?? initiativeEfforts).includes(item.reasoningEffort))
      return invalid('Niveau de raisonnement incompatible')
    await item.save()
    res.locals.audit = {
      entityType: 'DevInitiative',
      entityId: String(item._id),
      entityRef: item.title,
      summary: id ? 'Modification chantier' : 'Création chantier',
    }
    res.status(id ? 200 : 201).json(item)
  } catch (error) {
    if (error instanceof mongoose.Error.VersionError)
      return respondError(res, 409, 'CONFLICT', 'Chantier modifié entre-temps')
    next(error)
  }
}
