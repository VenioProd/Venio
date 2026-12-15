/**
 * PREVIEW LOCALE de l'espace client (vue d'ensemble du projet) — non destiné à la prod.
 *   npx tsx backend/src/scripts/devPreviewEspaceClient.ts
 * Login client : client@example.test / Preview1234!
 */
import { MongoMemoryReplSet } from 'mongodb-memory-server'

const mem = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } })
process.env.MONGODB_URI = mem.getUri('venio')
process.env.JWT_SECRET = 'dev-preview-secret-key-not-for-prod'
process.env.NODE_ENV = 'development'
process.env.CORS_ORIGIN = 'http://localhost:5501'
process.env.PORT ??= '3000'
process.env.SUPER_ADMIN_EMAIL = 'contact@venio.paris'
process.env.SUPER_ADMIN_PASSWORD = 'Preview1234!'
process.env.SUPER_ADMIN_NAME = 'Raphael'
process.env.CREDENTIALS_KEY = 'dev-preview-credentials-key'

await import('../index.js')

const mongoose = (await import('mongoose')).default
const bcrypt = (await import('bcryptjs')).default
const User = (await import('../models/User.js')).default
const Project = (await import('../models/Project.js')).default
const ProjectPhase = (await import('../models/ProjectPhase.js')).default

for (let i = 0; i < 60; i++) {
  if (mongoose.connection.readyState === 1 && (await User.findOne({ email: 'contact@venio.paris' }))) break
  await new Promise((resolve) => setTimeout(resolve, 500))
}
const admin = (await User.findOne({ email: 'contact@venio.paris' }))!
const passwordHash = await bcrypt.hash('Preview1234!', 10)
const client = await User.create({ name: 'Client Démo', email: 'client@example.test', passwordHash, role: 'CLIENT' })
const soon = (days: number) => new Date(Date.now() + days * 86400000)

const base = { client: client._id, status: 'EN_COURS', previewUrl: 'https://example.com/' }
const created = await Project.create([
  { ...base, name: 'Site vitrine (avancement auto)', description: 'Refonte du site de la boutique.' },
  {
    ...base,
    name: 'Application métier (avancement manuel)',
    progressMode: 'MANUAL',
    progressManualPercent: 30,
    deadlines: [{ label: 'Livraison', dueAt: soon(40) }],
  },
] as never[])
const [auto, manuel] = created as unknown as { _id: unknown }[]
const steps = [
  { title: 'Cadrage', status: 'TERMINEE' },
  { title: 'Maquettes', status: 'TERMINEE' },
  { title: 'Design', status: 'EN_ATTENTE_VALIDATION', requiresClientValidation: true, dueAt: soon(6) },
  { title: 'Développement', status: 'A_VENIR', dueAt: soon(25) },
  { title: 'Recette', status: 'A_VENIR' },
]
for (const project of [auto!, manuel!]) {
  await ProjectPhase.create(
    steps.map((s, order) => ({ ...s, order, project: project._id, createdBy: admin._id })) as never[],
  )
}
console.log('[preview] prêt : client@example.test / Preview1234!')
