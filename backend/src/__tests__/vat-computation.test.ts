import mongoose from 'mongoose'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import {
  buildDeclarationLines,
  computeVatForPeriod,
  round2,
  type VatDeclarationLine,
} from '../lib/accounting/vatComputation.js'
import { clearDb, setupMongo, teardownMongo } from './helpers/mongoTestEnv.js'

// Calcul de la TVA d'une période (pré-remplissage de la CA3, formulaire
// 3310-CA3-SD). Les écritures sont insérées directement dans les collections
// lues par les agrégations : le calcul ne dépend que de `accountinglines`
// (comptes, sens, taux) et du statut de l'écriture parente.

type Status = 'DRAFT' | 'VALIDATED' | 'LOCKED'

interface LineSpec {
  account: string
  debit?: number
  credit?: number
  rate?: number | null
}

const FY = new mongoose.Types.ObjectId()
const OTHER_FY = new mongoose.Types.ObjectId()
const JAN_15 = new Date('2026-01-15T12:00:00Z')
const PERIOD = { periodStart: new Date('2026-01-01T00:00:00Z'), periodEnd: new Date('2026-01-31T23:59:59Z') }

async function post(
  lines: LineSpec[],
  {
    status = 'VALIDATED',
    date = JAN_15,
    fiscalYear = FY,
  }: { status?: Status; date?: Date; fiscalYear?: mongoose.Types.ObjectId } = {},
) {
  const db = mongoose.connection.db!
  const entryId = new mongoose.Types.ObjectId()
  await db.collection('accountingentries').insertOne({ _id: entryId, status, date })
  await db.collection('accountinglines').insertMany(
    lines.map((l, i) => ({
      entry: entryId,
      fiscalYear,
      date,
      journalCode: 'VE',
      account: new mongoose.Types.ObjectId(),
      accountCode: l.account,
      debit: l.debit ?? 0,
      credit: l.credit ?? 0,
      vatRateValue: l.rate === undefined ? null : l.rate,
      sortIndex: i,
    })),
  )
  return entryId
}

/** Facture de vente : 411 au débit, 706 et 44571 au crédit. */
const sale = (ht: number, tva: number, rate: number | null = 20, opts?: Parameters<typeof post>[1]) =>
  post(
    [
      { account: '411000', debit: round2(ht + tva) },
      { account: '706000', credit: ht, rate },
      ...(tva ? [{ account: '445710', credit: tva, rate }] : []),
    ],
    opts,
  )

/** Avoir client : écriture inverse de la facture (706 et 44571 au débit). */
const saleCreditNote = (ht: number, tva: number, rate = 20) =>
  post([
    { account: '411000', credit: round2(ht + tva) },
    { account: '706000', debit: ht, rate },
    { account: '445710', debit: tva, rate },
  ])

/** Achat : 6x et 4456x au débit, 401 au crédit. */
const purchase = (ht: number, tva: number, { rate = 20, vatAccount = '445660', expense = '606000' } = {}) =>
  post([
    { account: expense, debit: ht, rate },
    { account: vatAccount, debit: tva, rate },
    { account: '401000', credit: round2(ht + tva) },
  ])

const byCode = (lines: VatDeclarationLine[]) => Object.fromEntries(lines.map((l) => [l.code, l]))
const codes = (lines: VatDeclarationLine[]) => lines.map((l) => l.code)

beforeAll(setupMongo)
afterAll(teardownMongo)
beforeEach(clearDb)

describe('round2 — arrondi monétaire au centime', () => {
  it.each([
    [1.005, 1.01],
    [2.675, 2.68],
    [1.255, 1.26],
    [0.1 + 0.2, 0.3],
    [19.999, 20],
    [-1.005, -1.01],
    [-0.005, -0.01],
    [-2.675, -2.68],
    [1234567.891, 1234567.89],
  ])('arrondit %s à %s (demi-centime éloigné de zéro)', (input, expected) => {
    expect(round2(input)).toBe(expected)
  })

  it.each([null, undefined, 0, Number.NaN, Number.POSITIVE_INFINITY])('ramène %s à 0', (input) => {
    expect(round2(input as number)).toBe(0)
  })

  it('ne produit jamais de zéro négatif', () => {
    expect(Object.is(round2(-0.004), 0)).toBe(true)
  })
})

