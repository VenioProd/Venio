import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { rendrePage } from '../test/rendrePage'
import ConseilCommunication from './ConseilCommunication'

describe('ConseilCommunication', () => {
  it('has a single h1 and the simplifications list', () => {
    rendrePage(<ConseilCommunication />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Ce que nous simplifions souvent' })).toBeInTheDocument()
    expect(screen.getAllByText('Une plaquette pour toutes les offres')[0]).toBeInTheDocument()
  })

  it('lists the six services, each with a deliverable and an "inutile si"', () => {
    rendrePage(<ConseilCommunication />)

    for (const name of [
      'Diagnostic',
      'Positionnement',
      'Plan de communication',
      'Contenus et réseaux',
      'Acquisition et mesure',
      'Marque',
    ]) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
    expect(screen.getAllByText('Livré')).toHaveLength(6)
    expect(screen.getAllByText('Inutile si')).toHaveLength(6)
  })

  it('routes the neighbouring trades to the right place', () => {
    rendrePage(<ConseilCommunication />)

    const cible = (name: RegExp) => screen.getByRole('link', { name }).getAttribute('href')
    expect(cible(/un nom, une identité/i)).toBe('/contact?besoin=marque')
    expect(cible(/un outil à votre mesure/i)).toBe('/contact?besoin=outil')
    expect(cible(/un site qui dit la même chose/i)).toBe('/services/sites')
  })
})
