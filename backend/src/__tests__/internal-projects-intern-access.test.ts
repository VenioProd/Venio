import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import request from 'supertest'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'
import User from '../models/User.js'
import Intern from '../models/Intern.js'
import InternalProject from '../models/InternalProject.js'
import { isRestrictedIntern } from '../lib/internAccess.js'

/**
 * Projets internes : la restriction des stagiaires repose sur le rôle
 * STAGIAIRE (audit centre de contrôle, RBAC-01), avec l'ancien modèle
 * « ADMIN + étiquette STAGIAIRE/ALTERNANT » toléré pendant la migration.
 */
const state = vi.hoisted(() => ({ user: null as Request['user'] | null }))
vi.mock('../middleware/auth.js', () => ({
  default: (req: Request, res: Response, next: NextFunction) => {
    if (!state.user) return res.sendStatus(401)
    req.user = state.user
    next()
  },
}))
vi.mock('../lib/nextcloud.js', () => ({ syncUploadToNextcloud: vi.fn() }))

let app: Express

async function account(email: string, role: import('../types/enums.js').UserRole, tags: string[] = []) {
  return User.create({ role, tags, name: email, email, passwordHash: 'x', twoFactorEnabled: true })
}
function actAs(user: InstanceType<typeof User>) {
  state.user = { id: String(user._id), role: user.role, name: user.name, email: user.email } as Request['user']
}

beforeAll(async () => {
  await setupMongo()
  app = express()
  app.use(express.json())
  app.use('/internal', (await import('../routes/admin/internalProjects.js')).default)
})
afterAll(teardownMongo)
beforeEach(async () => {
  await clearDb()
  state.user = null
})

describe('isRestrictedIntern', () => {
  it('suit le rôle STAGIAIRE et tolère l’ancien compte ADMIN étiqueté', () => {
    expect(isRestrictedIntern({ role: 'STAGIAIRE', tags: [] })).toBe(true)
    expect(isRestrictedIntern({ role: 'ADMIN', tags: ['STAGIAIRE'] })).toBe(true)
    expect(isRestrictedIntern({ role: 'ADMIN', tags: ['ALTERNANT'] })).toBe(true)
    expect(isRestrictedIntern({ role: 'ADMIN', tags: [] })).toBe(false)
    expect(isRestrictedIntern({ role: 'MANAGER', tags: ['STAGIAIRE'] })).toBe(false)
    expect(isRestrictedIntern(null)).toBe(false)
  })
})

describe('GET /api/admin/internal-projects', () => {
  let open: InstanceType<typeof InternalProject>
  let design: InstanceType<typeof InternalProject>
  let mine: InstanceType<typeof InternalProject>
  let stagiaire: InstanceType<typeof User>

  beforeEach(async () => {
    const boss = await account('boss@ip.test', 'SUPER_ADMIN')
    stagiaire = await account('stagiaire@ip.test', 'STAGIAIRE')
    open = await InternalProject.create({ name: 'Ouvert', entity: 'Venio', poles: ['Dev'], createdBy: boss._id })
    design = await InternalProject.create({ name: 'Design', entity: 'Venio', poles: ['Design'], createdBy: boss._id })
    mine = await InternalProject.create({
      name: 'Le mien',
      entity: 'Venio',
      poles: ['Marketing'],
      members: [stagiaire._id],
      createdBy: boss._id,
    })
    await Intern.create({
      userId: stagiaire._id,
      poste: 'Designer',
      departement: 'Design',
      dateDebut: new Date('2026-09-01'),
      dateFin: new Date('2027-02-28'),
      createdBy: boss._id,
    })
  })

  const names = (res: request.Response) => (res.body.projects as Array<{ name: string }>).map((p) => p.name).sort()

  it('un compte au rôle STAGIAIRE ne voit que ses projets et ceux de son pôle', async () => {
    actAs(stagiaire)
    const res = await request(app).get('/internal')
    expect(res.status).toBe(200)
    expect(names(res)).toEqual(['Design', 'Le mien'])
    expect((await request(app).get(`/internal/${open._id}`)).status).toBe(403)
    expect((await request(app).get(`/internal/${design._id}`)).status).toBe(200)
    expect((await request(app).get(`/internal/${mine._id}`)).status).toBe(200)
  })

  it('un compte STAGIAIRE sans fiche ne voit que les projets dont il est membre', async () => {
    const sansFiche = await account('sansfiche@ip.test', 'STAGIAIRE')
    await InternalProject.updateOne({ _id: open._id }, { $push: { members: sansFiche._id } })
    actAs(sansFiche)
    expect(names(await request(app).get('/internal'))).toEqual(['Ouvert'])
  })

  it('un ancien compte ADMIN étiqueté ALTERNANT reste restreint', async () => {
    const alternant = await account('alternant@ip.test', 'ADMIN', ['ALTERNANT'])
    await InternalProject.updateOne({ _id: mine._id }, { $push: { members: alternant._id } })
    actAs(alternant)
    expect(names(await request(app).get('/internal'))).toEqual(['Le mien'])
    expect((await request(app).get(`/internal/${open._id}`)).status).toBe(403)
  })

  it('un ADMIN sans étiquette voit tous les projets', async () => {
    actAs(await account('admin@ip.test', 'ADMIN'))
    expect(names(await request(app).get('/internal'))).toEqual(['Design', 'Le mien', 'Ouvert'])
  })
})
