import { expect, it } from 'vitest'
import { callColorOf } from './callColor'
import type { CallOutcome } from '../../../services/externalSales'
import type { Lead } from '../../../types/crm.types'

const outcome = (value: string, effect: string, reached: boolean) =>
  ({ value, fr: value, en: value, effect, reached, retryAfterMinutes: null }) as CallOutcome
const outcomes = [
  outcome('NO_ANSWER', 'NONE', false),
  outcome('CALLBACK', 'CALLBACK', true),
  outcome('NOT_INTERESTED', 'LOST', true),
  outcome('DO_NOT_CALL', 'DO_NOT_CALL', true),
]
const lead = (extra: Partial<Lead>) => ({ _id: 'l', company: 'X', status: 'CONTACTED', ...extra }) as Lead

it.each([
  [{}, null],
  [{ lastCallOutcome: 'NO_ANSWER' }, 'yellow'],
  [{ lastCallOutcome: 'CALLBACK' }, 'orange'],
  [{ lastCallOutcome: 'NOT_INTERESTED' }, 'red'],
  [{ status: 'LOST' }, 'red'],
  [{ status: 'WON', lastCallOutcome: 'NO_ANSWER' }, 'green'],
  [{ lastCallOutcome: 'DO_NOT_CALL' }, 'grey'],
  // Ne pas contacter l'emporte, même sur une fiche signée.
  [{ status: 'WON', doNotContact: true }, 'grey'],
] as [Partial<Lead>, string | null][])('%o → %s', (extra, color) => {
  expect(callColorOf(lead(extra), outcomes)).toBe(color)
})

// Valeurs écrites par l'API agent (liste par défaut des réglages) : même code couleur que le poste d'appel.
const defaults = [
  outcome('VOICEMAIL', 'VOICEMAIL', false),
  outcome('MEETING_BOOKED', 'MEETING', true),
  outcome('GATEKEEPER', 'NONE', true),
  outcome('WRONG_NUMBER', 'WRONG_NUMBER', false),
]
it.each([
  ['VOICEMAIL', 'yellow'],
  ['MEETING_BOOKED', 'orange'],
  ['GATEKEEPER', 'orange'],
  ['WRONG_NUMBER', 'yellow'],
  // Valeur retirée des réglages depuis l'écriture : un appel a eu lieu.
  ['ANCIENNE_VALEUR', 'orange'],
])('agent %s → %s', (value, color) => {
  expect(callColorOf(lead({ lastCallOutcome: value }), defaults)).toBe(color)
})
