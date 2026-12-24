import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { DEMOS, cheminDemo } from '../content/demos'
import { rendrePage } from '../test/rendrePage'
import PlateformeDemo from './PlateformeDemo'

const page = (slug: string) =>
  rendrePage(
    <Routes>
      <Route path="/realisations/plateformes/:slug" element={<PlateformeDemo />} />
      <Route path="/realisations" element={<p>Portfolio</p>} />
    </Routes>,
    cheminDemo(slug),
  )

describe('PlateformeDemo', () => {
  it.each(DEMOS.map(({ slug, nom }) => [slug, nom]))('%s : fictive, trois entrées et des fichiers présents', (slug) => {
    page(slug)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText(/est une entreprise fictive/)).toBeInTheDocument()
    for (const [name, ancre] of [
      ['Ouvrir le site', '#/'],
      ['Ouvrir l’espace client', '#/client'],
      ['Ouvrir la gestion', '#/gestion'],
    ]) {
      expect(screen.getAllByRole('link', { name })[0]).toHaveAttribute('href', `/demos/${slug}/index.html${ancre}`)
    }
    expect(existsSync(join(process.cwd(), 'public', 'demos', slug, 'index.html'))).toBe(true)
    for (const image of document.querySelectorAll('img')) {
      const source = image.getAttribute('src') as string
      expect(existsSync(join(process.cwd(), 'public', source)), source).toBe(true)
    }
  })

  it('renvoie une adresse inconnue vers le portfolio', () => {
    page('inconnue')

    expect(screen.getByText('Portfolio')).toBeInTheDocument()
  })
})
