import { describe, expect, it } from 'vitest'
import { fireEvent, screen, within } from '@testing-library/react'
import { rendrePage } from '../test/rendrePage'
import Footer from './Footer'
import Navbar from './Navbar'

const PAGES = [
  ['Plateformes et sites', '/services/sites'],
  ['Réalisations', '/realisations'],
  ['Méthode', '/methode'],
  ['À propos', '/a-propos'],
] as const

describe('navigation publique', () => {
  it('mène à chaque page, à la connexion et au formulaire', () => {
    rendrePage(<Navbar />)

    const cible = (name: string) => screen.getAllByRole('link', { name })[0].getAttribute('href')
    expect(cible('Conseil')).toBe('/conseil-communication')
    for (const [name, href] of PAGES) expect(cible(name), name).toBe(href)
    expect(cible('Décrire mon besoin')).toBe('/contact')
    expect(document.querySelector('a[href="/espace-client"]')).not.toBeNull()
    expect(document.querySelector('a[href="/admin"]')).not.toBeNull()
  })

  it('signale la page courante, sous-pages comprises', () => {
    rendrePage(<Navbar />, '/realisations/plateformes/avocats')

    expect(screen.getAllByRole('link', { name: 'Réalisations' })[0]).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByRole('link', { name: 'Méthode' })[0]).not.toHaveAttribute('aria-current')
  })

  it('ouvre le menu plein écran, y place le focus, et le rend au bouton sur Échap', () => {
    rendrePage(<Navbar />)

    const bouton = screen.getByRole('button', { name: 'Ouvrir le menu' })
    bouton.focus()
    fireEvent.click(bouton)
    const menu = screen.getByRole('dialog')
    expect(menu.contains(document.activeElement)).toBe(true)
    expect(within(menu).getByRole('link', { name: 'Méthode' })).toHaveAttribute('href', '/methode')

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(bouton)
  })

  it('rend les offres, les plateformes et les pages légales dans le pied de page', () => {
    rendrePage(<Footer />)

    for (const [name, href] of [
      ['Conseil et communication', '/conseil-communication'],
      ['Formules', '/services/sites#formules'],
      ['16 plateformes à essayer', '/realisations#plateformes'],
      ...PAGES,
    ]) {
      expect(screen.getByRole('link', { name }), name).toHaveAttribute('href', href)
    }
    for (const href of ['/legal', '/cgu', '/cgv', '/confidentialite', '/accessibilite']) {
      expect(document.querySelector(`a[href="${href}"]`), href).not.toBeNull()
    }
  })
})
