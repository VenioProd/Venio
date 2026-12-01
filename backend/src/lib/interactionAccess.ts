import type { Request, Response } from 'express'
import mongoose from 'mongoose'
import { userHasPermission } from '../middleware/role.js'
import { PERMISSIONS } from './permissions.js'
import Lead from '../models/Lead.js'
import User from '../models/User.js'
import { canReadLead, isLeadOutOfScope, LEAD_SCOPE_FIELDS } from './crmScope.js'
import type { InteractionSubjectType } from '../types/models/index.js'

interface ResolvedSubject {
  type: InteractionSubjectType
  id: mongoose.Types.ObjectId
  /** Adresse de contact par défaut, pré-remplie dans le composeur d'email. */
  contactEmail: string
  contactName: string
  label: string
}

/**
 * Résout le sujet d'une interaction et contrôle l'accès. La permission dépend
 * de la nature du sujet : le journal d'un lead suit les permissions du CRM,
 * celui d'un client celles des comptes clients. Partagé par les routes admin
 * et par l'app native, y compris pour les échanges saisis hors ligne.
 *
 * Un sujet hors périmètre répond 404 et non 403 : on ne doit pas pouvoir
 * déduire l'existence du lead d'un collègue.
 */
export async function resolveSubject(
  req: Request,
  res: Response,
  mode: 'read' | 'write',
): Promise<ResolvedSubject | null> {
  const rawType = String(req.params.subjectType || '').toUpperCase()
  const { subjectId } = req.params

  if (rawType !== 'LEAD' && rawType !== 'CLIENT') {
    res.status(400).json({ error: 'Type de sujet inconnu' })
    return null
  }
  if (!mongoose.isValidObjectId(subjectId)) {
    res.status(400).json({ error: 'Identifiant invalide' })
    return null
  }

  if (rawType === 'LEAD') {
    const permission = mode === 'read' ? PERMISSIONS.VIEW_CRM : PERMISSIONS.MANAGE_CRM
    if (!(await userHasPermission(req, permission))) {
      res.status(403).json({ error: 'Forbidden' })
      return null
    }
    const lead = await Lead.findById(subjectId).select(`company contactName contactEmail ${LEAD_SCOPE_FIELDS}`)
    if (!lead || (mode === 'write' ? isLeadOutOfScope(req, lead) : !canReadLead(req, lead))) {
      res.status(404).json({ error: 'Lead not found' })
      return null
    }
    return {
      type: 'LEAD',
      id: lead._id as mongoose.Types.ObjectId,
      contactEmail: lead.contactEmail || '',
      contactName: lead.contactName || '',
      label: lead.company,
    }
  }

  if (!(await userHasPermission(req, PERMISSIONS.MANAGE_CLIENTS))) {
    res.status(403).json({ error: 'Forbidden' })
    return null
  }
  const client = await User.findOne({ _id: subjectId, role: 'CLIENT' }).select('name email companyName ownerAdminId')
  if (!client) {
    res.status(404).json({ error: 'Client not found' })
    return null
  }
  // Même règle de périmètre que ensureClient() côté fiche client.
  if (req.user!.role !== 'SUPER_ADMIN' && client.ownerAdminId?.toString() !== req.user!.id) {
    res.status(404).json({ error: 'Client not found' })
    return null
  }
  return {
    type: 'CLIENT',
    id: client._id as mongoose.Types.ObjectId,
    contactEmail: client.email || '',
    contactName: client.name || '',
    label: client.companyName || client.name || '',
  }
}
