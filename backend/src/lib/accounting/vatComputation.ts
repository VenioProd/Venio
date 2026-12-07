import mongoose, { type Types, type PipelineStage } from 'mongoose'
import AccountingLine from '../../models/AccountingLine.js'

// Helpers de calcul TVA pour pré-remplir une déclaration CA3.
// IMPORTANT : toutes les agrégations excluent les écritures DRAFT — seules
// les écritures VALIDATED et LOCKED comptent.

const VALID_STATUSES = ['VALIDATED', 'LOCKED'] as const

/**
 * Arrondi monétaire au centime, demi-centime arrondi en s'éloignant de zéro.
 * `Math.round(n * 100) / 100` se trompe sur les flottants (1,005 × 100 vaut
 * 100,4999…) et arrondit -0,005 vers zéro : on corrige l'erreur binaire avec
 * toPrecision puis on arrondit la valeur absolue.
 */
export function round2(n: number | null | undefined): number {
  const value = Number(n || 0)
  if (!Number.isFinite(value) || value === 0) return 0
  const cents = Math.round(Number((Math.abs(value) * 100).toPrecision(15)))
  return cents === 0 ? 0 : (Math.sign(value) * cents) / 100
}

type ObjectIdInput = string | Types.ObjectId | { _id: Types.ObjectId | string } | null | undefined

function toObjectId(value: ObjectIdInput): Types.ObjectId | null {
  if (!value) return null
  if (value instanceof mongoose.Types.ObjectId) return value
  if (typeof value === 'string' && mongoose.isValidObjectId(value)) {
    return new mongoose.Types.ObjectId(value)
  }
  if (typeof value === 'object' && '_id' in value && value._id) {
    return toObjectId(value._id as ObjectIdInput)
  }
  return null
}

type VatKind = 'collected' | 'deductible'

/**
 * Comptes de TVA lus pour chaque sens.
 *  - collectée : 4457x ;
 *  - déductible : 4456x, SAUF 44567 « Crédit de TVA à reporter » : ce solde
 *    vient des déclarations précédentes et entre par `previousCredit`
 *    (ligne 22 de la CA3). Le compter ici le déduirait deux fois.
 */
function vatAccountFilter(kind: VatKind): Record<string, unknown> {
  if (kind === 'collected') return { $regex: '^4457' }
  return { $regex: '^4456', $not: /^44567/ }
}

/**
 * Montant net d'une ligne dans le sens de la déclaration. Un avoir client
 * débite 706 et 44571 (CGI art. 272 : la TVA d'une opération annulée est
 * imputable) ; un avoir fournisseur crédite 4456x. Ne sommer que le crédit
 * (ou que le débit) ignorait les avoirs et surévaluait la TVA due.
 */
function netAmountExpr(kind: VatKind): Record<string, unknown> {
  const credit = { $ifNull: ['$credit', 0] }
  const debit = { $ifNull: ['$debit', 0] }
  return kind === 'collected' ? { $subtract: [credit, debit] } : { $subtract: [debit, credit] }
}

/**
 * Tente de déduire un taux à partir d'un code de compte de TVA quand
 * vatRateValue n'est pas renseigné sur la ligne. Permet d'avoir un fallback
 * basique sur les comptes standards du PCG.
 */
function inferRateFromAccountCode(accountCode: string | null | undefined): number | null {
  const code = String(accountCode || '')
  // Comptes TVA "génériques" PCG agence : on suppose 20% par défaut.
  if (code.startsWith('44571') || code.startsWith('44566') || code.startsWith('44562')) {
    return 20
  }
  return null
}

function isVatAccount(kind: VatKind, accountCode: string | null | undefined): boolean {
  const code = String(accountCode || '')
  if (kind === 'collected') return code.startsWith('4457')
  return code.startsWith('4456') && !code.startsWith('44567')
}

interface VatAggregateParams {
  kind: VatKind
  periodStart: Date
  periodEnd: Date
  fiscalYear?: ObjectIdInput
}

interface VatRateBucket {
  amount: number
  accounts: Set<string>
}

interface AggregateVatRow {
  _id: { rate: number | null; accountCode: string }
  amount: number
}

