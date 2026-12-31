import { expect, it } from 'vitest'
import { formatMoney } from '../format'

it('affiche un montant même si sa devise est mal saisie', () => {
  expect(formatMoney(12, 'EURO', { maximumFractionDigits: 0 })).toBe('12 EURO')
  expect(formatMoney(12, 'USD', { maximumFractionDigits: 0 })).toMatch(/12.*\$/)
})