describe('buildDeclarationLines — lignes de la 3310-CA3-SD', () => {
  const empty = { collectedByRate: [], totalCollected: 0, deductibleImmo: 0, deductibleAutres: 0, previousCredit: 0 }

  it('ne produit aucune ligne sans opération', () => {
    expect(buildDeclarationLines(empty)).toEqual([])
  })

  it('place chaque taux sur sa ligne : 20 % en 08, 5,5 % en 09, 10 % en 9B, 2,1 % en T6', () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [
          { rate: 20, base: 1000, amount: 200 },
          { rate: 10, base: 500, amount: 50 },
          { rate: 5.5, base: 200, amount: 11 },
          { rate: 2.1, base: 100, amount: 2.1 },
        ],
        totalCollected: 263.1,
      }),
    )
    expect(lines['08']).toMatchObject({ base: 1000, amount: 200 })
    expect(lines['09']).toMatchObject({ base: 200, amount: 11 })
    expect(lines['9B']).toMatchObject({ base: 500, amount: 50 })
    expect(lines['T6']).toMatchObject({ base: 100, amount: 2.1 })
    expect(lines['9C']).toBeUndefined()
    expect(lines['A1']).toMatchObject({ base: 1800, amount: 0 })
    expect(lines['16']!.amount).toBe(263.1)
  })

  it("n'inscrit pas les opérations à 0 % en A1 (opérations non taxées)", () => {
    const lines = buildDeclarationLines({
      ...empty,
      collectedByRate: [
        { rate: 20, base: 1000, amount: 200 },
        { rate: 0, base: 5000, amount: 0 },
      ],
      totalCollected: 200,
    })
    expect(byCode(lines)['A1']!.base).toBe(1000)
  })

  it('garde les taux sans ligne dédiée dans le total de la ligne 16', () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [{ rate: 8.5, base: 100, amount: 8.5 }],
        totalCollected: 8.5,
      }),
    )
    expect(lines['16']!.amount).toBe(8.5)
    expect(lines['32']!.amount).toBe(8.5)
  })

  it('enchaîne 16, 19, 20, 22, 23 puis TD, 28 et 32 quand la TVA est due', () => {
    const lines = buildDeclarationLines({
      ...empty,
      collectedByRate: [{ rate: 20, base: 1000, amount: 200 }],
      totalCollected: 200,
      deductibleImmo: 40,
      deductibleAutres: 30,
      previousCredit: 10,
    })
    expect(codes(lines)).toEqual(['A1', '08', '16', '19', '20', '22', '23', 'TD', '28', '32'])
    const l = byCode(lines)
    expect(l['22']!.label).toMatch(/ligne 27 de la précédente déclaration/)
    expect(l['23']!.amount).toBe(80)
    expect(l['28']!.amount).toBe(120)
    expect(l['32']!.amount).toBe(120)
    expect(l['25']).toBeUndefined()
  })

  it('reporte un crédit en lignes 25 et 27 quand la TVA déductible dépasse la TVA brute', () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [{ rate: 20, base: 100, amount: 20 }],
        totalCollected: 20,
        deductibleAutres: 50,
        previousCredit: 5,
      }),
    )
    expect(lines['25']!.amount).toBe(35)
    expect(lines['27']!.amount).toBe(35)
    expect(lines['32']).toBeUndefined()
    expect(lines['TD']).toBeUndefined()
  })

  it("n'écrit ni crédit ni montant à payer quand la TVA est exactement soldée", () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [{ rate: 20, base: 100, amount: 20 }],
        totalCollected: 20,
        deductibleAutres: 20,
      }),
    )
    expect(lines['23']!.amount).toBe(20)
    expect(lines['25']).toBeUndefined()
    expect(lines['32']).toBeUndefined()
  })

  it("ne porte aucun montant négatif sur le formulaire (période où les avoirs l'emportent)", () => {
    const lines = buildDeclarationLines({
      ...empty,
      collectedByRate: [{ rate: 20, base: -500, amount: -100 }],
      totalCollected: -100,
    })
    expect(lines.every((l) => l.base >= 0 && l.amount >= 0)).toBe(true)
    expect(byCode(lines)['25']!.amount).toBe(100)
  })

  it('ignore un crédit antérieur négatif', () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [{ rate: 20, base: 100, amount: 20 }],
        totalCollected: 20,
        previousCredit: -50,
      }),
    )
    expect(lines['22']).toBeUndefined()
    expect(lines['32']!.amount).toBe(20)
  })

  it('arrondit les montants au centime', () => {
    const lines = byCode(
      buildDeclarationLines({
        ...empty,
        collectedByRate: [{ rate: 20, base: 0.1 + 0.2, amount: 1.005 }],
        totalCollected: 1.005,
      }),
    )
    expect(lines['08']).toMatchObject({ base: 0.3, amount: 1.01 })
    expect(lines['16']!.amount).toBe(1.01)
  })
})

