import { describe, expect, it } from 'vitest'
import { fireEvent, screen, within } from '@testing-library/react'
import { DEMOS, cheminDemo } from '../content/demos'
import { PORTFOLIO_PROJECTS } from '../content/portfolioProjects'
import { rendrePage } from '../test/rendrePage'
import Realisations from './Realisations'

const zone = (id: string) => document.getElementById(id) as HTMLElement

describe('Realisations', () => {
  it('publie les neuf projets réels, chacun avec le lien vers son site', () => {
    rendrePage(<Realisations />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const projets = zone('projets')
    for (const { title, url } of PORTFOLIO_PROJECTS) {
      expect(within(projets).getByRole('heading', { name: title })).toBeInTheDocument()
      const lien = projets.querySelector(`a[href="${url}"]`)
      expect(lien).toHaveAttribute('target', '_blank')
      expect(lien).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(screen.queryByText(/catalogue v&a/i)).not.toBeInTheDocument()
  })

  it('filtre les projets réels sans changer leurs liens', () => {
    rendrePage(<Realisations />)

    const projets = within(zone('projets'))
    const produits = projets.getByRole('button', { name: 'Produits' })
    fireEvent.click(produits)

    expect(produits).toHaveAttribute('aria-pressed', 'true')
    expect(projets.getByRole('heading', { name: 'Yumi' })).toBeInTheDocument()
    expect(projets.queryByRole('heading', { name: 'Decisio' })).not.toBeInTheDocument()
    expect(projets.getByRole('link', { name: /voir le simulateur/i })).toHaveAttribute(
      'href',
      'https://simulator.absys.school/',
    )
  })

  it('sépare les seize démonstrations des projets réels et les dit fictives', () => {
    rendrePage(<Realisations />)

    const demos = zone('plateformes')
    expect(zone('projets').contains(demos)).toBe(false)
    expect(within(demos).getByText(/Ces seize entreprises n’existent pas/)).toBeInTheDocument()
    for (const { slug } of DEMOS) {
      expect(demos.querySelector(`a[href="${cheminDemo(slug)}"]`), slug).not.toBeNull()
      expect(zone('projets').querySelector(`a[href="${cheminDemo(slug)}"]`), slug).toBeNull()
    }
  })

  it('filtre les démonstrations par métier', () => {
    rendrePage(<Realisations />)

    const demos = zone('plateformes')
    fireEvent.click(within(demos).getByRole('button', { name: /Santé/ }))

    const visibles = [...demos.querySelectorAll('a[href^="/realisations/plateformes/"]')].map((a) =>
      a.getAttribute('href'),
    )
    expect(new Set(visibles)).toEqual(
      new Set(DEMOS.filter(({ famille }) => famille === 'sante').map(({ slug }) => cheminDemo(slug))),
    )
  })

  it('garde un chemin direct vers le contact', () => {
    const { container } = rendrePage(<Realisations />)

    expect(container.querySelector('a[href^="/contact"]')).not.toBeNull()
  })
})
