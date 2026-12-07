import { readableProjectIds } from '../../lib/adminProjectAccess.js'
import express, { Request, Response, NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import auth from '../../middleware/auth.js'
import { requireAdmin, requirePermission } from '../../middleware/role.js'
import User from '../../models/User.js'
import { passwordPolicyError } from '../../lib/auth/passwordPolicy.js'
import Project from '../../models/Project.js'
import { PERMISSIONS } from '../../lib/permissions.js'
import { normalizeAccountEmail } from '../../lib/accountEmail.js'

const router = express.Router()

router.use(auth)
router.use(requireAdmin)

router.get(
  '/',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const role = req.query.role as string | undefined
      const filter: Record<string, unknown> = role ? { role } : {}
      const users = await User.find(filter).select('-passwordHash').sort({ createdAt: -1 })
      return res.json({ users })
    } catch (err) {
      return next(err)
    }
  },
)

router.post(
  '/',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password, name } = req.body || {}
      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Email, password, and name are required' })
      }
      const weakPassword = passwordPolicyError(password, { email, name })
      if (weakPassword) return res.status(400).json(weakPassword)

      const existing = await User.findOne({ email: normalizeAccountEmail(email) })
      if (existing) {
        return res.status(409).json({ error: 'Email already exists' })
      }

      const passwordHash = await bcrypt.hash(password, 10)
      const user = await User.create({
        email: normalizeAccountEmail(email),
        passwordHash,
        role: 'CLIENT',
        name,
      })

      const safeUser = await User.findById(user._id).select('-passwordHash')
      return res.status(201).json({ user: safeUser })
    } catch (err) {
      return next(err)
    }
  },
)

router.get(
  '/:userId',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await User.findById(req.params.userId).select('-passwordHash')
      if (!user) {
        return res.status(404).json({ error: 'User not found' })
      }
      return res.json({ user })
    } catch (err) {
      return next(err)
    }
  },
)

router.get(
  '/:userId/projects',
  requirePermission(PERMISSIONS.MANAGE_CLIENTS),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const filter: Record<string, unknown> = { client: req.params.userId }
      if (req.query.archived === 'true') {
        filter.isArchived = true
      } else {
        filter.$or = [{ isArchived: false }, { isArchived: { $exists: false } }]
      }
      const ids = await readableProjectIds(req.user!)
      if (ids !== null) filter._id = { $in: ids }
      const projects = await Project.find(filter).sort({ updatedAt: -1 })
      return res.json({ projects })
    } catch (err) {
      return next(err)
    }
  },
)

export default router