/**
 * Agrège la TVA stockée sur les comptes 4457x (collectée) ou 4456x
 * (déductible). On regroupe par vatRateValue lorsqu'il est défini sur la
 * ligne ; sinon on bascule sur un mapping par préfixe de compte.
 */
async function aggregateVatByRate(
  params: VatAggregateParams,
): Promise<{ byRate: Map<number, VatRateBucket>; unrated: number }> {
  const { kind, periodStart, periodEnd, fiscalYear } = params
  const match: Record<string, unknown> = {
    accountCode: vatAccountFilter(kind),
    date: { $gte: periodStart, $lte: periodEnd },
  }
  const fyId = toObjectId(fiscalYear)
  if (fyId) match.fiscalYear = fyId

  const pipeline: PipelineStage[] = [
    { $match: match },
    // On joint l'écriture parente pour exclure les DRAFT.
    {
      $lookup: {
        from: 'accountingentries',
        let: { entryId: '$entry' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $eq: ['$_id', '$$entryId'] }, { $in: ['$status', VALID_STATUSES] }],
              },
            },
          },
          { $project: { _id: 1 } },
        ],
        as: 'entryDoc',
      },
    },
    { $match: { 'entryDoc.0': { $exists: true } } },
    {
      $group: {
        _id: { rate: '$vatRateValue', accountCode: '$accountCode' },
        amount: { $sum: netAmountExpr(kind) },
      },
    },
  ]

  const rows = (await AccountingLine.aggregate(pipeline)) as unknown as AggregateVatRow[]
  const byRate = new Map<number, VatRateBucket>()
  // TVA portée sur un compte de TVA sans taux identifiable : absente du détail
  // par taux, mais toujours due (ou déductible).
  let unrated = 0
  for (const row of rows) {
    let rate: number | null = row._id.rate
    if (rate == null) {
      rate = inferRateFromAccountCode(row._id.accountCode)
    }
    if (rate == null) {
      unrated += row.amount || 0
      continue
    }
    const key = Number(rate)
    const current = byRate.get(key) || { amount: 0, accounts: new Set<string>() }
    current.amount += row.amount || 0
    current.accounts.add(row._id.accountCode)
    byRate.set(key, current)
  }
  return { byRate, unrated }
}

interface AggregateBaseRow {
  accountCode: string
  debit: number
  credit: number
  vatRateValue: number | null
  siblings: Array<{ accountCode: string; vatRateValue: number | null }>
}

/**
 * Agrège les bases HT (classes 6 ou 7) rattachées aux écritures qui contiennent
 * de la TVA du sens demandé (collectée ou déductible), regroupé par taux.
 */
