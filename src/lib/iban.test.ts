import { describe, expect, it } from 'vitest'
import { formatIban, isValidBic, isValidIban } from './iban'

describe('iban', () => {
  it('accepte un IBAN valide quelle que soit la casse ou les espaces', () => {
    expect(isValidIban('fr76 3000 6000 0112 3456 7890 189')).toBe(true)
    expect(isValidIban('DE89370400440532013000')).toBe(true)
  })

  it('refuse une clé de contrôle fausse ou un format absurde', () => {
    expect(isValidIban('FR7630006000011234567890188')).toBe(false)
    expect(isValidIban('pas un iban')).toBe(false)
    expect(isValidIban('')).toBe(false)
  })

  it('formate par groupes de quatre', () => {
    expect(formatIban('fr7630006000011234567890189')).toBe('FR76 3000 6000 0112 3456 7890 189')
  })

  it('contrôle le BIC sur 8 ou 11 caractères', () => {
    expect(isValidBic('AGRIFRPP')).toBe(true)
    expect(isValidBic('agrifrppxxx')).toBe(true)
    expect(isValidBic('XX')).toBe(false)
  })
})
