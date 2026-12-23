/**
 * PREVIEW LOCALE de la Prospection — non destiné à la prod.
 * MongoDB en mémoire, une niche et des prospects à chaque étape. Aucun SMTP : rien ne part.
 *
 *   npx tsx backend/src/scripts/devPreviewProspection.ts
 *
 * contact@venio.paris / Preview1234! sur /admin/login, puis /admin/crm/prospection
 * Un jeton jetable pour le poste d'agents (scripts/prospecting/worker.mjs) s'affiche au démarrage.
 */
import { MongoMemoryReplSet } from 'mongodb-memory-server'

const mem = await MongoMemoryReplSet.create({ replSet: { count: 1, storageEngine: 'wiredTiger' } })
process.env.MONGODB_URI = mem.getUri('venio')
process.env.JWT_SECRET = 'dev-preview-secret-key-not-for-prod'
process.env.NODE_ENV = 'development'
process.env.CORS_ORIGIN ??= 'http://localhost:5501'
process.env.PORT ??= '3000'
process.env.SUPER_ADMIN_EMAIL = 'contact@venio.paris'
process.env.SUPER_ADMIN_PASSWORD = 'Preview1234!'
process.env.SUPER_ADMIN_NAME = 'Raphael'
process.env.CREDENTIALS_KEY = 'dev-preview-credentials-key'
// Aucun envoi réel depuis la démo : posées vides, elles ne sont pas remplies par un fichier .env.
process.env.SMTP_USER = ''
process.env.SMTP_PASS = ''

await import('../index.js')

const mongoose = (await import('mongoose')).default
const User = (await import('../models/User.js')).default
const Prospect = (await import('../models/Prospect.js')).default
const ProspectNiche = (await import('../models/ProspectNiche.js')).default
const ProspectJob = (await import('../models/ProspectJob.js')).default
const AgentToken = (await import('../models/AgentToken.js')).default
const { generateAgentToken } = await import('../lib/agent/tokens.js')
const { dedupKeyOf, saveMockup } = await import('../lib/prospecting/prospects.js')

async function waitForAdmin() {
  for (let i = 0; i < 60; i++) {
    if (mongoose.connection.readyState === 1) {
      const admin = await User.findOne({ email: 'contact@venio.paris' })
      if (admin) return admin
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error('[preview] SUPER_ADMIN introuvable')
}
const admin = await waitForAdmin()

const [florists, garages] = await ProspectNiche.create([
  {
    name: 'Fleuristes',
    area: 'Nantes',
    criteria: 'Boutiques indépendantes, pas de franchise.',
    offer: 'Site vitrine avec commande de bouquets',
    createdBy: admin._id,
  },
  { name: 'Garages', area: 'Rezé', createdBy: admin._id },
])

const make = (company: string, extra: Record<string, unknown> = {}) =>
  Prospect.create({
    niche: florists!._id,
    company,
    city: 'Nantes',
    activity: 'Fleuriste',
    dedupKey: dedupKeyOf(company, 'Nantes'),
    sources: [`https://annuaire.example.test/${encodeURIComponent(company)}`],
    ...extra,
  })
const emailDraft = (company: string) => ({
  channel: 'EMAIL',
  subject: `Une idée de site pour ${company}`,
  body: `Bonjour,\n\nJ’ai vu que ${company} n’apparaît pas avec un site à jour. Je vous ai préparé une maquette :\n{maquette}\n\nEst-ce que cela vous parle ?`,
})

await make('Fleurs du Bouffay', { stage: 'FOUND', website: 'https://bouffay.example.test' })
await make('Pétales & Cie', {
  stage: 'QUALIFIED',
  siteVerdict: 'FAIR',
  siteScore: 55,
  website: 'https://petales.example.test',
})
await make('L’Atelier des Roses', {
  stage: 'ENRICHED',
  siteVerdict: 'NONE',
  contactName: 'Camille Renaud',
  contactRole: 'Gérance',
  whatsapp: '06 12 34 56 78',
  preferredChannel: 'WHATSAPP',
  channelReason: 'Numéro WhatsApp affiché sur la vitrine et sur Instagram.',
  instagram: 'https://www.instagram.com/atelierdesroses.example',
  googleRating: 4.8,
  googleReviewCount: 126,
})
const ready = await make('Maison Lavande', {
  stage: 'ENRICHED',
  siteVerdict: 'POOR',
  siteScore: 22,
  siteSummary: 'Site de 2014, illisible sur téléphone, sans horaires.',
  siteIssues: ['Illisible sur mobile', 'Pas de certificat HTTPS', 'Horaires absents'],
  website: 'https://lavande.example.test',
  email: 'bonjour@lavande.example.test',
  contactName: 'Dominique Petit',
  preferredChannel: 'EMAIL',
  hook: 'Vos compositions de mariage sont citées dans la moitié des avis.',
})
await saveMockup(
  ready._id,
  '<!DOCTYPE html><html lang="fr"><head><meta name="viewport" content="width=device-width"><style>body{font:18px Georgia;margin:0;color:#2d2440;background:#f6f1fb}main{max-width:720px;margin:auto;padding:80px 24px}h1{font-size:52px}</style></head><body><main><h1>Maison Lavande</h1><p>Bouquets de saison et mariages, à Nantes.</p></main></body></html>',
)
await Prospect.updateOne({ _id: ready._id }, { stage: 'DRAFTED', messages: [emailDraft('Maison Lavande')] })
await make('Au Bonheur des Tiges', {
  stage: 'DRAFTED',
  siteVerdict: 'NONE',
  phone: '02 40 00 00 00',
  whatsapp: '06 98 76 54 32',
  preferredChannel: 'WHATSAPP',
  messages: [
    { channel: 'WHATSAPP', body: 'Bonjour, je suis Raphaël de Venio. Je peux vous montrer une idée de site ?' },
  ],
})
await make('Végétal Studio', {
  stage: 'CONTACTED',
  siteVerdict: 'POOR',
  siteScore: 31,
  email: 'studio@vegetal.example.test',
  preferredChannel: 'EMAIL',
  contactCount: 1,
  lastContactAt: new Date(Date.now() - 6 * 86_400_000),
  nextFollowUpAt: new Date(Date.now() - 86_400_000),
  messages: [{ ...emailDraft('Végétal Studio'), status: 'SENT', sentAt: new Date(Date.now() - 6 * 86_400_000) }],
})
await make('Grand Jardin', {
  stage: 'DISCARDED',
  siteVerdict: 'VERY_GOOD',
  siteScore: 92,
  discardReason: 'Site déjà bon',
})
await ProspectJob.create([
  {
    type: 'FIND',
    status: 'DONE',
    model: 'haiku',
    niche: florists!._id,
    limit: 30,
    foundCount: 7,
    finishedAt: new Date(),
  },
  { type: 'QUALIFY', status: 'FAILED', model: 'haiku', prospects: [ready._id], error: 'Quota Claude atteint' },
])
await Prospect.create({
  niche: garages!._id,
  company: 'Garage des Sorinières',
  city: 'Rezé',
  activity: 'Garage',
  dedupKey: dedupKeyOf('Garage des Sorinières', 'Rezé'),
})

const generated = await generateAgentToken()
await AgentToken.create({
  name: 'Poste de démonstration',
  prefix: generated.prefix,
  tokenHash: generated.hash,
  scopes: ['read:prospecting', 'write:prospecting'],
})
console.log(`[preview] Jeton du poste (base en mémoire) : ${generated.plain}`)
console.log('[preview] Prospection prête — contact@venio.paris / Preview1234! puis /admin/crm/prospection')