async function aggregateBaseByRate(params: VatAggregateParams): Promise<Map<number, number>> {
  const { kind, periodStart, periodEnd, fiscalYear } = params
  const classPrefix = kind === 'collected' ? '7' : '6'

  const match: Record<string, unknown> = {
    accountCode: { $regex: `^${classPrefix}` },
    date: { $gte: periodStart, $lte: periodEnd },
  }
  const fyId = toObjectId(fiscalYear)
  if (fyId) match.fiscalYear = fyId

  const pipeline: PipelineStage[] = [
    { $match: match },
    {
      $lookup: {
        from: 'accountingentries',
        let: { entryId: '$entry' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $eq: ['$_id', '$$entryId'] }, { $in: ['$status', VALID_STATUSES] }],
              },
            },
          },
          { $project: { _id: 1 } },
        ],
        as: 'entryDoc',
      },
    },
    { $match: { 'entryDoc.0': { $exists: true } } },
    // Pour chaque ligne 6/7, on récupère TOUTES les lignes de la même écriture
    // afin de pouvoir lire le vatRateValue porté par la ligne TVA associée.
    {
      $lookup: {
        from: 'accountinglines',
        let: { entryId: '$entry' },
        pipeline: [
          { $match: { $expr: { $eq: ['$entry', '$$entryId'] } } },
          { $project: { accountCode: 1, vatRateValue: 1 } },
        ],
        as: 'siblings',
      },
    },
    {
      $project: {
        accountCode: 1,
        debit: 1,
        credit: 1,
        vatRateValue: 1,
        siblings: 1,
      },
    },
  ]

  const rows = (await AccountingLine.aggregate(pipeline)) as unknown as AggregateBaseRow[]
  const byRate = new Map<number, number>()

  for (const row of rows) {
    // Détermination du taux pour cette ligne HT :
    //  1. on prend vatRateValue de la ligne elle-même s'il est défini ;
    //  2. sinon, on cherche une ligne sœur sur 4456/4457 qui porte un vatRateValue ;
    //  3. sinon on tombe sur l'inférence par compte 4457x/4456x ;
    //  4. sinon on ignore (vente HT sans TVA = pas dans la déclaration).
    let rate: number | null = row.vatRateValue
    if (rate == null) {
      const sibling = (row.siblings || []).find((s) => isVatAccount(kind, s.accountCode) && s.vatRateValue != null)
      if (sibling) rate = sibling.vatRateValue
    }
    if (rate == null) {
      const sibling = (row.siblings || []).find((s) => isVatAccount(kind, s.accountCode))
      if (sibling) rate = inferRateFromAccountCode(sibling.accountCode)
    }
    if (rate == null) continue

    // Montant net : un avoir (sens inverse) vient en diminution de la base.
    const amount = kind === 'collected' ? (row.credit || 0) - (row.debit || 0) : (row.debit || 0) - (row.credit || 0)
    if (amount === 0) continue
    const key = Number(rate)
    const current = byRate.get(key) || 0
    byRate.set(key, current + amount)
  }
  return byRate
}

export interface VatRateBreakdown {
  rate: number
  base: number
  amount: number
}

export interface VatDeclarationLine {
  code: string
  label: string
  base: number
  amount: number
}

export interface BuildDeclarationLinesInput {
  collectedByRate: VatRateBreakdown[]
  totalCollected: number
  deductibleImmo: number
  deductibleAutres: number
  previousCredit: number
}

/**
 * Lignes de TVA brute du formulaire 3310-CA3-SD (millésime 2026) pour la
 * France continentale. Les autres taux (DOM, Corse, anciens taux) n'ont pas
 * de ligne ici : leur TVA reste comptée dans le total de la ligne 16.
 */
const COLLECTED_RATE_LINES: ReadonlyArray<{ rate: number; code: string; label: string }> = [
  { rate: 20, code: '08', label: 'Taux normal 20 %' },
  { rate: 5.5, code: '09', label: 'Taux réduit 5,5 %' },
  { rate: 10, code: '9B', label: 'Taux réduit 10 %' },
  { rate: 2.1, code: 'T6', label: 'Opérations réalisées en France continentale au taux de 2,1 %' },
]

/**
 * Construit les lignes CA3 (3310-CA3-SD) à partir des montants par taux.
 *
 *  A1  ventes et prestations taxées (base HT seulement) ;
 *  08, 09, 9B, T6  base et TVA par taux ;
 *  16  total de la TVA brute due ;
 *  19, 20  TVA déductible (immobilisations, autres biens et services) ;
 *  22  report du crédit de la déclaration précédente (sa ligne 27) ;
 *  23  total TVA déductible (19 + 20 + 22) ;
 *  25 et 27  crédit de TVA et crédit à reporter quand 23 > 16 ;
 *  TD, 28 et 32  TVA due, TVA nette due et total à payer quand 16 > 23.
 *
 * La CA3 n'accepte pas de montant négatif : une base ou une TVA négative
 * (période où les avoirs l'emportent) n'est pas portée sur sa ligne,
 * l'excédent se retrouve dans le crédit de la ligne 25.
 */
