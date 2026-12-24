import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import { rendrePage } from '../test/rendrePage'
import ServicesSites from './ServicesSites'

const formules = () => document.getElementById('formules') as HTMLElement

describe('ServicesSites', () => {
  it('has a single h1 and the five formulas', () => {
    rendrePage(<ServicesSites />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const name of ['Vitrine', 'Essentiel', 'Business', 'Boutique en ligne', 'Sur mesure']) {
      expect(within(formules()).getByRole('heading', { name })).toBeInTheDocument()
    }
  })

  it('links every formula to the qualification form with the right preset', () => {
    rendrePage(<ServicesSites />)

    const links = screen.getAllByRole('link', { name: /cette formule/i }).map((a) => a.getAttribute('href'))
    expect(links).toEqual([
      '/contact?besoin=site&formule=vitrine',
      '/contact?besoin=site&formule=essentiel',
      '/contact?besoin=site&formule=business',
      '/contact?besoin=site&formule=boutique',
      '/contact?besoin=outil&formule=mesure',
    ])
  })

  it('announces no Venio price and no unverified badge', () => {
    rendrePage(<ServicesSites />)

    // Les montants visibles ailleurs sont ceux des écrans d'illustration, signalés comme tels.
    expect(screen.queryByText(/le plus demandé/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/à partir de|dès \d/i)).not.toBeInTheDocument()
    expect(within(formules()).getAllByText('Sur devis')).toHaveLength(5)
    expect(screen.getAllByText(/Données d’illustration/).length).toBeGreaterThan(0)
  })

  it('ends with an entry to the form', () => {
    rendrePage(<ServicesSites />)

    expect(screen.getByRole('link', { name: 'Décrire cette opération' })).toHaveAttribute(
      'href',
      '/contact?besoin=outil',
    )
  })
})