describe('computeVatForPeriod — agrégation des écritures', () => {
  it('refuse des bornes qui ne sont pas des dates (400)', async () => {
    await expect(
      computeVatForPeriod({ periodStart: '2026-01-01' as unknown as Date, periodEnd: PERIOD.periodEnd }),
    ).rejects.toMatchObject({ status: 400 })
  })

  it('refuse une période inversée (400)', async () => {
    await expect(
      computeVatForPeriod({ periodStart: PERIOD.periodEnd, periodEnd: PERIOD.periodStart }),
    ).rejects.toMatchObject({ status: 400, message: /periodStart doit être <= periodEnd/ })
  })

  it('renvoie une déclaration vide sans écriture (franchise en base : aucune TVA)', async () => {
    // Une entreprise en franchise (CGI art. 293 B) facture sans TVA : aucune ligne 4457x.
    await sale(1000, 0, null)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat).toMatchObject({ totalCollected: 0, totalDeductible: 0, totalDue: 0, collectedByRate: [] })
    expect(vat.declarationLines).toEqual([])
  })

  it('calcule une vente simple à 20 %', async () => {
    await sale(1000, 200)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 1000, amount: 200 }])
    expect(vat.totalCollected).toBe(200)
    expect(vat.totalDue).toBe(200)
    const l = byCode(vat.declarationLines)
    expect(l['A1']!.base).toBe(1000)
    expect(l['08']).toMatchObject({ base: 1000, amount: 200 })
    expect(l['32']!.amount).toBe(200)
  })

  it('ventile plusieurs taux, triés du plus élevé au plus faible', async () => {
    await sale(1000, 200, 20)
    await sale(500, 50, 10)
    await sale(200, 11, 5.5)
    await sale(100, 2.1, 2.1)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate.map((r) => r.rate)).toEqual([20, 10, 5.5, 2.1])
    expect(vat.totalCollected).toBe(263.1)
    const l = byCode(vat.declarationLines)
    expect(l['9B']).toMatchObject({ base: 500, amount: 50 })
    expect(l['09']).toMatchObject({ base: 200, amount: 11 })
    expect(l['T6']).toMatchObject({ base: 100, amount: 2.1 })
  })

  it('déduit les avoirs clients de la TVA collectée et de la base (CGI art. 272)', async () => {
    await sale(1000, 200)
    await saleCreditNote(400, 80)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 600, amount: 120 }])
    expect(vat.totalCollected).toBe(120)
    expect(vat.totalDue).toBe(120)
    expect(byCode(vat.declarationLines)['08']).toMatchObject({ base: 600, amount: 120 })
  })

  it('dégage un crédit quand une période ne contient que des avoirs', async () => {
    await saleCreditNote(500, 100)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.totalCollected).toBe(-100)
    expect(vat.totalDue).toBe(-100)
    const l = byCode(vat.declarationLines)
    expect(l['08']).toBeUndefined()
    expect(l['25']!.amount).toBe(100)
  })

  it('déduit les avoirs fournisseurs de la TVA déductible', async () => {
    await sale(1000, 200)
    await purchase(300, 60)
    // Avoir fournisseur : 401 au débit, 6x et 44566 au crédit.
    await post([
      { account: '401000', debit: 120 },
      { account: '606000', credit: 100, rate: 20 },
      { account: '445660', credit: 20, rate: 20 },
    ])
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.deductibleByRate).toEqual([{ rate: 20, base: 200, amount: 40 }])
    expect(vat.totalDeductible).toBe(40)
    expect(vat.totalDue).toBe(160)
    expect(byCode(vat.declarationLines)['20']!.amount).toBe(40)
  })

  it('sépare la TVA sur immobilisations (19) de celle sur autres biens et services (20)', async () => {
    await sale(10000, 2000)
    await purchase(1000, 200, { vatAccount: '445620', expense: '218300' })
    await purchase(500, 100)
    const vat = await computeVatForPeriod(PERIOD)
    const l = byCode(vat.declarationLines)
    expect(l['19']!.amount).toBe(200)
    expect(l['20']!.amount).toBe(100)
    expect(l['23']!.amount).toBe(300)
    expect(vat.totalDeductible).toBe(300)
    expect(vat.totalDue).toBe(1700)
  })

  it("n'additionne pas le crédit de TVA à reporter (44567) à la TVA déductible", async () => {
    await sale(1000, 200)
    // Report d'un crédit antérieur passé en OD sur 44567 : il entre par previousCredit.
    await post([
      { account: '445670', debit: 50 },
      { account: '445510', credit: 50 },
    ])
    const vat = await computeVatForPeriod({ ...PERIOD, previousCredit: 50 })
    expect(vat.totalDeductible).toBe(0)
    expect(vat.totalDue).toBe(150)
    expect(byCode(vat.declarationLines)['20']).toBeUndefined()
    expect(byCode(vat.declarationLines)['22']!.amount).toBe(50)
  })

  it('impute le crédit antérieur (ligne 22) et reporte le reliquat en ligne 27', async () => {
    await sale(100, 20)
    const vat = await computeVatForPeriod({ ...PERIOD, previousCredit: 70 })
    expect(vat.totalDue).toBe(-50)
    const l = byCode(vat.declarationLines)
    expect(l['22']!.amount).toBe(70)
    expect(l['23']!.amount).toBe(70)
    expect(l['27']!.amount).toBe(50)
  })

  it('exclut les écritures en brouillon et retient les écritures validées et verrouillées', async () => {
    await sale(1000, 200, 20, { status: 'DRAFT' })
    await sale(100, 20, 20, { status: 'VALIDATED' })
    await sale(50, 10, 20, { status: 'LOCKED' })
    await purchase(500, 100).then(async (id) => {
      await mongoose.connection
        .db!.collection('accountingentries')
        .updateOne({ _id: id }, { $set: { status: 'DRAFT' } })
    })
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 150, amount: 30 }])
    expect(vat.totalDeductible).toBe(0)
  })

  it('ignore une ligne dont l’écriture parente a disparu', async () => {
    const id = await sale(1000, 200)
    await mongoose.connection.db!.collection('accountingentries').deleteOne({ _id: id })
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.totalCollected).toBe(0)
  })

  it('inclut les bornes de la période et exclut ce qui la déborde', async () => {
    await sale(100, 20, 20, { date: PERIOD.periodStart })
    await sale(100, 20, 20, { date: PERIOD.periodEnd })
    await sale(100, 20, 20, { date: new Date('2025-12-31T23:59:59Z') })
    await sale(100, 20, 20, { date: new Date('2026-02-01T00:00:00Z') })
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 200, amount: 40 }])
  })

  it('filtre sur l’exercice, donné en ObjectId, en chaîne ou en document', async () => {
    await sale(100, 20)
    await sale(1000, 200, 20, { fiscalYear: OTHER_FY })
    for (const fiscalYear of [FY, String(FY), { _id: FY }]) {
      const vat = await computeVatForPeriod({ ...PERIOD, fiscalYear })
      expect(vat.totalCollected).toBe(20)
    }
    // Identifiant invalide ou absent : pas de filtre d'exercice.
    expect((await computeVatForPeriod({ ...PERIOD, fiscalYear: 'pas-un-id' })).totalCollected).toBe(220)
    expect((await computeVatForPeriod({ ...PERIOD, fiscalYear: null })).totalCollected).toBe(220)
  })

  it('déduit le taux du compte 44571 / 44566 quand la ligne ne le porte pas', async () => {
    await sale(1000, 200, null)
    await purchase(100, 20, { rate: null as unknown as number })
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 1000, amount: 200 }])
    expect(vat.deductibleByRate).toEqual([{ rate: 20, base: 100, amount: 20 }])
  })

  it('lit le taux de la base HT sur la ligne de TVA sœur', async () => {
    await post([
      { account: '411000', debit: 110 },
      { account: '706000', credit: 100 },
      { account: '445710', credit: 10, rate: 10 },
    ])
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 10, base: 100, amount: 10 }])
  })

  it('garde dans le total la TVA portée sur un compte sans taux identifiable', async () => {
    await sale(1000, 200)
    // 445780 : TVA collectée sans taux sur la ligne ni taux déductible du compte.
    await post([
      { account: '411000', debit: 30 },
      { account: '445780', credit: 30 },
    ])
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([{ rate: 20, base: 1000, amount: 200 }])
    expect(vat.totalCollected).toBe(230)
    expect(vat.totalDue).toBe(230)
    expect(byCode(vat.declarationLines)['16']!.amount).toBe(230)
  })

  it('aligne le total déductible sur les lignes 19 et 20, même sans taux identifiable', async () => {
    await sale(1000, 200)
    await post([
      { account: '445680', debit: 15 },
      { account: '401000', credit: 15 },
    ])
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.deductibleByRate).toEqual([])
    expect(vat.totalDeductible).toBe(15)
    expect(byCode(vat.declarationLines)['20']!.amount).toBe(15)
    expect(vat.totalDue).toBe(185)
    expect(byCode(vat.declarationLines)['32']!.amount).toBe(185)
  })

  it('laisse hors TVA due les ventes exonérées ou autoliquidées (0 %, sans ligne de TVA)', async () => {
    await sale(1000, 200)
    // Prestation B2B intracommunautaire autoliquidée par le preneur (CGI art. 283-2) :
    // facture HT, taux 0, aucune TVA collectée.
    await sale(5000, 0, 0)
    // Vente HT sans aucune indication de taux : ignorée.
    await sale(300, 0, null)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.collectedByRate).toEqual([
      { rate: 20, base: 1000, amount: 200 },
      { rate: 0, base: 5000, amount: 0 },
    ])
    expect(vat.totalDue).toBe(200)
    expect(byCode(vat.declarationLines)['A1']!.base).toBe(1000)
  })

  it('ne compte pas les comptes de classe 6/7 sans TVA ni les autres comptes de tiers', async () => {
    await post([
      { account: '512000', debit: 500 },
      { account: '411000', credit: 500 },
    ])
    await post([
      { account: '641000', debit: 2000 },
      { account: '421000', credit: 2000 },
    ])
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.declarationLines).toEqual([])
    expect(vat.deductibleByRate).toEqual([])
  })

  it('somme des centimes sans erreur de flottant', async () => {
    for (let i = 0; i < 10; i += 1) await sale(0.5, 0.1)
    const vat = await computeVatForPeriod(PERIOD)
    expect(vat.totalCollected).toBe(1)
    expect(vat.collectedByRate[0]).toEqual({ rate: 20, base: 5, amount: 1 })
  })

  it('renvoie les bornes de la période et un total cohérent avec les lignes', async () => {
    await sale(2000, 400)
    await purchase(1000, 200)
    const vat = await computeVatForPeriod({ ...PERIOD, previousCredit: 25 })
    expect(vat.periodStart).toBe(PERIOD.periodStart)
    expect(vat.periodEnd).toBe(PERIOD.periodEnd)
    expect(vat.totalDue).toBe(175)
    expect(byCode(vat.declarationLines)['32']!.amount).toBe(vat.totalDue)
  })
})