export function buildDeclarationLines(input: BuildDeclarationLinesInput): VatDeclarationLine[] {
  const { collectedByRate } = input
  const totalCollected = round2(input.totalCollected)
  const immo = round2(input.deductibleImmo)
  const autres = round2(input.deductibleAutres)
  const previousCredit = round2(Math.max(input.previousCredit || 0, 0))
  const lines: VatDeclarationLine[] = []

  // A1 : opérations taxées. Les ventes à 0 % (exonérées, autoliquidées,
  // exportations) relèvent des opérations non taxées (E1 à F9), pas de A1.
  const taxedBase = round2(collectedByRate.filter((r) => Number(r.rate) > 0).reduce((s, r) => s + r.base, 0))
  if (taxedBase > 0) {
    lines.push({ code: 'A1', label: 'Ventes, prestations de services', base: taxedBase, amount: 0 })
  }

  for (const { rate, code, label } of COLLECTED_RATE_LINES) {
    const bucket = collectedByRate.find((r) => Number(r.rate) === rate)
    if (!bucket) continue
    if (bucket.base <= 0 && bucket.amount <= 0) continue
    lines.push({ code, label, base: round2(Math.max(bucket.base, 0)), amount: round2(Math.max(bucket.amount, 0)) })
  }

  if (totalCollected > 0) {
    lines.push({ code: '16', label: 'Total de la TVA brute due', base: 0, amount: totalCollected })
  }
  if (immo > 0) {
    lines.push({ code: '19', label: 'Biens constituant des immobilisations', base: 0, amount: immo })
  }
  if (autres > 0) {
    lines.push({ code: '20', label: 'Autres biens et services', base: 0, amount: autres })
  }
  if (previousCredit > 0) {
    lines.push({
      code: '22',
      label: 'Report du crédit apparaissant ligne 27 de la précédente déclaration',
      base: 0,
      amount: previousCredit,
    })
  }

  const totalDeductible = round2(immo + autres + previousCredit)
  if (totalDeductible > 0) {
    lines.push({ code: '23', label: 'Total TVA déductible', base: 0, amount: totalDeductible })
  }

  const due = round2(totalCollected - totalDeductible)
  if (due > 0) {
    lines.push({ code: 'TD', label: 'TVA due', base: 0, amount: due })
    lines.push({ code: '28', label: 'TVA nette due', base: 0, amount: due })
    lines.push({ code: '32', label: 'Total à payer', base: 0, amount: due })
  } else if (due < 0) {
    lines.push({ code: '25', label: 'Crédit de TVA', base: 0, amount: -due })
    lines.push({ code: '27', label: 'Crédit à reporter', base: 0, amount: -due })
  }

  return lines
}

export interface ComputeVatParams {
  periodStart: Date
  periodEnd: Date
  fiscalYear?: ObjectIdInput
  previousCredit?: number
}

export interface ComputeVatResult {
  periodStart: Date
  periodEnd: Date
  collectedByRate: VatRateBreakdown[]
  deductibleByRate: VatRateBreakdown[]
  totalCollected: number
  totalDeductible: number
  totalDue: number
  declarationLines: VatDeclarationLine[]
}

/**
 * Calcule la TVA collectée et déductible sur une période donnée.
 */
