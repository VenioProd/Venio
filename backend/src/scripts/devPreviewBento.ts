/**
 * PREVIEW LOCALE de l'accueil en tuiles et de l'espace client — non destiné à la prod.
 * MongoDB en mémoire, données fictives : banque, factures, prospects, projets, demandes.
 *
 *   npx tsx backend/src/scripts/devPreviewBento.ts
 *
 * Mot de passe commun : Preview1234!
 *   contact@venio.paris (super-admin) · claire@delorme.example.test (cliente, /espace-client)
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
process.env.SUPER_ADMIN_NAME = 'Raphaël'
process.env.CREDENTIALS_KEY = 'dev-preview-credentials-key'

await import('../index.js')

const mongoose = (await import('mongoose')).default
const bcrypt = (await import('bcryptjs')).default
const User = (await import('../models/User.js')).default
const Lead = (await import('../models/Lead.js')).default
const Project = (await import('../models/Project.js')).default
const ProjectPhase = (await import('../models/ProjectPhase.js')).default
const Task = (await import('../models/Task.js')).default
const Decision = (await import('../models/Decision.js')).default
const ChangeRequest = (await import('../models/ChangeRequest.js')).default
const Notification = (await import('../models/Notification.js')).default
const BillingDocument = (await import('../models/BillingDocument.js')).default
const ChartOfAccount = (await import('../models/ChartOfAccount.js')).default
const Journal = (await import('../models/Journal.js')).default
const VatRate = (await import('../models/VatRate.js')).default
const { seedAccountingDefaults } = await import('../lib/accounting/pcgSeed.js')
const { createEntry } = await import('../lib/accounting/doubleEntry.js')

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

const DAY = 86_400_000
const inDays = (days: number, hour = 10) => {
  const date = new Date(Date.now() + days * DAY)
  date.setHours(hour, 0, 0, 0)
  return date
}

const admin = await waitForAdmin()
await seedAccountingDefaults({ ChartOfAccount, Journal, VatRate })

const passwordHash = await bcrypt.hash('Preview1234!', 10)
const account = (name: string, email: string, role: 'CLIENT' | 'ADMIN', companyName = '') => ({
  name,
  email,
  role,
  companyName,
  passwordHash,
})
const [claire, aubry, kerlann, meridor, tournesol, lea] = await User.create([
  account('Claire Delorme', 'claire@delorme.example.test', 'CLIENT', 'Maison Delorme'),
  account('Cabinet Aubry', 'cabinet@aubry.example.test', 'CLIENT', 'Cabinet Aubry'),
  account('Domaine de Kerlann', 'contact@kerlann.example.test', 'CLIENT', 'Domaine de Kerlann'),
  account('Hôtel Méridor', 'direction@meridor.example.test', 'CLIENT', 'Hôtel Méridor'),
  account('Librairie Tournesol', 'bonjour@tournesol.example.test', 'CLIENT', 'Librairie Tournesol'),
  account('Léa Martin', 'lea@venio.example.test', 'ADMIN'),
])

// ─── Projets, étapes, tâches ────────────────────────────────────────────────
const project = (
  name: string,
  client: typeof claire,
  start: number,
  end: number,
  priority: 'NORMALE' | 'HAUTE' | 'URGENTE' = 'NORMALE',
) =>
  Project.create({
    name,
    client: client!._id,
    status: 'EN_COURS',
    priority,
    startDate: inDays(start),
    endDate: inDays(end),
    deadlines: [{ label: 'Livraison', dueAt: inDays(end) }],
  })
const shop = await project('Boutique en ligne', claire, -40, 17, 'HAUTE')
const portal = await project('Portail des dossiers', aubry, -60, 9)
const estate = await project('Site du domaine', kerlann, -4, 62)
const hotel = await project('Réservation directe', meridor, -90, 24)
const bookshop = await project('Catalogue et agenda', tournesol, -75, -6, 'URGENTE')

const phases: [typeof shop, [string, string, number][]][] = [
  [
    shop,
    [
      ['Cadrage', 'TERMINEE', -34],
      ['Maquettes', 'TERMINEE', -18],
      ['Page produit', 'EN_ATTENTE_VALIDATION', 2],
      ['Paiement', 'A_VENIR', 9],
      ['Livraison', 'A_VENIR', 17],
    ],
  ],
  [
    portal,
    [
      ['Cadrage', 'TERMINEE', -52],
      ['Développement', 'TERMINEE', -12],
      ['Recette', 'EN_COURS', 4],
      ['Mise en ligne', 'A_VENIR', 9],
    ],
  ],
  [
    bookshop,
    [
      ['Cadrage', 'TERMINEE', -70],
      ['Catalogue', 'TERMINEE', -30],
      ['Agenda', 'EN_COURS', -8],
      ['Livraison', 'A_VENIR', -6],
    ],
  ],
]
for (const [target, steps] of phases)
  await ProjectPhase.create(
    steps.map(([title, status, due], order) => ({
      project: target._id,
      title,
      status,
      order,
      dueAt: inDays(due),
      requiresClientValidation: status === 'EN_ATTENTE_VALIDATION',
      createdBy: admin._id,
    })) as never[],
  )

const tasks = (target: typeof shop, done: number, open: [string, number][]) => [
  ...Array.from({ length: done }, (_, i) => ({
    project: target._id,
    title: `Lot ${i + 1}`,
    status: 'TERMINE',
    createdBy: admin._id,
  })),
  ...open.map(([title, due]) => ({
    project: target._id,
    title,
    status: 'A_FAIRE',
    dueDate: inDays(due),
    assignee: admin._id,
    createdBy: admin._id,
  })),
]
await Task.create([
  ...tasks(shop, 11, [
    ['Garder le panier après connexion', 0],
    ['Frais de port selon le poids', 5],
    ['Recette avec deux testeurs', 8],
    ['Photos des nouveaux cafés', 11],
    ['Relire les conditions de vente', 13],
    ['Préparer la mise en ligne', 16],
  ]),
  ...tasks(portal, 13, [
    ['Corriger les trois retours de recette', 2],
    ['Former l’équipe du cabinet', 7],
    ['Exporter les anciens dossiers', 8],
  ]),
  ...tasks(estate, 1, [
    ['Réunir les photos du domaine', 6],
    ['Écrire la page des cuvées', 15],
    ['Choisir les gabarits', 20],
    ['Relevé des anciens liens', 25],
    ['Traduire en anglais', 40],
  ]),
  ...tasks(hotel, 9, [
    ['Afficher le menu d’hiver', 3],
    ['Relier le calendrier des chambres', 12],
  ]),
  ...tasks(bookshop, 7, [
    ['Importer les rencontres de janvier', -3],
    ['Vérifier les prix du catalogue', 1],
  ]),
] as never[])

// ─── Factures ───────────────────────────────────────────────────────────────
const invoice = (
  number: string,
  target: typeof shop,
  client: typeof claire,
  ht: number,
  sent: number,
  due: number,
) => ({
  type: 'INVOICE',
  number,
  project: target._id,
  client: client!._id,
  createdBy: admin._id,
  status: 'SENT',
  sentAt: inDays(sent),
  issuedAt: inDays(sent),
  dueAt: inDays(due),
  subtotal: ht,
  taxTotal: ht * 0.2,
  total: ht * 1.2,
  lines: [{ description: target.name, quantity: 1, unitPrice: ht, taxRate: 20, total: ht }],
})
await BillingDocument.create([
  invoice('FAC-2026-061', bookshop, tournesol, 1750, -38, -8),
  invoice('FAC-2026-064', portal, aubry, 8000, -20, 10),
  invoice('FAC-2026-066', hotel, meridor, 325, -9, 21),
  invoice('FAC-2026-067', shop, claire, 4600, -2, 30),
] as never[])

// ─── Banque : neuf mois d'écritures validées ────────────────────────────────
const [bank, sales, charges] = await Promise.all(
  [/^512/, /^706/, /^61/].map((code) => ChartOfAccount.findOne({ code }).sort({ code: 1 }).lean()),
)
if (!bank || !sales || !charges) throw new Error('[preview] plan comptable incomplet')
const move = (days: number, label: string, amount: number) =>
  createEntry({
    journal: 'BQ',
    date: inDays(days),
    label,
    status: 'VALIDATED',
    createdBy: admin._id as never,
    lines: [
      { account: bank.code, debit: Math.max(0, amount), credit: Math.max(0, -amount), label },
      {
        account: amount > 0 ? sales.code : charges.code,
        debit: Math.max(0, -amount),
        credit: Math.max(0, amount),
        label,
      },
    ] as never,
  })
await move(-272, 'Apport de départ', 21_000)
const months: [string, number, number][] = [
  ['Atelier Haddad', 7_200, 9_800],
  ['Maison Delorme, acompte', 11_400, 6_300],
  ['Cabinet Aubry', 5_100, 8_900],
  ['Hôtel Méridor', 12_600, 7_100],
  ['Librairie Tournesol', 6_300, 8_400],
  ['Domaine de Kerlann', 13_800, 6_900],
  ['Cabinet Aubry, second versement', 8_900, 7_600],
  ['Maison Delorme, maquettes', 14_700, 7_340],
]
for (const [i, [label, income, spent]] of months.entries()) {
  await move(-258 + i * 30, label, income)
  await move(-248 + i * 30, 'Salaires et charges', -spent)
}
await move(-14, 'Loyer du studio', -1_150)
await move(-7, 'Hébergement des sites', -184.2)
await move(-3, 'Hôtel Méridor, maintenance', 390)

// ─── Prospection ────────────────────────────────────────────────────────────
const leads: [string, string, string, number, string, string][] = [
  [
    'Cave Ferrand',
    'Nadia Ferrand',
    '01 99 00 41 27',
    -2,
    'Rappeler après la démonstration',
    'A aimé la version avec les vins en ligne. Veut voir les prix avec son associé.',
  ],
  [
    'La Treille Bleue',
    'Marc Oger',
    '01 99 00 52 10',
    -1,
    'Envoyer la proposition',
    'Demande un devis pour le site et les photos.',
  ],
  ['Vins Tamaris', 'Inès Caradec', '01 99 00 18 44', 0, 'Rappel promis à 11 h', 'Occupée hier, préfère le matin.'],
  ['Cave du Parvis', 'Hugo Bellec', '01 99 00 63 05', 0, 'Premier appel', ''],
  ['Aux Trois Grappes', 'Sonia Meyer', '01 99 00 77 31', 0, 'Premier appel', ''],
  [
    'Maison Lambrusque',
    'Paul Rivet',
    '01 99 00 29 88',
    0,
    'Fixer la démonstration',
    'Intéressé par la réservation de dégustations.',
  ],
  ['Cave Quinze', 'Jeanne Astier', '01 99 00 35 62', 2, 'Relancer par téléphone', ''],
  ['Le Verre à Pied', 'Karim Haddou', '01 99 00 84 19', 3, 'Envoyer un exemple', ''],
  ['Domaine Vaubert', 'Louise Vaubert', '01 99 00 46 73', 4, 'Relancer par téléphone', ''],
  ['Cave Saint-Roch', 'Denis Morel', '01 99 00 91 50', 5, 'Premier appel', ''],
]
await Lead.create(
  leads.map(([company, contactName, contactPhone, days, nextActionLabel, notes], i) => ({
    company,
    contactName,
    contactPhone,
    notes,
    nextActionLabel,
    nextActionAt: inDays(days, 11),
    lastContactAt: inDays(-6),
    status: (['DEMO', 'PROPOSAL', 'CONTACTED', 'QUALIFIED'] as const)[i % 4],
    budget: 3_200 + i * 900,
    project: 'VENIO',
    assignedTo: admin._id,
    createdBy: admin._id,
  })) as never[],
)

// ─── Demandes, décision, notifications ──────────────────────────────────────
const request = (
  client: typeof claire,
  target: typeof shop,
  title: string,
  description: string,
  replies: string[] = [],
) => ({
  client: client!._id,
  project: target._id,
  title,
  description,
  status: 'SOUMISE',
  createdBy: client!._id,
  createdByName: client!.name,
  replies: replies.map((message) => ({ authorId: lea!._id, authorName: lea!.name, message })),
  statusHistory: [{ status: 'SOUMISE', at: new Date(), byUserId: client!._id, byName: client!.name }],
})
await ChangeRequest.create([
  request(
    claire,
    shop,
    'Voir le poids avant le prix',
    'Sur la page produit, peut-on voir le poids avant le prix ? Mes clients comparent toujours les paquets de 250 g et de 1 kg.',
    ['Oui, nous plaçons le poids au-dessus du prix. Vous pourrez le vérifier demain.'],
  ),
  request(
    aubry,
    portal,
    'Trier les dossiers par échéance',
    'Nous aimerions voir d’abord les dossiers à rendre cette semaine.',
  ),
  request(
    meridor,
    hotel,
    'Afficher le menu d’hiver',
    'Le menu change le 5 janvier. Pouvez-vous l’afficher sur la page du restaurant ?',
  ),
] as never[])
await Decision.create({
  title: 'Commander les photos du Domaine de Kerlann',
  description: 'Une journée de prise de vue sur place, avec le photographe habituel.',
  category: 'BUDGET',
  priority: 'HAUTE',
  submittedBy: lea!._id,
  submittedByName: lea!.name,
  deadline: inDays(1),
})
await Notification.create([
  {
    recipient: admin._id,
    type: 'INTERNAL_MESSAGE',
    title: 'Claire Delorme',
    message: 'a validé les maquettes',
    link: '/admin/inbox',
  },
] as never[]).catch((error: Error) => console.warn('[preview] notification ignorée :', error.message))

console.log('[preview] Bento prêt : /admin/mon-espace et /espace-client')
