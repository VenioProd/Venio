import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import { DEMOS } from '../content/demos'
import { PORTFOLIO_PROJECTS } from '../content/portfolioProjects'
import { rendrePage } from '../test/rendrePage'
import Home from './Home'

const section = (id: string) => {
  const element = document.getElementById(id)
  expect(element?.tagName).toBe('SECTION')
  return element as HTMLElement
}

describe('Home', () => {
  it('annonce un titre unique et complet, sans masquer les mots aux lecteurs d’écran', () => {
    rendrePage(<Home />)

    const h1 = screen.getByRole('heading', { level: 1, name: 'Une plateforme à la mesure de votre métier' })
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(h1.querySelector('[aria-hidden="true"]')).toBeNull()
  })

  it('oriente l’ouverture vers le contact et les réalisations', () => {
    rendrePage(<Home />)

    expect(screen.getByRole('link', { name: 'Décrire ma future plateforme' })).toHaveAttribute(
      'href',
      '/contact?besoin=outil',
    )
    expect(screen.getAllByRole('link', { name: 'Voir les réalisations' })[0]).toHaveAttribute('href', '/realisations')
  })

  it('présente les trois offres avec un lien prérempli', () => {
    rendrePage(<Home />)

    expect(within(section('strategie')).getByRole('link', { name: 'Demander un diagnostic' })).toHaveAttribute(
      'href',
      '/contact?besoin=flou',
    )
    expect(within(section('communication')).getByRole('link', { name: 'Voir les six prestations' })).toHaveAttribute(
      'href',
      '/conseil-communication',
    )
    expect(
      within(section('plateformes')).getByRole('link', { name: 'Explorer une plateforme métier' }),
    ).toHaveAttribute('href', '/services/sites')
  })

  it('ouvre les vrais sites dans un nouvel onglet et mène à toutes les réalisations', () => {
    const { container } = rendrePage(<Home />)

    const externes = PORTFOLIO_PROJECTS.map(({ url }) => url)
    const liens = [...container.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')]
    expect(liens.length).toBeGreaterThanOrEqual(4)
    for (const lien of liens) {
      expect(externes).toContain(lien.getAttribute('href'))
      expect(lien).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(screen.getByRole('link', { name: 'Toutes les réalisations' })).toHaveAttribute('href', '/realisations')
  })

  it('présente les seize plateformes comme des démonstrations d’entreprises fictives', () => {
    rendrePage(<Home />)

    expect(DEMOS).toHaveLength(16)
    expect(screen.getByText(/les entreprises sont fictives/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Voir les seize' })).toHaveAttribute('href', '/realisations#plateformes')
  })
})