export async function computeVatForPeriod(params: ComputeVatParams): Promise<ComputeVatResult> {
  const { periodStart, periodEnd, fiscalYear, previousCredit = 0 } = params || ({} as ComputeVatParams)

  if (!(periodStart instanceof Date) || !(periodEnd instanceof Date)) {
    const err = new Error('periodStart et periodEnd doivent être des Date') as Error & {
      status?: number
    }
    err.status = 400
    throw err
  }
  if (periodStart > periodEnd) {
    const err = new Error('periodStart doit être <= periodEnd') as Error & { status?: number }
    err.status = 400
    throw err
  }

  // 1. TVA par taux (collectée + déductible)
  const collectedTvaByRate = await aggregateVatByRate({
    kind: 'collected',
    periodStart,
    periodEnd,
    fiscalYear,
  })
  const deductibleTvaByRate = await aggregateVatByRate({
    kind: 'deductible',
    periodStart,
    periodEnd,
    fiscalYear,
  })

  // 2. Bases HT par taux
  const collectedBaseByRate = await aggregateBaseByRate({
    kind: 'collected',
    periodStart,
    periodEnd,
    fiscalYear,
  })
  const deductibleBaseByRate = await aggregateBaseByRate({
    kind: 'deductible',
    periodStart,
    periodEnd,
    fiscalYear,
  })

  // 3. Fusion par taux pour le breakdown final, trié rate desc.
  const collectedRates = new Set<number>([...collectedTvaByRate.byRate.keys(), ...collectedBaseByRate.keys()])
  const collectedByRate: VatRateBreakdown[] = Array.from(collectedRates)
    .sort((a, b) => b - a)
    .map((rate) => ({
      rate,
      base: round2(collectedBaseByRate.get(rate) || 0),
      amount: round2((collectedTvaByRate.byRate.get(rate) || { amount: 0 }).amount || 0),
    }))

  const deductibleRates = new Set<number>([...deductibleTvaByRate.byRate.keys(), ...deductibleBaseByRate.keys()])
  const deductibleByRate: VatRateBreakdown[] = Array.from(deductibleRates)
    .sort((a, b) => b - a)
    .map((rate) => ({
      rate,
      base: round2(deductibleBaseByRate.get(rate) || 0),
      amount: round2((deductibleTvaByRate.byRate.get(rate) || { amount: 0 }).amount || 0),
    }))

  // 4. Split déductible immo (préfixe 44562x) vs autres biens et services.
  const immoSplit = await splitDeductibleByImmoOrAutres({
    periodStart,
    periodEnd,
    fiscalYear,
  })
  const deductibleImmo = immoSplit.immo
  const deductibleAutres = immoSplit.autres

  // 5. Totaux
  // La TVA collectée est sommée sur les comptes 4457x eux-mêmes, et pas sur le
  // seul détail par taux : une ligne sans taux identifiable reste due. Même
  // chose pour la déductible (19 + 20) : le droit à déduction ne dépend pas du taux.
  const totalCollected = round2(
    Array.from(collectedTvaByRate.byRate.values()).reduce((s, r) => s + r.amount, 0) + collectedTvaByRate.unrated,
  )
  const totalDeductible = round2(deductibleImmo + deductibleAutres)
  const totalDue = round2(totalCollected - totalDeductible - (previousCredit || 0))

  // 6. Lignes CA3 prêtes à afficher
  const declarationLines = buildDeclarationLines({
    collectedByRate,
    totalCollected,
    deductibleImmo,
    deductibleAutres,
    previousCredit: previousCredit || 0,
  })

  return {
    periodStart,
    periodEnd,
    collectedByRate,
    deductibleByRate,
    totalCollected,
    totalDeductible,
    totalDue,
    declarationLines,
  }
}

interface SplitDeductibleParams {
  periodStart: Date
  periodEnd: Date
  fiscalYear?: ObjectIdInput
}

interface SplitDeductibleRow {
  _id: string
  amount: number
}

/**
 * Répartit la TVA déductible entre immobilisations (préfixe 44562) et
 * autres biens et services (autres 4456x).
 */
async function splitDeductibleByImmoOrAutres(params: SplitDeductibleParams): Promise<{ immo: number; autres: number }> {
  const { periodStart, periodEnd, fiscalYear } = params
  const match: Record<string, unknown> = {
    accountCode: vatAccountFilter('deductible'),
    date: { $gte: periodStart, $lte: periodEnd },
  }
  const fyId = toObjectId(fiscalYear)
  if (fyId) match.fiscalYear = fyId

  const pipeline: PipelineStage[] = [
    { $match: match },
    {
      $lookup: {
        from: 'accountingentries',
        let: { entryId: '$entry' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [{ $eq: ['$_id', '$$entryId'] }, { $in: ['$status', VALID_STATUSES] }],
              },
            },
          },
          { $project: { _id: 1 } },
        ],
        as: 'entryDoc',
      },
    },
    { $match: { 'entryDoc.0': { $exists: true } } },
    {
      $group: {
        _id: '$accountCode',
        amount: { $sum: netAmountExpr('deductible') },
      },
    },
  ]

  const rows = (await AccountingLine.aggregate(pipeline)) as unknown as SplitDeductibleRow[]
  let immo = 0
  let autres = 0
  for (const row of rows) {
    const code = String(row._id || '')
    // 44562x = TVA déductible sur immobilisations
    if (code.startsWith('44562')) {
      immo += row.amount || 0
    } else {
      autres += row.amount || 0
    }
  }
  return { immo: round2(immo), autres: round2(autres) }
}
