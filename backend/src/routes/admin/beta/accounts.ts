import express from 'express'
import { requirePermission } from '../../../middleware/role.js'
import { PERMISSIONS } from '../../../lib/permissions.js'
import BetaTestAccount from '../../../models/BetaTestAccount.js'
import { accountFields, listTestAccounts } from '../../../lib/beta/accounts.js'
import { isObjectId, loadCampaign } from './shared.js'

const router = express.Router()
const path = '/campaigns/:campaignId/accounts'
const manage = requirePermission(PERMISSIONS.MANAGE_BETA)

router.get(path, requirePermission(PERMISSIONS.VIEW_BETA), loadCampaign, async (req, res) => {
  res.set('Cache-Control', 'private, no-store')
  res.json({ accounts: await listTestAccounts(req.betaCampaign!._id) })
})

router.post(path, manage, loadCampaign, async (req, res) => {
  const fields = accountFields(req.body)
  if (!fields) return res.status(400).json({ error: 'Compte ou adresse du site en ligne invalide' })
  const account = await BetaTestAccount.create({ campaign: req.betaCampaign!._id, ...fields })
  return res.status(201).json({ _id: account._id })
})

router.put(path + '/:accountId', manage, loadCampaign, async (req, res) => {
  const fields = accountFields(req.body)
  const id = req.params.accountId
  if (!fields || !isObjectId(id)) return res.status(400).json({ error: 'Compte ou adresse du site en ligne invalide' })
  const result = await BetaTestAccount.updateOne({ campaign: req.betaCampaign!._id, _id: id }, { $set: fields })
  if (!result.matchedCount) return res.status(404).json({ error: 'Compte introuvable' })
  return res.json({ _id: id })
})

router.delete(path + '/:accountId', manage, loadCampaign, async (req, res) => {
  const id = req.params.accountId
  if (!isObjectId(id)) return res.status(400).json({ error: 'Compte invalide' })
  const result = await BetaTestAccount.deleteOne({ campaign: req.betaCampaign!._id, _id: id })
  if (!result.deletedCount) return res.status(404).json({ error: 'Compte introuvable' })
  return res.json({ ok: true })
})
export default router
