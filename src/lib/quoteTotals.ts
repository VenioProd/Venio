/**
 * Miroir front de `backend/src/lib/quoteTotals.ts` : même arrondi au centime,
 * ligne par ligne. Sert à l'aperçu en direct de l'éditeur ; le total qui fait
 * foi reste celui du serveur.
 */
export interface TotalsLine {
  quantity: number
  unitPrice: number
  taxRate: number
  isOptional: boolean
  isSelectedByDefault?: boolean
}

export interface QuoteTotalsPreview {
  subtotal: number
  taxTotal: number
  total: number
  /** Montant HT des options non retenues, pour information. */
  optionalExcluded: number
}

const roundCents = (value: number) => Math.round(value * 100) / 100

const safe = (value: number) => (Number.isFinite(value) ? value : 0)

/** Lignes obligatoires + options cochées par défaut : ce que le client verra en ouvrant le devis. */
export function computeQuoteTotals(lines: TotalsLine[]): QuoteTotalsPreview {
  let subtotal = 0
  let taxTotal = 0
  let optionalExcluded = 0
  for (const line of lines) {
    const lineSubtotal = roundCents(safe(line.quantity) * safe(line.unitPrice))
    if (line.isOptional && !line.isSelectedByDefault) {
      optionalExcluded = roundCents(optionalExcluded + lineSubtotal)
      continue
    }
    subtotal = roundCents(subtotal + lineSubtotal)
    taxTotal = roundCents(taxTotal + roundCents((lineSubtotal * safe(line.taxRate)) / 100))
  }
  return { subtotal, taxTotal, total: roundCents(subtotal + taxTotal), optionalExcluded }
}
